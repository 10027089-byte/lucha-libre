(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Hl="180",ah=0,Nc=1,lh=2,fd=1,ch=2,ii=3,Ai=0,un=1,si=2,wi=0,br=1,Fc=2,Oc=3,Bc=4,uh=5,Hi=100,dh=101,fh=102,hh=103,ph=104,mh=200,gh=201,_h=202,xh=203,Fa=204,Oa=205,vh=206,yh=207,Mh=208,Sh=209,Eh=210,wh=211,bh=212,Th=213,Ah=214,Ba=0,za=1,ka=2,Cr=3,Ha=4,Ga=5,Va=6,Wa=7,hd=0,Rh=1,Ch=2,bi=0,Ph=1,Lh=2,Dh=3,Ih=4,Uh=5,Nh=6,Fh=7,pd=300,Pr=301,Lr=302,Xa=303,qa=304,Do=306,Ya=1e3,Vi=1001,Ka=1002,xn=1003,Oh=1004,Rs=1005,Vn=1006,jo=1007,Wi=1008,Yn=1009,md=1010,gd=1011,ds=1012,Gl=1013,qi=1014,Wn=1015,Ss=1016,Vl=1017,Wl=1018,fs=1020,_d=35902,xd=35899,vd=1021,yd=1022,On=1023,hs=1026,ps=1027,Xl=1028,ql=1029,Md=1030,Yl=1031,Kl=1033,ao=33776,lo=33777,co=33778,uo=33779,ja=35840,Za=35841,$a=35842,Ja=35843,Qa=36196,el=37492,tl=37496,nl=37808,il=37809,rl=37810,sl=37811,ol=37812,al=37813,ll=37814,cl=37815,ul=37816,dl=37817,fl=37818,hl=37819,pl=37820,ml=37821,gl=36492,_l=36494,xl=36495,vl=36283,yl=36284,Ml=36285,Sl=36286,Bh=3200,zh=3201,Sd=0,kh=1,Ei="",mn="srgb",Dr="srgb-linear",mo="linear",yt="srgb",er=7680,zc=519,Hh=512,Gh=513,Vh=514,Ed=515,Wh=516,Xh=517,qh=518,Yh=519,El=35044,kc="300 es",Xn=2e3,go=2001;class Hr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hc=1234567;const os=Math.PI/180,ms=180/Math.PI;function ai(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function jl(n,e){return(n%e+e)%e}function Kh(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function jh(n,e,t){return n!==e?(t-n)/(e-n):0}function as(n,e,t){return(1-t)*n+t*e}function Zh(n,e,t,i){return as(n,e,1-Math.exp(-t*i))}function $h(n,e=1){return e-Math.abs(jl(n,e*2)-e)}function Jh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Qh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ep(n,e){return n+Math.floor(Math.random()*(e-n+1))}function tp(n,e){return n+Math.random()*(e-n)}function np(n){return n*(.5-Math.random())}function ip(n){n!==void 0&&(Hc=n);let e=Hc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rp(n){return n*os}function sp(n){return n*ms}function op(n){return(n&n-1)===0&&n!==0}function ap(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function lp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function cp(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),f=o((e+i)/2),u=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*f,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*f,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*f,a*l);break;case"XZX":n.set(a*f,c*g,c*p,a*l);break;case"YXY":n.set(c*p,a*f,c*g,a*l);break;case"ZYZ":n.set(c*g,c*p,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Un(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const wt={DEG2RAD:os,RAD2DEG:ms,generateUUID:ai,clamp:et,euclideanModulo:jl,mapLinear:Kh,inverseLerp:jh,lerp:as,damp:Zh,pingpong:$h,smoothstep:Jh,smootherstep:Qh,randInt:ep,randFloat:tp,randFloatSpread:np,seededRandom:ip,degToRad:rp,radToDeg:sp,isPowerOfTwo:op,ceilPowerOfTwo:ap,floorPowerOfTwo:lp,setQuaternionFromProperEuler:cp,normalize:pt,denormalize:Un};class He{constructor(e=0,t=0){He.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ti{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],f=i[r+2],u=i[r+3];const d=s[o+0],p=s[o+1],g=s[o+2],y=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(u!==y||c!==d||l!==p||f!==g){let m=1-a;const h=c*d+l*p+f*g+u*y,E=h>=0?1:-1,T=1-h*h;if(T>Number.EPSILON){const C=Math.sqrt(T),w=Math.atan2(C,h*E);m=Math.sin(m*w)/C,a=Math.sin(a*w)/C}const M=a*E;if(c=c*m+d*M,l=l*m+p*M,f=f*m+g*M,u=u*m+y*M,m===1-a){const C=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=C,l*=C,f*=C,u*=C}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],f=i[r+3],u=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+f*u+c*p-l*d,e[t+1]=c*g+f*d+l*u-a*p,e[t+2]=l*g+f*p+a*d-c*u,e[t+3]=f*g-a*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(r/2),u=a(s/2),d=c(i/2),p=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*f*u+l*p*g,this._y=l*p*u-d*f*g,this._z=l*f*g+d*p*u,this._w=l*f*u-d*p*g;break;case"YXZ":this._x=d*f*u+l*p*g,this._y=l*p*u-d*f*g,this._z=l*f*g-d*p*u,this._w=l*f*u+d*p*g;break;case"ZXY":this._x=d*f*u-l*p*g,this._y=l*p*u+d*f*g,this._z=l*f*g+d*p*u,this._w=l*f*u-d*p*g;break;case"ZYX":this._x=d*f*u-l*p*g,this._y=l*p*u+d*f*g,this._z=l*f*g-d*p*u,this._w=l*f*u+d*p*g;break;case"YZX":this._x=d*f*u+l*p*g,this._y=l*p*u+d*f*g,this._z=l*f*g-d*p*u,this._w=l*f*u-d*p*g;break;case"XZY":this._x=d*f*u-l*p*g,this._y=l*p*u-d*f*g,this._z=l*f*g+d*p*u,this._w=l*f*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],u=t[10],d=i+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>u){const p=2*Math.sqrt(1+i-a-u);this._w=(f-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>u){const p=2*Math.sqrt(1+a-i-u);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+f)/p}else{const p=2*Math.sqrt(1+u-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=i*f+o*a+r*l-s*c,this._y=r*f+o*c+s*a-i*l,this._z=s*f+o*l+i*c-r*a,this._w=o*f-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-t)*f)/l,d=Math.sin(t*f)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class b{constructor(e=0,t=0,i=0){b.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),f=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+c*l+o*u-a*f,this.y=i+c*f+a*l-s*u,this.z=r+c*u+s*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zo.copy(this).projectOnVector(e),this.sub(Zo)}reflect(e){return this.sub(Zo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zo=new b,Gc=new Ti;class Ye{constructor(e,t,i,r,s,o,a,c,l){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],u=i[7],d=i[2],p=i[5],g=i[8],y=r[0],m=r[3],h=r[6],E=r[1],T=r[4],M=r[7],C=r[2],w=r[5],A=r[8];return s[0]=o*y+a*E+c*C,s[3]=o*m+a*T+c*w,s[6]=o*h+a*M+c*A,s[1]=l*y+f*E+u*C,s[4]=l*m+f*T+u*w,s[7]=l*h+f*M+u*A,s[2]=d*y+p*E+g*C,s[5]=d*m+p*T+g*w,s[8]=d*h+p*M+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-i*s*f+i*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=f*o-a*l,d=a*c-f*s,p=l*s-o*c,g=t*u+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=u*y,e[1]=(r*l-f*i)*y,e[2]=(a*i-r*o)*y,e[3]=d*y,e[4]=(f*t-r*c)*y,e[5]=(r*s-a*t)*y,e[6]=p*y,e[7]=(i*c-l*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply($o.makeScale(e,t)),this}rotate(e){return this.premultiply($o.makeRotation(-e)),this}translate(e,t){return this.premultiply($o.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const $o=new Ye;function wd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function gs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function up(){const n=gs("canvas");return n.style.display="block",n}const Vc={};function _s(n){n in Vc||(Vc[n]=!0,console.warn(n))}function dp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Wc=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xc=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fp(){const n={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===yt&&(r.r=li(r.r),r.g=li(r.g),r.b=li(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(r.r=Tr(r.r),r.g=Tr(r.g),r.b=Tr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ei?mo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return _s("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return _s("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Dr]:{primaries:e,whitePoint:i,transfer:mo,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),n}const at=fp();function li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Tr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let tr;class hp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{tr===void 0&&(tr=gs("canvas")),tr.width=e.width,tr.height=e.height;const r=tr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=tr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=gs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=li(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(li(t[i]/255)*255):t[i]=li(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let pp=0;class Zl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Jo(r[o].image)):s.push(Jo(r[o]))}else s=Jo(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Jo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let mp=0;const Qo=new b;class jt extends Hr{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,i=Vi,r=Vi,s=Vn,o=Wi,a=On,c=Yn,l=jt.DEFAULT_ANISOTROPY,f=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=ai(),this.name="",this.source=new Zl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qo).x}get height(){return this.source.getSize(Qo).y}get depth(){return this.source.getSize(Qo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ya:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ya:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=pd;jt.DEFAULT_ANISOTROPY=1;class Mt{constructor(e=0,t=0,i=0,r=1){Mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],f=c[4],u=c[8],d=c[1],p=c[5],g=c[9],y=c[2],m=c[6],h=c[10];if(Math.abs(f-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(l+1)/2,M=(p+1)/2,C=(h+1)/2,w=(f+d)/4,A=(u+y)/4,P=(g+m)/4;return T>M&&T>C?T<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(T),r=w/i,s=A/i):M>C?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=P/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=A/s,r=P/s),this.set(i,r,s,t),this}let E=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(d-f)*(d-f));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-y)/E,this.z=(d-f)/E,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gp extends Hr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new jt(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Zl(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yi extends gp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class bd extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _p extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kn{constructor(e=new b(1/0,1/0,1/0),t=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Pn):Pn.fromBufferAttribute(s,o),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Cs.copy(i.boundingBox)),Cs.applyMatrix4(e.matrixWorld),this.union(Cs)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xr),Ps.subVectors(this.max,Xr),nr.subVectors(e.a,Xr),ir.subVectors(e.b,Xr),rr.subVectors(e.c,Xr),pi.subVectors(ir,nr),mi.subVectors(rr,ir),Di.subVectors(nr,rr);let t=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Di.z,Di.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Di.z,0,-Di.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Di.y,Di.x,0];return!ea(t,nr,ir,rr,Ps)||(t=[1,0,0,0,1,0,0,0,1],!ea(t,nr,ir,rr,Ps))?!1:(Ls.crossVectors(pi,mi),t=[Ls.x,Ls.y,Ls.z],ea(t,nr,ir,rr,Ps))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const $n=[new b,new b,new b,new b,new b,new b,new b,new b],Pn=new b,Cs=new kn,nr=new b,ir=new b,rr=new b,pi=new b,mi=new b,Di=new b,Xr=new b,Ps=new b,Ls=new b,Ii=new b;function ea(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ii.fromArray(n,s);const a=r.x*Math.abs(Ii.x)+r.y*Math.abs(Ii.y)+r.z*Math.abs(Ii.z),c=e.dot(Ii),l=t.dot(Ii),f=i.dot(Ii);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const xp=new kn,qr=new b,ta=new b;class Gr{constructor(e=new b,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):xp.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qr.subVectors(e,this.center);const t=qr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(qr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ta.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qr.copy(e.center).add(ta)),this.expandByPoint(qr.copy(e.center).sub(ta))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Jn=new b,na=new b,Ds=new b,gi=new b,ia=new b,Is=new b,ra=new b;class $l{constructor(e=new b,t=new b(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){na.copy(e).add(t).multiplyScalar(.5),Ds.copy(t).sub(e).normalize(),gi.copy(this.origin).sub(na);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ds),a=gi.dot(this.direction),c=-gi.dot(Ds),l=gi.lengthSq(),f=Math.abs(1-o*o);let u,d,p,g;if(f>0)if(u=o*c-a,d=o*a-c,g=s*f,u>=0)if(d>=-g)if(d<=g){const y=1/f;u*=y,d*=y,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(na).addScaledVector(Ds,d),p}intersectSphere(e,t){Jn.subVectors(e.center,this.origin);const i=Jn.dot(this.direction),r=Jn.dot(Jn)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),f>=0?(s=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,i,r,s){ia.subVectors(t,e),Is.subVectors(i,e),ra.crossVectors(ia,Is);let o=this.direction.dot(ra),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gi.subVectors(this.origin,e);const c=a*this.direction.dot(Is.crossVectors(gi,Is));if(c<0)return null;const l=a*this.direction.dot(ia.cross(gi));if(l<0||c+l>o)return null;const f=-a*gi.dot(ra);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gt{constructor(e,t,i,r,s,o,a,c,l,f,u,d,p,g,y,m){gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,f,u,d,p,g,y,m)}set(e,t,i,r,s,o,a,c,l,f,u,d,p,g,y,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=f,h[10]=u,h[14]=d,h[3]=p,h[7]=g,h[11]=y,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/sr.setFromMatrixColumn(e,0).length(),s=1/sr.setFromMatrixColumn(e,1).length(),o=1/sr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=o*f,p=o*u,g=a*f,y=a*u;t[0]=c*f,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=d-y*l,t[9]=-a*c,t[2]=y-d*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*f,p=c*u,g=l*f,y=l*u;t[0]=d+y*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=p*a-g,t[6]=y+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*f,p=c*u,g=l*f,y=l*u;t[0]=d-y*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*f,t[9]=y-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*f,p=o*u,g=a*f,y=a*u;t[0]=c*f,t[4]=g*l-p,t[8]=d*l+y,t[1]=c*u,t[5]=y*l+d,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,p=o*l,g=a*c,y=a*l;t[0]=c*f,t[4]=y-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=p*u+g,t[10]=d-y*u}else if(e.order==="XZY"){const d=o*c,p=o*l,g=a*c,y=a*l;t[0]=c*f,t[4]=-u,t[8]=l*f,t[1]=d*u+y,t[5]=o*f,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*f,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vp,e,yp)}lookAt(e,t,i){const r=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),_i.crossVectors(i,hn),_i.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),_i.crossVectors(i,hn)),_i.normalize(),Us.crossVectors(hn,_i),r[0]=_i.x,r[4]=Us.x,r[8]=hn.x,r[1]=_i.y,r[5]=Us.y,r[9]=hn.y,r[2]=_i.z,r[6]=Us.z,r[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],u=i[5],d=i[9],p=i[13],g=i[2],y=i[6],m=i[10],h=i[14],E=i[3],T=i[7],M=i[11],C=i[15],w=r[0],A=r[4],P=r[8],v=r[12],_=r[1],D=r[5],F=r[9],H=r[13],X=r[2],K=r[6],N=r[10],W=r[14],O=r[3],ae=r[7],pe=r[11],be=r[15];return s[0]=o*w+a*_+c*X+l*O,s[4]=o*A+a*D+c*K+l*ae,s[8]=o*P+a*F+c*N+l*pe,s[12]=o*v+a*H+c*W+l*be,s[1]=f*w+u*_+d*X+p*O,s[5]=f*A+u*D+d*K+p*ae,s[9]=f*P+u*F+d*N+p*pe,s[13]=f*v+u*H+d*W+p*be,s[2]=g*w+y*_+m*X+h*O,s[6]=g*A+y*D+m*K+h*ae,s[10]=g*P+y*F+m*N+h*pe,s[14]=g*v+y*H+m*W+h*be,s[3]=E*w+T*_+M*X+C*O,s[7]=E*A+T*D+M*K+C*ae,s[11]=E*P+T*F+M*N+C*pe,s[15]=E*v+T*H+M*W+C*be,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],u=e[6],d=e[10],p=e[14],g=e[3],y=e[7],m=e[11],h=e[15];return g*(+s*c*u-r*l*u-s*a*d+i*l*d+r*a*p-i*c*p)+y*(+t*c*p-t*l*d+s*o*d-r*o*p+r*l*f-s*c*f)+m*(+t*l*u-t*a*p-s*o*u+i*o*p+s*a*f-i*l*f)+h*(-r*a*f-t*c*u+t*a*d+r*o*u-i*o*d+i*c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=e[9],d=e[10],p=e[11],g=e[12],y=e[13],m=e[14],h=e[15],E=u*m*l-y*d*l+y*c*p-a*m*p-u*c*h+a*d*h,T=g*d*l-f*m*l-g*c*p+o*m*p+f*c*h-o*d*h,M=f*y*l-g*u*l+g*a*p-o*y*p-f*a*h+o*u*h,C=g*u*c-f*y*c-g*a*d+o*y*d+f*a*m-o*u*m,w=t*E+i*T+r*M+s*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=E*A,e[1]=(y*d*s-u*m*s-y*r*p+i*m*p+u*r*h-i*d*h)*A,e[2]=(a*m*s-y*c*s+y*r*l-i*m*l-a*r*h+i*c*h)*A,e[3]=(u*c*s-a*d*s-u*r*l+i*d*l+a*r*p-i*c*p)*A,e[4]=T*A,e[5]=(f*m*s-g*d*s+g*r*p-t*m*p-f*r*h+t*d*h)*A,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*h-t*c*h)*A,e[7]=(o*d*s-f*c*s+f*r*l-t*d*l-o*r*p+t*c*p)*A,e[8]=M*A,e[9]=(g*u*s-f*y*s-g*i*p+t*y*p+f*i*h-t*u*h)*A,e[10]=(o*y*s-g*a*s+g*i*l-t*y*l-o*i*h+t*a*h)*A,e[11]=(f*a*s-o*u*s-f*i*l+t*u*l+o*i*p-t*a*p)*A,e[12]=C*A,e[13]=(f*y*r-g*u*r+g*i*d-t*y*d-f*i*m+t*u*m)*A,e[14]=(g*a*r-o*y*r-g*i*c+t*y*c+o*i*m-t*a*m)*A,e[15]=(o*u*r-f*a*r+f*i*c-t*u*c-o*i*d+t*a*d)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,f=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,f*a+i,f*c-r*o,0,l*c-r*a,f*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,f=o+o,u=a+a,d=s*l,p=s*f,g=s*u,y=o*f,m=o*u,h=a*u,E=c*l,T=c*f,M=c*u,C=i.x,w=i.y,A=i.z;return r[0]=(1-(y+h))*C,r[1]=(p+M)*C,r[2]=(g-T)*C,r[3]=0,r[4]=(p-M)*w,r[5]=(1-(d+h))*w,r[6]=(m+E)*w,r[7]=0,r[8]=(g+T)*A,r[9]=(m-E)*A,r[10]=(1-(d+y))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=sr.set(r[0],r[1],r[2]).length();const o=sr.set(r[4],r[5],r[6]).length(),a=sr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ln.copy(this);const l=1/s,f=1/o,u=1/a;return Ln.elements[0]*=l,Ln.elements[1]*=l,Ln.elements[2]*=l,Ln.elements[4]*=f,Ln.elements[5]*=f,Ln.elements[6]*=f,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,t.setFromRotationMatrix(Ln),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Xn,c=!1){const l=this.elements,f=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let g,y;if(c)g=s/(o-s),y=o*s/(o-s);else if(a===Xn)g=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===go)g=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Xn,c=!1){const l=this.elements,f=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,y;if(c)g=1/(o-s),y=o/(o-s);else if(a===Xn)g=-2/(o-s),y=-(o+s)/(o-s);else if(a===go)g=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const sr=new b,Ln=new gt,vp=new b(0,0,0),yp=new b(1,1,1),_i=new b,Us=new b,hn=new b,qc=new gt,Yc=new Ti;class cn{constructor(e=0,t=0,i=0,r=cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],f=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cn.DEFAULT_ORDER="XYZ";class Jl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Mp=0;const Kc=new b,or=new Ti,Qn=new gt,Ns=new b,Yr=new b,Sp=new b,Ep=new Ti,jc=new b(1,0,0),Zc=new b(0,1,0),$c=new b(0,0,1),Jc={type:"added"},wp={type:"removed"},ar={type:"childadded",child:null},sa={type:"childremoved",child:null};class Ct extends Hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ct.DEFAULT_UP.clone();const e=new b,t=new cn,i=new Ti,r=new b(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new gt},normalMatrix:{value:new Ye}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=Ct.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(jc,e)}rotateY(e){return this.rotateOnAxis(Zc,e)}rotateZ(e){return this.rotateOnAxis($c,e)}translateOnAxis(e,t){return Kc.copy(e).applyQuaternion(this.quaternion),this.position.add(Kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jc,e)}translateY(e){return this.translateOnAxis(Zc,e)}translateZ(e){return this.translateOnAxis($c,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ns.copy(e):Ns.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Yr,Ns,this.up):Qn.lookAt(Ns,Yr,this.up),this.quaternion.setFromRotationMatrix(Qn),r&&(Qn.extractRotation(r.matrixWorld),or.setFromRotationMatrix(Qn),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jc),ar.child=e,this.dispatchEvent(ar),ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wp),sa.child=e,this.dispatchEvent(sa),sa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jc),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,Sp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,Ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Ct.DEFAULT_UP=new b(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Dn=new b,ei=new b,oa=new b,ti=new b,lr=new b,cr=new b,Qc=new b,aa=new b,la=new b,ca=new b,ua=new Mt,da=new Mt,fa=new Mt;class An{constructor(e=new b,t=new b,i=new b){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Dn.subVectors(e,t),r.cross(Dn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Dn.subVectors(r,t),ei.subVectors(i,t),oa.subVectors(e,t);const o=Dn.dot(Dn),a=Dn.dot(ei),c=Dn.dot(oa),l=ei.dot(ei),f=ei.dot(oa),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,p=(l*c-a*f)*d,g=(o*f-a*c)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ti.x),c.addScaledVector(o,ti.y),c.addScaledVector(a,ti.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return ua.setScalar(0),da.setScalar(0),fa.setScalar(0),ua.fromBufferAttribute(e,t),da.fromBufferAttribute(e,i),fa.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ua,s.x),o.addScaledVector(da,s.y),o.addScaledVector(fa,s.z),o}static isFrontFacing(e,t,i,r){return Dn.subVectors(i,t),ei.subVectors(e,t),Dn.cross(ei).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Dn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return An.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return An.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return An.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return An.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return An.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;lr.subVectors(r,i),cr.subVectors(s,i),aa.subVectors(e,i);const c=lr.dot(aa),l=cr.dot(aa);if(c<=0&&l<=0)return t.copy(i);la.subVectors(e,r);const f=lr.dot(la),u=cr.dot(la);if(f>=0&&u<=f)return t.copy(r);const d=c*u-f*l;if(d<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(lr,o);ca.subVectors(e,s);const p=lr.dot(ca),g=cr.dot(ca);if(g>=0&&p<=g)return t.copy(s);const y=p*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(cr,a);const m=f*g-p*u;if(m<=0&&u-f>=0&&p-g>=0)return Qc.subVectors(s,r),a=(u-f)/(u-f+(p-g)),t.copy(r).addScaledVector(Qc,a);const h=1/(m+y+d);return o=y*h,a=d*h,t.copy(i).addScaledVector(lr,o).addScaledVector(cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function ha(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class nt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=at.workingColorSpace){if(e=jl(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=ha(o,s,e+1/3),this.g=ha(o,s,e),this.b=ha(o,s,e-1/3)}return at.colorSpaceToWorking(this,r),this}setStyle(e,t=mn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){const i=Td[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return at.workingToColorSpace($t.copy(this),e),Math.round(et($t.r*255,0,255))*65536+Math.round(et($t.g*255,0,255))*256+Math.round(et($t.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace($t.copy(this),t);const i=$t.r,r=$t.g,s=$t.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=mn){at.workingToColorSpace($t.copy(this),e);const t=$t.r,i=$t.g,r=$t.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Fs);const i=as(xi.h,Fs.h,t),r=as(xi.s,Fs.s,t),s=as(xi.l,Fs.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new nt;nt.NAMES=Td;let bp=0;class Zi extends Hr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=br,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=Oa,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==br&&(i.blending=this.blending),this.side!==Ai&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Fa&&(i.blendSrc=this.blendSrc),this.blendDst!==Oa&&(i.blendDst=this.blendDst),this.blendEquation!==Hi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Cr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==er&&(i.stencilFail=this.stencilFail),this.stencilZFail!==er&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==er&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ql extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=hd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const kt=new b,Os=new He;let Tp=0;class vn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=El,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Os.fromBufferAttribute(this,t),Os.applyMatrix3(e),this.setXY(t,Os.x,Os.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Un(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Un(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Un(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Un(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),r=pt(r,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==El&&(e.usage=this.usage),e}}class Ad extends vn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Rd extends vn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class It extends vn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Ap=0;const wn=new gt,pa=new Ct,ur=new b,pn=new kn,Kr=new kn,Yt=new b;class en extends Hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wd(e)?Rd:Ad)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,i){return wn.makeTranslation(e,t,i),this.applyMatrix4(wn),this}scale(e,t,i){return wn.makeScale(e,t,i),this.applyMatrix4(wn),this}lookAt(e){return pa.lookAt(e),pa.updateMatrix(),this.applyMatrix4(pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new It(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(e){const i=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Kr.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(pn.min,Kr.min),pn.expandByPoint(Yt),Yt.addVectors(pn.max,Kr.max),pn.expandByPoint(Yt)):(pn.expandByPoint(Kr.min),pn.expandByPoint(Kr.max))}pn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Yt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Yt.fromBufferAttribute(a,l),c&&(ur.fromBufferAttribute(e,l),Yt.add(ur)),r=Math.max(r,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<i.count;P++)a[P]=new b,c[P]=new b;const l=new b,f=new b,u=new b,d=new He,p=new He,g=new He,y=new b,m=new b;function h(P,v,_){l.fromBufferAttribute(i,P),f.fromBufferAttribute(i,v),u.fromBufferAttribute(i,_),d.fromBufferAttribute(s,P),p.fromBufferAttribute(s,v),g.fromBufferAttribute(s,_),f.sub(l),u.sub(l),p.sub(d),g.sub(d);const D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(y.copy(f).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(D),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(D),a[P].add(y),a[v].add(y),a[_].add(y),c[P].add(m),c[v].add(m),c[_].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,v=E.length;P<v;++P){const _=E[P],D=_.start,F=_.count;for(let H=D,X=D+F;H<X;H+=3)h(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const T=new b,M=new b,C=new b,w=new b;function A(P){C.fromBufferAttribute(r,P),w.copy(C);const v=a[P];T.copy(v),T.sub(C.multiplyScalar(C.dot(v))).normalize(),M.crossVectors(w,v);const D=M.dot(c[P])<0?-1:1;o.setXYZW(P,T.x,T.y,T.z,D)}for(let P=0,v=E.length;P<v;++P){const _=E[P],D=_.start,F=_.count;for(let H=D,X=D+F;H<X;H+=3)A(e.getX(H+0)),A(e.getX(H+1)),A(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new b,s=new b,o=new b,a=new b,c=new b,l=new b,f=new b,u=new b;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),a.add(f),c.add(f),l.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,c){const l=a.array,f=a.itemSize,u=a.normalized,d=new l.constructor(c.length*f);let p=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?p=c[y]*a.data.stride+a.offset:p=c[y]*f;for(let h=0;h<f;h++)d[g++]=l[p++]}return new vn(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new en,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,i);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let f=0,u=l.length;f<u;f++){const d=l[f],p=e(d,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let u=0,d=l.length;u<d;u++){const p=l[u];f.push(p.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const f=r[l];this.setAttribute(l,f.clone(t))}const s=e.morphAttributes;for(const l in s){const f=[],u=s[l];for(let d=0,p=u.length;d<p;d++)f.push(u[d].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,f=o.length;l<f;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const eu=new gt,Ui=new $l,Bs=new Gr,tu=new b,zs=new b,ks=new b,Hs=new b,ma=new b,Gs=new b,nu=new b,Vs=new b;class ce extends Ct{constructor(e=new en,t=new Ql){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Gs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const f=a[c],u=s[c];f!==0&&(ma.fromBufferAttribute(u,e),o?Gs.addScaledVector(ma,f):Gs.addScaledVector(ma.sub(t),f))}t.add(Gs)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bs.copy(i.boundingSphere),Bs.applyMatrix4(s),Ui.copy(e.ray).recast(e.near),!(Bs.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Bs,tu)===null||Ui.origin.distanceToSquared(tu)>(e.far-e.near)**2))&&(eu.copy(s).invert(),Ui.copy(e.ray).applyMatrix4(eu),!(i.boundingBox!==null&&Ui.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ui)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){const m=d[g],h=o[m.materialIndex],E=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=E,C=T;M<C;M+=3){const w=a.getX(M),A=a.getX(M+1),P=a.getX(M+2);r=Ws(this,h,e,i,l,f,u,w,A,P),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,h=y;m<h;m+=3){const E=a.getX(m),T=a.getX(m+1),M=a.getX(m+2);r=Ws(this,o,e,i,l,f,u,E,T,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){const m=d[g],h=o[m.materialIndex],E=Math.max(m.start,p.start),T=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=E,C=T;M<C;M+=3){const w=M,A=M+1,P=M+2;r=Ws(this,h,e,i,l,f,u,w,A,P),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=g,h=y;m<h;m+=3){const E=m,T=m+1,M=m+2;r=Ws(this,o,e,i,l,f,u,E,T,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Rp(n,e,t,i,r,s,o,a){let c;if(e.side===un?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Ai,a),c===null)return null;Vs.copy(a),Vs.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Vs);return l<t.near||l>t.far?null:{distance:l,point:Vs.clone(),object:n}}function Ws(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,zs),n.getVertexPosition(c,ks),n.getVertexPosition(l,Hs);const f=Rp(n,e,t,i,zs,ks,Hs,nu);if(f){const u=new b;An.getBarycoord(nu,zs,ks,Hs,u),r&&(f.uv=An.getInterpolatedAttribute(r,a,c,l,u,new He)),s&&(f.uv1=An.getInterpolatedAttribute(s,a,c,l,u,new He)),o&&(f.normal=An.getInterpolatedAttribute(o,a,c,l,u,new b),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new b,materialIndex:0};An.getNormal(zs,ks,Hs,d.normal),f.face=d,f.barycoord=u}return f}class Je extends en{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],f=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(f,3)),this.setAttribute("uv",new It(u,2));function g(y,m,h,E,T,M,C,w,A,P,v){const _=M/A,D=C/P,F=M/2,H=C/2,X=w/2,K=A+1,N=P+1;let W=0,O=0;const ae=new b;for(let pe=0;pe<N;pe++){const be=pe*D-H;for(let Xe=0;Xe<K;Xe++){const $e=Xe*_-F;ae[y]=$e*E,ae[m]=be*T,ae[h]=X,l.push(ae.x,ae.y,ae.z),ae[y]=0,ae[m]=0,ae[h]=w>0?1:-1,f.push(ae.x,ae.y,ae.z),u.push(Xe/A),u.push(1-pe/P),W+=1}}for(let pe=0;pe<P;pe++)for(let be=0;be<A;be++){const Xe=d+be+K*pe,$e=d+be+K*(pe+1),_t=d+(be+1)+K*(pe+1),it=d+(be+1)+K*pe;c.push(Xe,$e,it),c.push($e,_t,it),O+=6}a.addGroup(p,O,v),p+=O,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Je(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ir(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function rn(n){const e={};for(let t=0;t<n.length;t++){const i=Ir(n[t]);for(const r in i)e[r]=i[r]}return e}function Cp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Cd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const Pp={clone:Ir,merge:rn};var Lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ri extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lp,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=Cp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Pd extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const vi=new b,iu=new He,ru=new He;class gn extends Pd{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(os*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,iu,ru),t.subVectors(ru,iu)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(os*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const dr=-90,fr=1;class Ip extends Ct{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new gn(dr,fr,e,t);r.layers=this.layers,this.add(r);const s=new gn(dr,fr,e,t);s.layers=this.layers,this.add(s);const o=new gn(dr,fr,e,t);o.layers=this.layers,this.add(o);const a=new gn(dr,fr,e,t);a.layers=this.layers,this.add(a);const c=new gn(dr,fr,e,t);c.layers=this.layers,this.add(c);const l=new gn(dr,fr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===Xn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===go)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Ld extends jt{constructor(e=[],t=Pr,i,r,s,o,a,c,l,f){super(e,t,i,r,s,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Up extends Yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ld(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Je(5,5,5),s=new Ri({name:"CubemapFromEquirect",uniforms:Ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:wi});s.uniforms.tEquirect.value=t;const o=new ce(r,s),a=t.minFilter;return t.minFilter===Wi&&(t.minFilter=Vn),new Ip(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class ft extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Np={type:"move"};class ga{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const y of e.hand.values()){const m=t.getJointPose(y,i),h=this._getHandJoint(l,y);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=f.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Np)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class ec{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new nt(e),this.near=t,this.far=i}clone(){return new ec(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Fp extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Op{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=El,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const nn=new b;class _o{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Un(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Un(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Un(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Un(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Un(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),r=pt(r,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new vn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new _o(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class tc extends Zi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let hr;const jr=new b,pr=new b,mr=new b,gr=new He,Zr=new He,Dd=new gt,Xs=new b,$r=new b,qs=new b,su=new He,_a=new He,ou=new He;class Id extends Ct{constructor(e=new tc){if(super(),this.isSprite=!0,this.type="Sprite",hr===void 0){hr=new en;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Op(t,5);hr.setIndex([0,1,2,0,2,3]),hr.setAttribute("position",new _o(i,3,0,!1)),hr.setAttribute("uv",new _o(i,2,3,!1))}this.geometry=hr,this.material=e,this.center=new He(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pr.setFromMatrixScale(this.matrixWorld),Dd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),mr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pr.multiplyScalar(-mr.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Ys(Xs.set(-.5,-.5,0),mr,o,pr,r,s),Ys($r.set(.5,-.5,0),mr,o,pr,r,s),Ys(qs.set(.5,.5,0),mr,o,pr,r,s),su.set(0,0),_a.set(1,0),ou.set(1,1);let a=e.ray.intersectTriangle(Xs,$r,qs,!1,jr);if(a===null&&(Ys($r.set(-.5,.5,0),mr,o,pr,r,s),_a.set(0,1),a=e.ray.intersectTriangle(Xs,qs,$r,!1,jr),a===null))return;const c=e.ray.origin.distanceTo(jr);c<e.near||c>e.far||t.push({distance:c,point:jr.clone(),uv:An.getInterpolation(jr,Xs,$r,qs,su,_a,ou,new He),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ys(n,e,t,i,r,s){gr.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Zr.x=s*gr.x-r*gr.y,Zr.y=r*gr.x+s*gr.y):Zr.copy(gr),n.copy(e),n.x+=Zr.x,n.y+=Zr.y,n.applyMatrix4(Dd)}class Bp extends jt{constructor(e=null,t=1,i=1,r,s,o,a,c,l=xn,f=xn,u,d){super(null,o,a,c,l,f,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class au extends vn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const _r=new gt,lu=new gt,Ks=[],cu=new kn,zp=new gt,Jr=new ce,Qr=new Gr;class uu extends ce{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new au(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,zp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_r),cu.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union(cu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_r),Qr.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(i),e.ray.intersectsSphere(Qr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,_r),lu.multiplyMatrices(i,_r),Jr.matrixWorld=lu,Jr.raycast(e,Ks);for(let o=0,a=Ks.length;o<a;o++){const c=Ks[o];c.instanceId=s,c.object=this,t.push(c)}Ks.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new au(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Bp(new Float32Array(r*this.count),r,this.count,Xl,Wn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const xa=new b,kp=new b,Hp=new Ye;class Bi{constructor(e=new b(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=xa.subVectors(i,t).cross(kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(xa),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Hp.getNormalMatrix(e),r=this.coplanarPoint(xa).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ni=new Gr,Gp=new He(.5,.5),js=new b;class nc{constructor(e=new Bi,t=new Bi,i=new Bi,r=new Bi,s=new Bi,o=new Bi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xn,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],f=s[4],u=s[5],d=s[6],p=s[7],g=s[8],y=s[9],m=s[10],h=s[11],E=s[12],T=s[13],M=s[14],C=s[15];if(r[0].setComponents(l-o,p-f,h-g,C-E).normalize(),r[1].setComponents(l+o,p+f,h+g,C+E).normalize(),r[2].setComponents(l+a,p+u,h+y,C+T).normalize(),r[3].setComponents(l-a,p-u,h-y,C-T).normalize(),i)r[4].setComponents(c,d,m,M).normalize(),r[5].setComponents(l-c,p-d,h-m,C-M).normalize();else if(r[4].setComponents(l-c,p-d,h-m,C-M).normalize(),t===Xn)r[5].setComponents(l+c,p+d,h+m,C+M).normalize();else if(t===go)r[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(e){Ni.center.set(0,0,0);const t=Gp.distanceTo(e.center);return Ni.radius=.7071067811865476+t,Ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(js.x=r.normal.x>0?e.max.x:e.min.x,js.y=r.normal.y>0?e.max.y:e.min.y,js.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(js)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ud extends Zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const xo=new b,vo=new b,du=new gt,es=new $l,Zs=new Gr,va=new b,fu=new b;class Vp extends Ct{constructor(e=new en,t=new Ud){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)xo.fromBufferAttribute(t,r-1),vo.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=xo.distanceTo(vo);e.setAttribute("lineDistance",new It(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zs.copy(i.boundingSphere),Zs.applyMatrix4(r),Zs.radius+=s,e.ray.intersectsSphere(Zs)===!1)return;du.copy(r).invert(),es.copy(e.ray).applyMatrix4(du);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,f=i.index,d=i.attributes.position;if(f!==null){const p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let y=p,m=g-1;y<m;y+=l){const h=f.getX(y),E=f.getX(y+1),T=$s(this,e,es,c,h,E,y);T&&t.push(T)}if(this.isLineLoop){const y=f.getX(g-1),m=f.getX(p),h=$s(this,e,es,c,y,m,g-1);h&&t.push(h)}}else{const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let y=p,m=g-1;y<m;y+=l){const h=$s(this,e,es,c,y,y+1,y);h&&t.push(h)}if(this.isLineLoop){const y=$s(this,e,es,c,g-1,p,g-1);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function $s(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(xo.fromBufferAttribute(a,r),vo.fromBufferAttribute(a,s),t.distanceSqToSegment(xo,vo,va,fu)>i)return;va.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(va);if(!(l<e.near||l>e.far))return{distance:l,point:fu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}class Nd extends jt{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fd extends jt{constructor(e,t,i=qi,r,s,o,a=xn,c=xn,l,f=hs,u=1){if(f!==hs&&f!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,r,s,o,a,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Od extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Io extends en{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],c=[],l=[],f=t/2,u=Math.PI/2*e,d=t,p=2*u+d,g=i*2+s,y=r+1,m=new b,h=new b;for(let E=0;E<=g;E++){let T=0,M=0,C=0,w=0;if(E<=i){const v=E/i,_=v*Math.PI/2;M=-f-e*Math.cos(_),C=e*Math.sin(_),w=-e*Math.cos(_),T=v*u}else if(E<=i+s){const v=(E-i)/s;M=-f+v*t,C=e,w=0,T=u+v*d}else{const v=(E-i-s)/i,_=v*Math.PI/2;M=f+e*Math.sin(_),C=e*Math.cos(_),w=e*Math.sin(_),T=u+d+v*u}const A=Math.max(0,Math.min(1,T/p));let P=0;E===0?P=.5/r:E===g&&(P=-.5/r);for(let v=0;v<=r;v++){const _=v/r,D=_*Math.PI*2,F=Math.sin(D),H=Math.cos(D);h.x=-C*H,h.y=M,h.z=C*F,a.push(h.x,h.y,h.z),m.set(-C*H,w,C*F),m.normalize(),c.push(m.x,m.y,m.z),l.push(_+P,A)}if(E>0){const v=(E-1)*y;for(let _=0;_<r;_++){const D=v+_,F=v+_+1,H=E*y+_,X=E*y+_+1;o.push(D,F,H),o.push(F,X,H)}}}this.setIndex(o),this.setAttribute("position",new It(a,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Io(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Kt extends en{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const f=[],u=[],d=[],p=[];let g=0;const y=[],m=i/2;let h=0;E(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(f),this.setAttribute("position",new It(u,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(p,2));function E(){const M=new b,C=new b;let w=0;const A=(t-e)/i;for(let P=0;P<=s;P++){const v=[],_=P/s,D=_*(t-e)+e;for(let F=0;F<=r;F++){const H=F/r,X=H*c+a,K=Math.sin(X),N=Math.cos(X);C.x=D*K,C.y=-_*i+m,C.z=D*N,u.push(C.x,C.y,C.z),M.set(K,A,N).normalize(),d.push(M.x,M.y,M.z),p.push(H,1-_),v.push(g++)}y.push(v)}for(let P=0;P<r;P++)for(let v=0;v<s;v++){const _=y[v][P],D=y[v+1][P],F=y[v+1][P+1],H=y[v][P+1];(e>0||v!==0)&&(f.push(_,D,H),w+=3),(t>0||v!==s-1)&&(f.push(D,F,H),w+=3)}l.addGroup(h,w,0),h+=w}function T(M){const C=g,w=new He,A=new b;let P=0;const v=M===!0?e:t,_=M===!0?1:-1;for(let F=1;F<=r;F++)u.push(0,m*_,0),d.push(0,_,0),p.push(.5,.5),g++;const D=g;for(let F=0;F<=r;F++){const X=F/r*c+a,K=Math.cos(X),N=Math.sin(X);A.x=v*N,A.y=m*_,A.z=v*K,u.push(A.x,A.y,A.z),d.push(0,_,0),w.x=K*.5+.5,w.y=N*.5*_+.5,p.push(w.x,w.y),g++}for(let F=0;F<r;F++){const H=C+F,X=D+F;M===!0?f.push(X,X+1,H):f.push(X+1,X,H),P+=3}l.addGroup(h,P,M===!0?1:2),h+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Uo extends Kt{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Uo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ic extends en{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),l(i),f(),this.setAttribute("position",new It(s,3)),this.setAttribute("normal",new It(s.slice(),3)),this.setAttribute("uv",new It(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const T=new b,M=new b,C=new b;for(let w=0;w<t.length;w+=3)p(t[w+0],T),p(t[w+1],M),p(t[w+2],C),c(T,M,C,E)}function c(E,T,M,C){const w=C+1,A=[];for(let P=0;P<=w;P++){A[P]=[];const v=E.clone().lerp(M,P/w),_=T.clone().lerp(M,P/w),D=w-P;for(let F=0;F<=D;F++)F===0&&P===w?A[P][F]=v:A[P][F]=v.clone().lerp(_,F/D)}for(let P=0;P<w;P++)for(let v=0;v<2*(w-P)-1;v++){const _=Math.floor(v/2);v%2===0?(d(A[P][_+1]),d(A[P+1][_]),d(A[P][_])):(d(A[P][_+1]),d(A[P+1][_+1]),d(A[P+1][_]))}}function l(E){const T=new b;for(let M=0;M<s.length;M+=3)T.x=s[M+0],T.y=s[M+1],T.z=s[M+2],T.normalize().multiplyScalar(E),s[M+0]=T.x,s[M+1]=T.y,s[M+2]=T.z}function f(){const E=new b;for(let T=0;T<s.length;T+=3){E.x=s[T+0],E.y=s[T+1],E.z=s[T+2];const M=m(E)/2/Math.PI+.5,C=h(E)/Math.PI+.5;o.push(M,1-C)}g(),u()}function u(){for(let E=0;E<o.length;E+=6){const T=o[E+0],M=o[E+2],C=o[E+4],w=Math.max(T,M,C),A=Math.min(T,M,C);w>.9&&A<.1&&(T<.2&&(o[E+0]+=1),M<.2&&(o[E+2]+=1),C<.2&&(o[E+4]+=1))}}function d(E){s.push(E.x,E.y,E.z)}function p(E,T){const M=E*3;T.x=e[M+0],T.y=e[M+1],T.z=e[M+2]}function g(){const E=new b,T=new b,M=new b,C=new b,w=new He,A=new He,P=new He;for(let v=0,_=0;v<s.length;v+=9,_+=6){E.set(s[v+0],s[v+1],s[v+2]),T.set(s[v+3],s[v+4],s[v+5]),M.set(s[v+6],s[v+7],s[v+8]),w.set(o[_+0],o[_+1]),A.set(o[_+2],o[_+3]),P.set(o[_+4],o[_+5]),C.copy(E).add(T).add(M).divideScalar(3);const D=m(C);y(w,_+0,E,D),y(A,_+2,T,D),y(P,_+4,M,D)}}function y(E,T,M,C){C<0&&E.x===1&&(o[T]=E.x-1),M.x===0&&M.z===0&&(o[T]=C/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function h(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ic(e.vertices,e.indices,e.radius,e.details)}}class yo extends ic{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new yo(e.radius,e.detail)}}class No extends en{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,f=c+1,u=e/a,d=t/c,p=[],g=[],y=[],m=[];for(let h=0;h<f;h++){const E=h*d-o;for(let T=0;T<l;T++){const M=T*u-s;g.push(M,-E,0),y.push(0,0,1),m.push(T/a),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let E=0;E<a;E++){const T=E+l*h,M=E+l*(h+1),C=E+1+l*(h+1),w=E+1+l*h;p.push(T,M,w),p.push(M,C,w)}this.setIndex(p),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(y,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new No(e.width,e.height,e.widthSegments,e.heightSegments)}}class yn extends en{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const f=[],u=new b,d=new b,p=[],g=[],y=[],m=[];for(let h=0;h<=i;h++){const E=[],T=h/i;let M=0;h===0&&o===0?M=.5/t:h===i&&c===Math.PI&&(M=-.5/t);for(let C=0;C<=t;C++){const w=C/t;u.x=-e*Math.cos(r+w*s)*Math.sin(o+T*a),u.y=e*Math.cos(o+T*a),u.z=e*Math.sin(r+w*s)*Math.sin(o+T*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(w+M,1-T),E.push(l++)}f.push(E)}for(let h=0;h<i;h++)for(let E=0;E<t;E++){const T=f[h][E+1],M=f[h][E],C=f[h+1][E],w=f[h+1][E+1];(h!==0||o>0)&&p.push(T,M,w),(h!==i-1||c<Math.PI)&&p.push(M,C,w)}this.setIndex(p),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(y,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class rc extends en{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],c=[],l=[],f=new b,u=new b,d=new b;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){const y=g/r*s,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(y),u.y=(e+t*Math.cos(m))*Math.sin(y),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){const y=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,h=(r+1)*(p-1)+g,E=(r+1)*p+g;o.push(y,m,E),o.push(m,h,E)}this.setIndex(o),this.setAttribute("position",new It(a,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class De extends Zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sd,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wp extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xp extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ya={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class qp{constructor(e,t,i){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){a++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){const u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=l.length;u<d;u+=2){const p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Yp=new qp;class sc{constructor(e){this.manager=e!==void 0?e:Yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}sc.DEFAULT_MATERIAL_NAME="__DEFAULT";const xr=new WeakMap;class Kp extends sc{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=ya.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=xr.get(o);u===void 0&&(u=[],xr.set(o,u)),u.push({onLoad:t,onError:r})}return o}const a=gs("img");function c(){f(),t&&t(this);const u=xr.get(this)||[];for(let d=0;d<u.length;d++){const p=u[d];p.onLoad&&p.onLoad(this)}xr.delete(this),s.manager.itemEnd(e)}function l(u){f(),r&&r(u),ya.remove(`image:${e}`);const d=xr.get(this)||[];for(let p=0;p<d.length;p++){const g=d[p];g.onError&&g.onError(u)}xr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ya.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class jp extends sc{constructor(e){super(e)}load(e,t,i,r){const s=new jt,o=new Kp(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class oc extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Zp extends oc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ma=new gt,hu=new b,pu=new b;class Bd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nc,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;hu.setFromMatrixPosition(e.matrixWorld),t.position.copy(hu),pu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pu),t.updateMatrixWorld(),Ma.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ma,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ma)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const mu=new gt,ts=new b,Sa=new b;class $p extends Bd{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new He(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new b(1,0,0),new b(-1,0,0),new b(0,0,1),new b(0,0,-1),new b(0,1,0),new b(0,-1,0)],this._cubeUps=[new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,0,1),new b(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),ts.setFromMatrixPosition(e.matrixWorld),i.position.copy(ts),Sa.copy(i.position),Sa.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Sa),i.updateMatrixWorld(),r.makeTranslation(-ts.x,-ts.y,-ts.z),mu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mu,i.coordinateSystem,i.reversedDepth)}}class ac extends oc{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new $p}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class zd extends Pd{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Jp extends Bd{constructor(){super(new zd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qp extends oc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Jp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class em extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const gu=new gt;class lc{constructor(e,t,i=0,r=1/0){this.ray=new $l(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Jl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gu),this}intersectObject(e,t=!0,i=[]){return wl(e,this,i,t),i.sort(_u),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)wl(e[r],this,i,t);return i.sort(_u),i}}function _u(n,e){return n.distance-e.distance}function wl(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)wl(s[o],e,t,!0)}}function xu(n,e,t,i){const r=tm(i);switch(t){case vd:return n*e;case Xl:return n*e/r.components*r.byteLength;case ql:return n*e/r.components*r.byteLength;case Md:return n*e*2/r.components*r.byteLength;case Yl:return n*e*2/r.components*r.byteLength;case yd:return n*e*3/r.components*r.byteLength;case On:return n*e*4/r.components*r.byteLength;case Kl:return n*e*4/r.components*r.byteLength;case ao:case lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case co:case uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Za:case Ja:return Math.max(n,16)*Math.max(e,8)/4;case ja:case $a:return Math.max(n,8)*Math.max(e,8)/2;case Qa:case el:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case rl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case sl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ol:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case al:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ll:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case cl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ul:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case dl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case hl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case pl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ml:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case gl:case _l:case xl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case vl:case yl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ml:case Sl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tm(n){switch(n){case Yn:case md:return{byteLength:1,components:1};case ds:case gd:case Ss:return{byteLength:2,components:1};case Vl:case Wl:return{byteLength:2,components:4};case qi:case Gl:case Wn:return{byteLength:4,components:1};case _d:case xd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hl);function kd(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function nm(n){const e=new WeakMap;function t(a,c){const l=a.array,f=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,f),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const f=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,f);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],y=u[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const y=u[p];n.bufferSubData(l,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rm=`#ifdef USE_ALPHAHASH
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
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cm=`#ifdef USE_AOMAP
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
#endif`,um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dm=`#ifdef USE_BATCHING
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
#endif`,fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gm=`#ifdef USE_IRIDESCENCE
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
#endif`,_m=`#ifdef USE_BUMPMAP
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tm=`#define PI 3.141592653589793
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
} // validated`,Am=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rm=`vec3 transformedNormal = objectNormal;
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
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Im="gl_FragColor = linearToOutputTexel( gl_FragColor );",Um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wm=`#ifdef USE_GRADIENTMAP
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
}`,Xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Km=`uniform bool receiveShadow;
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
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e0=`PhysicalMaterial material;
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
#endif`,t0=`struct PhysicalMaterial {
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
}`,n0=`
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f0=`#if defined( USE_POINTS_UV )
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
#endif`,h0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`#ifdef USE_MORPHTARGETS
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
#endif`,v0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H0=`float getShadowMask() {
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
}`,G0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,W0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ig=`uniform sampler2D t2D;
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform samplerCube tCube;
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
}`,cg=`#if DEPTH_PACKING == 3200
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
}`,ug=`#define DISTANCE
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
}`,dg=`#define DISTANCE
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
}`,hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`uniform float scale;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,_g=`uniform vec3 diffuse;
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
}`,xg=`#define LAMBERT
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
}`,vg=`#define LAMBERT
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
}`,Mg=`#define MATCAP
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
}`,Sg=`#define NORMAL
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
}`,Eg=`#define NORMAL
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
}`,bg=`#define PHONG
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
}`,Tg=`#define STANDARD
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
}`,Ag=`#define STANDARD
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
}`,Rg=`#define TOON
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
}`,Cg=`#define TOON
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
}`,Pg=`uniform float size;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Ig=`uniform vec3 color;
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
}`,Ug=`uniform float rotation;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:im,alphahash_pars_fragment:rm,alphamap_fragment:sm,alphamap_pars_fragment:om,alphatest_fragment:am,alphatest_pars_fragment:lm,aomap_fragment:cm,aomap_pars_fragment:um,batching_pars_vertex:dm,batching_vertex:fm,begin_vertex:hm,beginnormal_vertex:pm,bsdfs:mm,iridescence_fragment:gm,bumpmap_pars_fragment:_m,clipping_planes_fragment:xm,clipping_planes_pars_fragment:vm,clipping_planes_pars_vertex:ym,clipping_planes_vertex:Mm,color_fragment:Sm,color_pars_fragment:Em,color_pars_vertex:wm,color_vertex:bm,common:Tm,cube_uv_reflection_fragment:Am,defaultnormal_vertex:Rm,displacementmap_pars_vertex:Cm,displacementmap_vertex:Pm,emissivemap_fragment:Lm,emissivemap_pars_fragment:Dm,colorspace_fragment:Im,colorspace_pars_fragment:Um,envmap_fragment:Nm,envmap_common_pars_fragment:Fm,envmap_pars_fragment:Om,envmap_pars_vertex:Bm,envmap_physical_pars_fragment:jm,envmap_vertex:zm,fog_vertex:km,fog_pars_vertex:Hm,fog_fragment:Gm,fog_pars_fragment:Vm,gradientmap_pars_fragment:Wm,lightmap_pars_fragment:Xm,lights_lambert_fragment:qm,lights_lambert_pars_fragment:Ym,lights_pars_begin:Km,lights_toon_fragment:Zm,lights_toon_pars_fragment:$m,lights_phong_fragment:Jm,lights_phong_pars_fragment:Qm,lights_physical_fragment:e0,lights_physical_pars_fragment:t0,lights_fragment_begin:n0,lights_fragment_maps:i0,lights_fragment_end:r0,logdepthbuf_fragment:s0,logdepthbuf_pars_fragment:o0,logdepthbuf_pars_vertex:a0,logdepthbuf_vertex:l0,map_fragment:c0,map_pars_fragment:u0,map_particle_fragment:d0,map_particle_pars_fragment:f0,metalnessmap_fragment:h0,metalnessmap_pars_fragment:p0,morphinstance_vertex:m0,morphcolor_vertex:g0,morphnormal_vertex:_0,morphtarget_pars_vertex:x0,morphtarget_vertex:v0,normal_fragment_begin:y0,normal_fragment_maps:M0,normal_pars_fragment:S0,normal_pars_vertex:E0,normal_vertex:w0,normalmap_pars_fragment:b0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:A0,clearcoat_pars_fragment:R0,iridescence_pars_fragment:C0,opaque_fragment:P0,packing:L0,premultiplied_alpha_fragment:D0,project_vertex:I0,dithering_fragment:U0,dithering_pars_fragment:N0,roughnessmap_fragment:F0,roughnessmap_pars_fragment:O0,shadowmap_pars_fragment:B0,shadowmap_pars_vertex:z0,shadowmap_vertex:k0,shadowmask_pars_fragment:H0,skinbase_vertex:G0,skinning_pars_vertex:V0,skinning_vertex:W0,skinnormal_vertex:X0,specularmap_fragment:q0,specularmap_pars_fragment:Y0,tonemapping_fragment:K0,tonemapping_pars_fragment:j0,transmission_fragment:Z0,transmission_pars_fragment:$0,uv_pars_fragment:J0,uv_pars_vertex:Q0,uv_vertex:eg,worldpos_vertex:tg,background_vert:ng,background_frag:ig,backgroundCube_vert:rg,backgroundCube_frag:sg,cube_vert:og,cube_frag:ag,depth_vert:lg,depth_frag:cg,distanceRGBA_vert:ug,distanceRGBA_frag:dg,equirect_vert:fg,equirect_frag:hg,linedashed_vert:pg,linedashed_frag:mg,meshbasic_vert:gg,meshbasic_frag:_g,meshlambert_vert:xg,meshlambert_frag:vg,meshmatcap_vert:yg,meshmatcap_frag:Mg,meshnormal_vert:Sg,meshnormal_frag:Eg,meshphong_vert:wg,meshphong_frag:bg,meshphysical_vert:Tg,meshphysical_frag:Ag,meshtoon_vert:Rg,meshtoon_frag:Cg,points_vert:Pg,points_frag:Lg,shadow_vert:Dg,shadow_frag:Ig,sprite_vert:Ug,sprite_frag:Ng},de={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Gn={basic:{uniforms:rn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:rn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new nt(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:rn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:rn([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:rn([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new nt(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:rn([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:rn([de.points,de.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:rn([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:rn([de.common,de.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:rn([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:rn([de.sprite,de.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:rn([de.common,de.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:rn([de.lights,de.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Gn.physical={uniforms:rn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const Js={r:0,b:0,g:0},Fi=new cn,Fg=new gt;function Og(n,e,t,i,r,s,o){const a=new nt(0);let c=s===!0?0:1,l,f,u=null,d=0,p=null;function g(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?t:e).get(M)),M}function y(T){let M=!1;const C=g(T);C===null?h(a,c):C&&C.isColor&&(h(C,1),M=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,M){const C=g(M);C&&(C.isCubeTexture||C.mapping===Do)?(f===void 0&&(f=new ce(new Je(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:Ir(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Fi.copy(M.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),f.material.uniforms.envMap.value=C,f.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(Fi)),f.material.toneMapped=at.getTransfer(C.colorSpace)!==yt,(u!==C||d!==C.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,u=C,d=C.version,p=n.toneMapping),f.layers.enableAll(),T.unshift(f,f.geometry,f.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new ce(new No(2,2),new Ri({name:"BackgroundMaterial",uniforms:Ir(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=at.getTransfer(C.colorSpace)!==yt,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=C,d=C.version,p=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function h(T,M){T.getRGB(Js,Cd(n)),i.buffers.color.setClear(Js.r,Js.g,Js.b,M,o)}function E(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),c=M,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,h(a,c)},render:y,addToRenderList:m,dispose:E}}function Bg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(_,D,F,H,X){let K=!1;const N=u(H,F,D);s!==N&&(s=N,l(s.object)),K=p(_,H,F,X),K&&g(_,H,F,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,M(_,D,F,H),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function f(_){return n.deleteVertexArray(_)}function u(_,D,F){const H=F.wireframe===!0;let X=i[_.id];X===void 0&&(X={},i[_.id]=X);let K=X[D.id];K===void 0&&(K={},X[D.id]=K);let N=K[H];return N===void 0&&(N=d(c()),K[H]=N),N}function d(_){const D=[],F=[],H=[];for(let X=0;X<t;X++)D[X]=0,F[X]=0,H[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:H,object:_,attributes:{},index:null}}function p(_,D,F,H){const X=s.attributes,K=D.attributes;let N=0;const W=F.getAttributes();for(const O in W)if(W[O].location>=0){const pe=X[O];let be=K[O];if(be===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(be=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(be=_.instanceColor)),pe===void 0||pe.attribute!==be||be&&pe.data!==be.data)return!0;N++}return s.attributesNum!==N||s.index!==H}function g(_,D,F,H){const X={},K=D.attributes;let N=0;const W=F.getAttributes();for(const O in W)if(W[O].location>=0){let pe=K[O];pe===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(pe=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(pe=_.instanceColor));const be={};be.attribute=pe,pe&&pe.data&&(be.data=pe.data),X[O]=be,N++}s.attributes=X,s.attributesNum=N,s.index=H}function y(){const _=s.newAttributes;for(let D=0,F=_.length;D<F;D++)_[D]=0}function m(_){h(_,0)}function h(_,D){const F=s.newAttributes,H=s.enabledAttributes,X=s.attributeDivisors;F[_]=1,H[_]===0&&(n.enableVertexAttribArray(_),H[_]=1),X[_]!==D&&(n.vertexAttribDivisor(_,D),X[_]=D)}function E(){const _=s.newAttributes,D=s.enabledAttributes;for(let F=0,H=D.length;F<H;F++)D[F]!==_[F]&&(n.disableVertexAttribArray(F),D[F]=0)}function T(_,D,F,H,X,K,N){N===!0?n.vertexAttribIPointer(_,D,F,X,K):n.vertexAttribPointer(_,D,F,H,X,K)}function M(_,D,F,H){y();const X=H.attributes,K=F.getAttributes(),N=D.defaultAttributeValues;for(const W in K){const O=K[W];if(O.location>=0){let ae=X[W];if(ae===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(ae=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(ae=_.instanceColor)),ae!==void 0){const pe=ae.normalized,be=ae.itemSize,Xe=e.get(ae);if(Xe===void 0)continue;const $e=Xe.buffer,_t=Xe.type,it=Xe.bytesPerElement,Z=_t===n.INT||_t===n.UNSIGNED_INT||ae.gpuType===Gl;if(ae.isInterleavedBufferAttribute){const ee=ae.data,$=ee.stride,ve=ae.offset;if(ee.isInstancedInterleavedBuffer){for(let ye=0;ye<O.locationSize;ye++)h(O.location+ye,ee.meshPerAttribute);_.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ye=0;ye<O.locationSize;ye++)m(O.location+ye);n.bindBuffer(n.ARRAY_BUFFER,$e);for(let ye=0;ye<O.locationSize;ye++)T(O.location+ye,be/O.locationSize,_t,pe,$*it,(ve+be/O.locationSize*ye)*it,Z)}else{if(ae.isInstancedBufferAttribute){for(let ee=0;ee<O.locationSize;ee++)h(O.location+ee,ae.meshPerAttribute);_.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ee=0;ee<O.locationSize;ee++)m(O.location+ee);n.bindBuffer(n.ARRAY_BUFFER,$e);for(let ee=0;ee<O.locationSize;ee++)T(O.location+ee,be/O.locationSize,_t,pe,be*it,be/O.locationSize*ee*it,Z)}}else if(N!==void 0){const pe=N[W];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(O.location,pe);break;case 3:n.vertexAttrib3fv(O.location,pe);break;case 4:n.vertexAttrib4fv(O.location,pe);break;default:n.vertexAttrib1fv(O.location,pe)}}}}E()}function C(){P();for(const _ in i){const D=i[_];for(const F in D){const H=D[F];for(const X in H)f(H[X].object),delete H[X];delete D[F]}delete i[_]}}function w(_){if(i[_.id]===void 0)return;const D=i[_.id];for(const F in D){const H=D[F];for(const X in H)f(H[X].object),delete H[X];delete D[F]}delete i[_.id]}function A(_){for(const D in i){const F=i[D];if(F[_.id]===void 0)continue;const H=F[_.id];for(const X in H)f(H[X].object),delete H[X];delete F[_.id]}}function P(){v(),o=!0,s!==r&&(s=r,l(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:v,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:m,disableUnusedAttributes:E}}function zg(n,e,t){let i;function r(l){i=l}function s(l,f){n.drawArrays(i,l,f),t.update(f,i,1)}function o(l,f,u){u!==0&&(n.drawArraysInstanced(i,l,f,u),t.update(f,i,u))}function a(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,u);let p=0;for(let g=0;g<u;g++)p+=f[g];t.update(p,i,1)}function c(l,f,u,d){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],f[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,f,0,d,0,u);let g=0;for(let y=0;y<u;y++)g+=f[y]*d[y];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function kg(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==On&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const P=A===Ss&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Yn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Wn&&!P)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:E,maxVaryings:T,maxFragmentUniforms:M,vertexTextures:C,maxSamples:w}}function Hg(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Bi,a=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||r;return r=d,i=u.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,h=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?f(null):l();else{const E=s?0:i,T=E*4;let M=h.clippingState||null;c.value=M,M=f(g,d,T,p);for(let C=0;C!==T;++C)M[C]=t[C];h.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,d,p,g){const y=u!==null?u.length:0;let m=null;if(y!==0){if(m=c.value,g!==!0||m===null){const h=p+y*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<h)&&(m=new Float32Array(h));for(let T=0,M=p;T!==y;++T,M+=4)o.copy(u[T]).applyMatrix4(E,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Gg(n){let e=new WeakMap;function t(o,a){return a===Xa?o.mapping=Pr:a===qa&&(o.mapping=Lr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Xa||a===qa)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Up(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Mr=4,vu=[.125,.215,.35,.446,.526,.582],Gi=20,Ea=new zd,yu=new nt;let wa=null,ba=0,Ta=0,Aa=!1;const zi=(1+Math.sqrt(5))/2,vr=1/zi,Mu=[new b(-zi,vr,0),new b(zi,vr,0),new b(-vr,0,zi),new b(vr,0,zi),new b(0,zi,-vr),new b(0,zi,vr),new b(-1,1,-1),new b(1,1,-1),new b(-1,1,1),new b(1,1,1)],Vg=new b;class Su{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=Vg}=s;wa=this._renderer.getRenderTarget(),ba=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),Aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wa,ba,Ta),this._renderer.xr.enabled=Aa,e.scissorTest=!1,Qs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Pr||e.mapping===Lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wa=this._renderer.getRenderTarget(),ba=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),Aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:Ss,format:On,colorSpace:Dr,depthBuffer:!1},r=Eu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eu(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wg(s)),this._blurMaterial=Xg(s,e,t)}return r}_compileMaterial(e){const t=new ce(this._lodPlanes[0],e);this._renderer.compile(t,Ea)}_sceneToCubeUV(e,t,i,r,s){const c=new gn(90,1,t,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(yu),u.toneMapping=bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const y=new Ql({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),m=new ce(new Je,y);let h=!1;const E=e.background;E?E.isColor&&(y.color.copy(E),e.background=null,h=!0):(y.color.copy(yu),h=!0);for(let T=0;T<6;T++){const M=T%3;M===0?(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+f[T],s.y,s.z)):M===1?(c.up.set(0,0,l[T]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+f[T],s.z)):(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+f[T]));const C=this._cubeSize;Qs(r,M*C,T>2?C:0,C,C),u.setRenderTarget(r),h&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=E}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Pr||e.mapping===Lr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wu());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;Qs(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Ea)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Mu[(r-s-1)%Mu.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new ce(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Gi-1),y=s/g,m=isFinite(s)?1+Math.floor(f*y):Gi;m>Gi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gi}`);const h=[];let E=0;for(let A=0;A<Gi;++A){const P=A/y,v=Math.exp(-P*P/2);h.push(v),A===0?E+=v:A<m&&(E+=2*v)}for(let A=0;A<h.length;A++)h[A]=h[A]/E;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-i;const M=this._sizeLods[r],C=3*M*(r>T-Mr?r-T+Mr:0),w=4*(this._cubeSize-M);Qs(t,C,w,3*M,2*M),c.setRenderTarget(t),c.render(u,Ea)}}function Wg(n){const e=[],t=[],i=[];let r=n;const s=n-Mr+1+vu.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Mr?c=vu[o-n+Mr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),f=-l,u=1+l,d=[f,f,u,f,u,u,f,f,u,u,f,u],p=6,g=6,y=3,m=2,h=1,E=new Float32Array(y*g*p),T=new Float32Array(m*g*p),M=new Float32Array(h*g*p);for(let w=0;w<p;w++){const A=w%3*2/3-1,P=w>2?0:-1,v=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];E.set(v,y*g*w),T.set(d,m*g*w);const _=[w,w,w,w,w,w];M.set(_,h*g*w)}const C=new en;C.setAttribute("position",new vn(E,y)),C.setAttribute("uv",new vn(T,m)),C.setAttribute("faceIndex",new vn(M,h)),e.push(C),r>Mr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Eu(n,e,t){const i=new Yi(n,e,t);return i.texture.mapping=Do,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qs(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Xg(n,e,t){const i=new Float32Array(Gi),r=new b(0,1,0);return new Ri({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:cc(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function wu(){return new Ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cc(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function bu(){return new Ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function cc(){return`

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
	`}function qg(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Xa||c===qa,f=c===Pr||c===Lr;if(l||f){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Su(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return l&&p&&p.height>0||f&&p&&r(p)?(t===null&&(t=new Su(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Yg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&_s("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Kg(n,e,t,i){const r={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function l(u){const d=[],p=u.index,g=u.attributes.position;let y=0;if(p!==null){const E=p.array;y=p.version;for(let T=0,M=E.length;T<M;T+=3){const C=E[T+0],w=E[T+1],A=E[T+2];d.push(C,w,w,A,A,C)}}else if(g!==void 0){const E=g.array;y=g.version;for(let T=0,M=E.length/3-1;T<M;T+=3){const C=T+0,w=T+1,A=T+2;d.push(C,w,w,A,A,C)}}else return;const m=new(wd(d)?Rd:Ad)(d,1);m.version=y;const h=s.get(u);h&&e.remove(h),s.set(u,m)}function f(u){const d=s.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function jg(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function l(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,d*o,g),t.update(p,i,g))}function f(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,i,1)}function u(d,p,g,y){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)l(d[h]/o,p[h],y[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,y,0,g);let h=0;for(let E=0;E<g;E++)h+=p[E]*y[E];t.update(h,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function Zg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function $g(n,e,t){const i=new WeakMap,r=new Mt;function s(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let _=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",_)};var p=_;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],T=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),y===!0&&(M=2),m===!0&&(M=3);let C=a.attributes.position.count*M,w=1;C>e.maxTextureSize&&(w=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const A=new Float32Array(C*w*4*u),P=new bd(A,C,w,u);P.type=Wn,P.needsUpdate=!0;const v=M*4;for(let D=0;D<u;D++){const F=h[D],H=E[D],X=T[D],K=C*w*4*D;for(let N=0;N<F.count;N++){const W=N*v;g===!0&&(r.fromBufferAttribute(F,N),A[K+W+0]=r.x,A[K+W+1]=r.y,A[K+W+2]=r.z,A[K+W+3]=0),y===!0&&(r.fromBufferAttribute(H,N),A[K+W+4]=r.x,A[K+W+5]=r.y,A[K+W+6]=r.z,A[K+W+7]=0),m===!0&&(r.fromBufferAttribute(X,N),A[K+W+8]=r.x,A[K+W+9]=r.y,A[K+W+10]=r.z,A[K+W+11]=X.itemSize===4?r.w:1)}}d={count:u,texture:P,size:new He(C,w)},i.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const y=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",y),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Jg(n,e,t,i){let r=new WeakMap;function s(c){const l=i.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const Hd=new jt,Tu=new Fd(1,1),Gd=new bd,Vd=new _p,Wd=new Ld,Au=[],Ru=[],Cu=new Float32Array(16),Pu=new Float32Array(9),Lu=new Float32Array(4);function Vr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Au[r];if(s===void 0&&(s=new Float32Array(r),Au[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fo(n,e){let t=Ru[e];t===void 0&&(t=new Int32Array(e),Ru[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Qg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function e_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function t_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function n_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function i_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;Lu.set(i),n.uniformMatrix2fv(this.addr,!1,Lu),Wt(t,i)}}function r_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;Pu.set(i),n.uniformMatrix3fv(this.addr,!1,Pu),Wt(t,i)}}function s_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;Cu.set(i),n.uniformMatrix4fv(this.addr,!1,Cu),Wt(t,i)}}function o_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function a_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function l_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function c_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function u_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function d_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function f_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function h_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function p_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Tu.compareFunction=Ed,s=Tu):s=Hd,t.setTexture2D(e||s,r)}function m_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Vd,r)}function g_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Wd,r)}function __(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Gd,r)}function x_(n){switch(n){case 5126:return Qg;case 35664:return e_;case 35665:return t_;case 35666:return n_;case 35674:return i_;case 35675:return r_;case 35676:return s_;case 5124:case 35670:return o_;case 35667:case 35671:return a_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return u_;case 36294:return d_;case 36295:return f_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return __}}function v_(n,e){n.uniform1fv(this.addr,e)}function y_(n,e){const t=Vr(e,this.size,2);n.uniform2fv(this.addr,t)}function M_(n,e){const t=Vr(e,this.size,3);n.uniform3fv(this.addr,t)}function S_(n,e){const t=Vr(e,this.size,4);n.uniform4fv(this.addr,t)}function E_(n,e){const t=Vr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function w_(n,e){const t=Vr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function b_(n,e){const t=Vr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function T_(n,e){n.uniform1iv(this.addr,e)}function A_(n,e){n.uniform2iv(this.addr,e)}function R_(n,e){n.uniform3iv(this.addr,e)}function C_(n,e){n.uniform4iv(this.addr,e)}function P_(n,e){n.uniform1uiv(this.addr,e)}function L_(n,e){n.uniform2uiv(this.addr,e)}function D_(n,e){n.uniform3uiv(this.addr,e)}function I_(n,e){n.uniform4uiv(this.addr,e)}function U_(n,e,t){const i=this.cache,r=e.length,s=Fo(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Hd,s[o])}function N_(n,e,t){const i=this.cache,r=e.length,s=Fo(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Vd,s[o])}function F_(n,e,t){const i=this.cache,r=e.length,s=Fo(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Wd,s[o])}function O_(n,e,t){const i=this.cache,r=e.length,s=Fo(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Gd,s[o])}function B_(n){switch(n){case 5126:return v_;case 35664:return y_;case 35665:return M_;case 35666:return S_;case 35674:return E_;case 35675:return w_;case 35676:return b_;case 5124:case 35670:return T_;case 35667:case 35671:return A_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return P_;case 36294:return L_;case 36295:return D_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}class z_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=x_(t.type)}}class k_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B_(t.type)}}class H_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Ra=/(\w+)(\])?(\[|\.)?/g;function Du(n,e){n.seq.push(e),n.map[e.id]=e}function G_(n,e,t){const i=n.name,r=i.length;for(Ra.lastIndex=0;;){const s=Ra.exec(i),o=Ra.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Du(t,l===void 0?new z_(a,n,e):new k_(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new H_(a),Du(t,u)),t=u}}}class fo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);G_(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Iu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const V_=37297;let W_=0;function X_(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Uu=new Ye;function q_(n){at._getMatrix(Uu,at.workingColorSpace,n);const e=`mat3( ${Uu.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case mo:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Nu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+X_(n.getShaderSource(e),a)}else return s}function Y_(n,e){const t=q_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function K_(n,e){let t;switch(e){case Ph:t="Linear";break;case Lh:t="Reinhard";break;case Dh:t="Cineon";break;case Ih:t="ACESFilmic";break;case Nh:t="AgX";break;case Fh:t="Neutral";break;case Uh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const eo=new b;function j_(){at.getLuminanceCoefficients(eo);const n=eo.x.toFixed(4),e=eo.y.toFixed(4),t=eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(is).join(`
`)}function $_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function J_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function is(n){return n!==""}function Fu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ou(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(n){return n.replace(Q_,tx)}const ex=new Map;function tx(n,e){let t=je[e];if(t===void 0){const i=ex.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return bl(t)}const nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(n){return n.replace(nx,ix)}function ix(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function zu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function rx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===fd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ch?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ii&&(e="SHADOWMAP_TYPE_VSM"),e}function sx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Pr:case Lr:e="ENVMAP_TYPE_CUBE";break;case Do:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ox(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Lr&&(e="ENVMAP_MODE_REFRACTION"),e}function ax(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case hd:e="ENVMAP_BLENDING_MULTIPLY";break;case Rh:e="ENVMAP_BLENDING_MIX";break;case Ch:e="ENVMAP_BLENDING_ADD";break}return e}function lx(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function cx(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=rx(t),l=sx(t),f=ox(t),u=ax(t),d=lx(t),p=Z_(t),g=$_(s),y=r.createProgram();let m,h,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(is).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(is).join(`
`),h.length>0&&(h+=`
`)):(m=[zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(is).join(`
`),h=[zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?je.tonemapping_pars_fragment:"",t.toneMapping!==bi?K_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Y_("linearToOutputTexel",t.outputColorSpace),j_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(is).join(`
`)),o=bl(o),o=Fu(o,t),o=Ou(o,t),a=bl(a),a=Fu(a,t),a=Ou(a,t),o=Bu(o),a=Bu(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const T=E+m+o,M=E+h+a,C=Iu(r,r.VERTEX_SHADER,T),w=Iu(r,r.FRAGMENT_SHADER,M);r.attachShader(y,C),r.attachShader(y,w),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function A(D){if(n.debug.checkShaderErrors){const F=r.getProgramInfoLog(y)||"",H=r.getShaderInfoLog(C)||"",X=r.getShaderInfoLog(w)||"",K=F.trim(),N=H.trim(),W=X.trim();let O=!0,ae=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,C,w);else{const pe=Nu(r,C,"vertex"),be=Nu(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+K+`
`+pe+`
`+be)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(N===""||W==="")&&(ae=!1);ae&&(D.diagnostics={runnable:O,programLog:K,vertexShader:{log:N,prefix:m},fragmentShader:{log:W,prefix:h}})}r.deleteShader(C),r.deleteShader(w),P=new fo(r,y),v=J_(r,y)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(y,V_)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=W_++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=w,this}let ux=0;class dx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new fx(e),t.set(e,i)),i}}class fx{constructor(e){this.id=ux++,this.code=e,this.usedTimes=0}}function hx(n,e,t,i,r,s,o){const a=new Jl,c=new dx,l=new Set,f=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,_,D,F,H){const X=F.fog,K=H.geometry,N=v.isMeshStandardMaterial?F.environment:null,W=(v.isMeshStandardMaterial?t:e).get(v.envMap||N),O=W&&W.mapping===Do?W.image.height:null,ae=g[v.type];v.precision!==null&&(p=r.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));const pe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,be=pe!==void 0?pe.length:0;let Xe=0;K.morphAttributes.position!==void 0&&(Xe=1),K.morphAttributes.normal!==void 0&&(Xe=2),K.morphAttributes.color!==void 0&&(Xe=3);let $e,_t,it,Z;if(ae){const ct=Gn[ae];$e=ct.vertexShader,_t=ct.fragmentShader}else $e=v.vertexShader,_t=v.fragmentShader,c.update(v),it=c.getVertexShaderID(v),Z=c.getFragmentShaderID(v);const ee=n.getRenderTarget(),$=n.state.buffers.depth.getReversed(),ve=H.isInstancedMesh===!0,ye=H.isBatchedMesh===!0,Ge=!!v.map,Xt=!!v.matcap,I=!!W,At=!!v.aoMap,Ve=!!v.lightMap,Ne=!!v.bumpMap,Ee=!!v.normalMap,Rt=!!v.displacementMap,we=!!v.emissiveMap,Ke=!!v.metalnessMap,qt=!!v.roughnessMap,Bt=v.anisotropy>0,R=v.clearcoat>0,x=v.dispersion>0,k=v.iridescence>0,j=v.sheen>0,te=v.transmission>0,q=Bt&&!!v.anisotropyMap,Ce=R&&!!v.clearcoatMap,oe=R&&!!v.clearcoatNormalMap,Te=R&&!!v.clearcoatRoughnessMap,Ae=k&&!!v.iridescenceMap,re=k&&!!v.iridescenceThicknessMap,me=j&&!!v.sheenColorMap,Ue=j&&!!v.sheenRoughnessMap,Re=!!v.specularMap,fe=!!v.specularColorMap,qe=!!v.specularIntensityMap,U=te&&!!v.transmissionMap,se=te&&!!v.thicknessMap,le=!!v.gradientMap,xe=!!v.alphaMap,ne=v.alphaTest>0,J=!!v.alphaHash,Se=!!v.extensions;let ze=bi;v.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ze=n.toneMapping);const Et={shaderID:ae,shaderType:v.type,shaderName:v.name,vertexShader:$e,fragmentShader:_t,defines:v.defines,customVertexShaderID:it,customFragmentShaderID:Z,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:ye,batchingColor:ye&&H._colorsTexture!==null,instancing:ve,instancingColor:ve&&H.instanceColor!==null,instancingMorph:ve&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Dr,alphaToCoverage:!!v.alphaToCoverage,map:Ge,matcap:Xt,envMap:I,envMapMode:I&&W.mapping,envMapCubeUVHeight:O,aoMap:At,lightMap:Ve,bumpMap:Ne,normalMap:Ee,displacementMap:d&&Rt,emissiveMap:we,normalMapObjectSpace:Ee&&v.normalMapType===kh,normalMapTangentSpace:Ee&&v.normalMapType===Sd,metalnessMap:Ke,roughnessMap:qt,anisotropy:Bt,anisotropyMap:q,clearcoat:R,clearcoatMap:Ce,clearcoatNormalMap:oe,clearcoatRoughnessMap:Te,dispersion:x,iridescence:k,iridescenceMap:Ae,iridescenceThicknessMap:re,sheen:j,sheenColorMap:me,sheenRoughnessMap:Ue,specularMap:Re,specularColorMap:fe,specularIntensityMap:qe,transmission:te,transmissionMap:U,thicknessMap:se,gradientMap:le,opaque:v.transparent===!1&&v.blending===br&&v.alphaToCoverage===!1,alphaMap:xe,alphaTest:ne,alphaHash:J,combine:v.combine,mapUv:Ge&&y(v.map.channel),aoMapUv:At&&y(v.aoMap.channel),lightMapUv:Ve&&y(v.lightMap.channel),bumpMapUv:Ne&&y(v.bumpMap.channel),normalMapUv:Ee&&y(v.normalMap.channel),displacementMapUv:Rt&&y(v.displacementMap.channel),emissiveMapUv:we&&y(v.emissiveMap.channel),metalnessMapUv:Ke&&y(v.metalnessMap.channel),roughnessMapUv:qt&&y(v.roughnessMap.channel),anisotropyMapUv:q&&y(v.anisotropyMap.channel),clearcoatMapUv:Ce&&y(v.clearcoatMap.channel),clearcoatNormalMapUv:oe&&y(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&y(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&y(v.iridescenceMap.channel),iridescenceThicknessMapUv:re&&y(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&y(v.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&y(v.sheenRoughnessMap.channel),specularMapUv:Re&&y(v.specularMap.channel),specularColorMapUv:fe&&y(v.specularColorMap.channel),specularIntensityMapUv:qe&&y(v.specularIntensityMap.channel),transmissionMapUv:U&&y(v.transmissionMap.channel),thicknessMapUv:se&&y(v.thicknessMap.channel),alphaMapUv:xe&&y(v.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ee||Bt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!K.attributes.uv&&(Ge||xe),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:$,skinning:H.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Xe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ze,decodeVideoTexture:Ge&&v.map.isVideoTexture===!0&&at.getTransfer(v.map.colorSpace)===yt,decodeVideoTextureEmissive:we&&v.emissiveMap.isVideoTexture===!0&&at.getTransfer(v.emissiveMap.colorSpace)===yt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===si,flipSided:v.side===un,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Se&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&v.extensions.multiDraw===!0||ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function h(v){const _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(const D in v.defines)_.push(D),_.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(E(_,v),T(_,v),_.push(n.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function E(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function T(v,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),v.push(a.mask)}function M(v){const _=g[v.type];let D;if(_){const F=Gn[_];D=Pp.clone(F.uniforms)}else D=v.uniforms;return D}function C(v,_){let D;for(let F=0,H=f.length;F<H;F++){const X=f[F];if(X.cacheKey===_){D=X,++D.usedTimes;break}}return D===void 0&&(D=new cx(n,_,v,s),f.push(D)),D}function w(v){if(--v.usedTimes===0){const _=f.indexOf(v);f[_]=f[f.length-1],f.pop(),v.destroy()}}function A(v){c.remove(v)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:M,acquireProgram:C,releaseProgram:w,releaseShaderCache:A,programs:f,dispose:P}}function px(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function mx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ku(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Hu(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,d,p,g,y,m){let h=n[e];return h===void 0?(h={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},n[e]=h):(h.id=u.id,h.object=u,h.geometry=d,h.material=p,h.groupOrder=g,h.renderOrder=u.renderOrder,h.z=y,h.group=m),e++,h}function a(u,d,p,g,y,m){const h=o(u,d,p,g,y,m);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):t.push(h)}function c(u,d,p,g,y,m){const h=o(u,d,p,g,y,m);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function l(u,d){t.length>1&&t.sort(u||mx),i.length>1&&i.sort(d||ku),r.length>1&&r.sort(d||ku)}function f(){for(let u=e,d=n.length;u<d;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:f,sort:l}}function gx(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Hu,n.set(i,[o])):r>=s.length?(o=new Hu,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function _x(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new b,color:new nt};break;case"SpotLight":t={position:new b,direction:new b,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new b,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new b,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new b,halfWidth:new b,halfHeight:new b};break}return n[e.id]=t,t}}}function xx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let vx=0;function yx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Mx(n){const e=new _x,t=xx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new b);const r=new b,s=new gt,o=new gt;function a(l){let f=0,u=0,d=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let p=0,g=0,y=0,m=0,h=0,E=0,T=0,M=0,C=0,w=0,A=0;l.sort(yx);for(let v=0,_=l.length;v<_;v++){const D=l[v],F=D.color,H=D.intensity,X=D.distance,K=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=F.r*H,u+=F.g*H,d+=F.b*H;else if(D.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(D.sh.coefficients[N],H);A++}else if(D.isDirectionalLight){const N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,O=t.get(D);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,i.directionalShadow[p]=O,i.directionalShadowMap[p]=K,i.directionalShadowMatrix[p]=D.shadow.matrix,E++}i.directional[p]=N,p++}else if(D.isSpotLight){const N=e.get(D);N.position.setFromMatrixPosition(D.matrixWorld),N.color.copy(F).multiplyScalar(H),N.distance=X,N.coneCos=Math.cos(D.angle),N.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),N.decay=D.decay,i.spot[y]=N;const W=D.shadow;if(D.map&&(i.spotLightMap[C]=D.map,C++,W.updateMatrices(D),D.castShadow&&w++),i.spotLightMatrix[y]=W.matrix,D.castShadow){const O=t.get(D);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,i.spotShadow[y]=O,i.spotShadowMap[y]=K,M++}y++}else if(D.isRectAreaLight){const N=e.get(D);N.color.copy(F).multiplyScalar(H),N.halfWidth.set(D.width*.5,0,0),N.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=N,m++}else if(D.isPointLight){const N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),N.distance=D.distance,N.decay=D.decay,D.castShadow){const W=D.shadow,O=t.get(D);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,O.shadowCameraNear=W.camera.near,O.shadowCameraFar=W.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=D.shadow.matrix,T++}i.point[g]=N,g++}else if(D.isHemisphereLight){const N=e.get(D);N.skyColor.copy(D.color).multiplyScalar(H),N.groundColor.copy(D.groundColor).multiplyScalar(H),i.hemi[h]=N,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==m||P.hemiLength!==h||P.numDirectionalShadows!==E||P.numPointShadows!==T||P.numSpotShadows!==M||P.numSpotMaps!==C||P.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=M+C-w,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,P.directionalLength=p,P.pointLength=g,P.spotLength=y,P.rectAreaLength=m,P.hemiLength=h,P.numDirectionalShadows=E,P.numPointShadows=T,P.numSpotShadows=M,P.numSpotMaps=C,P.numLightProbes=A,i.version=vx++)}function c(l,f){let u=0,d=0,p=0,g=0,y=0;const m=f.matrixWorldInverse;for(let h=0,E=l.length;h<E;h++){const T=l[h];if(T.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),u++}else if(T.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),p++}else if(T.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),o.identity(),s.copy(T.matrixWorld),s.premultiply(m),o.extractRotation(s),M.halfWidth.set(T.width*.5,0,0),M.halfHeight.set(0,T.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){const M=i.point[d];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){const M=i.hemi[y];M.direction.setFromMatrixPosition(T.matrixWorld),M.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:i}}function Gu(n){const e=new Mx(n),t=[],i=[];function r(f){l.camera=f,t.length=0,i.length=0}function s(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Sx(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Gu(n),e.set(r,[a])):s>=o.length?(a=new Gu(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Ex=`void main() {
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
}`;function bx(n,e,t){let i=new nc;const r=new He,s=new He,o=new Mt,a=new Wp({depthPacking:zh}),c=new Xp,l={},f=t.maxTextureSize,u={[Ai]:un,[un]:Ai,[si]:si},d=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:Ex,fragmentShader:wx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new en;g.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new ce(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fd;let h=this.type;this.render=function(w,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const v=n.getRenderTarget(),_=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),F=n.state;F.setBlending(wi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const H=h!==ii&&this.type===ii,X=h===ii&&this.type!==ii;for(let K=0,N=w.length;K<N;K++){const W=w[K],O=W.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);const ae=O.getFrameExtents();if(r.multiply(ae),s.copy(O.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/ae.x),r.x=s.x*ae.x,O.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/ae.y),r.y=s.y*ae.y,O.mapSize.y=s.y)),O.map===null||H===!0||X===!0){const be=this.type!==ii?{minFilter:xn,magFilter:xn}:{};O.map!==null&&O.map.dispose(),O.map=new Yi(r.x,r.y,be),O.map.texture.name=W.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();const pe=O.getViewportCount();for(let be=0;be<pe;be++){const Xe=O.getViewport(be);o.set(s.x*Xe.x,s.y*Xe.y,s.x*Xe.z,s.y*Xe.w),F.viewport(o),O.updateMatrices(W,be),i=O.getFrustum(),M(A,P,O.camera,W,this.type)}O.isPointLightShadow!==!0&&this.type===ii&&E(O,P),O.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(v,_,D)};function E(w,A){const P=e.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Yi(r.x,r.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,P,d,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,P,p,y,null)}function T(w,A,P,v){let _=null;const D=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)_=D;else if(_=P.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const F=_.uuid,H=A.uuid;let X=l[F];X===void 0&&(X={},l[F]=X);let K=X[H];K===void 0&&(K=_.clone(),X[H]=K,A.addEventListener("dispose",C)),_=K}if(_.visible=A.visible,_.wireframe=A.wireframe,v===ii?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:u[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const F=n.properties.get(_);F.light=P}return _}function M(w,A,P,v,_){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===ii)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const H=e.update(w),X=w.material;if(Array.isArray(X)){const K=H.groups;for(let N=0,W=K.length;N<W;N++){const O=K[N],ae=X[O.materialIndex];if(ae&&ae.visible){const pe=T(w,ae,v,_);w.onBeforeShadow(n,w,A,P,H,pe,O),n.renderBufferDirect(P,null,H,pe,w,O),w.onAfterShadow(n,w,A,P,H,pe,O)}}}else if(X.visible){const K=T(w,X,v,_);w.onBeforeShadow(n,w,A,P,H,K,null),n.renderBufferDirect(P,null,H,K,w,null),w.onAfterShadow(n,w,A,P,H,K,null)}}const F=w.children;for(let H=0,X=F.length;H<X;H++)M(F[H],A,P,v,_)}function C(w){w.target.removeEventListener("dispose",C);for(const P in l){const v=l[P],_=w.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}const Tx={[Ba]:za,[ka]:Va,[Ha]:Wa,[Cr]:Ga,[za]:Ba,[Va]:ka,[Wa]:Ha,[Ga]:Cr};function Ax(n,e){function t(){let U=!1;const se=new Mt;let le=null;const xe=new Mt(0,0,0,0);return{setMask:function(ne){le!==ne&&!U&&(n.colorMask(ne,ne,ne,ne),le=ne)},setLocked:function(ne){U=ne},setClear:function(ne,J,Se,ze,Et){Et===!0&&(ne*=ze,J*=ze,Se*=ze),se.set(ne,J,Se,ze),xe.equals(se)===!1&&(n.clearColor(ne,J,Se,ze),xe.copy(se))},reset:function(){U=!1,le=null,xe.set(-1,0,0,0)}}}function i(){let U=!1,se=!1,le=null,xe=null,ne=null;return{setReversed:function(J){if(se!==J){const Se=e.get("EXT_clip_control");J?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),se=J;const ze=ne;ne=null,this.setClear(ze)}},getReversed:function(){return se},setTest:function(J){J?ee(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(J){le!==J&&!U&&(n.depthMask(J),le=J)},setFunc:function(J){if(se&&(J=Tx[J]),xe!==J){switch(J){case Ba:n.depthFunc(n.NEVER);break;case za:n.depthFunc(n.ALWAYS);break;case ka:n.depthFunc(n.LESS);break;case Cr:n.depthFunc(n.LEQUAL);break;case Ha:n.depthFunc(n.EQUAL);break;case Ga:n.depthFunc(n.GEQUAL);break;case Va:n.depthFunc(n.GREATER);break;case Wa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=J}},setLocked:function(J){U=J},setClear:function(J){ne!==J&&(se&&(J=1-J),n.clearDepth(J),ne=J)},reset:function(){U=!1,le=null,xe=null,ne=null,se=!1}}}function r(){let U=!1,se=null,le=null,xe=null,ne=null,J=null,Se=null,ze=null,Et=null;return{setTest:function(ct){U||(ct?ee(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(ct){se!==ct&&!U&&(n.stencilMask(ct),se=ct)},setFunc:function(ct,Zn,Hn){(le!==ct||xe!==Zn||ne!==Hn)&&(n.stencilFunc(ct,Zn,Hn),le=ct,xe=Zn,ne=Hn)},setOp:function(ct,Zn,Hn){(J!==ct||Se!==Zn||ze!==Hn)&&(n.stencilOp(ct,Zn,Hn),J=ct,Se=Zn,ze=Hn)},setLocked:function(ct){U=ct},setClear:function(ct){Et!==ct&&(n.clearStencil(ct),Et=ct)},reset:function(){U=!1,se=null,le=null,xe=null,ne=null,J=null,Se=null,ze=null,Et=null}}}const s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let f={},u={},d=new WeakMap,p=[],g=null,y=!1,m=null,h=null,E=null,T=null,M=null,C=null,w=null,A=new nt(0,0,0),P=0,v=!1,_=null,D=null,F=null,H=null,X=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,W=0;const O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(O)[1]),N=W>=1):O.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),N=W>=2);let ae=null,pe={};const be=n.getParameter(n.SCISSOR_BOX),Xe=n.getParameter(n.VIEWPORT),$e=new Mt().fromArray(be),_t=new Mt().fromArray(Xe);function it(U,se,le,xe){const ne=new Uint8Array(4),J=n.createTexture();n.bindTexture(U,J),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Se=0;Se<le;Se++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,ne):n.texImage2D(se+Se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ne);return J}const Z={};Z[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(n.DEPTH_TEST),o.setFunc(Cr),Ne(!1),Ee(Nc),ee(n.CULL_FACE),At(wi);function ee(U){f[U]!==!0&&(n.enable(U),f[U]=!0)}function $(U){f[U]!==!1&&(n.disable(U),f[U]=!1)}function ve(U,se){return u[U]!==se?(n.bindFramebuffer(U,se),u[U]=se,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=se),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=se),!0):!1}function ye(U,se){let le=p,xe=!1;if(U){le=d.get(se),le===void 0&&(le=[],d.set(se,le));const ne=U.textures;if(le.length!==ne.length||le[0]!==n.COLOR_ATTACHMENT0){for(let J=0,Se=ne.length;J<Se;J++)le[J]=n.COLOR_ATTACHMENT0+J;le.length=ne.length,xe=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,xe=!0);xe&&n.drawBuffers(le)}function Ge(U){return g!==U?(n.useProgram(U),g=U,!0):!1}const Xt={[Hi]:n.FUNC_ADD,[dh]:n.FUNC_SUBTRACT,[fh]:n.FUNC_REVERSE_SUBTRACT};Xt[hh]=n.MIN,Xt[ph]=n.MAX;const I={[mh]:n.ZERO,[gh]:n.ONE,[_h]:n.SRC_COLOR,[Fa]:n.SRC_ALPHA,[Eh]:n.SRC_ALPHA_SATURATE,[Mh]:n.DST_COLOR,[vh]:n.DST_ALPHA,[xh]:n.ONE_MINUS_SRC_COLOR,[Oa]:n.ONE_MINUS_SRC_ALPHA,[Sh]:n.ONE_MINUS_DST_COLOR,[yh]:n.ONE_MINUS_DST_ALPHA,[wh]:n.CONSTANT_COLOR,[bh]:n.ONE_MINUS_CONSTANT_COLOR,[Th]:n.CONSTANT_ALPHA,[Ah]:n.ONE_MINUS_CONSTANT_ALPHA};function At(U,se,le,xe,ne,J,Se,ze,Et,ct){if(U===wi){y===!0&&($(n.BLEND),y=!1);return}if(y===!1&&(ee(n.BLEND),y=!0),U!==uh){if(U!==m||ct!==v){if((h!==Hi||M!==Hi)&&(n.blendEquation(n.FUNC_ADD),h=Hi,M=Hi),ct)switch(U){case br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fc:n.blendFunc(n.ONE,n.ONE);break;case Oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Oc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}E=null,T=null,C=null,w=null,A.set(0,0,0),P=0,m=U,v=ct}return}ne=ne||se,J=J||le,Se=Se||xe,(se!==h||ne!==M)&&(n.blendEquationSeparate(Xt[se],Xt[ne]),h=se,M=ne),(le!==E||xe!==T||J!==C||Se!==w)&&(n.blendFuncSeparate(I[le],I[xe],I[J],I[Se]),E=le,T=xe,C=J,w=Se),(ze.equals(A)===!1||Et!==P)&&(n.blendColor(ze.r,ze.g,ze.b,Et),A.copy(ze),P=Et),m=U,v=!1}function Ve(U,se){U.side===si?$(n.CULL_FACE):ee(n.CULL_FACE);let le=U.side===un;se&&(le=!le),Ne(le),U.blending===br&&U.transparent===!1?At(wi):At(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const xe=U.stencilWrite;a.setTest(xe),xe&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),we(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(U){_!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),_=U)}function Ee(U){U!==ah?(ee(n.CULL_FACE),U!==D&&(U===Nc?n.cullFace(n.BACK):U===lh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),D=U}function Rt(U){U!==F&&(N&&n.lineWidth(U),F=U)}function we(U,se,le){U?(ee(n.POLYGON_OFFSET_FILL),(H!==se||X!==le)&&(n.polygonOffset(se,le),H=se,X=le)):$(n.POLYGON_OFFSET_FILL)}function Ke(U){U?ee(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function qt(U){U===void 0&&(U=n.TEXTURE0+K-1),ae!==U&&(n.activeTexture(U),ae=U)}function Bt(U,se,le){le===void 0&&(ae===null?le=n.TEXTURE0+K-1:le=ae);let xe=pe[le];xe===void 0&&(xe={type:void 0,texture:void 0},pe[le]=xe),(xe.type!==U||xe.texture!==se)&&(ae!==le&&(n.activeTexture(le),ae=le),n.bindTexture(U,se||Z[U]),xe.type=U,xe.texture=se)}function R(){const U=pe[ae];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(U){$e.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),$e.copy(U))}function Ue(U){_t.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),_t.copy(U))}function Re(U,se){let le=l.get(se);le===void 0&&(le=new WeakMap,l.set(se,le));let xe=le.get(U);xe===void 0&&(xe=n.getUniformBlockIndex(se,U.name),le.set(U,xe))}function fe(U,se){const xe=l.get(se).get(U);c.get(se)!==xe&&(n.uniformBlockBinding(se,xe,U.__bindingPointIndex),c.set(se,xe))}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},ae=null,pe={},u={},d=new WeakMap,p=[],g=null,y=!1,m=null,h=null,E=null,T=null,M=null,C=null,w=null,A=new nt(0,0,0),P=0,v=!1,_=null,D=null,F=null,H=null,X=null,$e.set(0,0,n.canvas.width,n.canvas.height),_t.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ee,disable:$,bindFramebuffer:ve,drawBuffers:ye,useProgram:Ge,setBlending:At,setMaterial:Ve,setFlipSided:Ne,setCullFace:Ee,setLineWidth:Rt,setPolygonOffset:we,setScissorTest:Ke,activeTexture:qt,bindTexture:Bt,unbindTexture:R,compressedTexImage2D:x,compressedTexImage3D:k,texImage2D:Ae,texImage3D:re,updateUBOMapping:Re,uniformBlockBinding:fe,texStorage2D:oe,texStorage3D:Te,texSubImage2D:j,texSubImage3D:te,compressedTexSubImage2D:q,compressedTexSubImage3D:Ce,scissor:me,viewport:Ue,reset:qe}}function Rx(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new He,f=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,x){return p?new OffscreenCanvas(R,x):gs("canvas")}function y(R,x,k){let j=1;const te=Bt(R);if((te.width>k||te.height>k)&&(j=k/Math.max(te.width,te.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const q=Math.floor(j*te.width),Ce=Math.floor(j*te.height);u===void 0&&(u=g(q,Ce));const oe=x?g(q,Ce):u;return oe.width=q,oe.height=Ce,oe.getContext("2d").drawImage(R,0,0,q,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+q+"x"+Ce+")."),oe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function m(R){return R.generateMipmaps}function h(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(R,x,k,j,te=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=x;if(x===n.RED&&(k===n.FLOAT&&(q=n.R32F),k===n.HALF_FLOAT&&(q=n.R16F),k===n.UNSIGNED_BYTE&&(q=n.R8)),x===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.R8UI),k===n.UNSIGNED_SHORT&&(q=n.R16UI),k===n.UNSIGNED_INT&&(q=n.R32UI),k===n.BYTE&&(q=n.R8I),k===n.SHORT&&(q=n.R16I),k===n.INT&&(q=n.R32I)),x===n.RG&&(k===n.FLOAT&&(q=n.RG32F),k===n.HALF_FLOAT&&(q=n.RG16F),k===n.UNSIGNED_BYTE&&(q=n.RG8)),x===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RG8UI),k===n.UNSIGNED_SHORT&&(q=n.RG16UI),k===n.UNSIGNED_INT&&(q=n.RG32UI),k===n.BYTE&&(q=n.RG8I),k===n.SHORT&&(q=n.RG16I),k===n.INT&&(q=n.RG32I)),x===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RGB8UI),k===n.UNSIGNED_SHORT&&(q=n.RGB16UI),k===n.UNSIGNED_INT&&(q=n.RGB32UI),k===n.BYTE&&(q=n.RGB8I),k===n.SHORT&&(q=n.RGB16I),k===n.INT&&(q=n.RGB32I)),x===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),k===n.UNSIGNED_INT&&(q=n.RGBA32UI),k===n.BYTE&&(q=n.RGBA8I),k===n.SHORT&&(q=n.RGBA16I),k===n.INT&&(q=n.RGBA32I)),x===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),x===n.RGBA){const Ce=te?mo:at.getTransfer(j);k===n.FLOAT&&(q=n.RGBA32F),k===n.HALF_FLOAT&&(q=n.RGBA16F),k===n.UNSIGNED_BYTE&&(q=Ce===yt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function M(R,x){let k;return R?x===null||x===qi||x===fs?k=n.DEPTH24_STENCIL8:x===Wn?k=n.DEPTH32F_STENCIL8:x===ds&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===qi||x===fs?k=n.DEPTH_COMPONENT24:x===Wn?k=n.DEPTH_COMPONENT32F:x===ds&&(k=n.DEPTH_COMPONENT16),k}function C(R,x){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==xn&&R.minFilter!==Vn?Math.log2(Math.max(x.width,x.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?x.mipmaps.length:1}function w(R){const x=R.target;x.removeEventListener("dispose",w),P(x),x.isVideoTexture&&f.delete(x)}function A(R){const x=R.target;x.removeEventListener("dispose",A),_(x)}function P(R){const x=i.get(R);if(x.__webglInit===void 0)return;const k=R.source,j=d.get(k);if(j){const te=j[x.__cacheKey];te.usedTimes--,te.usedTimes===0&&v(R),Object.keys(j).length===0&&d.delete(k)}i.remove(R)}function v(R){const x=i.get(R);n.deleteTexture(x.__webglTexture);const k=R.source,j=d.get(k);delete j[x.__cacheKey],o.memory.textures--}function _(R){const x=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let te=0;te<x.__webglFramebuffer[j].length;te++)n.deleteFramebuffer(x.__webglFramebuffer[j][te]);else n.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)n.deleteFramebuffer(x.__webglFramebuffer[j]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const k=R.textures;for(let j=0,te=k.length;j<te;j++){const q=i.get(k[j]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(k[j])}i.remove(R)}let D=0;function F(){D=0}function H(){const R=D;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),D+=1,R}function X(R){const x=[];return x.push(R.wrapS),x.push(R.wrapT),x.push(R.wrapR||0),x.push(R.magFilter),x.push(R.minFilter),x.push(R.anisotropy),x.push(R.internalFormat),x.push(R.format),x.push(R.type),x.push(R.generateMipmaps),x.push(R.premultiplyAlpha),x.push(R.flipY),x.push(R.unpackAlignment),x.push(R.colorSpace),x.join()}function K(R,x){const k=i.get(R);if(R.isVideoTexture&&Ke(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){const j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(k,R,x);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+x)}function N(R,x){const k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Z(k,R,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+x)}function W(R,x){const k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Z(k,R,x);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+x)}function O(R,x){const k=i.get(R);if(R.version>0&&k.__version!==R.version){ee(k,R,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+x)}const ae={[Ya]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[Ka]:n.MIRRORED_REPEAT},pe={[xn]:n.NEAREST,[Oh]:n.NEAREST_MIPMAP_NEAREST,[Rs]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[jo]:n.LINEAR_MIPMAP_NEAREST,[Wi]:n.LINEAR_MIPMAP_LINEAR},be={[Hh]:n.NEVER,[Yh]:n.ALWAYS,[Gh]:n.LESS,[Ed]:n.LEQUAL,[Vh]:n.EQUAL,[qh]:n.GEQUAL,[Wh]:n.GREATER,[Xh]:n.NOTEQUAL};function Xe(R,x){if(x.type===Wn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Vn||x.magFilter===jo||x.magFilter===Rs||x.magFilter===Wi||x.minFilter===Vn||x.minFilter===jo||x.minFilter===Rs||x.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ae[x.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ae[x.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ae[x.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,pe[x.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,pe[x.minFilter]),x.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,be[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===xn||x.minFilter!==Rs&&x.minFilter!==Wi||x.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function $e(R,x){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,x.addEventListener("dispose",w));const j=x.source;let te=d.get(j);te===void 0&&(te={},d.set(j,te));const q=X(x);if(q!==R.__cacheKey){te[q]===void 0&&(te[q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),te[q].usedTimes++;const Ce=te[R.__cacheKey];Ce!==void 0&&(te[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&v(x)),R.__cacheKey=q,R.__webglTexture=te[q].texture}return k}function _t(R,x,k){return Math.floor(Math.floor(R/k)/x)}function it(R,x,k,j){const q=R.updateRanges;if(q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,k,j,x.data);else{q.sort((re,me)=>re.start-me.start);let Ce=0;for(let re=1;re<q.length;re++){const me=q[Ce],Ue=q[re],Re=me.start+me.count,fe=_t(Ue.start,x.width,4),qe=_t(me.start,x.width,4);Ue.start<=Re+1&&fe===qe&&_t(Ue.start+Ue.count-1,x.width,4)===fe?me.count=Math.max(me.count,Ue.start+Ue.count-me.start):(++Ce,q[Ce]=Ue)}q.length=Ce+1;const oe=n.getParameter(n.UNPACK_ROW_LENGTH),Te=n.getParameter(n.UNPACK_SKIP_PIXELS),Ae=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let re=0,me=q.length;re<me;re++){const Ue=q[re],Re=Math.floor(Ue.start/4),fe=Math.ceil(Ue.count/4),qe=Re%x.width,U=Math.floor(Re/x.width),se=fe,le=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,qe,U,se,le,k,j,x.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,oe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function Z(R,x,k){let j=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=n.TEXTURE_3D);const te=$e(R,x),q=x.source;t.bindTexture(j,R.__webglTexture,n.TEXTURE0+k);const Ce=i.get(q);if(q.version!==Ce.__version||te===!0){t.activeTexture(n.TEXTURE0+k);const oe=at.getPrimaries(at.workingColorSpace),Te=x.colorSpace===Ei?null:at.getPrimaries(x.colorSpace),Ae=x.colorSpace===Ei||oe===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let re=y(x.image,!1,r.maxTextureSize);re=qt(x,re);const me=s.convert(x.format,x.colorSpace),Ue=s.convert(x.type);let Re=T(x.internalFormat,me,Ue,x.colorSpace,x.isVideoTexture);Xe(j,x);let fe;const qe=x.mipmaps,U=x.isVideoTexture!==!0,se=Ce.__version===void 0||te===!0,le=q.dataReady,xe=C(x,re);if(x.isDepthTexture)Re=M(x.format===ps,x.type),se&&(U?t.texStorage2D(n.TEXTURE_2D,1,Re,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Re,re.width,re.height,0,me,Ue,null));else if(x.isDataTexture)if(qe.length>0){U&&se&&t.texStorage2D(n.TEXTURE_2D,xe,Re,qe[0].width,qe[0].height);for(let ne=0,J=qe.length;ne<J;ne++)fe=qe[ne],U?le&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,fe.width,fe.height,me,Ue,fe.data):t.texImage2D(n.TEXTURE_2D,ne,Re,fe.width,fe.height,0,me,Ue,fe.data);x.generateMipmaps=!1}else U?(se&&t.texStorage2D(n.TEXTURE_2D,xe,Re,re.width,re.height),le&&it(x,re,me,Ue)):t.texImage2D(n.TEXTURE_2D,0,Re,re.width,re.height,0,me,Ue,re.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){U&&se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,Re,qe[0].width,qe[0].height,re.depth);for(let ne=0,J=qe.length;ne<J;ne++)if(fe=qe[ne],x.format!==On)if(me!==null)if(U){if(le)if(x.layerUpdates.size>0){const Se=xu(fe.width,fe.height,x.format,x.type);for(const ze of x.layerUpdates){const Et=fe.data.subarray(ze*Se/fe.data.BYTES_PER_ELEMENT,(ze+1)*Se/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,ze,fe.width,fe.height,1,me,Et)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,re.depth,me,fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,Re,fe.width,fe.height,re.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,re.depth,me,Ue,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,Re,fe.width,fe.height,re.depth,0,me,Ue,fe.data)}else{U&&se&&t.texStorage2D(n.TEXTURE_2D,xe,Re,qe[0].width,qe[0].height);for(let ne=0,J=qe.length;ne<J;ne++)fe=qe[ne],x.format!==On?me!==null?U?le&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,fe.width,fe.height,me,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,Re,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?le&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,fe.width,fe.height,me,Ue,fe.data):t.texImage2D(n.TEXTURE_2D,ne,Re,fe.width,fe.height,0,me,Ue,fe.data)}else if(x.isDataArrayTexture)if(U){if(se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,Re,re.width,re.height,re.depth),le)if(x.layerUpdates.size>0){const ne=xu(re.width,re.height,x.format,x.type);for(const J of x.layerUpdates){const Se=re.data.subarray(J*ne/re.data.BYTES_PER_ELEMENT,(J+1)*ne/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,re.width,re.height,1,me,Ue,Se)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,me,Ue,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,re.width,re.height,re.depth,0,me,Ue,re.data);else if(x.isData3DTexture)U?(se&&t.texStorage3D(n.TEXTURE_3D,xe,Re,re.width,re.height,re.depth),le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,me,Ue,re.data)):t.texImage3D(n.TEXTURE_3D,0,Re,re.width,re.height,re.depth,0,me,Ue,re.data);else if(x.isFramebufferTexture){if(se)if(U)t.texStorage2D(n.TEXTURE_2D,xe,Re,re.width,re.height);else{let ne=re.width,J=re.height;for(let Se=0;Se<xe;Se++)t.texImage2D(n.TEXTURE_2D,Se,Re,ne,J,0,me,Ue,null),ne>>=1,J>>=1}}else if(qe.length>0){if(U&&se){const ne=Bt(qe[0]);t.texStorage2D(n.TEXTURE_2D,xe,Re,ne.width,ne.height)}for(let ne=0,J=qe.length;ne<J;ne++)fe=qe[ne],U?le&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,me,Ue,fe):t.texImage2D(n.TEXTURE_2D,ne,Re,me,Ue,fe);x.generateMipmaps=!1}else if(U){if(se){const ne=Bt(re);t.texStorage2D(n.TEXTURE_2D,xe,Re,ne.width,ne.height)}le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Ue,re)}else t.texImage2D(n.TEXTURE_2D,0,Re,me,Ue,re);m(x)&&h(j),Ce.__version=q.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function ee(R,x,k){if(x.image.length!==6)return;const j=$e(R,x),te=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+k);const q=i.get(te);if(te.version!==q.__version||j===!0){t.activeTexture(n.TEXTURE0+k);const Ce=at.getPrimaries(at.workingColorSpace),oe=x.colorSpace===Ei?null:at.getPrimaries(x.colorSpace),Te=x.colorSpace===Ei||Ce===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const Ae=x.isCompressedTexture||x.image[0].isCompressedTexture,re=x.image[0]&&x.image[0].isDataTexture,me=[];for(let J=0;J<6;J++)!Ae&&!re?me[J]=y(x.image[J],!0,r.maxCubemapSize):me[J]=re?x.image[J].image:x.image[J],me[J]=qt(x,me[J]);const Ue=me[0],Re=s.convert(x.format,x.colorSpace),fe=s.convert(x.type),qe=T(x.internalFormat,Re,fe,x.colorSpace),U=x.isVideoTexture!==!0,se=q.__version===void 0||j===!0,le=te.dataReady;let xe=C(x,Ue);Xe(n.TEXTURE_CUBE_MAP,x);let ne;if(Ae){U&&se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,qe,Ue.width,Ue.height);for(let J=0;J<6;J++){ne=me[J].mipmaps;for(let Se=0;Se<ne.length;Se++){const ze=ne[Se];x.format!==On?Re!==null?U?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,0,0,ze.width,ze.height,Re,ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,qe,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,0,0,ze.width,ze.height,Re,fe,ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,qe,ze.width,ze.height,0,Re,fe,ze.data)}}}else{if(ne=x.mipmaps,U&&se){ne.length>0&&xe++;const J=Bt(me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,qe,J.width,J.height)}for(let J=0;J<6;J++)if(re){U?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,me[J].width,me[J].height,Re,fe,me[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qe,me[J].width,me[J].height,0,Re,fe,me[J].data);for(let Se=0;Se<ne.length;Se++){const Et=ne[Se].image[J].image;U?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,0,0,Et.width,Et.height,Re,fe,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,qe,Et.width,Et.height,0,Re,fe,Et.data)}}else{U?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Re,fe,me[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qe,Re,fe,me[J]);for(let Se=0;Se<ne.length;Se++){const ze=ne[Se];U?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,0,0,Re,fe,ze.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,qe,Re,fe,ze.image[J])}}}m(x)&&h(n.TEXTURE_CUBE_MAP),q.__version=te.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function $(R,x,k,j,te,q){const Ce=s.convert(k.format,k.colorSpace),oe=s.convert(k.type),Te=T(k.internalFormat,Ce,oe,k.colorSpace),Ae=i.get(x),re=i.get(k);if(re.__renderTarget=x,!Ae.__hasExternalTextures){const me=Math.max(1,x.width>>q),Ue=Math.max(1,x.height>>q);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,q,Te,me,Ue,x.depth,0,Ce,oe,null):t.texImage2D(te,q,Te,me,Ue,0,Ce,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),we(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,te,re.__webglTexture,0,Rt(x)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,te,re.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(R,x,k){if(n.bindRenderbuffer(n.RENDERBUFFER,R),x.depthBuffer){const j=x.depthTexture,te=j&&j.isDepthTexture?j.type:null,q=M(x.stencilBuffer,te),Ce=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=Rt(x);we(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,q,x.width,x.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,q,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,q,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,R)}else{const j=x.textures;for(let te=0;te<j.length;te++){const q=j[te],Ce=s.convert(q.format,q.colorSpace),oe=s.convert(q.type),Te=T(q.internalFormat,Ce,oe,q.colorSpace),Ae=Rt(x);k&&we(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,Te,x.width,x.height):we(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,Te,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Te,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(R,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(x.depthTexture);j.__renderTarget=x,(!j.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),K(x.depthTexture,0);const te=j.__webglTexture,q=Rt(x);if(x.depthTexture.format===hs)we(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(x.depthTexture.format===ps)we(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Ge(R){const x=i.get(R),k=R.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==R.depthTexture){const j=R.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){const te=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",te)};j.addEventListener("dispose",te),x.__depthDisposeCallback=te}x.__boundDepthTexture=j}if(R.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const j=R.texture.mipmaps;j&&j.length>0?ye(x.__webglFramebuffer[0],R):ye(x.__webglFramebuffer,R)}else if(k){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=n.createRenderbuffer(),ve(x.__webglDepthbuffer[j],R,!1);else{const te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,q)}}else{const j=R.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),ve(x.__webglDepthbuffer,R,!1);else{const te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(R,x,k){const j=i.get(R);x!==void 0&&$(j.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Ge(R)}function I(R){const x=R.texture,k=i.get(R),j=i.get(x);R.addEventListener("dispose",A);const te=R.textures,q=R.isWebGLCubeRenderTarget===!0,Ce=te.length>1;if(Ce||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=x.version,o.memory.textures++),q){k.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[oe]=[];for(let Te=0;Te<x.mipmaps.length;Te++)k.__webglFramebuffer[oe][Te]=n.createFramebuffer()}else k.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let oe=0;oe<x.mipmaps.length;oe++)k.__webglFramebuffer[oe]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let oe=0,Te=te.length;oe<Te;oe++){const Ae=i.get(te[oe]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&we(R)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let oe=0;oe<te.length;oe++){const Te=te[oe];k.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[oe]);const Ae=s.convert(Te.format,Te.colorSpace),re=s.convert(Te.type),me=T(Te.internalFormat,Ae,re,Te.colorSpace,R.isXRRenderTarget===!0),Ue=Rt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,me,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,k.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,x);for(let oe=0;oe<6;oe++)if(x.mipmaps&&x.mipmaps.length>0)for(let Te=0;Te<x.mipmaps.length;Te++)$(k.__webglFramebuffer[oe][Te],R,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te);else $(k.__webglFramebuffer[oe],R,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(x)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let oe=0,Te=te.length;oe<Te;oe++){const Ae=te[oe],re=i.get(Ae);let me=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(me=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,re.__webglTexture),Xe(me,Ae),$(k.__webglFramebuffer,R,Ae,n.COLOR_ATTACHMENT0+oe,me,0),m(Ae)&&h(me)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,j.__webglTexture),Xe(oe,x),x.mipmaps&&x.mipmaps.length>0)for(let Te=0;Te<x.mipmaps.length;Te++)$(k.__webglFramebuffer[Te],R,x,n.COLOR_ATTACHMENT0,oe,Te);else $(k.__webglFramebuffer,R,x,n.COLOR_ATTACHMENT0,oe,0);m(x)&&h(oe),t.unbindTexture()}R.depthBuffer&&Ge(R)}function At(R){const x=R.textures;for(let k=0,j=x.length;k<j;k++){const te=x[k];if(m(te)){const q=E(R),Ce=i.get(te).__webglTexture;t.bindTexture(q,Ce),h(q),t.unbindTexture()}}}const Ve=[],Ne=[];function Ee(R){if(R.samples>0){if(we(R)===!1){const x=R.textures,k=R.width,j=R.height;let te=n.COLOR_BUFFER_BIT;const q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(R),oe=x.length>1;if(oe)for(let Ae=0;Ae<x.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);const Te=R.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ae=0;Ae<x.length;Ae++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);const re=i.get(x[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,k,j,0,0,k,j,te,n.NEAREST),c===!0&&(Ve.length=0,Ne.length=0,Ve.push(n.COLOR_ATTACHMENT0+Ae),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ve.push(q),Ne.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ne)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let Ae=0;Ae<x.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);const re=i.get(x[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const x=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Rt(R){return Math.min(r.maxSamples,R.samples)}function we(R){const x=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ke(R){const x=o.render.frame;f.get(R)!==x&&(f.set(R,x),R.update())}function qt(R,x){const k=R.colorSpace,j=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Dr&&k!==Ei&&(at.getTransfer(k)===yt?(j!==On||te!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function Bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=F,this.setTexture2D=K,this.setTexture2DArray=N,this.setTexture3D=W,this.setTextureCube=O,this.rebindTextures=Xt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=$,this.useMultisampledRTT=we}function Cx(n,e){function t(i,r=Ei){let s;const o=at.getTransfer(r);if(i===Yn)return n.UNSIGNED_BYTE;if(i===Vl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_d)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===md)return n.BYTE;if(i===gd)return n.SHORT;if(i===ds)return n.UNSIGNED_SHORT;if(i===Gl)return n.INT;if(i===qi)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===Ss)return n.HALF_FLOAT;if(i===vd)return n.ALPHA;if(i===yd)return n.RGB;if(i===On)return n.RGBA;if(i===hs)return n.DEPTH_COMPONENT;if(i===ps)return n.DEPTH_STENCIL;if(i===Xl)return n.RED;if(i===ql)return n.RED_INTEGER;if(i===Md)return n.RG;if(i===Yl)return n.RG_INTEGER;if(i===Kl)return n.RGBA_INTEGER;if(i===ao||i===lo||i===co||i===uo)if(o===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ao)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ao)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===co)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===uo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ja||i===Za||i===$a||i===Ja)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ja)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Za)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$a)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ja)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qa||i===el||i===tl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Qa||i===el)return o===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===tl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===nl||i===il||i===rl||i===sl||i===ol||i===al||i===ll||i===cl||i===ul||i===dl||i===fl||i===hl||i===pl||i===ml)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===nl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===il)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ol)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===al)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ll)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ul)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ml)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gl||i===_l||i===xl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===gl)return o===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_l)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vl||i===yl||i===Ml||i===Sl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===vl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===yl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ml)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lx=`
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

}`;class Dx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Od(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ri({vertexShader:Px,fragmentShader:Lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ce(new No(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ix extends Hr{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,d=null,p=null,g=null;const y=typeof XRWebGLBinding<"u",m=new Dx,h={},E=t.getContextAttributes();let T=null,M=null;const C=[],w=[],A=new He;let P=null;const v=new gn;v.viewport=new Mt;const _=new gn;_.viewport=new Mt;const D=[v,_],F=new em;let H=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ee=C[Z];return ee===void 0&&(ee=new ga,C[Z]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Z){let ee=C[Z];return ee===void 0&&(ee=new ga,C[Z]=ee),ee.getGripSpace()},this.getHand=function(Z){let ee=C[Z];return ee===void 0&&(ee=new ga,C[Z]=ee),ee.getHandSpace()};function K(Z){const ee=w.indexOf(Z.inputSource);if(ee===-1)return;const $=C[ee];$!==void 0&&($.update(Z.inputSource,Z.frame,l||o),$.dispatchEvent({type:Z.type,data:Z.inputSource}))}function N(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",W);for(let Z=0;Z<C.length;Z++){const ee=w[Z];ee!==null&&(w[Z]=null,C[Z].disconnect(ee))}H=null,X=null,m.reset();for(const Z in h)delete h[Z];e.setRenderTarget(T),p=null,d=null,u=null,r=null,M=null,it.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",N),r.addEventListener("inputsourceschange",W),E.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(A),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,ve=null,ye=null;E.depth&&(ye=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=E.stencil?ps:hs,ve=E.stencil?fs:qi);const Ge={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ge),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Yi(d.textureWidth,d.textureHeight,{format:On,type:Yn,depthTexture:new Fd(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const $={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,$),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Yi(p.framebufferWidth,p.framebufferHeight,{format:On,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),it.setContext(r),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(Z){for(let ee=0;ee<Z.removed.length;ee++){const $=Z.removed[ee],ve=w.indexOf($);ve>=0&&(w[ve]=null,C[ve].disconnect($))}for(let ee=0;ee<Z.added.length;ee++){const $=Z.added[ee];let ve=w.indexOf($);if(ve===-1){for(let Ge=0;Ge<C.length;Ge++)if(Ge>=w.length){w.push($),ve=Ge;break}else if(w[Ge]===null){w[Ge]=$,ve=Ge;break}if(ve===-1)break}const ye=C[ve];ye&&ye.connect($)}}const O=new b,ae=new b;function pe(Z,ee,$){O.setFromMatrixPosition(ee.matrixWorld),ae.setFromMatrixPosition($.matrixWorld);const ve=O.distanceTo(ae),ye=ee.projectionMatrix.elements,Ge=$.projectionMatrix.elements,Xt=ye[14]/(ye[10]-1),I=ye[14]/(ye[10]+1),At=(ye[9]+1)/ye[5],Ve=(ye[9]-1)/ye[5],Ne=(ye[8]-1)/ye[0],Ee=(Ge[8]+1)/Ge[0],Rt=Xt*Ne,we=Xt*Ee,Ke=ve/(-Ne+Ee),qt=Ke*-Ne;if(ee.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(qt),Z.translateZ(Ke),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ye[10]===-1)Z.projectionMatrix.copy(ee.projectionMatrix),Z.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Bt=Xt+Ke,R=I+Ke,x=Rt-qt,k=we+(ve-qt),j=At*I/R*Bt,te=Ve*I/R*Bt;Z.projectionMatrix.makePerspective(x,k,j,te,Bt,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function be(Z,ee){ee===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ee.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ee=Z.near,$=Z.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&($=m.depthFar)),F.near=_.near=v.near=ee,F.far=_.far=v.far=$,(H!==F.near||X!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,X=F.far),F.layers.mask=Z.layers.mask|6,v.layers.mask=F.layers.mask&3,_.layers.mask=F.layers.mask&5;const ve=Z.parent,ye=F.cameras;be(F,ve);for(let Ge=0;Ge<ye.length;Ge++)be(ye[Ge],ve);ye.length===2?pe(F,v,_):F.projectionMatrix.copy(v.projectionMatrix),Xe(Z,F,ve)};function Xe(Z,ee,$){$===null?Z.matrix.copy(ee.matrixWorld):(Z.matrix.copy($.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ee.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ee.projectionMatrix),Z.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ms*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(Z){return h[Z]};let $e=null;function _t(Z,ee){if(f=ee.getViewerPose(l||o),g=ee,f!==null){const $=f.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ve=!1;$.length!==F.cameras.length&&(F.cameras.length=0,ve=!0);for(let I=0;I<$.length;I++){const At=$[I];let Ve=null;if(p!==null)Ve=p.getViewport(At);else{const Ee=u.getViewSubImage(d,At);Ve=Ee.viewport,I===0&&(e.setRenderTargetTextures(M,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(M))}let Ne=D[I];Ne===void 0&&(Ne=new gn,Ne.layers.enable(I),Ne.viewport=new Mt,D[I]=Ne),Ne.matrix.fromArray(At.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(At.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),I===0&&(F.matrix.copy(Ne.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ve===!0&&F.cameras.push(Ne)}const ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){u=i.getBinding();const I=u.getDepthInformation($[0]);I&&I.isValid&&I.texture&&m.init(I,r.renderState)}if(ye&&ye.includes("camera-access")&&y){e.state.unbindTexture(),u=i.getBinding();for(let I=0;I<$.length;I++){const At=$[I].camera;if(At){let Ve=h[At];Ve||(Ve=new Od,h[At]=Ve);const Ne=u.getCameraImage(At);Ve.sourceTexture=Ne}}}}for(let $=0;$<C.length;$++){const ve=w[$],ye=C[$];ve!==null&&ye!==void 0&&ye.update(ve,ee,l||o)}$e&&$e(Z,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}const it=new kd;it.setAnimationLoop(_t),this.setAnimationLoop=function(Z){$e=Z},this.dispose=function(){}}}const Oi=new cn,Ux=new gt;function Nx(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,Cd(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,E,T,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),u(m,h)):h.isMeshPhongMaterial?(s(m,h),f(m,h)):h.isMeshStandardMaterial?(s(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,M)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),y(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?c(m,h,E,T):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===un&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===un&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const E=e.get(h),T=E.envMap,M=E.envMapRotation;T&&(m.envMap.value=T,Oi.copy(M),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),m.envMapRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(Oi)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,E,T){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*E,m.scale.value=T*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function f(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function u(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,E){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===un&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function y(m,h){const E=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Fx(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,T){const M=T.program;i.uniformBlockBinding(E,M)}function l(E,T){let M=r[E.id];M===void 0&&(g(E),M=f(E),r[E.id]=M,E.addEventListener("dispose",m));const C=T.program;i.updateUBOMapping(E,C);const w=e.render.frame;s[E.id]!==w&&(d(E),s[E.id]=w)}function f(E){const T=u();E.__bindingPointIndex=T;const M=n.createBuffer(),C=E.__size,w=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,C,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,M),M}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){const T=r[E.id],M=E.uniforms,C=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let w=0,A=M.length;w<A;w++){const P=Array.isArray(M[w])?M[w]:[M[w]];for(let v=0,_=P.length;v<_;v++){const D=P[v];if(p(D,w,v,C)===!0){const F=D.__offset,H=Array.isArray(D.value)?D.value:[D.value];let X=0;for(let K=0;K<H.length;K++){const N=H[K],W=y(N);typeof N=="number"||typeof N=="boolean"?(D.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,F+X,D.__data)):N.isMatrix3?(D.__data[0]=N.elements[0],D.__data[1]=N.elements[1],D.__data[2]=N.elements[2],D.__data[3]=0,D.__data[4]=N.elements[3],D.__data[5]=N.elements[4],D.__data[6]=N.elements[5],D.__data[7]=0,D.__data[8]=N.elements[6],D.__data[9]=N.elements[7],D.__data[10]=N.elements[8],D.__data[11]=0):(N.toArray(D.__data,X),X+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,T,M,C){const w=E.value,A=T+"_"+M;if(C[A]===void 0)return typeof w=="number"||typeof w=="boolean"?C[A]=w:C[A]=w.clone(),!0;{const P=C[A];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return C[A]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(E){const T=E.uniforms;let M=0;const C=16;for(let A=0,P=T.length;A<P;A++){const v=Array.isArray(T[A])?T[A]:[T[A]];for(let _=0,D=v.length;_<D;_++){const F=v[_],H=Array.isArray(F.value)?F.value:[F.value];for(let X=0,K=H.length;X<K;X++){const N=H[X],W=y(N),O=M%C,ae=O%W.boundary,pe=O+ae;M+=ae,pe!==0&&C-pe<W.storage&&(M+=C-pe),F.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=W.storage}}}const w=M%C;return w>0&&(M+=C-w),E.__size=M,E.__cache={},this}function y(E){const T={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(T.boundary=4,T.storage=4):E.isVector2?(T.boundary=8,T.storage=8):E.isVector3||E.isColor?(T.boundary=16,T.storage=12):E.isVector4?(T.boundary=16,T.storage=16):E.isMatrix3?(T.boundary=48,T.storage=48):E.isMatrix4?(T.boundary=64,T.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),T}function m(E){const T=E.target;T.removeEventListener("dispose",m);const M=o.indexOf(T.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function h(){for(const E in r)n.deleteBuffer(r[E]);o=[],r={},s={}}return{bind:c,update:l,dispose:h}}class Ox{constructor(e={}){const{canvas:t=up(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),y=new Int32Array(4);let m=null,h=null;const E=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let C=!1;this._outputColorSpace=mn;let w=0,A=0,P=null,v=-1,_=null;const D=new Mt,F=new Mt;let H=null;const X=new nt(0);let K=0,N=t.width,W=t.height,O=1,ae=null,pe=null;const be=new Mt(0,0,N,W),Xe=new Mt(0,0,N,W);let $e=!1;const _t=new nc;let it=!1,Z=!1;const ee=new gt,$=new b,ve=new Mt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function Xt(){return P===null?O:1}let I=i;function At(S,B){return t.getContext(S,B)}try{const S={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Hl}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ne,!1),I===null){const B="webgl2";if(I=At(B,S),I===null)throw At(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ve,Ne,Ee,Rt,we,Ke,qt,Bt,R,x,k,j,te,q,Ce,oe,Te,Ae,re,me,Ue,Re,fe,qe;function U(){Ve=new Yg(I),Ve.init(),Re=new Cx(I,Ve),Ne=new kg(I,Ve,e,Re),Ee=new Ax(I,Ve),Ne.reversedDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),Rt=new Zg(I),we=new px,Ke=new Rx(I,Ve,Ee,we,Ne,Re,Rt),qt=new Gg(M),Bt=new qg(M),R=new nm(I),fe=new Bg(I,R),x=new Kg(I,R,Rt,fe),k=new Jg(I,x,R,Rt),re=new $g(I,Ne,Ke),oe=new Hg(we),j=new hx(M,qt,Bt,Ve,Ne,fe,oe),te=new Nx(M,we),q=new gx,Ce=new Sx(Ve),Ae=new Og(M,qt,Bt,Ee,k,p,c),Te=new bx(M,k,Ne),qe=new Fx(I,Rt,Ne,Ee),me=new zg(I,Ve,Rt),Ue=new jg(I,Ve,Rt),Rt.programs=j.programs,M.capabilities=Ne,M.extensions=Ve,M.properties=we,M.renderLists=q,M.shadowMap=Te,M.state=Ee,M.info=Rt}U();const se=new Ix(M,I);this.xr=se,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const S=Ve.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Ve.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(S){S!==void 0&&(O=S,this.setSize(N,W,!1))},this.getSize=function(S){return S.set(N,W)},this.setSize=function(S,B,G=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=S,W=B,t.width=Math.floor(S*O),t.height=Math.floor(B*O),G===!0&&(t.style.width=S+"px",t.style.height=B+"px"),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(N*O,W*O).floor()},this.setDrawingBufferSize=function(S,B,G){N=S,W=B,O=G,t.width=Math.floor(S*G),t.height=Math.floor(B*G),this.setViewport(0,0,S,B)},this.getCurrentViewport=function(S){return S.copy(D)},this.getViewport=function(S){return S.copy(be)},this.setViewport=function(S,B,G,V){S.isVector4?be.set(S.x,S.y,S.z,S.w):be.set(S,B,G,V),Ee.viewport(D.copy(be).multiplyScalar(O).round())},this.getScissor=function(S){return S.copy(Xe)},this.setScissor=function(S,B,G,V){S.isVector4?Xe.set(S.x,S.y,S.z,S.w):Xe.set(S,B,G,V),Ee.scissor(F.copy(Xe).multiplyScalar(O).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(S){Ee.setScissorTest($e=S)},this.setOpaqueSort=function(S){ae=S},this.setTransparentSort=function(S){pe=S},this.getClearColor=function(S){return S.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(S=!0,B=!0,G=!0){let V=0;if(S){let z=!1;if(P!==null){const ie=P.texture.format;z=ie===Kl||ie===Yl||ie===ql}if(z){const ie=P.texture.type,he=ie===Yn||ie===qi||ie===ds||ie===fs||ie===Vl||ie===Wl,Me=Ae.getClearColor(),_e=Ae.getClearAlpha(),Ie=Me.r,Fe=Me.g,Pe=Me.b;he?(g[0]=Ie,g[1]=Fe,g[2]=Pe,g[3]=_e,I.clearBufferuiv(I.COLOR,0,g)):(y[0]=Ie,y[1]=Fe,y[2]=Pe,y[3]=_e,I.clearBufferiv(I.COLOR,0,y))}else V|=I.COLOR_BUFFER_BIT}B&&(V|=I.DEPTH_BUFFER_BIT),G&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Ae.dispose(),q.dispose(),Ce.dispose(),we.dispose(),qt.dispose(),Bt.dispose(),k.dispose(),fe.dispose(),qe.dispose(),j.dispose(),se.dispose(),se.removeEventListener("sessionstart",Hn),se.removeEventListener("sessionend",Cc),Pi.stop()};function le(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const S=Rt.autoReset,B=Te.enabled,G=Te.autoUpdate,V=Te.needsUpdate,z=Te.type;U(),Rt.autoReset=S,Te.enabled=B,Te.autoUpdate=G,Te.needsUpdate=V,Te.type=z}function ne(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function J(S){const B=S.target;B.removeEventListener("dispose",J),Se(B)}function Se(S){ze(S),we.remove(S)}function ze(S){const B=we.get(S).programs;B!==void 0&&(B.forEach(function(G){j.releaseProgram(G)}),S.isShaderMaterial&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,G,V,z,ie){B===null&&(B=ye);const he=z.isMesh&&z.matrixWorld.determinant()<0,Me=th(S,B,G,V,z);Ee.setMaterial(V,he);let _e=G.index,Ie=1;if(V.wireframe===!0){if(_e=x.getWireframeAttribute(G),_e===void 0)return;Ie=2}const Fe=G.drawRange,Pe=G.attributes.position;let Qe=Fe.start*Ie,xt=(Fe.start+Fe.count)*Ie;ie!==null&&(Qe=Math.max(Qe,ie.start*Ie),xt=Math.min(xt,(ie.start+ie.count)*Ie)),_e!==null?(Qe=Math.max(Qe,0),xt=Math.min(xt,_e.count)):Pe!=null&&(Qe=Math.max(Qe,0),xt=Math.min(xt,Pe.count));const Nt=xt-Qe;if(Nt<0||Nt===1/0)return;fe.setup(z,V,Me,G,_e);let Tt,St=me;if(_e!==null&&(Tt=R.get(_e),St=Ue,St.setIndex(Tt)),z.isMesh)V.wireframe===!0?(Ee.setLineWidth(V.wireframeLinewidth*Xt()),St.setMode(I.LINES)):St.setMode(I.TRIANGLES);else if(z.isLine){let Le=V.linewidth;Le===void 0&&(Le=1),Ee.setLineWidth(Le*Xt()),z.isLineSegments?St.setMode(I.LINES):z.isLineLoop?St.setMode(I.LINE_LOOP):St.setMode(I.LINE_STRIP)}else z.isPoints?St.setMode(I.POINTS):z.isSprite&&St.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)_s("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))St.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Le=z._multiDrawStarts,Pt=z._multiDrawCounts,ot=z._multiDrawCount,dn=_e?R.get(_e).bytesPerElement:1,Qi=we.get(V).currentProgram.getUniforms();for(let fn=0;fn<ot;fn++)Qi.setValue(I,"_gl_DrawID",fn),St.render(Le[fn]/dn,Pt[fn])}else if(z.isInstancedMesh)St.renderInstances(Qe,Nt,z.count);else if(G.isInstancedBufferGeometry){const Le=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Pt=Math.min(G.instanceCount,Le);St.renderInstances(Qe,Nt,Pt)}else St.render(Qe,Nt)};function Et(S,B,G){S.transparent===!0&&S.side===si&&S.forceSinglePass===!1?(S.side=un,S.needsUpdate=!0,As(S,B,G),S.side=Ai,S.needsUpdate=!0,As(S,B,G),S.side=si):As(S,B,G)}this.compile=function(S,B,G=null){G===null&&(G=S),h=Ce.get(G),h.init(B),T.push(h),G.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),S!==G&&S.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),h.setupLights();const V=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ie=z.material;if(ie)if(Array.isArray(ie))for(let he=0;he<ie.length;he++){const Me=ie[he];Et(Me,G,z),V.add(Me)}else Et(ie,G,z),V.add(ie)}),h=T.pop(),V},this.compileAsync=function(S,B,G=null){const V=this.compile(S,B,G);return new Promise(z=>{function ie(){if(V.forEach(function(he){we.get(he).currentProgram.isReady()&&V.delete(he)}),V.size===0){z(S);return}setTimeout(ie,10)}Ve.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let ct=null;function Zn(S){ct&&ct(S)}function Hn(){Pi.stop()}function Cc(){Pi.start()}const Pi=new kd;Pi.setAnimationLoop(Zn),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(S){ct=S,se.setAnimationLoop(S),S===null?Pi.stop():Pi.start()},se.addEventListener("sessionstart",Hn),se.addEventListener("sessionend",Cc),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(B),B=se.getCamera()),S.isScene===!0&&S.onBeforeRender(M,S,B,P),h=Ce.get(S,T.length),h.init(B),T.push(h),ee.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),_t.setFromProjectionMatrix(ee,Xn,B.reversedDepth),Z=this.localClippingEnabled,it=oe.init(this.clippingPlanes,Z),m=q.get(S,E.length),m.init(),E.push(m),se.enabled===!0&&se.isPresenting===!0){const ie=M.xr.getDepthSensingMesh();ie!==null&&Yo(ie,B,-1/0,M.sortObjects)}Yo(S,B,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ae,pe),Ge=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ge&&Ae.addToRenderList(m,S),this.info.render.frame++,it===!0&&oe.beginShadows();const G=h.state.shadowsArray;Te.render(G,S,B),it===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,z=m.transmissive;if(h.setupLights(),B.isArrayCamera){const ie=B.cameras;if(z.length>0)for(let he=0,Me=ie.length;he<Me;he++){const _e=ie[he];Lc(V,z,S,_e)}Ge&&Ae.render(S);for(let he=0,Me=ie.length;he<Me;he++){const _e=ie[he];Pc(m,S,_e,_e.viewport)}}else z.length>0&&Lc(V,z,S,B),Ge&&Ae.render(S),Pc(m,S,B);P!==null&&A===0&&(Ke.updateMultisampleRenderTarget(P),Ke.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(M,S,B),fe.resetDefaultState(),v=-1,_=null,T.pop(),T.length>0?(h=T[T.length-1],it===!0&&oe.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Yo(S,B,G,V){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)h.pushLight(S),S.castShadow&&h.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||_t.intersectsSprite(S)){V&&ve.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ee);const he=k.update(S),Me=S.material;Me.visible&&m.push(S,he,Me,G,ve.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||_t.intersectsObject(S))){const he=k.update(S),Me=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ve.copy(S.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),ve.copy(he.boundingSphere.center)),ve.applyMatrix4(S.matrixWorld).applyMatrix4(ee)),Array.isArray(Me)){const _e=he.groups;for(let Ie=0,Fe=_e.length;Ie<Fe;Ie++){const Pe=_e[Ie],Qe=Me[Pe.materialIndex];Qe&&Qe.visible&&m.push(S,he,Qe,G,ve.z,Pe)}}else Me.visible&&m.push(S,he,Me,G,ve.z,null)}}const ie=S.children;for(let he=0,Me=ie.length;he<Me;he++)Yo(ie[he],B,G,V)}function Pc(S,B,G,V){const z=S.opaque,ie=S.transmissive,he=S.transparent;h.setupLightsView(G),it===!0&&oe.setGlobalState(M.clippingPlanes,G),V&&Ee.viewport(D.copy(V)),z.length>0&&Ts(z,B,G),ie.length>0&&Ts(ie,B,G),he.length>0&&Ts(he,B,G),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Lc(S,B,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[V.id]===void 0&&(h.state.transmissionRenderTarget[V.id]=new Yi(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?Ss:Yn,minFilter:Wi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const ie=h.state.transmissionRenderTarget[V.id],he=V.viewport||D;ie.setSize(he.z*M.transmissionResolutionScale,he.w*M.transmissionResolutionScale);const Me=M.getRenderTarget(),_e=M.getActiveCubeFace(),Ie=M.getActiveMipmapLevel();M.setRenderTarget(ie),M.getClearColor(X),K=M.getClearAlpha(),K<1&&M.setClearColor(16777215,.5),M.clear(),Ge&&Ae.render(G);const Fe=M.toneMapping;M.toneMapping=bi;const Pe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),h.setupLightsView(V),it===!0&&oe.setGlobalState(M.clippingPlanes,V),Ts(S,G,V),Ke.updateMultisampleRenderTarget(ie),Ke.updateRenderTargetMipmap(ie),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let xt=0,Nt=B.length;xt<Nt;xt++){const Tt=B[xt],St=Tt.object,Le=Tt.geometry,Pt=Tt.material,ot=Tt.group;if(Pt.side===si&&St.layers.test(V.layers)){const dn=Pt.side;Pt.side=un,Pt.needsUpdate=!0,Dc(St,G,V,Le,Pt,ot),Pt.side=dn,Pt.needsUpdate=!0,Qe=!0}}Qe===!0&&(Ke.updateMultisampleRenderTarget(ie),Ke.updateRenderTargetMipmap(ie))}M.setRenderTarget(Me,_e,Ie),M.setClearColor(X,K),Pe!==void 0&&(V.viewport=Pe),M.toneMapping=Fe}function Ts(S,B,G){const V=B.isScene===!0?B.overrideMaterial:null;for(let z=0,ie=S.length;z<ie;z++){const he=S[z],Me=he.object,_e=he.geometry,Ie=he.group;let Fe=he.material;Fe.allowOverride===!0&&V!==null&&(Fe=V),Me.layers.test(G.layers)&&Dc(Me,B,G,_e,Fe,Ie)}}function Dc(S,B,G,V,z,ie){S.onBeforeRender(M,B,G,V,z,ie),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(M,B,G,V,S,ie),z.transparent===!0&&z.side===si&&z.forceSinglePass===!1?(z.side=un,z.needsUpdate=!0,M.renderBufferDirect(G,B,V,z,S,ie),z.side=Ai,z.needsUpdate=!0,M.renderBufferDirect(G,B,V,z,S,ie),z.side=si):M.renderBufferDirect(G,B,V,z,S,ie),S.onAfterRender(M,B,G,V,z,ie)}function As(S,B,G){B.isScene!==!0&&(B=ye);const V=we.get(S),z=h.state.lights,ie=h.state.shadowsArray,he=z.state.version,Me=j.getParameters(S,z.state,ie,B,G),_e=j.getProgramCacheKey(Me);let Ie=V.programs;V.environment=S.isMeshStandardMaterial?B.environment:null,V.fog=B.fog,V.envMap=(S.isMeshStandardMaterial?Bt:qt).get(S.envMap||V.environment),V.envMapRotation=V.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,Ie===void 0&&(S.addEventListener("dispose",J),Ie=new Map,V.programs=Ie);let Fe=Ie.get(_e);if(Fe!==void 0){if(V.currentProgram===Fe&&V.lightsStateVersion===he)return Uc(S,Me),Fe}else Me.uniforms=j.getUniforms(S),S.onBeforeCompile(Me,M),Fe=j.acquireProgram(Me,_e),Ie.set(_e,Fe),V.uniforms=Me.uniforms;const Pe=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pe.clippingPlanes=oe.uniform),Uc(S,Me),V.needsLights=ih(S),V.lightsStateVersion=he,V.needsLights&&(Pe.ambientLightColor.value=z.state.ambient,Pe.lightProbe.value=z.state.probe,Pe.directionalLights.value=z.state.directional,Pe.directionalLightShadows.value=z.state.directionalShadow,Pe.spotLights.value=z.state.spot,Pe.spotLightShadows.value=z.state.spotShadow,Pe.rectAreaLights.value=z.state.rectArea,Pe.ltc_1.value=z.state.rectAreaLTC1,Pe.ltc_2.value=z.state.rectAreaLTC2,Pe.pointLights.value=z.state.point,Pe.pointLightShadows.value=z.state.pointShadow,Pe.hemisphereLights.value=z.state.hemi,Pe.directionalShadowMap.value=z.state.directionalShadowMap,Pe.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Pe.spotShadowMap.value=z.state.spotShadowMap,Pe.spotLightMatrix.value=z.state.spotLightMatrix,Pe.spotLightMap.value=z.state.spotLightMap,Pe.pointShadowMap.value=z.state.pointShadowMap,Pe.pointShadowMatrix.value=z.state.pointShadowMatrix),V.currentProgram=Fe,V.uniformsList=null,Fe}function Ic(S){if(S.uniformsList===null){const B=S.currentProgram.getUniforms();S.uniformsList=fo.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function Uc(S,B){const G=we.get(S);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function th(S,B,G,V,z){B.isScene!==!0&&(B=ye),Ke.resetTextureUnits();const ie=B.fog,he=V.isMeshStandardMaterial?B.environment:null,Me=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Dr,_e=(V.isMeshStandardMaterial?Bt:qt).get(V.envMap||he),Ie=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Fe=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Pe=!!G.morphAttributes.position,Qe=!!G.morphAttributes.normal,xt=!!G.morphAttributes.color;let Nt=bi;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Nt=M.toneMapping);const Tt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,St=Tt!==void 0?Tt.length:0,Le=we.get(V),Pt=h.state.lights;if(it===!0&&(Z===!0||S!==_)){const tn=S===_&&V.id===v;oe.setState(V,S,tn)}let ot=!1;V.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Pt.state.version||Le.outputColorSpace!==Me||z.isBatchedMesh&&Le.batching===!1||!z.isBatchedMesh&&Le.batching===!0||z.isBatchedMesh&&Le.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Le.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Le.instancing===!1||!z.isInstancedMesh&&Le.instancing===!0||z.isSkinnedMesh&&Le.skinning===!1||!z.isSkinnedMesh&&Le.skinning===!0||z.isInstancedMesh&&Le.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Le.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Le.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Le.instancingMorph===!1&&z.morphTexture!==null||Le.envMap!==_e||V.fog===!0&&Le.fog!==ie||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==oe.numPlanes||Le.numIntersection!==oe.numIntersection)||Le.vertexAlphas!==Ie||Le.vertexTangents!==Fe||Le.morphTargets!==Pe||Le.morphNormals!==Qe||Le.morphColors!==xt||Le.toneMapping!==Nt||Le.morphTargetsCount!==St)&&(ot=!0):(ot=!0,Le.__version=V.version);let dn=Le.currentProgram;ot===!0&&(dn=As(V,B,z));let Qi=!1,fn=!1,Wr=!1;const Lt=dn.getUniforms(),Sn=Le.uniforms;if(Ee.useProgram(dn.program)&&(Qi=!0,fn=!0,Wr=!0),V.id!==v&&(v=V.id,fn=!0),Qi||_!==S){Ee.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Lt.setValue(I,"projectionMatrix",S.projectionMatrix),Lt.setValue(I,"viewMatrix",S.matrixWorldInverse);const ln=Lt.map.cameraPosition;ln!==void 0&&ln.setValue(I,$.setFromMatrixPosition(S.matrixWorld)),Ne.logarithmicDepthBuffer&&Lt.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Lt.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),_!==S&&(_=S,fn=!0,Wr=!0)}if(z.isSkinnedMesh){Lt.setOptional(I,z,"bindMatrix"),Lt.setOptional(I,z,"bindMatrixInverse");const tn=z.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Lt.setValue(I,"boneTexture",tn.boneTexture,Ke))}z.isBatchedMesh&&(Lt.setOptional(I,z,"batchingTexture"),Lt.setValue(I,"batchingTexture",z._matricesTexture,Ke),Lt.setOptional(I,z,"batchingIdTexture"),Lt.setValue(I,"batchingIdTexture",z._indirectTexture,Ke),Lt.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&Lt.setValue(I,"batchingColorTexture",z._colorsTexture,Ke));const En=G.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&re.update(z,G,dn),(fn||Le.receiveShadow!==z.receiveShadow)&&(Le.receiveShadow=z.receiveShadow,Lt.setValue(I,"receiveShadow",z.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Sn.envMap.value=_e,Sn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&B.environment!==null&&(Sn.envMapIntensity.value=B.environmentIntensity),fn&&(Lt.setValue(I,"toneMappingExposure",M.toneMappingExposure),Le.needsLights&&nh(Sn,Wr),ie&&V.fog===!0&&te.refreshFogUniforms(Sn,ie),te.refreshMaterialUniforms(Sn,V,O,W,h.state.transmissionRenderTarget[S.id]),fo.upload(I,Ic(Le),Sn,Ke)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(fo.upload(I,Ic(Le),Sn,Ke),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Lt.setValue(I,"center",z.center),Lt.setValue(I,"modelViewMatrix",z.modelViewMatrix),Lt.setValue(I,"normalMatrix",z.normalMatrix),Lt.setValue(I,"modelMatrix",z.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const tn=V.uniformsGroups;for(let ln=0,Ko=tn.length;ln<Ko;ln++){const Li=tn[ln];qe.update(Li,dn),qe.bind(Li,dn)}}return dn}function nh(S,B){S.ambientLightColor.needsUpdate=B,S.lightProbe.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function ih(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,B,G){const V=we.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),we.get(S.texture).__webglTexture=B,we.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:G,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,B){const G=we.get(S);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0};const rh=I.createFramebuffer();this.setRenderTarget=function(S,B=0,G=0){P=S,w=B,A=G;let V=!0,z=null,ie=!1,he=!1;if(S){const _e=we.get(S);if(_e.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(I.FRAMEBUFFER,null),V=!1;else if(_e.__webglFramebuffer===void 0)Ke.setupRenderTarget(S);else if(_e.__hasExternalTextures)Ke.rebindTextures(S,we.get(S.texture).__webglTexture,we.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Pe=S.depthTexture;if(_e.__boundDepthTexture!==Pe){if(Pe!==null&&we.has(Pe)&&(S.width!==Pe.image.width||S.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(S)}}const Ie=S.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(he=!0);const Fe=we.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Fe[B])?z=Fe[B][G]:z=Fe[B],ie=!0):S.samples>0&&Ke.useMultisampledRTT(S)===!1?z=we.get(S).__webglMultisampledFramebuffer:Array.isArray(Fe)?z=Fe[G]:z=Fe,D.copy(S.viewport),F.copy(S.scissor),H=S.scissorTest}else D.copy(be).multiplyScalar(O).floor(),F.copy(Xe).multiplyScalar(O).floor(),H=$e;if(G!==0&&(z=rh),Ee.bindFramebuffer(I.FRAMEBUFFER,z)&&V&&Ee.drawBuffers(S,z),Ee.viewport(D),Ee.scissor(F),Ee.setScissorTest(H),ie){const _e=we.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,_e.__webglTexture,G)}else if(he){const _e=B;for(let Ie=0;Ie<S.textures.length;Ie++){const Fe=we.get(S.textures[Ie]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ie,Fe.__webglTexture,G,_e)}}else if(S!==null&&G!==0){const _e=we.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_e.__webglTexture,G)}v=-1},this.readRenderTargetPixels=function(S,B,G,V,z,ie,he,Me=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=we.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&he!==void 0&&(_e=_e[he]),_e){Ee.bindFramebuffer(I.FRAMEBUFFER,_e);try{const Ie=S.textures[Me],Fe=Ie.format,Pe=Ie.type;if(!Ne.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-V&&G>=0&&G<=S.height-z&&(S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Me),I.readPixels(B,G,V,z,Re.convert(Fe),Re.convert(Pe),ie))}finally{const Ie=P!==null?we.get(P).__webglFramebuffer:null;Ee.bindFramebuffer(I.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(S,B,G,V,z,ie,he,Me=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=we.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&he!==void 0&&(_e=_e[he]),_e)if(B>=0&&B<=S.width-V&&G>=0&&G<=S.height-z){Ee.bindFramebuffer(I.FRAMEBUFFER,_e);const Ie=S.textures[Me],Fe=Ie.format,Pe=Ie.type;if(!Ne.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Qe),I.bufferData(I.PIXEL_PACK_BUFFER,ie.byteLength,I.STREAM_READ),S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Me),I.readPixels(B,G,V,z,Re.convert(Fe),Re.convert(Pe),0);const xt=P!==null?we.get(P).__webglFramebuffer:null;Ee.bindFramebuffer(I.FRAMEBUFFER,xt);const Nt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await dp(I,Nt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Qe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ie),I.deleteBuffer(Qe),I.deleteSync(Nt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,B=null,G=0){const V=Math.pow(2,-G),z=Math.floor(S.image.width*V),ie=Math.floor(S.image.height*V),he=B!==null?B.x:0,Me=B!==null?B.y:0;Ke.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,he,Me,z,ie),Ee.unbindTexture()};const sh=I.createFramebuffer(),oh=I.createFramebuffer();this.copyTextureToTexture=function(S,B,G=null,V=null,z=0,ie=null){ie===null&&(z!==0?(_s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=z,z=0):ie=0);let he,Me,_e,Ie,Fe,Pe,Qe,xt,Nt;const Tt=S.isCompressedTexture?S.mipmaps[ie]:S.image;if(G!==null)he=G.max.x-G.min.x,Me=G.max.y-G.min.y,_e=G.isBox3?G.max.z-G.min.z:1,Ie=G.min.x,Fe=G.min.y,Pe=G.isBox3?G.min.z:0;else{const En=Math.pow(2,-z);he=Math.floor(Tt.width*En),Me=Math.floor(Tt.height*En),S.isDataArrayTexture?_e=Tt.depth:S.isData3DTexture?_e=Math.floor(Tt.depth*En):_e=1,Ie=0,Fe=0,Pe=0}V!==null?(Qe=V.x,xt=V.y,Nt=V.z):(Qe=0,xt=0,Nt=0);const St=Re.convert(B.format),Le=Re.convert(B.type);let Pt;B.isData3DTexture?(Ke.setTexture3D(B,0),Pt=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ke.setTexture2DArray(B,0),Pt=I.TEXTURE_2D_ARRAY):(Ke.setTexture2D(B,0),Pt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);const ot=I.getParameter(I.UNPACK_ROW_LENGTH),dn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Qi=I.getParameter(I.UNPACK_SKIP_PIXELS),fn=I.getParameter(I.UNPACK_SKIP_ROWS),Wr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Tt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Tt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ie),I.pixelStorei(I.UNPACK_SKIP_ROWS,Fe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Pe);const Lt=S.isDataArrayTexture||S.isData3DTexture,Sn=B.isDataArrayTexture||B.isData3DTexture;if(S.isDepthTexture){const En=we.get(S),tn=we.get(B),ln=we.get(En.__renderTarget),Ko=we.get(tn.__renderTarget);Ee.bindFramebuffer(I.READ_FRAMEBUFFER,ln.__webglFramebuffer),Ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ko.__webglFramebuffer);for(let Li=0;Li<_e;Li++)Lt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,we.get(S).__webglTexture,z,Pe+Li),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,we.get(B).__webglTexture,ie,Nt+Li)),I.blitFramebuffer(Ie,Fe,he,Me,Qe,xt,he,Me,I.DEPTH_BUFFER_BIT,I.NEAREST);Ee.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||we.has(S)){const En=we.get(S),tn=we.get(B);Ee.bindFramebuffer(I.READ_FRAMEBUFFER,sh),Ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,oh);for(let ln=0;ln<_e;ln++)Lt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,En.__webglTexture,z,Pe+ln):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,En.__webglTexture,z),Sn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,tn.__webglTexture,ie,Nt+ln):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,tn.__webglTexture,ie),z!==0?I.blitFramebuffer(Ie,Fe,he,Me,Qe,xt,he,Me,I.COLOR_BUFFER_BIT,I.NEAREST):Sn?I.copyTexSubImage3D(Pt,ie,Qe,xt,Nt+ln,Ie,Fe,he,Me):I.copyTexSubImage2D(Pt,ie,Qe,xt,Ie,Fe,he,Me);Ee.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Sn?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(Pt,ie,Qe,xt,Nt,he,Me,_e,St,Le,Tt.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(Pt,ie,Qe,xt,Nt,he,Me,_e,St,Tt.data):I.texSubImage3D(Pt,ie,Qe,xt,Nt,he,Me,_e,St,Le,Tt):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ie,Qe,xt,he,Me,St,Le,Tt.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ie,Qe,xt,Tt.width,Tt.height,St,Tt.data):I.texSubImage2D(I.TEXTURE_2D,ie,Qe,xt,he,Me,St,Le,Tt);I.pixelStorei(I.UNPACK_ROW_LENGTH,ot),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,dn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Qi),I.pixelStorei(I.UNPACK_SKIP_ROWS,fn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Wr),ie===0&&B.generateMipmaps&&I.generateMipmap(Pt),Ee.unbindTexture()},this.initRenderTarget=function(S){we.get(S).__webglFramebuffer===void 0&&Ke.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ke.setTextureCube(S,0):S.isData3DTexture?Ke.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ke.setTexture2DArray(S,0):Ke.setTexture2D(S,0),Ee.unbindTexture()},this.resetState=function(){w=0,A=0,P=null,Ee.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}function Qt(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new en;let l=0;for(let f=0;f<n.length;++f){const u=n[f];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,f),l+=p}}if(t){let f=0;const u=[];for(let d=0;d<n.length;++d){const p=n[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+f);f+=n[d].attributes.position.count}c.setIndex(u)}for(const f in s){const u=Vu(s[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(const f in o){const u=o[f][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<u;++d){const p=[];for(let y=0;y<o[f].length;++y)p.push(o[f][y][d]);const g=Vu(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(g)}}return c}function Vu(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){const f=n[l];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}const o=new e(s),a=new vn(o,t,i);let c=0;for(let l=0;l<n.length;++l){const f=n[l];if(f.isInterleavedBufferAttribute){const u=c/t;for(let d=0,p=f.count;d<p;d++)for(let g=0;g<t;g++){const y=f.getComponent(d,g);a.setComponent(d+u,g,y)}}else o.set(f.array,c);c+=f.count*t}return r!==void 0&&(a.gpuType=r),a}const Xd=[{id:"knife",name:"Cuchillo Táctico",slot:"melee",price:0,dmg:30,rpm:190,range:2.2,twoHanded:!1},{id:"fists",name:"Puños / Muñequeras",slot:"melee",price:0,dmg:12,rpm:150,range:2.6,twoHanded:!0},{id:"bat",name:"Bate de Béisbol",slot:"melee",price:100,dmg:26,rpm:90,range:3.2,twoHanded:!0},{id:"pipe",name:"Tubería de Acero",slot:"melee",price:180,dmg:22,rpm:110,range:3,twoHanded:!1},{id:"chair",name:"Silla Metálica",slot:"melee",price:320,dmg:34,rpm:60,range:3,twoHanded:!0},{id:"extinguisher",name:"Extintor",slot:"melee",price:520,dmg:28,rpm:80,range:3,twoHanded:!1},{id:"hammer",name:"Martillo de Campeón",slot:"melee",price:10500,dmg:60,rpm:45,range:3.4,twoHanded:!0},{id:"pistol",name:"Pistola",slot:"gun1",price:0,dmg:16,rpm:300,mag:12,reserve:120,spread:.014,range:55,auto:!1,twoHanded:!1},{id:"revolver",name:"Revólver Pesado",slot:"gun1",price:450,dmg:38,rpm:110,mag:6,reserve:120,spread:.008,range:65,auto:!1,twoHanded:!1},{id:"duals",name:"Pistolas Duales",slot:"gun1",price:980,dmg:14,rpm:420,mag:24,reserve:120,spread:.03,range:45,auto:!1,twoHanded:!0},{id:"ak27",name:"AK-27",slot:"gun2",price:0,dmg:22,rpm:600,mag:30,reserve:120,spread:.02,range:90,auto:!0,twoHanded:!0},{id:"shotgun",name:"Escopeta de Corredera",slot:"gun2",price:1750,dmg:14,pellets:7,rpm:70,mag:6,reserve:120,spread:.07,range:30,auto:!1,twoHanded:!0},{id:"sniper",name:"Rifle Francotirador",slot:"gun2",price:4200,dmg:95,rpm:40,mag:5,reserve:120,spread:.001,range:220,auto:!1,twoHanded:!0,scope:!0},{id:"mg",name:"Ametralladora Pesada",slot:"gun2",price:7e4,killsReq:2e3,dmg:18,rpm:900,mag:100,reserve:200,spread:.035,range:100,auto:!0,twoHanded:!0}],Oo=Object.fromEntries(Xd.map(n=>[n.id,n])),Ca={};function Kn(n,e,t={}){return Ca[n]||(Ca[n]=new De({color:e,roughness:t.rough??.5,metalness:t.metal??.4,emissive:t.emissive??0,emissiveIntensity:t.emissiveIntensity??1})),Ca[n]}const Ot=()=>Kn("steel",3817286,{rough:.35,metal:.85}),tt=()=>Kn("dark",2303531,{rough:.45,metal:.7}),zn=()=>Kn("wood",8015656,{rough:.65,metal:.05}),ci=()=>Kn("poly",3027768,{rough:.7,metal:.15}),jn=()=>Kn("gold",13214247,{rough:.3,metal:.9}),Ur=()=>Kn("glow",6750054,{emissive:2271778,emissiveIntensity:2,rough:.4}),qd=()=>Kn("redglow",16733508,{emissive:11149841,emissiveIntensity:1.6});function ge(n,e,t,i,r=0,s=0,o=0,a=null){const c=new ce(new Je(n,e,t),i);return c.position.set(r,s,o),a&&c.rotation.set(a[0]||0,a[1]||0,a[2]||0),c}function lt(n,e,t,i,r=0,s=0,o=0,a=12,c=null){const l=new ce(new Kt(n,e,t,a),i);return l.position.set(r,s,o),c&&l.rotation.set(c[0]||0,c[1]||0,c[2]||0),l}function Mn(n,e,t){const i=new Ct;if(i.name="rightGrip",i.position.copy(e),n.add(i),n.userData.rightGrip=i,t){const r=new Ct;r.name="leftGrip",r.position.copy(t),n.add(r),n.userData.leftGrip=r}}function $i(n,e){const t=new Ct;t.name="muzzle",t.position.copy(e),n.add(t),n.userData.muzzle=t}function Tl(){const n=new ft,e=ge(.07,.075,.34,Ot(),0,.05,-.06);e.name="slide",n.add(e);for(let r=0;r<4;r++)n.add(ge(.074,.008,.02,tt(),0,.05,-.16+r*.06));n.add(lt(.018,.018,.36,tt(),0,.05,-.06,10,[Math.PI/2,0,0])),n.add(ge(.02,.025,.03,tt(),0,.095,-.2)),n.add(ge(.02,.025,.03,tt(),0,.095,.06)),n.add(ge(.008,.012,.008,Ur(),0,.112,-.2)),n.add(ge(.012,.012,.012,Ur(),0,.106,.06));const t=ge(.065,.17,.09,ci(),0,-.07,.08,[.25,0,0]);n.add(t),n.add(ge(.07,.05,.095,zn(),0,-.12,.1,[.25,0,0])),n.add(ge(.06,.02,.1,tt(),0,-.015,.03)),n.add(ge(.018,.05,.02,tt(),0,-.03,.01)),n.add(ge(.03,.02,.05,Ot(),0,-.005,.02,[0,0,.6]));const i=ge(.05,.12,.07,tt(),0,-.1,.09);return i.name="mag",n.add(i),Mn(n,new b(0,-.06,.08),null),$i(n,new b(0,.05,-.25)),n.userData.slide=e,n.userData.mag=i,n}function Bx(){const n=new ft;n.add(ge(.06,.07,.26,Ot(),0,.06,-.1)),n.add(lt(.016,.016,.3,tt(),0,.06,-.12,10,[Math.PI/2,0,0]));const e=lt(.05,.05,.11,Ot(),0,.05,.06,8);e.rotation.x=Math.PI/2,e.name="cyl",n.add(e);for(let t=0;t<6;t++){const i=t/6*Math.PI*2;n.add(lt(.012,.012,.115,tt(),Math.cos(i)*.028,.05+Math.sin(i)*.028,.06,6,[Math.PI/2,0,0]))}return n.add(ge(.018,.024,.03,tt(),0,.1,-.2)),n.add(ge(.008,.012,.01,Ur(),0,.116,-.2)),n.add(ge(.06,.16,.08,zn(),0,-.06,.1,[.35,0,0])),n.add(ge(.065,.045,.085,jn(),0,-.1,.12,[.35,0,0])),n.add(ge(.016,.045,.016,Ot(),0,-.01,.02,[0,0,.3])),Mn(n,new b(0,-.05,.1),null),$i(n,new b(0,.06,-.28)),n.userData.cyl=e,n}function zx(){const n=new ft,e=Tl();e.position.set(0,0,-.02),n.add(e);const t=Tl();return t.scale.x=-1,t.position.set(-.28,-.02,-.02),n.add(t),n.userData.primary=e,n.userData.secondary=t,n.userData.slide=e.userData.slide,n.userData.mag=e.userData.mag,Mn(n,new b(0,-.06,.06),new b(-.28,-.08,.06)),$i(n,new b(0,.05,-.27)),n}function kx(){const n=new ft,e=ge(.08,.09,.5,Ot(),0,.02,-.05);n.add(e),n.add(lt(.02,.02,.5,tt(),0,.05,-.5,10,[Math.PI/2,0,0])),n.add(lt(.032,.032,.1,tt(),0,.05,-.68,10,[Math.PI/2,0,0])),n.add(ge(.07,.07,.22,zn(),0,.045,-.42));for(let r=0;r<3;r++)n.add(ge(.075,.012,.015,tt(),0,.045,-.48+r*.055));const t=ge(.05,.05,.2,tt(),0,.085,-.1);t.name="slide",n.add(t),n.add(ge(.05,.06,.06,jn(),0,.085,-.22)),n.add(ge(.02,.04,.02,tt(),0,.1,-.7)),n.add(ge(.014,.02,.014,Ur(),0,.125,-.7)),n.add(ge(.09,.16,.1,ci(),0,-.09,.12,[.3,0,0])),n.add(ge(.1,.06,.12,zn(),0,-.05,.04));const i=ge(.055,.2,.09,ci(),0,-.13,-.08,[.35,0,0]);return i.name="mag",n.add(i),n.add(ge(.07,.14,.22,zn(),0,-.01,.32,[-.12,0,0])),n.add(ge(.02,.05,.02,tt(),0,-.03,.02)),Mn(n,new b(0,-.09,.14),new b(0,-.02,-.42)),$i(n,new b(0,.05,-.74)),n.userData.slide=t,n.userData.mag=i,n}function Hx(){const n=new ft;n.add(ge(.075,.09,.45,Ot(),0,.02,-.02)),n.add(lt(.026,.026,.62,tt(),0,.06,-.42,10,[Math.PI/2,0,0])),n.add(lt(.02,.02,.5,tt(),0,.02,-.38,10,[Math.PI/2,0,0]));const e=ge(.08,.07,.16,zn(),0,.02,-.38);n.add(e),n.add(ge(.09,.15,.11,zn(),0,-.05,.14,[.32,0,0])),n.add(ge(.08,.12,.24,zn(),0,0,.34,[-.1,0,0])),n.add(ge(.016,.022,.016,Ur(),0,.08,-.7));const t=ge(.035,.035,.06,jn(),.05,.02,.16);return t.name="bolt",n.add(t),n.add(ge(.02,.05,.02,tt(),0,-.03,.05)),Mn(n,new b(0,-.06,.16),new b(0,0,-.38)),$i(n,new b(0,.06,-.74)),n.userData.pump=e,n.userData.bolt=t,n}function Gx(){const n=new ft;n.add(ge(.07,.085,.55,Ot(),0,.02,-.05)),n.add(lt(.018,.018,.7,tt(),0,.05,-.6,10,[Math.PI/2,0,0])),n.add(lt(.03,.03,.08,tt(),0,.05,-.9,10,[Math.PI/2,0,0]));const e=lt(.045,.045,.34,tt(),0,.13,-.12,14,[Math.PI/2,0,0]);n.add(e),n.add(lt(.052,.052,.05,tt(),0,.13,-.28,14,[Math.PI/2,0,0])),n.add(lt(.008,.008,.01,Ur(),0,.13,-.3,8,[Math.PI/2,0,0])),n.add(ge(.02,.05,.02,tt(),0,.08,.02)),n.add(ge(.02,.05,.02,tt(),0,.08,-.26));const t=lt(.014,.014,.09,jn(),.06,.04,.1,8,[0,0,Math.PI/2]);t.name="bolt",n.add(t),n.add(ge(.085,.16,.1,ci(),0,-.09,.14,[.28,0,0]));const i=ge(.05,.12,.1,tt(),0,-.09,-.06);return i.name="mag",n.add(i),n.add(ge(.08,.13,.26,ci(),0,-.01,.36,[-.08,0,0])),n.add(ge(.1,.02,.3,ci(),0,-.03,.42)),n.add(ge(.02,.05,.02,tt(),0,-.03,.03)),Mn(n,new b(0,-.09,.16),new b(0,-.02,-.4)),$i(n,new b(0,.05,-.95)),n.userData.bolt=t,n.userData.mag=i,n}function Vx(){const n=new ft;n.add(ge(.14,.16,.5,tt(),0,0,-.05));const e=new ft;e.name="barrels",e.position.set(0,.02,-.4);for(let t=0;t<6;t++){const i=t/6*Math.PI*2,r=lt(.022,.022,.6,Ot(),Math.cos(i)*.045,Math.sin(i)*.045,-.3,8,[Math.PI/2,0,0]);e.add(r)}return n.add(e),n.add(lt(.09,.09,.1,Ot(),0,.02,-.36,12,[Math.PI/2,0,0])),n.add(ge(.06,.08,.2,tt(),0,.14,-.3)),n.add(ge(.05,.14,.08,ci(),0,.2,-.2)),n.add(ge(.12,.18,.12,ci(),0,-.12,.12,[.3,0,0])),n.add(ge(.14,.2,.18,jn(),0,-.06,-.05,[.25,0,0])),n.add(ge(.05,.16,.06,tt(),0,-.02,.06)),n.add(ge(.1,.14,.2,ci(),0,-.02,.3,[-.1,0,0])),Mn(n,new b(0,-.1,.14),new b(0,.17,-.3)),$i(n,new b(0,.02,-.72)),n.userData.barrels=e,n}function Wx(){const n=new ft;n.add(lt(.035,.045,.3,tt(),0,-.15,0,10)),n.add(lt(.045,.065,.5,zn(),0,.25,0,12));const e=new ce(new yn(.065,12,10),zn());return e.position.set(0,.5,0),n.add(e),n.add(lt(.037,.037,.04,jn(),0,.02,0,10)),Mn(n,new b(0,-.12,0),new b(0,-.24,0)),n}function Xx(){const n=new ft;n.add(lt(.028,.028,.85,Ot(),0,.1,0,10)),n.add(lt(.036,.036,.08,Ot(),0,.5,0,10)),n.add(lt(.036,.036,.08,Ot(),0,-.28,0,10));for(let e=0;e<3;e++)n.add(lt(.03,.03,.03,tt(),0,-.05+e*.09,0,10));return Mn(n,new b(0,-.2,0),null),n}function qx(){const n=new ft,e=Kn("chairseat",4878245,{rough:.5,metal:.5});n.add(ge(.5,.04,.45,e,0,0,0)),n.add(ge(.5,.55,.04,e,0,.3,-.22));for(const[t,i]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.add(ge(.04,.45,.04,Ot(),t*.22,-.25,i*.18));return n.add(ge(.52,.05,.05,Ot(),0,.02,-.2)),n.add(ge(.52,.05,.05,Ot(),0,.02,.2)),Mn(n,new b(.24,.02,.16),new b(-.24,.02,.16)),n}function Yx(){const n=new ft,e=lt(.09,.09,.45,Kn("ext",12729134,{rough:.4,metal:.5}),0,.08,0,14);n.add(e);const t=new ce(new yn(.09,14,8,0,Math.PI*2,0,Math.PI/2),Kn("ext",12729134,{rough:.4,metal:.5}));t.position.set(0,.3,0),n.add(t),n.add(lt(.025,.025,.08,Ot(),0,.38,0,10)),n.add(ge(.1,.03,.04,Ot(),.05,.42,0)),n.add(ge(.03,.08,.03,tt(),.09,.38,0));const i=lt(.012,.012,.3,tt(),-.08,.28,0,8,[0,0,.5]);return n.add(i),n.add(ge(.06,.05,.02,qd(),0,.12,.09)),Mn(n,new b(0,-.12,0),null),n}function Kx(){const n=new ft;return n.add(lt(.03,.035,.55,zn(),0,.05,0,10)),n.add(ge(.3,.13,.13,Ot(),0,.38,0)),n.add(ge(.1,.15,.15,tt(),.17,.38,0)),n.add(lt(.045,.045,.02,jn(),-.16,.38,0,12,[0,0,Math.PI/2])),n.add(lt(.032,.032,.06,jn(),0,-.22,0,10)),Mn(n,new b(0,-.05,0),new b(0,-.2,0)),n}function jx(){const n=new ft;n.add(lt(.022,.026,.16,tt(),0,-.1,0,10));for(let r=0;r<3;r++)n.add(lt(.024,.024,.008,jn(),0,-.04-r*.045,0,10));n.add(ge(.085,.022,.05,Ot(),0,.02,0));const e=ge(.016,.3,.045,Ot(),0,.18,0);n.add(e);const t=ge(.01,.28,.012,jn(),0,.17,-.026);n.add(t);const i=new ce(new Uo(.023,.08,4),Ot());return i.position.set(0,.37,0),n.add(i),n.add(ge(.004,.26,.008,qd(),0,.18,.026)),Mn(n,new b(0,-.1,0),null),n}const Zx={knife:jx,pistol:Tl,revolver:Bx,duals:zx,ak27:kx,shotgun:Hx,sniper:Gx,mg:Vx,bat:Wx,pipe:Xx,chair:qx,extinguisher:Yx,hammer:Kx};function $x(n){const e=Zx[n],t=e?e():new ft;return t.traverse(i=>{i.frustumCulled=!1}),t}const Yd=[{id:"grenade",name:"🧨 Granada",slot:"explosive",price:125,desc:"Explota a los 2.5s con daño en área.",stack:3},{id:"dynamite",name:"💣 Dinamita",slot:"explosive",price:175,desc:"Se planta en el suelo y explota a los 3s.",stack:3},{id:"molotov",name:"🔥 Molotov",slot:"explosive",price:210,desc:"Zona de fuego durante 5s.",stack:2},{id:"c4",name:"📡 C4",slot:"explosive",price:320,desc:"Se pega y detonas con [B] o [4].",stack:2},{id:"bandage",name:"🩹 Vendas",slot:"heal",price:55,desc:"+25% de HP al usar.",stack:4},{id:"medkit",name:"🏥 Botiquín",slot:"heal",price:140,desc:"+60% de HP al usar.",stack:2}],xs=Object.fromEntries(Yd.map(n=>[n.id,n])),Ft=(n,e={})=>new De({color:n,roughness:e.rough??.6,metalness:e.metal??.2,emissive:e.emissive??0,emissiveIntensity:e.emissiveIntensity??1});function ni(n,e,t,i,r=0,s=0,o=0){const a=new ce(new Je(n,e,t),i);return a.position.set(r,s,o),a.castShadow=!1,a}function bn(n,e,t,i,r=0,s=0,o=0,a=12){const c=new ce(new Kt(n,e,t,a),i);return c.position.set(r,s,o),c}function uc(n){const e=new ft,t=new Ct;if(t.name="grip",n==="grenade"){const i=new ce(new yn(.09,14,12),Ft(4152634,{rough:.5}));i.scale.y=1.25,e.add(i),e.add(bn(.028,.028,.05,Ft(9080728,{metal:.8}),0,.13,0)),e.add(bn(.014,.014,.07,Ft(12172999,{metal:.9}),.035,.15,0)),e.add(new ce(new rc(.03,.008,8,14),Ft(12172999,{metal:.9})).translateX(.05).translateY(.17))}else if(n==="dynamite"){const i=Ft(10234659,{rough:.55});for(let s=0;s<3;s++)e.add(bn(.035,.035,.3,i,(s-1)*.075,0,0));e.add(ni(.24,.06,.09,Ft(8022610),0,-.02,0));const r=bn(.006,.006,.12,Ft(14274472),0,.2,0);r.rotation.z=.3,e.add(r)}else if(n==="molotov"){const i=new De({color:8367722,transparent:!0,opacity:.75,roughness:.2});e.add(bn(.06,.075,.26,i,0,0,0)),e.add(bn(.035,.035,.08,Ft(9067051),0,.17,0));const r=bn(.014,.014,.12,Ft(15262415),.02,.26,0);r.rotation.z=.4,e.add(r);const s=bn(.05,.065,.14,Ft(13073198,{emissive:5579264}),0,-.04,0);e.add(s)}else if(n==="c4"){e.add(ni(.22,.1,.12,Ft(9407094,{rough:.8}))),e.add(ni(.1,.05,.02,Ft(2237996,{rough:.4}),0,.02,.065)),e.add(ni(.02,.03,.02,Ft(16729156,{emissive:8917265}),.035,.02,.08)),e.add(ni(.02,.03,.02,Ft(4521796,{emissive:1131537}),-.035,.02,.08));const i=bn(.005,.005,.2,Ft(14505301),.12,-.02,0);i.rotation.z=Math.PI/2,e.add(i)}else n==="medkit"?(e.add(ni(.26,.18,.14,Ft(15263976,{rough:.45}))),e.add(ni(.14,.04,.02,Ft(13644844),0,.03,.075)),e.add(ni(.04,.12,.02,Ft(13644844),0,.03,.075)),e.add(ni(.28,.03,.16,Ft(13224393),0,.105,0))):(e.add(bn(.05,.05,.18,Ft(15787730,{rough:.85}))),e.add(bn(.052,.052,.03,Ft(14207920),0,.075,0)),e.add(bn(.052,.052,.03,Ft(14207920),0,-.045,0)));return e.add(t),e.userData.grip=t,e}const Jx=[{id:"common",name:"Común",color:"#9ca3af",mult:1},{id:"rare",name:"Raro",color:"#60a5fa",mult:1.25},{id:"epic",name:"Épico",color:"#c084fc",mult:1.5},{id:"legendary",name:"Legendario",color:"#fbbf24",mult:2}];Object.fromEntries(Jx.map(n=>[n.id,n]));const Qx=3e3,ev=[{id:"fury",name:"Furia",icon:"🔥",rarity:"rare",price:300,desc:"+40% de daño durante unos segundos."},{id:"speed",name:"Adrenalina",icon:"💨",rarity:"common",price:200,desc:"+50% de velocidad de movimiento."},{id:"armor",name:"Piel de Acero",icon:"🛡️",rarity:"epic",price:650,desc:"-50% de daño recibido."},{id:"regen",name:"Segundo Aire",icon:"❤️",rarity:"rare",price:400,desc:"Regenera 15 HP/s mientras dura."},{id:"leap",name:"Salto del Campeón",icon:"🦵",rarity:"common",price:250,desc:"Súper salto inmediato."},{id:"ghost",name:"Espectro",icon:"👻",rarity:"legendary",price:1200,desc:"Los bots te pierden de vista."},{id:"magnet",name:"Imán de Monedas",icon:"🧲",rarity:"common",price:180,desc:"Doble dinero por eliminación."},{id:"quake",name:"Sismo",icon:"🌋",rarity:"epic",price:700,desc:"Onda de choque que empuja y daña alrededor."}],tv=Object.fromEntries(ev.map(n=>[n.id,n]));function nv(n=1){return Qx+(Math.max(1,n)-1)*750}let yi=null,oi=null,ls=null,cs=!1,Kd=!1,dc=.8,Al=.5,Sr=null;function Nr(){if(typeof window>"u")return null;if(!yi){const n=window.AudioContext||window.webkitAudioContext;if(!n)return null;yi=new n,oi=yi.createGain(),oi.gain.value=cs?0:dc,oi.connect(yi.destination),ls=yi.createGain(),ls.gain.value=Al,ls.connect(oi)}return yi.state==="suspended"&&yi.resume().catch(()=>{}),yi}function jd(n,e,t,i,r){const s=n.gain;s.setValueAtTime(1e-4,e),s.linearRampToValueAtTime(t,e+i),s.exponentialRampToValueAtTime(1e-4,e+i+r)}function bt({freq:n=440,freqEnd:e=null,type:t="square",peak:i=.2,attack:r=.005,decay:s=.15,delay:o=0,dest:a=null}){const c=Nr();if(!c)return;const l=c.currentTime+o,f=c.createOscillator(),u=c.createGain();f.type=t,f.frequency.setValueAtTime(n,l),e!=null&&f.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+r+s),jd(u,l,i,r,s),f.connect(u).connect(a||oi),f.start(l),f.stop(l+r+s+.05)}function sn({peak:n=.25,attack:e=.002,decay:t=.12,delay:i=0,filterFreq:r=1800,type:s="lowpass",q:o=.8,dest:a=null}){const c=Nr();if(!c)return;const l=c.currentTime+i,f=e+t+.05,u=c.createBuffer(1,Math.ceil(c.sampleRate*f),c.sampleRate),d=u.getChannelData(0);for(let m=0;m<d.length;m++)d[m]=Math.random()*2-1;const p=c.createBufferSource();p.buffer=u;const g=c.createBiquadFilter();g.type=s,g.frequency.value=r,g.Q.value=o;const y=c.createGain();jd(y,l,n,e,t),p.connect(g).connect(y).connect(a||oi),p.start(l)}function fc(){oi&&(oi.gain.value=cs||Kd?0:dc)}function Zd(n){Kd=!!n,fc()}function iv(n){dc=Math.max(0,Math.min(1,Number(n)||0)),fc()}function rv(n){Al=Math.max(0,Math.min(1,Number(n)||0)),ls&&(ls.gain.value=Al)}function sv(){return cs=!cs,fc(),cs}function ov(){Nr()}function $d(n="pistol"){switch(n){case"ak27":sn({peak:.3,decay:.09,filterFreq:2200}),bt({freq:160,freqEnd:70,type:"sawtooth",peak:.22,decay:.09});break;case"shotgun":sn({peak:.4,decay:.22,filterFreq:1200}),bt({freq:110,freqEnd:45,type:"sawtooth",peak:.3,decay:.2});break;case"sniper":sn({peak:.42,decay:.3,filterFreq:3200,type:"highpass"}),bt({freq:220,freqEnd:50,type:"sawtooth",peak:.3,decay:.28});break;case"mg":sn({peak:.26,decay:.06,filterFreq:2600}),bt({freq:180,freqEnd:80,type:"square",peak:.18,decay:.06});break;case"revolver":sn({peak:.34,decay:.16,filterFreq:1800}),bt({freq:140,freqEnd:60,type:"sawtooth",peak:.24,decay:.15});break;default:sn({peak:.28,decay:.1,filterFreq:2400}),bt({freq:190,freqEnd:80,type:"square",peak:.2,decay:.09})}}function av(){Jd("mag"),bt({freq:320,type:"square",peak:.12,decay:.06,delay:.12}),lv()}function Jd(n="mag"){n==="bolt"?(sn({peak:.16,decay:.07,filterFreq:3e3,type:"highpass"}),bt({freq:520,type:"square",peak:.1,decay:.05})):(sn({peak:.14,decay:.06,filterFreq:2400,type:"highpass"}),bt({freq:420,type:"square",peak:.09,decay:.05}))}function lv(){sn({peak:.2,decay:.08,filterFreq:2800,type:"highpass"}),bt({freq:300,freqEnd:140,type:"square",peak:.14,decay:.08})}function Rl(n=!1){sn({peak:.2,decay:.08,filterFreq:1400}),n&&bt({freq:240,freqEnd:90,type:"sawtooth",peak:.24,decay:.12})}function cv(){bt({freq:220,freqEnd:90,type:"sawtooth",peak:.22,decay:.2}),sn({peak:.14,decay:.15,filterFreq:900})}function uv(){bt({freq:880,type:"square",peak:.1,decay:.06}),bt({freq:1320,type:"square",peak:.08,decay:.08,delay:.05})}function hc(){sn({peak:.5,decay:.5,filterFreq:700}),bt({freq:90,freqEnd:30,type:"sawtooth",peak:.4,decay:.5})}function Bo(){bt({freq:1180,type:"sine",peak:.24,decay:.9}),bt({freq:1570,type:"sine",peak:.16,decay:1.1,delay:.02})}function zo(){bt({freq:660,type:"square",peak:.14,decay:.08}),bt({freq:990,type:"square",peak:.14,decay:.12,delay:.08})}function Cl(){bt({freq:200,type:"sawtooth",peak:.16,decay:.18}),bt({freq:150,type:"sawtooth",peak:.16,decay:.22,delay:.1})}function dv(){sn({peak:.16,decay:.3,filterFreq:800})}function fv(){sn({peak:.18,decay:.16,filterFreq:1600,type:"highpass"})}function hv(n=!1){bt({freq:n?1050:740,type:"square",peak:.12,decay:n?.2:.09})}function pv(){sn({peak:.3,attack:.01,decay:.5,filterFreq:1e3})}function mv(){bt({freq:60,type:"sine",peak:.3,decay:.18}),bt({freq:55,type:"sine",peak:.26,decay:.16,delay:.24})}function Qd(){bt({freq:520,type:"square",peak:.14,decay:.1}),bt({freq:780,type:"square",peak:.14,decay:.16,delay:.1})}function gv(){const n=Nr();if(!n||Sr)return;const e=n.createBuffer(1,n.sampleRate*2,n.sampleRate),t=e.getChannelData(0);for(let o=0;o<t.length;o++)t[o]=Math.random()*2-1;const i=n.createBufferSource();i.buffer=e,i.loop=!0;const r=n.createBiquadFilter();r.type="bandpass",r.frequency.value=600;const s=n.createGain();s.gain.value=.12,i.connect(r).connect(s).connect(oi),i.start(),Sr={src:i,g:s}}function _v(){if(Sr){try{Sr.g.gain.setTargetAtTime(1e-4,Nr().currentTime,.2),Sr.src.stop(Nr().currentTime+.6)}catch{}Sr=null}}const xv=1/40;function Er(n,e={}){return new De({color:n,roughness:e.rough??.6,metalness:e.metal??.1,emissive:e.emissive??0,emissiveIntensity:e.emissiveIntensity??1})}function Wu(n,e=1){const t=new ft,i=Er(n.skin,{rough:.55}),r=new ce(new yn(.055,12,10),i);r.scale.set(1,.85,1.05),t.add(r);const s=new ce(new Io(.018,.045,4,8),i);s.position.set(e*.045,.012,.01),s.rotation.z=e*.9,t.add(s);for(let l=0;l<3;l++){const f=new ce(new yn(.014,8,6),i);f.position.set((l-1)*.03,.035,-.035),t.add(f)}const o=new ce(new Kt(.052,.052,.05,12),Er(12729147,{rough:.7}));o.position.y=-.06,t.add(o);const a=new ce(new Kt(.053,.053,.012,12),Er(15921906,{rough:.7}));a.position.y=-.05,t.add(a);const c=new ce(new Kt(.053,.053,.012,12),Er(3235228,{rough:.7}));return c.position.y=-.072,t.add(c),t.userData.skin=i,t}function Xu(n){const e=new ce(new Io(.052,1,4,10),Er(n.sleeve,{rough:.75}));e.geometry.translate(0,.5,0);const t=new ce(new Kt(.058,.058,.05,12),Er(15921906,{rough:.8}));return t.position.y=1,e.add(t),e}function vv(n,e=null,t={}){const i={skin:"#"+(e?.skinColor!=null?e.skinColor.toString(16).padStart(6,"0"):"e7b899"),sleeve:"#"+(e?.shirtColor!=null?e.shirtColor.toString(16).padStart(6,"0"):"315d9c")},r=new ft;r.name="fpRig",n.add(r);const s=new b(.26,-.34,.08),o=new b(-.26,-.34,.08),a=Wu(i,1),c=Wu(i,-1);r.add(a),r.add(c);const l=Xu(i),f=Xu(i);r.add(l),r.add(f);const u=new ft;u.name="weaponRig",r.add(u);const d={moving:0,sprinting:!1,crouch:!1,airborne:!1,aiming:!1,aimBlend:0,dying:!1,slotKind:"melee",oneHanded:!1,weapon:null,parts:{},swayX:0,swayY:0,bobT:0,recoil:0,spinSpeed:0,airBlend:0,landK:0,action:null,actionStart:0,actionDur:0,leftForceVisible:!1,slideTilt:0},p={pos:new b(.26,-.3,-.6),rot:new cn(.03,.16,-.02)},g={pos:new b(0,-.125,-.5),rot:new cn(0,0,0)},y={pos:new b(.24,-.28,-.5),rot:new cn(.15,-.25,.1)},m={pos:new b(.18,-.26,-.42),rot:new cn(.1,.15,0)};let h=y,E=g;function T(){d.weapon&&(u.remove(d.weapon),d.weapon.traverse(N=>{N.geometry&&N.geometry.dispose()}),d.weapon=null,d.parts={})}function M(N){const W={};if(N.traverse(O=>{O.name==="slide"&&(W.slide=O),O.name==="mag"&&(W.mag=O),O.name==="cyl"&&(W.cyl=O),O.name==="barrels"&&(W.barrels=O),O.name==="bolt"&&(W.bolt=O),O.name==="pump"&&(W.pump=O),O.name==="rightGrip"&&(W.rightGrip=O),O.name==="leftGrip"&&(W.leftGrip=O),O.name==="grip"&&(W.rightGrip=O),O.name==="muzzle"&&(W.muzzle=O)}),!W.rightGrip){const O=new Ct;N.add(O),W.rightGrip=O}return W}function C(N,W="gun",{oneHanded:O=!1}={}){T(),d.slotKind=W,d.oneHanded=!!O,N&&(d.weapon=N,d.parts=M(N),u.add(N)),W==="gun"?(h=p,E=g):W==="item"?(h=m,E=m):(h=y,E=y),d.action=null}function w(N,W){d.action=N,d.actionStart=performance.now(),d.actionDur=Math.max(100,W||500)}const A=new b,P=new b,v=new Ti,_=new Ti,D=new b(0,1,0);function F(N,W,O,ae,pe,be){N.position.copy(ae),pe&&N.quaternion.copy(pe),A.copy(O).sub(ae);const Xe=Math.max(.12,A.length());W.position.copy(ae),v.setFromUnitVectors(D,A.normalize()),W.quaternion.copy(v),W.scale.set(1,Xe,1),W.visible=!0,N.visible=!0,W.userData.side=be}function H(N,W=performance.now()){const O=Math.min(N,.1);n.updateMatrixWorld(),d.aimBlend+=((d.aiming&&d.slotKind==="gun"?1:0)-d.aimBlend)*Math.min(1,O*12),d.recoil=Math.max(0,d.recoil-O*6),d.spinSpeed=Math.max(0,d.spinSpeed-O*30),d.swayX*=Math.max(0,1-O*6),d.swayY*=Math.max(0,1-O*6),d.airBlend+=((d.airborne?1:0)-d.airBlend)*Math.min(1,O*9),d.landK=Math.max(0,d.landK-O*4);const ae=d.moving*(d.sprinting?.03:.016)*(1-d.aimBlend*.7);d.bobT+=O*(d.sprinting?13:9)*Math.max(.3,d.moving);const pe=Math.cos(d.bobT)*ae,be=Math.abs(Math.sin(d.bobT))*ae*.8,Xe=Math.sin(W*.0016)*.0035*(1-d.aimBlend*.5);u.position.lerpVectors(h.pos,E.pos,d.aimBlend),u.rotation.set(wt.lerp(h.rot.x,E.rot.x,d.aimBlend),wt.lerp(h.rot.y,E.rot.y,d.aimBlend),wt.lerp(h.rot.z,E.rot.z,d.aimBlend)),u.position.x+=pe-d.swayX*.02,u.position.y+=be+Xe-d.swayY*.02-(d.crouch?.03:0)-d.slideTilt*.05-d.airBlend*.045-d.landK*.09,u.position.z+=d.recoil*.07,u.rotation.x-=d.recoil*.14-d.airBlend*.1-d.landK*.22,u.rotation.z+=d.slideTilt*.25;let $e=-1;if(d.action&&($e=Math.min(1,(W-d.actionStart)/d.actionDur),$e>=1&&(d.action=null)),d.action==="reload"&&d.weapon){const $=$e;u.rotation.z+=Math.sin(Math.min($*4,1)*Math.PI*.5)*.55,u.rotation.x+=Math.sin(Math.min($*4,1)*Math.PI*.5)*.2;const ve=d.parts.mag;if(ve){const Ge=ve.userData.homeY??(ve.userData.homeY=ve.position.y);if($<.35)ve.visible=!0,ve.position.y=Ge-$/.35*.3;else if($<.65){ve.visible=$>.45;const Xt=Math.max(0,($-.45)/.2);ve.position.y=Ge-(1-Xt)*.3}else ve.visible=!0,ve.position.y=Ge}const ye=d.parts.slide||d.parts.bolt;if(ye&&$>.72){const Ge=($-.72)/.28;ye.userData.homeZ??=ye.position.z,ye.position.z=ye.userData.homeZ+Math.sin(Ge*Math.PI)*.09}if(d.parts.pump&&$>.72){const Ge=($-.72)/.28;d.parts.pump.userData.homeZ??=d.parts.pump.position.z,d.parts.pump.position.z=d.parts.pump.userData.homeZ+Math.sin(Ge*Math.PI)*.12}d.parts.cyl&&(d.parts.cyl.rotation.z+=O*18)}else if(d.action==="melee"&&d.weapon){const $=$e,ve=$<.3?-($/.3)*.6:$<.6?-.6+($-.3)/.3*1.6:1-($-.6)/.4;u.rotation.x+=ve*.9,u.rotation.z+=ve*.4,u.position.z+=($<.3?$/.3:1-($-.3)/.7)*.12}else if(d.action==="throw"){const $=$e,ve=$<.35?$/.35*1:1-($-.35)/.65*1.4;u.rotation.x+=ve*.8,u.position.z+=$<.35?$/.35*.18:Math.max(-.3,.18-($-.35)/.3*.55),d.weapon&&$>.5&&(d.weapon.visible=!1)}else if(d.action==="heal"){const $=$e;u.position.y+=Math.sin($*Math.PI)*.18,u.rotation.z+=Math.sin($*Math.PI)*.5,u.rotation.x+=Math.sin($*Math.PI)*.4}else if(d.action==="inspect"){const $=$e;u.rotation.y+=Math.sin($*Math.PI)*1.4,u.rotation.x+=Math.sin($*Math.PI*2)*.3,u.position.z+=Math.sin($*Math.PI)*.1}else if(d.action==="celebrate"){const $=$e;u.position.y+=Math.sin($*Math.PI)*.3,u.rotation.x-=Math.sin($*Math.PI)*.8}else if(d.action==="dash"){const $=$e;u.position.x+=Math.sin($*Math.PI)*.12,u.rotation.z+=Math.sin($*Math.PI)*.4}d.weapon&&(d.weapon.visible=d.weapon.visible&&!(d.action==="throw"&&$e>.5)),d.parts.barrels&&(d.parts.barrels.rotation.z+=O*(8+d.spinSpeed*40)),n.updateMatrixWorld(),u.updateWorldMatrix(!0,!0);let _t=A.set(.18,-.22,-.4),it=_.identity();d.weapon&&d.parts.rightGrip&&(d.parts.rightGrip.getWorldPosition(_t),n.worldToLocal(_t),d.parts.rightGrip.getWorldQuaternion(it),it.premultiply(n.quaternion.clone().invert())),F(a,l,s,_t,it,1);const Z=!d.dying&&(!d.oneHanded||d.action==="reload");let ee=null;if(Z&&d.weapon&&d.parts.leftGrip){ee=new b,d.parts.leftGrip.getWorldPosition(ee),n.worldToLocal(ee);const $=new Ti;d.parts.leftGrip.getWorldQuaternion($),$.premultiply(n.quaternion.clone().invert()),F(c,f,o,ee,$,-1)}else if(Z&&!d.weapon){const $=new b(-.22,-.3+Math.sin(W*.0016)*.006,-.42);F(c,f,o,$,null,-1)}else c.visible=!1,f.visible=!1;t.onUpdate&&t.onUpdate(O)}function X(){d.recoil=Math.min(1,d.recoil+(d.slotKind==="gun"?.5:.2)),d.spinSpeed=Math.min(1.5,d.spinSpeed+.4);const N=d.parts.slide||d.parts.bolt;N&&(N.userData.homeZ??=N.position.z,N.position.z=N.userData.homeZ+.05,setTimeout(()=>{N&&(N.position.z=N.userData.homeZ??N.position.z)},90)),d.parts.muzzle&&t.onMuzzle&&(d.parts.muzzle.getWorldPosition(P),t.onMuzzle(P.clone())),t.onShell&&d.slotKind==="gun"&&(P.set(.3,-.15,-.3),t.onShell(P.clone()))}function K(N,W){d.swayX=wt.clamp(d.swayX+N*.02,-1,1),d.swayY=wt.clamp(d.swayY+W*.02,-1,1)}return{rig:r,setWeapon:C,setPalette(N){if(N&&(N.skinColor!=null&&(a.userData.skin.color.set(N.skinColor),c.userData.skin.color.set(N.skinColor)),N.shirtColor!=null&&(l.material.color.set(N.shirtColor),f.material.color.set(N.shirtColor)),N.skinTexture))try{const W=new jp().load(N.skinTexture);W.colorSpace=mn;for(const O of[a,c])O.userData.skin.map=W,O.userData.skin.color.set(16777215),O.userData.skin.needsUpdate=!0}catch(W){console.warn("[rig] skin texture",W)}},setState(N={}){Object.assign(d,{moving:N.moving??d.moving,sprinting:N.sprinting??d.sprinting,crouch:N.crouch??d.crouch,airborne:N.airborne??d.airborne,aiming:N.aiming??d.aiming,dying:N.dying??d.dying}),N.slideTilt!=null&&(d.slideTilt=N.slideTilt)},playShot:X,playReload:(N=1600)=>w("reload",N),playMelee:(N=450)=>w("melee",N),playThrow:(N=600)=>w("throw",N),playHeal:(N=1400)=>w("heal",N),playInspect:(N=1800)=>w("inspect",N),playCelebrate:(N=1200)=>w("celebrate",N),playDash:(N=300)=>w("dash",N),playLand(N=.6){d.landK=wt.clamp(d.landK+N,0,1)},addSway:K,isBusy:()=>!!d.action,update:H,FP_STEP:xv}}const to=1.484;function yv({camera:n,playerRoot:e,head:t,canvas:i,hooks:r={}}){n.position.set(0,1.62,-.22),n.rotation.set(0,0,0,"YXZ"),e.add(n),t&&(t.visible=!1);const s={yaw:0,pitch:0};let o=!1;const a=vv(n,r.palette??null,r);function c(){s.pitch=wt.clamp(s.pitch,-to,to),n.rotation.set(s.pitch,s.yaw,0,"YXZ")}function l(m){if(!o)return;const h=.0022*(r.sensitivity??1);s.yaw-=m.movementX*h,s.pitch-=m.movementY*h,c(),a.addSway(m.movementX,m.movementY)}function f(){o=document.pointerLockElement===i,r.onLockChange&&r.onLockChange(o)}document.addEventListener("mousemove",l),document.addEventListener("pointerlockchange",f);function u(){if(document.pointerLockElement!==i)try{i.requestPointerLock()}catch{}}function d(){document.pointerLockElement===i&&document.exitPointerLock()}function p(m,h){const E=.006*(r.sensitivity??1);s.yaw-=m*E,s.pitch-=h*E,c()}function g(m,h){a.update(m,h)}function y(m){s.pitch=wt.clamp(s.pitch+m,-to,to),c()}return{vision:s,rig:a,applyLook:c,recoilKick:y,requestLock:u,exitLock:d,isLocked:()=>o,touchLook:p,update:g,setPalette:m=>a.setPalette(m),dispose(){document.removeEventListener("mousemove",l),document.removeEventListener("pointerlockchange",f)}}}const Mv=650,Sv=2200,Ev=9,wv=220,bv=2500,qu=13;function Tv(){return{slideUntil:0,slideReadyAt:0,dashUntil:0,dashReadyAt:0,dashDir:{x:0,z:0}}}function Av(n,e,{grounded:t,sprinting:i}){return!t||e<n.slideReadyAt?!1:(n.slideUntil=e+(i?Mv:380),n.slideReadyAt=e+Sv,!0)}function Rv(n,e,t=0,i=0){if(e<n.dashReadyAt)return!1;const r=Math.hypot(t,i)||1;return n.dashDir.x=t/r,n.dashDir.z=i/r,n.dashUntil=e+wv,n.dashReadyAt=e+bv,!0}const Cv="lucha-libre",Pv="lucha-libre:",We={id:`local-${Math.random().toString(36).slice(2,9)}`,name:"Luchador",guest:!0,outfit:null,skinColor:15186073,shirtColor:3235228,creator:!1},Pl=new Set,Mo=new Set,Lv=[],Nn=new Map;let Pa={},Yu=!1,yr=null,Ll=null;const Dl=new Set,La=new Set;function Ut(){return typeof window<"u"&&window.Legion&&window.Legion.SDK||null}function Dv(){try{return typeof document>"u"?!1:document.querySelector('script[src*="bloxity"], script[src*="legion"]')?!0:Object.prototype.hasOwnProperty.call(window,"Legion")}catch{return!1}}function pc(n=4e3){const e=Ut();return e||!Dv()?Promise.resolve(e):new Promise(t=>{const i=Date.now(),r=setInterval(()=>{const s=Ut();(s||Date.now()-i>=n)&&(clearInterval(r),t(s))},100)})}function Ci(n){return Pv+n}function mt(n,e){for(const t of e)if(typeof n?.[t]=="function")return n[t].bind(n);return null}function ns(n){if(typeof n=="number"&&Number.isFinite(n))return n;if(typeof n=="string"){const e=n.trim().replace("#","");if(/^[0-9a-f]{6}$/i.test(e))return Number.parseInt(e,16);if(/^[0-9a-f]{3}$/i.test(e))return Number.parseInt(e.split("").map(t=>t+t).join(""),16)}return null}function Il(n){if(!n||typeof n!="object")return null;const e=n.avatar&&typeof n.avatar=="object"?n.avatar:n,t=Number(e.armScale??e.armSize??e.avatarScale??e.scale);return{skinColor:ns(e.skinColor??e.skin??e.skinTone??e.bodyColor),shirtColor:ns(e.shirtColor??e.shirt??e.sleeveColor??e.torsoColor??e.topColor),sleeveColor:ns(e.sleeveColor??e.sleeve),gloveColor:ns(e.gloveColor??e.gloves??e.glove),pantsColor:ns(e.pantsColor??e.pants??e.legColor??e.legsColor),armScale:Number.isFinite(t)&&t>0?Math.min(1.3,Math.max(.8,t)):null}}function Ku(n){if(!n||typeof n!="object"||!n.id)return null;const e=Il(n)??{},t={id:n.id,name:n.name??n.displayName??n.username??"Luchador",outfit:n.outfit??n.outfitKey??null,skinColor:e.skinColor,shirtColor:e.shirtColor};return e.sleeveColor!=null&&(t.sleeveColor=e.sleeveColor),e.gloveColor!=null&&(t.gloveColor=e.gloveColor),e.pantsColor!=null&&(t.pantsColor=e.pantsColor),e.armScale!=null&&(t.armScale=e.armScale),Nn.set(n.id,{...Nn.get(n.id)||{},...t}),t}function rs(n){try{n?.game?.setRoomPlayers?.(Array.from(Nn.values()))}catch{}}function no(n){for(const e of Pl)try{e(n)}catch(t){console.warn("[Boxity] onPlayerJoin listener",t)}}function Iv(){try{const n=new URLSearchParams(window.location.search),e=n.get("gameSlug")??n.get("game")??n.get("slug")??n.get("gameId");if(e)return e;const t=window.location.pathname.match(/games\/([\w-]+)/);if(t)return t[1]}catch{}return Cv}async function ef(){const n=await pc();if(n){if(!Yu)try{const l=Iv();await n.init?.({gameId:l,gameSlug:l}),Yu=!0}catch{}try{yr=n.environment??n.env??(typeof n.getEnv=="function"?await n.getEnv():null)??null;const l=n.portal??{},f=typeof l.isInIframe=="function"?l.isInIframe():typeof window<"u"&&window.self!==window.top,u=typeof l.isEmbeddedInLegion=="function"?l.isEmbeddedInLegion():!!f;yr={...yr??{},inIframe:!!f,embeddedInLegion:!!u}}catch{yr=n.env??null}try{await n.game?.loadingStart?.()}catch{}let e=null;const t=n.auth??n;for(const l of["getUser","getCurrentUser","user","me"])try{if(typeof t?.[l]=="function"){if(e=await t[l](),e)break}else if(t?.[l]&&typeof t[l]=="object"){e=t[l];break}}catch{}if(!e)for(const l of["getGuest","getGuestUser","guest"])try{if(typeof t?.[l]=="function"&&(e=await t[l](),e))break}catch{}e&&typeof e=="object"&&(We.id=e.id??e.playerId??We.id,We.name=e.name??e.displayName??e.username??We.name,We.guest=!!(e.guest??e.isGuest??!1),We.creator=!!(e.isCreator??e.creator??e.role==="creator"));try{const l=await n.avatar?.getOutfitKey?.();l&&(We.outfit=l,await n.character?.dress?.(l))}catch{}let i=null;try{i=await n.avatar?.getOutfit?.()}catch{}const r={...Il(e),...Il(i)};for(const l of["skinColor","shirtColor","sleeveColor","gloveColor","pantsColor","armScale"])r[l]!==null&&r[l]!==void 0&&(We[l]=r[l]);try{const l=mt(n.api,["loadData","getData","load","get"]),f=l?await l("profile"):null;f&&typeof f=="object"&&localStorage.getItem(Ci("profile"))===null&&localStorage.setItem(Ci("profile"),JSON.stringify(f))}catch{}try{n.chat?.onMessage?.(l=>{Lv.push({...typeof l=="object"?l:{text:String(l)},at:Date.now()})}),n.chat?.attachBubble?.(We.id)}catch{}try{We.env=yr}catch{}Nn.set(We.id,{id:We.id,name:We.name,outfit:We.outfit,skinColor:We.skinColor,shirtColor:We.shirtColor}),rs(n);const s=n.game??n,o=mt(s,["onPlayerJoin","onPlayerJoined"]),a=mt(s,["onPlayerLeave","onPlayerLeft"]),c=mt(s,["onPlayersChanged","onRoomPlayers","onRoomUpdate"]);if(o)try{o(l=>{Ku(l)&&no(l),rs(n)})}catch{}if(a)try{a(l=>{const f=typeof l=="object"?l?.id:l;if(f&&Nn.delete(f))for(const u of Mo)u(l);rs(n)})}catch{}if(c)try{c(l=>{if(!Array.isArray(l))return;const f=new Set([We.id]);for(const u of l){const d=!Nn.has(u?.id);Ku(u)&&d&&u.id!==We.id&&no(u),f.add(u.id)}for(const u of[...Nn.keys()])if(!f.has(u)&&Nn.delete(u))for(const d of Mo)d({id:u});rs(n)})}catch{}try{await n.game?.loadingEnd?.()}catch{}return no(),We}return no(),We}function Ul(){return We}function tf(n){return Pl.add(n),()=>Pl.delete(n)}function nf(n){return Mo.add(n),()=>Mo.delete(n)}function rf(n){if(n&&typeof n=="object"&&n.id){const e=Nn.get(n.id)||{};Nn.set(n.id,{...e,...n,outfit:e.outfit??We.outfit,skinColor:e.skinColor??We.skinColor,shirtColor:e.shirtColor??We.shirtColor})}return Pa={...Pa,...n},rs(Ut()),Pa}function Uv(){return Array.from(Nn.values())}function sf(n,e){localStorage.setItem(Ci(n),JSON.stringify(e));const t=mt(Ut()?.api,["saveData","setData","save","put"]);if(t)try{Promise.resolve(t(n,e)).catch(()=>{})}catch{}}function of(n,e=null){const t=localStorage.getItem(Ci(n));return t===null?e:JSON.parse(t)}function Nv(){return We.creator||!1}function mc(n=0){const e=mt(Ut()?.api,["submitScore","sendScore","reportScore"]);if(e)try{Promise.resolve(e("kills",n)).catch(()=>{})}catch{}try{const t=JSON.parse(localStorage.getItem(Ci("leaderboard"))||"[]");t.push({id:We.id,name:We.name,kills:n,at:Date.now()}),t.sort((i,r)=>r.kills-i.kills),localStorage.setItem(Ci("leaderboard"),JSON.stringify(t.slice(0,50)))}catch{}return n}function af(n={}){const e=mt(Ut()?.api,["reportDeath","reportEvent"]);if(e)try{Promise.resolve(e("death",n)).catch(()=>{})}catch{}try{const t=JSON.parse(localStorage.getItem(Ci("deaths"))||"[]");t.push({at:Date.now(),id:We.id,...n}),localStorage.setItem(Ci("deaths"),JSON.stringify(t.slice(-50)))}catch{}return!0}function vs(){try{Ut()?.game?.gameplayStart?.()}catch{}}function Ji(){try{Ut()?.game?.gameplayStop?.()}catch{}}function Fv(){return yr}function gc(){const n=Ut(),e=mt(n?.game,["openMenu"])??mt(n?.ui,["openMenu"])??mt(n,["openMenu"]);if(e)try{return e(),Nl(!0),!0}catch{}const t=mt(n?.portal,["showMenu"]);if(t)try{return t(!0),Nl(!0),!0}catch{}return!1}function lf(){const n=Ut(),e=mt(n?.portal,["reportEscape","escape","onEscape"])??mt(n,["reportEscape"]);if(e)try{Promise.resolve(e()).catch(()=>{})}catch{}return!0}function Ov(n=!0){const e=Ut(),t=mt(e?.portal,["showMenu"])??mt(e?.ui,["showMenu"]);if(t)try{return t(!!n),Nl(!!n),!0}catch{}return gc()}function Bv(){return We.outfit??null}function ko(){return{skinColor:We.skinColor??null,shirtColor:We.shirtColor??null,sleeveColor:We.sleeveColor??null,gloveColor:We.gloveColor??null,pantsColor:We.pantsColor??null,armScale:We.armScale??null,outfit:We.outfit??null}}function Nl(n){try{Ll?.({open:n})}catch{}}function cf(n){Ll=n;const e=Ut(),t=e?.ui??e,i=mt(t,["onMenuToggle","onMenuChange","onMenu"]);if(i)try{i(s=>n?.(typeof s=="object"?s:{open:!!s}))}catch{}const r=mt(t,["onMenuClose"]);if(r)try{r(()=>n?.({open:!1}))}catch{}return()=>{Ll=null}}function uf(n){Dl.add(n);const e=Ut(),t=e?.character??e?.ui??e,i=mt(t,["onReset","onCharacterReset","onResetCharacter"]);if(i)try{i(()=>zv())}catch{}return()=>Dl.delete(n)}function zv(){for(const n of[...Dl])try{n()}catch{}}function df(n){La.add(n);const e=Ut(),t=e?.emotes??e?.character??e,i=mt(t,["onEmote","onEmoteTriggered","onEmoteSelect"]);if(i)try{i(r=>{for(const s of[...La])try{s(r)}catch{}})}catch{}return()=>La.delete(n)}function kv(n){const e=mt(Ut()?.character,["dress"]);if(e&&n)try{Promise.resolve(e(n)).catch(()=>{})}catch{}return n??We.outfit}async function ff(n=null){const e=Ut(),t=mt(e?.character,["create","createCharacter","spawn","instantiate"]);if(!t)return null;const i=n??We.outfit;let r=null;try{r=await t(i?{outfit:i,outfitKey:i}:{})}catch{try{r=await t()}catch{return null}}if(r==null)return null;if(i){const s=mt(r,["dress"]);if(s)try{await s(i)}catch{}try{await Promise.resolve(e?.character?.dress?.(i))}catch{}}return r}function Fl(){const n=Ut()?.settings;if(!n)return{};if(typeof n.get=="function")try{return n.get()??{}}catch{return{}}return typeof n=="object"?n:{}}function hf(n){const e=Ut(),t=e?.settings??e,i=mt(t,["onChange","onUpdate","onSettingsChange","subscribe"]);if(i)try{i(r=>n?.(r??Fl()))}catch{}try{n?.(Fl())}catch{}return()=>{}}function _c(n={}){const e=Ut(),t=e?.stats;for(const[s,o]of Object.entries(n)){if(o==null)continue;const a=t?mt(t,["report","send","increment","set","record","track"]):null;if(a)try{Promise.resolve(a(s,o)).catch(()=>{})}catch{}}const i=e?.leaderboard,r=i?mt(i,["submitScore","submit","report","setScore","update","post"]):null;if(r)try{Promise.resolve(r(n)).catch(()=>{})}catch{}return n}function xc(){const n=Ut(),e=mt(n?.game,["gameplayEnd","endGame"]);if(e)try{return Promise.resolve(e()).catch(()=>{}),!0}catch{}try{n?.game?.gameplayStop?.()}catch{}return!1}async function pf(){const n=Ut(),e=n?.ads??n,t=mt(e,["showInterstitial","showInterstitialAd","interstitial"]);if(!t)return!1;try{return await Promise.resolve(t()),!0}catch{return!1}}function mf(){const n=Ut(),e=n?.ads??n,t=mt(e,["showRewarded","showRewardedAd","rewarded"]);return t?new Promise(i=>{let r=!1;const s=o=>{r||(r=!0,i(!!o))};try{Promise.resolve(t(()=>s(!0))).then(o=>{o&&typeof o=="object"?s(!!(o.reward??o.rewarded??o.success??!0)):o===!0&&s(!0)}).catch(()=>s(!1)),setTimeout(()=>s(!1),12e4)}catch{s(!1)}}):Promise.resolve(!1)}const Da=new Set;function gf(n){typeof n=="function"&&Da.add(n);const e=Ut(),t=e?.player??e?.game??e,i=mt(t,["onRespawnRequest","onRespawn","onPlayerRespawn"]);if(i)try{i(()=>{for(const r of[...Da])try{r()}catch{}})}catch{}return()=>Da.delete(n)}const So=new Set;let ju=!1;function Ia(n){if(n)for(const e of So)try{e(n)}catch{}}async function Hv(){if(ju)return;ju=!0;const n=await pc(),e=n?.game;if(e)for(const t of["onPlayerState","onPlayerUpdate","onStateUpdate","onRemoteState"]){const i=e[t];if(typeof i=="function")try{i.call(e,r=>Ia(r))}catch{}}setInterval(()=>{if(!So.size)return;const t=n?.game??n?.api;for(const i of["getPlayerStates","getStates","getRoomState","getPlayersState"]){const r=t?.[i];if(typeof r=="function"){try{Promise.resolve(r.call(t)).then(s=>{if(Array.isArray(s))for(const o of s)Ia(o);else s&&typeof s=="object"&&Ia(s)}).catch(()=>{})}catch{}break}}},500)}function _f(n){return typeof n=="function"&&So.add(n),Hv(),()=>So.delete(n)}typeof window<"u"&&(window.Boxity={init:ef,getPlayer:Ul,onPlayerJoin:tf,onPlayerLeave:nf,sendPlayerState:rf,getRoomPlayers:Uv,saveData:sf,loadData:of,isCreator:Nv,submitScore:mc,reportDeath:af,gameplayStart:vs,gameplayStop:Ji,gameplayEnd:xc,showInterstitialAd:pf,showRewardedAd:mf,onRespawnRequest:gf,getPlatformEnv:Fv,openMenu:gc,onMenu:cf,onReset:uf,onEmote:df,dressOutfit:kv,createCharacter:ff,getSettings:Fl,onSettings:hf,reportStats:_c,onPlayerState:_f,reportEscape:lf,showMenu:Ov,getOutfit:Bv,getAppearance:ko,getAvatarSpec:xf});async function xf(){let n=null;try{n=await pc(6e3)}catch{}const e=n?.avatar??null;let t=null;try{const s=e&&typeof e.getEquipped=="function"?await e.getEquipped():null;s&&typeof s=="object"&&(t=s)}catch{}!t&&We.outfit&&(t={outfitKey:We.outfit});let i=null;try{const s=e&&typeof e.getProportions=="function"?await e.getProportions():null;s&&typeof s=="object"&&(i={height:Number(s.height)>0?Number(s.height):1.8,shoulderWidth:Number(s.shoulderWidth)>0?Number(s.shoulderWidth):.5,armLength:Number(s.armLength)>0?Number(s.armLength):.75})}catch{}if(!i){const s=Number(We.armScale)>0?Number(We.armScale):1;i={height:1.8,shoulderWidth:.5*s,armLength:.75*s}}let r=null;try{t&&e&&typeof e.getSkinTextureUrlFor=="function"&&(r=await e.getSkinTextureUrlFor(t)??null)}catch{}return{equipped:t,proportions:i,skinTextureUrl:r,colors:ko()}}const Gv=240,rt=65,Eo=new b(-38,rt,0),Ze=new b(2e3,0,0),Vv=new b(Ze.x,48,Ze.z),vf=new b(Ze.x,52,-40),yf=new b(Ze.x-60,52,0),Mf=new b(Ze.x+60,52,0),Sf=1.62,Wv=1.05,ys=22,Y={};for(const n of["hud","room-count","room-status","health","damage","money","kills","medkits","bombs","ability","ammo","mute","zone","weapon-label","round-clock","team-score","shop-modal","shop-title","shop-tabs","shop-items","shop-close","shop-ad","quick-bar","mode-panel","mode-ffa","mode-teams","simulate-16","deploy-countdown","hotbar","touch-controls","move-pad","joy-knob","minimap","damage-vignette","damage-indicator","crosshair","toast","podium","podium-list","podium-next"]){const e=document.getElementById(n);Y[n]=e,Y[n.replace(/-([a-z])/g,(t,i)=>i.toUpperCase())]=e}const wo=document.getElementById("world"),io=Y.toast;let Zu=0;function dt(n,e=2200){io&&(io.textContent=n,io.classList.add("show"),clearTimeout(Zu),Zu=setTimeout(()=>io.classList.remove("show"),e))}const Ki=new Ox({canvas:wo,antialias:!0});Ki.setSize(window.innerWidth,window.innerHeight);Ki.setPixelRatio(Math.min(window.devicePixelRatio,2));const ue=new Fp;ue.background=new nt(9357807);ue.fog=new ec(9357807,90,260);const zt=new gn(75,window.innerWidth/window.innerHeight,.08,400);zt.rotation.order="YXZ";window.addEventListener("resize",()=>{zt.aspect=window.innerWidth/window.innerHeight,zt.updateProjectionMatrix(),Ki.setSize(window.innerWidth,window.innerHeight)});ue.add(new Zp(13625599,5331050,1.05));const Ef=new Qp(16774102,1.15);Ef.position.set(40,90,30);ue.add(Ef);const Gt=[];function In(n,e){Gt.push({min:n.clone(),max:e.clone()})}function vc(n){n.updateMatrixWorld(!0);const e=new kn().setFromObject(n);Gt.push({min:e.min.clone(),max:e.max.clone()})}function vt(n,e,t,i,r,s){Gt.push({min:new b(i-n/2,r-e/2,s-t/2),max:new b(i+n/2,r+e/2,s+t/2)})}function us(){const n=[];return{add(e,t,i,r,s,o,a=0,c=0){const l=new Je(e,t,i);c&&l.rotateZ(c),a&&l.rotateY(a),l.translate(r,s,o),n.push(l)},addCyl(e,t,i,r,s,o,a=10){const c=new Kt(e,t,i,a);c.translate(r,s,o),n.push(c)},count(){return n.length},flush(e,{metalness:t=.1,emissive:i=0,emissiveIntensity:r=1,rough:s=.85}={}){if(!n.length)return null;const o=Qt(n,!1);n.length=0;const a=new ce(o,new De({color:e,roughness:s,metalness:t,emissive:i,emissiveIntensity:r}));return ue.add(a),a}}}function Ht(n,e,t,i,r,s,o,{collide:a=!0,rotY:c=0}={}){const l=new ce(new Je(n,e,t),new De({color:i,roughness:.85}));return l.position.set(r,s,o),l.rotation.y=c,ue.add(l),a&&vc(l),l}function wf(n,e,t,i,r){const s=new ft,o=[],a=[],c=[],l=(w,A,P,v,_,D,F,H=0)=>{const X=new Je(A,P,v);H&&X.rotateY(H),X.translate(_,D,F),w.push(X)},f=(w,A,P,v,_,D,F,H=10)=>{const X=new Kt(A,P,v,H);X.translate(_,D,F),w.push(X)};l(o,5,2.2,7,0,2.1,0),l(o,4.6,1.2,6.4,0,.9,0),l(o,3.6,1.5,1.7,0,1.95,-4.05),l(o,4.9,.28,7.1,0,3.32,0),l(o,.7,.7,5,0,2.4,5.4),l(o,.22,1.9,1,0,3.45,7.4),l(o,3.2,.14,.55,0,2.95,6.9),l(o,.5,.4,1.2,0,.75,3.6);for(const w of[-1,1])l(a,.1,1.4,.1,w*2.48,1.6,-1.2),l(a,.1,1.4,.1,w*2.48,1.6,1.6),l(a,.1,.1,2.9,w*2.48,2.25,.2),l(a,.1,.1,2.9,w*2.48,.95,.2),l(a,.7,.08,.5,w*2.2,.06,-1.9);const u=new De({color:10475759,roughness:.1,metalness:.6,transparent:!0,opacity:.5}),d=new ce(new Je(4.1,1.5,.12),u);d.position.set(0,2.35,-3.15),d.rotation.x=-.28,s.add(d);for(const w of[-1,1]){const A=new ce(new Je(.08,1.1,2.7),u);A.position.set(w*2.5,1.62,.2),s.add(A)}const p=new ce(new Je(3.4,.08,1.4),u);p.position.set(0,3.28,-2.3),s.add(p);for(const[w,A]of[[-.95,-1.7],[.95,-1.7],[-.95,.9],[.95,.9]])l(a,.85,.14,.85,w,1.05,A),l(a,.85,.75,.14,w,1.5,A+.38);l(a,3.4,.1,3.4,0,.55,-.4);for(const w of[-1,1])l(a,.22,.22,5.6,w*1.7,.1,.2),l(a,.14,.85,.14,w*1.7,.6,-1.6),l(a,.14,.85,.14,w*1.7,.6,1.8);f(a,.16,.2,.7,0,3.65,0,8),f(a,.42,.42,.22,0,3.98,0,12);const g=[];for(let w=0;w<4;w++){const A=new Je(9.4,.09,.46);A.rotateY(w/4*Math.PI*2),g.push(A)}const y=new ce(Qt(g,!1),new De({color:2369324,roughness:.6}));y.position.y=4.12,s.add(y);const m=[];for(let w=0;w<3;w++){const A=new Je(.07,2.3,.26);A.rotateX(w/3*Math.PI),m.push(A)}const h=new ce(Qt(m,!1),new De({color:2369324,roughness:.6}));h.position.set(.52,3.45,7.4),s.add(h),l(c,.05,1.1,.05,.8,4.3,2.2),f(c,.16,.2,.24,0,.45,-4.3,10);for(const w of[-1,1])f(a,.14,.14,1,w*1.6,.95,3.4,8);const E=new ce(Qt(o,!1),new De({color:r,roughness:.5,metalness:.4})),T=new ce(Qt(a,!1),new De({color:2896184,roughness:.65,metalness:.3})),M=new ce(Qt(c,!1),new De({color:14209988,roughness:.7}));s.add(E,T,M);const C=new ce(new yn(.16,10,8),new De({color:16773824,emissive:16769162,emissiveIntensity:1.6}));return C.position.set(0,.62,-4.45),s.add(C),s.position.set(e,t,i),s.traverse(w=>{w.frustumCulled=!1}),n.add(s),{body:s,rotor:y,tailRotor:h}}const yc=[],ji={};function Mc(n,e,t){const i=wf(ue,e.x,e.y,e.z,t);i.key=n,i.floor={min:new b(e.x-2.5,e.y-1,e.z-3.3),max:new b(e.x+2.5,e.y+.2,e.z+3.3)},Gt.push(i.floor),i.walls=[];const r=[[5.2,.9,.3,e.x,e.y+.65,e.z-3.25],[5.2,.9,.3,e.x,e.y+.65,e.z+3.25],[.3,.9,6.8,e.x-2.45,e.y+.65,e.z],[.3,.9,6.8,e.x+2.45,e.y+.65,e.z]];for(const[s,o,a,c,l,f]of r){const u={min:new b(c-s/2,l-o/2,f-a/2),max:new b(c+s/2,l+o/2,f+a/2)};Gt.push(u),i.walls.push(u)}ji[n]=i,yc.push(i)}Mc("ffa",vf,11747375);Mc("blue",yf,3104179);Mc("red",Mf,11747375);function Xv(){for(const n of Object.keys(ji)){const e=ji[n],t=an==="teams"?n!=="ffa":n==="ffa";e.body.visible=t;const i=[e.floor,...e.walls??[]];for(const r of i){const s=Gt.indexOf(r);t&&s<0?Gt.push(r):!t&&s>=0&&Gt.splice(s,1)}}}const Ol=[{x:-.95,y:1.35,z:-1.7,pilot:!0},{x:.95,y:1.35,z:-1.7},{x:-.95,y:1.35,z:.9},{x:.95,y:1.35,z:.9}],hi=[],$u=400,Ho=[];function Ms(n){const e=n.heliCol;if(!e)return;if(!n.alive){e.min.set(0,-9999,0),e.max.set(0,-9999,0);return}const t=n.body.position,i=8.4,r=3.2,s=Math.abs(Math.sin(n.yaw)),o=Math.abs(Math.cos(n.yaw)),a=s*i+o*r,c=o*i+s*r;e.min.set(t.x-a,t.y-.2,t.z-c),e.max.set(t.x+a,t.y+4.4,t.z+c)}function qv(){const n=document.createElement("canvas");n.width=256,n.height=40;const e=new Nd(n),t=new Id(new tc({map:e,transparent:!0,depthTest:!1}));return t.scale.set(5,.78,1),t.renderOrder=5,{spr:t,cnv:n,tex:e}}function Sc(n,e,t){const i=n.cnv.getContext("2d");i.clearRect(0,0,256,40),i.fillStyle="#0b0f14d0",i.beginPath(),i.roundRect(2,2,252,36,9),i.fill(),i.strokeStyle="#ffffff70",i.lineWidth=3,i.stroke();const r=Math.max(0,Math.min(1,e))*236;i.fillStyle=t,i.beginPath(),i.roundRect(10,8,r,24,6),i.fill(),n.tex.needsUpdate=!0}function bf(n,e,t,i,r){const s=Ze.x+n,o=Ze.z+e,a=new ft,c=[],l=[],f=[],u=(M,C,w,A,P,v,_)=>{const D=new Je(C,w,A);D.translate(P,v,_),M.push(D)},d=(M,C,w,A,P,v,_=8)=>{const D=new Kt(C,C,w,_);D.translate(A,P,v),M.push(D)};u(c,16,.5,16,0,.25,0),u(c,17,.34,.7,0,.17,-8.2),u(c,17,.34,.7,0,.17,8.2),u(c,.7,.34,17,-8.2,.17,0),u(c,.7,.34,17,8.2,.17,0),u(c,13,.1,1.1,0,.55,-6.4),u(l,1.4,.09,10,-2.7,.54,0),u(l,1.4,.09,10,2.7,.54,0),u(l,4,.09,1.4,0,.54,0);for(const[M,C]of[[-7.4,-7.4],[7.4,-7.4],[-7.4,7.4],[7.4,7.4]])d(f,.14,1.2,M,.9,C),In(new b(s+M-.2,0,o+C-.2),new b(s+M+.2,1.5,o+C+.2));const p=new ce(Qt(c,!1),new De({color:3817544,roughness:.9})),g=new ce(Qt(l,!1),new De({color:15922422,roughness:.7})),y=new ce(Qt(f,!1),new De({color:2237995,roughness:.6,metalness:.3}));a.add(p,g,y);const m=new De({color:r,emissive:r,emissiveIntensity:1.4}),h=[];for(const[M,C]of[[-7.4,-7.4],[7.4,-7.4],[-7.4,7.4],[7.4,7.4]]){const w=new yn(.22,8,6);w.translate(M,1.56,C),h.push(w)}a.add(new ce(Qt(h,!1),m)),a.position.set(s,0,o),ue.add(a),In(new b(s-8.5,0,o-8.5),new b(s+8.5,.5,o+8.5));const E=wf(ue,s,1.15,o,i);E.id=t,E.combat=!0,E.team=n<0?"blue":"red",E.barColor=r,E.maxHp=$u,E.hp=$u,E.alive=!0,E.pad={x:s,y:1.15,z:o},E.baseYaw=n<0?Math.PI*1.25:Math.PI*.25,E.yaw=E.baseYaw,E.speed=0,E.vy=0,E.tilt={pitch:0,roll:0},E.engine=0,E.seats=Ol.map(()=>null),E.body.rotation.y=E.yaw;const T=qv();return T.spr.position.y=5.2,E.body.add(T.spr),Sc(T,1,r),E.bar=T,E.heliCol={min:new b,max:new b},Gt.push(E.heliCol),Ms(E),hi.push(E),yc.push(E),Ho.push({id:t,group:a,heli:E}),E}bf(-84,-84,"heli-pad-blue",3104179,"#4d8bff");bf(84,84,"heli-pad-red",11747375,"#ff5d3a");function Go(n,e){!n.combat||!n.alive||(n.hp-=e,Sc(n.bar,n.hp/n.maxHp,n.barColor),n.hp<=0&&Kv(n))}function Yv(n){hc(),ui(n.clone(),16752698,34,10,.16,.8),ui(n.clone(),3356733,20,5,.25,1.4);const e=new ac(16746547,40,26);e.position.copy(n),ue.add(e),setTimeout(()=>ue.remove(e),140)}function Kv(n){n.alive&&(n.alive=!1,n.hp=0,Yv(n.body.position),n.body.visible=!1,n.respawnAt=performance.now()+3e4,L.heli===n&&Tf(),n.seats=n.seats.map(()=>null),Ms(n))}function jv(n){const e=an==="teams";for(const t of Ho){const i=t.heli;if(t.group.visible=e,!e){i.body.visible=!1,i.heliCol.min.set(0,-9999,0),i.heliCol.max.set(0,-9999,0);continue}!i.alive&&n>=i.respawnAt&&(i.alive=!0,i.hp=i.maxHp,i.body.position.set(i.pad.x,i.pad.y,i.pad.z),i.yaw=i.baseYaw,i.speed=0,i.vy=0,i.tilt.pitch=0,i.tilt.roll=0,i.engine=0,i.body.rotation.set(0,i.yaw,0),i.seats=i.seats.map(()=>null),Sc(i.bar,1,i.barColor),Ms(i)),i.body.visible=i.alive,i.alive?Ms(i):(i.heliCol.min.set(0,-9999,0),i.heliCol.max.set(0,-9999,0))}}function Ec(n,e){const t=Ol[e]??Ol[1];return new b(t.x,t.y??1.35,t.z).applyAxisAngle(new b(0,1,0),n.yaw)}function Zv(){if(L.heli)return!1;const n=Be.position;let e=null,t=5;for(const r of hi){if(r.combat&&!r.alive)continue;const s=Math.hypot(n.x-r.body.position.x,n.z-r.body.position.z)+Math.abs(n.y-r.body.position.y)*.4;s<t&&(t=s,e=r)}if(!e)return!1;let i=e.seats.findIndex(r=>r==null);return i<0?(dt("🚁 Helicóptero lleno (4 asientos)"),!0):(e.seats[i]=1,L.heli=e,L.heliSeat=i,L.aiming=!1,L.attackHeli=!0,dt(i===0?"🚁 ¡Piloto! W/S acelerar · A/D girar · Espacio subir · C bajar · F salir":"🚁 Pasajero a bordo · sin disparar dentro · F para saltar"),!0)}function Tf(){const n=L.heli;if(!n)return;L.heliSeat>=0&&L.heliSeat<n.seats.length&&(n.seats[L.heliSeat]=null),L.heli=null,L.heliSeat=-1;const e=new b(Math.cos(n.yaw),0,-Math.sin(n.yaw)).multiplyScalar(5);Be.position.copy(n.body.position).add(e).add(new b(0,.8,0)),L.vel.set(n.speed*-Math.sin(n.yaw)*.4,-1,n.speed*-Math.cos(n.yaw)*.4),L.zone="town",Y.zone&&(Y.zone.textContent="Cayendo al Pueblo")}function Af(n,e,t){const i=new b(n-3.2,e-.5,t-8.4),r=new b(n+3.2,e+4.4,t+8.4);for(const s of Gt)if(!hi.some(o=>o.heliCol===s)&&!(s.max.y<=i.y||s.min.y>=r.y)&&!(s.max.x<=i.x||s.min.x>=r.x)&&!(s.max.z<=i.z||s.min.z>=r.z))return!0;return!1}function $v(n,e){const t=L.heli;if(!t)return;const i=Be.position;if(Math.hypot(i.x-t.body.position.x,i.z-t.body.position.z)>7||Math.abs(i.y-t.body.position.y)>6){L.heliSeat>=0&&L.heliSeat<t.seats.length&&(t.seats[L.heliSeat]=null),L.heli=null,L.heliSeat=-1,L.zone="town",Y.zone&&(Y.zone.textContent="Cayendo al Pueblo");return}const s=L.heliSeat===0;if(s){const o=(st.has("keyw")?1:0)-(st.has("keys")?1:0),a=(st.has("keya")?1:0)-(st.has("keyd")?1:0);if(t.yaw+=a*1.3*n,o>0){let p=ke.vision.yaw-t.yaw;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;t.yaw+=wt.clamp(p,-1.1*n,1.1*n)}t.speed+=(o*24-t.speed)*Math.min(1,n*1.4);let c=0;st.has("space")?c=9:(st.has("keyc")||st.has("controlleft"))&&(c=-8),t.vy+=(c-t.vy)*Math.min(1,n*3);const l=-Math.sin(t.yaw),f=-Math.cos(t.yaw),u=t.body.position.x+l*t.speed*n,d=t.body.position.z+f*t.speed*n;Af(u,t.body.position.y,d)?(Math.abs(t.speed)>8&&Go(t,Math.abs(t.speed)*1.2),t.speed*=-.25):(t.body.position.x=u,t.body.position.z=d),t.body.position.y=wt.clamp(t.body.position.y+t.vy*n,.9,150),t.body.position.x=wt.clamp(t.body.position.x,Ze.x-95,Ze.x+95),t.body.position.z=wt.clamp(t.body.position.z,Ze.z-95,Ze.z+95),t.tilt.pitch=wt.lerp(t.tilt.pitch,-t.speed/24*.2,Math.min(1,n*3)),t.tilt.roll=wt.lerp(t.tilt.roll,a*.16,Math.min(1,n*3)),t.body.rotation.set(t.tilt.pitch,t.yaw,t.tilt.roll,"YXZ"),t.engine=1}else t.engine=Math.max(t.engine,.5);Be.position.copy(t.body.position).add(Ec(t,L.heliSeat)),L.vel.set(0,0,0),L.grounded=!1,L.parachuteOpen=!1,Y.zone&&(Y.zone.textContent=s?"🚁 Pilotando helicóptero":"🚁 Pasajero")}const Rf=[];function Ju(n,e){const t=document.createElement("canvas");t.width=512,t.height=128;const i=t.getContext("2d");i.fillStyle="#111827e0",i.roundRect(6,6,500,116,26),i.fill(),i.strokeStyle=e,i.lineWidth=8,i.roundRect(6,6,500,116,26),i.stroke(),i.fillStyle=e,i.font="bold 72px Inter, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(n,256,68);const r=new Nd(t),s=new Id(new tc({map:r,transparent:!0}));return s.scale.set(6.4,1.6,1),s}const wc=[{x:-50,z:7.5,color:11747375,sign:"ARMAS",label:"🔫 Tienda de Armas [F]",kind:"weapons"},{x:-36,z:8.5,color:4025302,sign:"EQUIPAMIENTO",label:"🎒 Tienda de Equipamiento [F]",kind:"gear"},{x:-23.5,z:7.5,color:4040299,sign:"MEJORAS",label:"⚙️ Tienda de Mejoras [F]",kind:"perks"}];function Jv(){Ht(40,1,26,10134189,-38,rt-.5,0),Ht(40,.35,.5,14146787,-38,rt+.1,-12.9),Ht(40,.35,.5,14146787,-38,rt+.1,12.9),Ht(.5,.35,26,14146787,-57.9,rt+.1,0),Ht(.5,.35,26,14146787,-18.1,rt+.1,0);const n=[{name:"NORTE",x:-38,z:-10.5,color:14826299,css:"#ff7b7b"},{name:"SUR",x:-38,z:10.5,color:4025302,css:"#7fb2ff"},{name:"ESTE",x:-21,z:0,color:4040299,css:"#7fe0a8"},{name:"OESTE",x:-55,z:0,color:15975741,css:"#ffd24b"}];for(const i of n){const r=new ce(new Je(.6,2.6,.6),new De({color:i.color,roughness:.5}));r.position.set(i.x,rt+1.3,i.z),ue.add(r),In(new b(i.x-.4,rt,i.z-.4),new b(i.x+.4,rt+2.6,i.z+.4));const s=Ju(i.name,i.css);s.position.set(i.x,rt+3.6,i.z),ue.add(s),Rf.push({name:i.name,x:i.x,z:i.z})}for(const[i,r,s,o]of[[-38,-12.7,40,.5],[-38,12.7,40,.5],[-57.7,0,.5,26],[-18.3,0,.5,26]])Ht(s,1.05,o,3818834,i,rt+.52,r),Ht(s===.5?.7:s,.16,o===.5?.7:o,15975741,i,rt+1.12,r,{collide:!1});const e=[[-46,-6,1.6,9071423],[-44.2,-6.4,1.1,10123850],[-45.3,-4.9,.8,8018995],[-30,7,1.8,9071423],[-27.9,7.4,1.2,10123850],[-33,-6,1.4,9071423],[-50,6,1.5,9071423],[-25,-3,1.1,10123850]];for(const[i,r,s,o]of e)Ht(s,s,s,o,i,rt+s/2,r);const t=new ce(new Je(1.4,6.5,1.4),new De({color:4871528,roughness:.6}));t.position.set(-38,rt+3.25,-4.5),ue.add(t),In(new b(-38.7,rt,-5.2),new b(-37.3,rt+6.5,-3.8));for(const i of wc){const r=us(),s=us(),o=us();r.add(3,.14,1.2,i.x,rt+1.02,i.z),s.add(3,.95,.1,i.x,rt+.5,i.z+.55);for(const l of[-1.32,1.32])for(const f of[-.45,.45])s.add(.12,.95,.12,i.x+l,rt+.48,i.z+f);for(const l of[-1.42,1.42])r.add(.12,2.3,.34,i.x+l,rt+1.15,i.z+.85);for(const l of[.62,1.2,1.78])r.add(2.85,.09,.34,i.x,rt+l,i.z+.85);for(let l=0;l<6;l++)o.add(.36,.26,.24,i.x-.95+l%3*.95,rt+[.8,1.38][Math.floor(l/3)],i.z+.85);for(const l of[-1.5,1.5])s.add(.1,2.7,.1,i.x+l,rt+1.35,i.z+.92);for(let l=0;l<4;l++)(l%2?o:r).add(.8,.1,1.75,i.x-1.2+l*.8,rt+2.8,i.z+.25,0,.1);r.add(.8,.6,.8,i.x+2.15,rt+.3,i.z-.4),r.add(.6,.45,.6,i.x+2.15,rt+.83,i.z-.4),s.add(.08,1.6,.08,i.x-2.1,rt+.8,i.z+.92),s.add(.5,.08,.08,i.x-1.88,rt+1.58,i.z+.92),In(new b(i.x-1.6,rt,i.z-.7),new b(i.x+1.6,rt+1.1,i.z+1.1)),r.flush(8018995),s.flush(2896184,{metalness:.3}),o.flush(i.color);const a=new ce(new yn(.13,10,8),new De({color:16773824,emissive:16769162,emissiveIntensity:1.8}));a.position.set(i.x-1.88,rt+1.42,i.z+.92),ue.add(a);const c=Ju(i.sign+" [F]","#ffd24b");c.position.set(i.x,rt+3.5,i.z),ue.add(c)}}const Es=[];function Qv(n,e,t,i=5323302){const r=new ft;r.position.set(n,0,e),r.rotation.y=t;const s=new ce(new Je(1.3,2.2,.12),new De({color:i,roughness:.8}));s.position.set(.65,1.1,0),r.add(s);const o=new ce(new yn(.07,8,8),new De({color:14200906,metalness:.7,roughness:.3}));o.position.set(1.08,1.1,.1),r.add(o),ue.add(r),r.updateMatrixWorld(!0);const a=new kn().setFromObject(r),c={min:a.min.clone(),max:a.max.clone()};Gt.push(c),Es.push({pivot:r,baseRotY:t,open:!1,target:null,col:c,closedMin:a.min.clone(),closedMax:a.max.clone()})}function Cf(){const n=Be.position;let e=null,t=2.8;for(const r of Es){const s=Math.hypot(n.x-r.wx,n.z-r.wz);s<t&&(t=s,e=r)}if(!e)return;e.open=!e.open,e.target=e.open?e.baseRotY+1.9:e.baseRotY;const i=Gt.indexOf(e.col);e.open?i>=0&&Gt.splice(i,1):i<0&&(e.col.min.copy(e.closedMin),e.col.max.copy(e.closedMax),Gt.push(e.col));try{Jd("bolt")}catch(r){console.warn("[doors]",r)}}function ey(n){for(const e of Es){if(e.target==null)continue;const t=e.pivot.rotation.y+(e.target-e.pivot.rotation.y)*Math.min(1,n*6);Math.abs(e.target-t)<.015?(e.pivot.rotation.y=e.target,e.target=null):e.pivot.rotation.y=t}}function Tn(n,e,t,i,r=!1){const s=t?n+6.85:n-6.85,o=t?n-6.85:n+6.85,a=[],c=[],l=[],f=[],u=(d,p,g,y,m,h,E,T=0)=>{const M=new Je(p,g,y);T&&M.rotateZ(T),M.translate(m,h,E),d.push(M)};if(r){u(a,.3,3,10,s,1.5,e),vt(.3,3,10,s,1.5,e);for(let d=0;d<3;d++)u(l,2.2,.28,.14,s,.75+d*.75,e-.24,.14*(d-1)),u(l,2.2,.28,.14,s,.7+d*.75,e+.24,-.12*(d-1));for(let d=0;d<4;d++){const[p,g]=[[-5.2,1],[5.2,1],[-5.2,-1],[5.2,-1]][d];u(l,2.1,.26,.12,o,1.6,e+g*3.1,.1*(d-1.5))}}else u(a,.3,3,4.25,s,1.5,e-2.875),vt(.3,3,4.25,s,1.5,e-2.875),u(a,.3,3,4.25,s,1.5,e+2.875),vt(.3,3,4.25,s,1.5,e+2.875),u(a,.3,.8,1.5,s,2.6,e),vt(.3,.8,1.5,s,2.6,e);u(a,.3,1,10,o,.5,e),vt(.3,1,10,o,.5,e),u(a,.3,.8,10,o,2.6,e),vt(.3,.8,10,o,2.6,e),u(a,.3,1.2,4.1,o,1.6,e-2.95),vt(.3,1.2,4.1,o,1.6,e-2.95),u(a,.3,1.2,4.1,o,1.6,e+2.95),vt(.3,1.2,4.1,o,1.6,e+2.95),u(c,.38,.12,1.9,o,1.02,e),u(c,.38,.12,1.9,o,2.18,e),u(c,.38,1.28,.12,o,1.6,e-.95),u(c,.38,1.28,.12,o,1.6,e+.95);for(const d of[-1,1])u(a,13.4,1,.3,n,.5,e+d*4.85),vt(13.4,1,.3,n,.5,e+d*4.85),u(a,13.4,.8,.3,n,2.6,e+d*4.85),vt(13.4,.8,.3,n,2.6,e+d*4.85),u(a,5.8,1.2,.3,n-3.8,1.6,e+d*4.85),vt(5.8,1.2,.3,n-3.8,1.6,e+d*4.85),u(a,5.8,1.2,.3,n+3.8,1.6,e+d*4.85),vt(5.8,1.2,.3,n+3.8,1.6,e+d*4.85),u(c,1.9,.12,.38,n,1.02,e+d*4.85),u(c,1.9,.12,.38,n,2.18,e+d*4.85),u(c,.12,1.28,.38,n-.95,1.6,e+d*4.85),u(c,.12,1.28,.38,n+.95,1.6,e+d*4.85);if(ue.add(new ce(Qt(a,!1),new De({color:i,roughness:.85}))),ue.add(new ce(Qt(c,!1),new De({color:7033395,roughness:.8}))),r)u(f,14,.25,10,n,3.125,e),vt(14,.25,10,n,3.125,e),u(f,1.2,.7,1.2,n-3,3.6,e-2),u(f,1.2,.7,1.2,n+3,3.6,e+2),u(f,.9,1.4,.9,n+4,3.9,e-3);else{u(f,8.2,.25,10,n-2.9,3.125,e),vt(8.2,.25,10,n-2.9,3.125,e),u(f,2.3,.25,10,n+5.85,3.125,e),vt(2.3,.25,10,n+5.85,3.125,e),u(f,3.5,.25,.3,n+2.95,3.125,e-4.85),vt(3.5,.25,.3,n+2.95,3.125,e-4.85),u(f,3.5,.25,8.2,n+2.95,3.125,e+.9),vt(3.5,.25,8.2,n+2.95,3.125,e+.9);const d=[];for(let p=0;p<8;p++){const g=.35*(p+1);u(d,.6,g,1.3,n+6-p*.6,g/2,e-4),vt(.6,g,1.3,n+6-p*.6,g/2,e-4)}ue.add(new ce(Qt(d,!1),new De({color:9405816,roughness:.9}))),u(l,1.7,.1,.95,n-2,.78,e+1.2);for(const[p,g]of[[-.72,-.36],[.72,-.36],[-.72,.36],[.72,.36]])u(l,.1,.72,.1,n-2+p,.37,e+1.2+g);vt(1.7,1,.95,n-2,.5,e+1.2);for(const p of[-3.5,-.6])u(l,.48,.07,.48,n+p,.47,e+1.2),u(l,.48,.58,.08,n+p,.76,e+1.43),u(l,.44,.42,.4,n+p,.24,e+1.2);u(l,1.6,.09,.42,n+4.5,.6,e+4.4),u(l,1.6,.09,.42,n+4.5,1.2,e+4.4),u(l,1.6,.09,.42,n+4.5,1.8,e+4.4);for(const p of[-.78,.78])u(l,.09,2,.42,n+4.5+p,1,e+4.4);vt(1.7,2,.46,n+4.5,1,e+4.4);for(let p=0;p<4;p++)u(l,.34,.26,.3,n+3.95+p%2*1.1,[.79,1.39][Math.floor(p/2)],e+4.4);u(l,2.1,.42,1.15,n-4.5,.21,e-3.6),vt(2.1,.6,1.15,n-4.5,.3,e-3.6),u(l,2,.2,1.05,n-4.5,.52,e-3.6),u(c,.55,.14,.85,n-5.2,.68,e-3.6),u(l,.85,.6,.85,n+1.5,.3,e+3.4),vt(.85,.6,.85,n+1.5,.3,e+3.4),u(l,.65,.5,.65,n+1.5,.85,e+3.4),u(l,.75,.55,.75,n+2.6,.28,e+3.2),vt(.75,.55,.75,n+2.6,.28,e+3.2),u(c,.06,.5,.06,n-1,2.75,e+.5)}u(f,.25,.5,10,n-6.875,3.5,e),vt(.25,.5,10,n-6.875,3.5,e),u(f,.25,.5,10,n+6.875,3.5,e),vt(.25,.5,10,n+6.875,3.5,e),u(f,14,.5,.25,n,3.5,e-4.875),vt(14,.5,.25,n,3.5,e-4.875),u(f,14,.5,.25,n,3.5,e+4.875),vt(14,.5,.25,n,3.5,e+4.875),ue.add(new ce(Qt(f,!1),new De({color:9059118,roughness:.85}))),ue.add(new ce(Qt(l,!1),new De({color:8018995,roughness:.85}))),r||Qv(s,e-.75,-Math.PI/2)}function Qu(n,e,t,i){const r=new De({color:10133670,roughness:.9}),s=[[t,2,n,e-i/2+1],[t,2,n,e+i/2-1],[2,i-4,n-t/2+1,e],[2,i-4,n+t/2-1,e]];for(const[o,a,c,l]of s){const f=new ce(new Je(o,.14,a),r);f.position.set(c,.07,l),ue.add(f),vc(f)}}function Mi(n,e,t,i,r,s){const o=us(),a=us();o.add(t,i,r,n,i/2,e),vt(t,i,r,n,i/2,e),o.add(t*.92,.5,r*.92,n,i+.25,e);for(const[c,l,f,u]of[[0,-r/2,t,.3],[0,r/2,t,.3],[-t/2,0,.3,r],[t/2,0,.3,r]])a.add(f,.35,u,n+c,i+.62,e+l);a.add(1.4,2.3,.16,n,1.15,e+r/2+.06),a.add(1.9,.16,.9,n,.08,e+r/2+.55),a.add(1.9,.1,1.2,n,1.5,e-r/2-.3);for(let c=1;c*2.6<i-1;c++){const l=c*2.6;for(const f of[-t*.28,t*.28])a.add(1.3,1.2,.12,n+f,l,e+r/2+.07),a.add(1.3,1.2,.12,n+f,l,e-r/2-.07),a.add(1.44,.1,1.3,n+f,l-.62,e+r/2+.07),a.add(1.44,.1,1.3,n+f,l+.62,e+r/2+.07),a.add(.12,1.2,1.3,n+t/2+.07,l,e),a.add(.12,1.2,1.3,n-t/2-.07,l,e)}a.add(1,.7,.9,n-t*.3,i+.85,e-r*.2),a.add(.8,.6,.8,n+t*.25,i+.8,e+r*.25),o.addCyl(.14,.14,i*.8,n-t/2-.22,i*.4,e-r/4,8),o.addCyl(.12,.12,i*.6,n+t/2+.2,i*.3,e+r/4,8),o.flush(s),a.flush(3818834)}function ty(){const n=new ce(new Je(200,1,200),new De({color:7306580,roughness:.95}));n.position.set(0,-.5,0),ue.add(n),In(new b(-100,-2,-100),new b(100,0,100));const e=new De({color:3882821,roughness:.9}),t=new De({color:15258447,roughness:.8}),i=new De({color:14672872,roughness:.85});for(const w of[-75,-25,25,75]){const A=new ce(new Je(12,.06,200),e);A.position.set(w,.03,0),ue.add(A);const P=new ce(new Je(200,.06,12),e);P.position.set(0,.035,w),ue.add(P);for(let v=-96;v<=96;v+=8){if([-75,-25,25,75].some(F=>Math.abs(v-F)<8))continue;const _=new ce(new Je(.3,.02,2.4),t);_.position.set(w,.065,v),ue.add(_);const D=new ce(new Je(2.4,.02,.3),t);D.position.set(v,.07,w),ue.add(D)}}for(const[w,A]of[[25,25],[-25,-25],[25,-75],[-25,75]])for(let P=-2;P<=2;P++){const v=new ce(new Je(.8,.02,10),i);v.position.set(w+P*1.6,.075,A+8),ue.add(v);const _=new ce(new Je(10,.02,.8),i);_.position.set(w+8,.075,A+P*1.6),ue.add(_)}Qu(0,0,38,38);for(const[w,A]of[[50,0],[-50,0],[0,50],[0,-50],[50,50],[-50,50],[50,-50],[-50,-50]])Qu(w,A,38,38);const r=new ce(new Je(34,.12,34),new De({color:5143098,roughness:.95}));r.position.set(0,.06,0),ue.add(r),vc(r);const s=new ce(new Kt(4,4.4,.7,20),new De({color:9278363,roughness:.8}));s.position.set(0,.35,0),ue.add(s),In(new b(-4,0,-4),new b(4,.7,4));const o=new ce(new Kt(3.4,3.4,.1,20),new De({color:4165567,roughness:.2,transparent:!0,opacity:.75}));o.position.set(0,.72,0),ue.add(o);const a=new ce(new Kt(.5,.7,2.6,12),new De({color:11120824,roughness:.7}));a.position.set(0,1.8,0),ue.add(a),In(new b(-.8,0,-.8),new b(.8,3.2,.8));const c=new ce(new yn(.7,12,10),new De({color:14200906,metalness:.6,roughness:.3}));c.position.set(0,3.5,0),ue.add(c);const l=[[-13,-13],[-6,-14],[6,-14],[13,-12],[-14,-4],[14,-4],[-14,2],[13,5],[6,13],[-6,13],[12,12],[0,-9],[-9,-3],[8,-2]],f=new uu(new Kt(.35,.5,3,7),new De({color:7031339,roughness:.9}),l.length),u=new uu(new yo(2.4,0),new De({color:4157231,roughness:.95}),l.length),d=new gt;l.forEach(([w,A],P)=>{d.makeTranslation(w,1.5,A),f.setMatrixAt(P,d),d.makeTranslation(w,4.1,A),u.setMatrixAt(P,d),In(new b(w-.55,0,A-.55),new b(w+.55,3,A+.55))}),ue.add(f),ue.add(u);for(const[w,A]of[[12,2],[-4,-12],[2,12],[-14,-10]])Ht(1.8,.45,.6,8016432,w,.35,A),Ht(1.8,.5,.15,8016432,w,.75,A-.25,{collide:!1});const p=new De({color:3498537,roughness:.95});for(const[w,A]of[[-10,8],[10,-8],[-4,14],[14,6],[-14,-8],[4,-14]]){const P=new ce(new yo(1.1,0),p);P.position.set(w,.7,A),P.rotation.y=Math.random()*Math.PI,ue.add(P),In(new b(w-1,0,A-1),new b(w+1,1.4,A+1))}for(const[w,A]of[[16,0],[-16,0]]){const P=[],v=(F,H,X,K,N,W)=>{const O=new Je(F,H,X);O.translate(K,N,W),P.push(O)};v(.18,2.6,.18,-1.1,1.3,-1.1),v(.18,2.6,.18,1.1,1.3,-1.1),v(.18,2.6,.18,-1.1,1.3,1.1),v(.18,2.6,.18,1.1,1.3,1.1),v(.24,1,2.4,w>0?.7:-.7,.5,0);const _=new ce(Qt(P,!1),new De({color:3027768,roughness:.6,metalness:.3}));_.position.set(w,0,A),ue.add(_);const D=new ce(new Uo(2.2,.9,4),new De({color:11747375,roughness:.8}));D.position.set(w,3.1,A),D.rotation.y=Math.PI/4,ue.add(D),In(new b(w-1.6,0,A-1.6),new b(w+1.6,1.1,A+1.6))}const g=-8,y=8;Ht(12,1.1,7,3027768,g,.55,y);const m=new ce(new Je(11.2,.12,6.2),new De({color:14212580,roughness:.7}));m.position.set(g,1.16,y),ue.add(m);for(const[w,A]of[[-5.5,-3],[5.5,-3],[-5.5,3],[5.5,3]]){const P=new ce(new Kt(.2,.2,3.4,10),new De({color:10134189,metalness:.6,roughness:.4}));P.position.set(g+w,2.8,y+A),ue.add(P)}const h=new De({color:13777723});for(const[w,A,P,v]of[[0,-3,11,0],[0,3,11,0],[-5.5,0,6,Math.PI/2]]){const _=new ce(new Je(P,.08,.08),h);_.position.set(g+w,3.9,y+A),_.rotation.y=v,ue.add(_)}Ht(2.4,.36,.8,10134189,g,.18,y+4.7),Ht(2.4,.72,.8,10134189,g,.36,y+3.9);const E=[11569512,9284036,12887181,10268552];Tn(50,50,!1,E[0]),Tn(-50,50,!0,E[1]),Tn(50,-50,!1,E[2]),Tn(-50,-50,!0,E[3]);const T=[11569512,9284036,12887181,10268552];Tn(41,0,!1,T[0]),Tn(59,0,!0,T[1],!0),Tn(-41,0,!0,T[2]),Tn(-59,0,!1,T[3],!0),Tn(0,41,!0,T[1]),Tn(0,59,!1,T[0]),Tn(0,-41,!0,T[3]),Tn(0,-59,!1,T[2],!0),Mi(90,0,16,7,30,10784420),Mi(-90,0,16,7,30,9284036),Mi(0,90,30,7,16,11569512),Mi(0,-90,30,7,16,10268552),Mi(90,90,14,5,14,12887181),Mi(-90,90,14,5,14,9284036),Mi(90,-90,14,5,14,11569512),Mi(-90,-90,14,5,14,10784420);const M=[10894653,4025254,13224393,4040299];[[25,25,.4],[-25,25,1.2],[25,-25,1.2],[-25,-25,.4],[75,25,1.2],[-75,-25,.4],[25,75,.4],[-25,-75,1.2]].forEach(([w,A,P],v)=>{Ht(4.2,1.3,2,M[v%4],w,.75,A,{rotY:P}),Ht(2.2,.9,1.8,2895668,w,1.75,A,{rotY:P,collide:!1})});const C=[[31,-14,6,.6,1.35],[-31,14,6,.6,1.35],[14,31,.6,6,1.35],[-14,-31,.6,6,1.35],[69,69,.6,6,2.4],[-69,-69,.6,6,2.4],[81,-25,6,.6,2.4],[-81,25,6,.6,2.4]];for(const[w,A,P,v,_]of C)Ht(P,_,v,8221802,w,_/2,A);Ht(2,6,204,6116940,-99,3,0),Ht(2,6,204,6116940,99,3,0),Ht(204,6,2,6116940,0,3,-99),Ht(204,6,2,6116940,0,3,99)}Jv();const ss=new ft;{const n=ue.children.length,e=Gt.length;ty();const t=ue.children.splice(n,ue.children.length-n);ss.add(...t),ss.position.copy(Ze),ss.updateMatrixWorld(!0),ue.add(ss);for(let i=e;i<Gt.length;i++)Gt[i].min.add(Ze),Gt[i].max.add(Ze);for(const i of Es)i.wx=i.pivot.position.x+Ze.x,i.wz=i.pivot.position.z+Ze.z,i.closedMin.add(Ze),i.closedMax.add(Ze)}const Be=new ft;ue.add(Be);const Q={money:0,kills:0,rebirths:0,owned:{melee:["knife","fists"],gun1:["pistol"],gun2:["ak27"],explosive:["grenade"],heal:["medkit"]},ammo:{},items:{grenade:0,dynamite:0,molotov:0,c4:0,bandage:0,medkit:2},abilities:{},abilityLevels:{},perks:{fastReload:!1,lightSprint:!1,vest:!1},bombUnlock:!1},ny=[{id:"fastReload",name:"⚡ Recarga Rápida",desc:"Recargas un 35% más rápido.",price:300},{id:"lightSprint",name:"🏃 Sprint Ligero",desc:"Corres un 12% más rápido.",price:250},{id:"vest",name:"🦺 Chaleco Antibalas",desc:"+25 HP de vida máxima.",price:400}];let ho=0;function di(){ho=1.2}function iy(){try{sf("profile",{money:Q.money,kills:Q.kills,rebirths:Q.rebirths,owned:Q.owned,ammo:Q.ammo,items:Q.items,abilities:Q.abilities,abilityLevels:Q.abilityLevels,perks:Q.perks,bombUnlock:Q.bombUnlock})}catch(n){console.warn("[Boxity] save",n)}}const L={hp:100,maxHp:100,vel:new b,grounded:!1,crouch:!1,sliding:!1,dying:!1,zone:"lobby",team:"red",activeSlot:0,slotIdx:{melee:0,gun1:0,gun2:0},activeItem:{explosive:"grenade",heal:"medkit"},aiming:!1,parachuteOpen:!1,heli:null,heliSeat:-1,lastShotAt:0,reloadUntil:0,meleeUntil:0,useUntil:0},wr=Tv(),st=new Set;let Rn=!1;const ut={id:null,kind:null,spec:null,model:null};function Fr(n){const e=Oo[n];if(!e||e.mag==null)return null;Q.ammo[n]||(Q.ammo[n]={mag:e.mag,reserve:Math.max(120,e.reserve??120)});const t=Q.ammo[n];return t.reserve=Math.max(120,Number(t.reserve)||0),t.mag==null&&(t.mag=e.mag),t}function ry(){const n=ws[L.activeSlot];if(n==="heal"||n==="explosive")return L.activeItem[n];const e=Q.owned[n];return e[L.slotIdx[n]%Math.max(1,e.length)]??null}let Pf=!1;const Lf={palette:ko(),sensitivity:1,onLockChange:()=>{document.pointerLockElement&&(Pf=!0),st.clear(),Rn=!1,L.aiming=!1},onMuzzle:n=>sy(n),onShell:n=>ly(n)},ke=yv({camera:zt,playerRoot:Be,canvas:wo,hooks:Lf}),ws=["gun2","gun1","melee","heal","explosive"];function bo(){const n=ry();if(!n||ut.id===n)return;ut.id=n,ut.model&&Be.remove(ut.model);const e=ws[L.activeSlot];if(e==="heal"||e==="explosive"){const t=xs[n],i=uc(n);ut.model=i,ut.kind="item",ut.spec=t,ke.rig.setWeapon(i,"item",{oneHanded:!0})}else{const t=Oo[n],i=$x(n);ut.model=i,ut.kind=e==="melee"?"melee":"gun",ut.spec=t,ke.rig.setWeapon(i,e==="melee"?"melee":"gun",{oneHanded:!t.twoHanded})}Cn()}function Vo(n){const e=ws[n];if(e){if(e==="heal"||e==="explosive"){const t=Q.owned[e].filter(i=>(Q.items[i]??0)>0);if(!t.length){dt("🎒 Sin "+(e==="explosive"?"bombas":"curaciones")),Cl();return}if(L.activeSlot===n){const i=t.indexOf(L.activeItem[e]);L.activeItem[e]=t[(i+1)%t.length]}else t.includes(L.activeItem[e])||(L.activeItem[e]=t[0])}else{const t=Q.owned[e];if(!t.length){Cl();return}L.activeSlot===n&&(L.slotIdx[e]=(L.slotIdx[e]+1)%t.length)}L.activeSlot=n,ut.id=null,bo()}}function sy(n){const e=new ac(16764006,14,9);e.position.copy(n),ue.add(e),setTimeout(()=>ue.remove(e),60)}const Ar=[],oy=new Kt(.014,.014,.05,6),ay=new De({color:13214247,metalness:.9,roughness:.3});function ly(n){const e=new ce(oy,ay);e.position.copy(n),e.userData.vel=new b((Math.random()-.2)*2.2,1.6+Math.random(),(Math.random()-.5)*1.2),e.userData.spin=new b(Math.random()*12,Math.random()*12,Math.random()*12),e.userData.life=1.1,ue.add(e),Ar.push(e),Ar.length>40&&ue.remove(Ar.shift())}const po=[];function Df(n,e,t=16769162){const i=new en().setFromPoints([n.clone(),e.clone()]),r=new Vp(i,new Ud({color:t,transparent:!0,opacity:.85}));ue.add(r),po.push({line:r,life:.09})}const Rr=[];function ui(n,e,t=12,i=5,r=.08,s=.5){for(let o=0;o<t;o++){const a=new ce(new yn(r,6,5),new Ql({color:e}));a.position.copy(n),a.userData.vel=new b((Math.random()-.5)*i,Math.random()*i*.8+1,(Math.random()-.5)*i),a.userData.life=s*(.6+Math.random()*.8),ue.add(a),Rr.push(a)}for(;Rr.length>220;)ue.remove(Rr.shift())}function If(n={},e={}){const t=new ft,i=new De({color:n.skinColor??15186073,roughness:.6}),r=new De({color:n.shirtColor??3235228,roughness:.7}),s=new De({color:n.pantsColor??2895672,roughness:.8}),o=new ce(new Je(.7,.75,.4),r);o.position.y=1.12,t.add(o);const a=new ce(new Je(.42,.42,.42),i);a.name="head",a.position.y=1.72,t.add(a);const c=Number(e.shoulderWidth)>0?Number(e.shoulderWidth)/.5:1,l=Number(e.armLength)>0?Number(e.armLength)/.7:1;for(const f of[-1,1]){const u=new ce(new Je(.2,.7,.2),r);u.scale.y=l,u.position.set(f*.47*c,1.49-.35*l,0),u.name=f<0?"armL":"armR",t.add(u);const d=new ce(new Je(.24,.75,.24),s);d.position.set(f*.18,.37,0),d.userData.leg=f,d.name=f<0?"legL":"legR",t.add(d)}return t.traverse(f=>{f.frustumCulled=!1}),t}function cy(n,e={}){const t=Number(e?.height)>0?Number(e.height):1.8;try{const i=new kn().setFromObject(n),r=Math.max(.01,i.max.y-i.min.y);n.scale.multiplyScalar(t/r);const s=new kn().setFromObject(n);n.position.y-=s.min.y}catch(i){console.warn("[avatar] proportions",i)}}async function uy(n){let e=null;try{e=await ff(n.outfit??null)}catch(t){console.warn("[Boxity] avatar",t)}if(!e||!e.isObject3D)e=If(n??{},n?.proportions??{});else try{cy(e,n?.proportions??{}),e.traverse(t=>{t.name&&/head|cara|face/i.test(t.name)&&(t.visible=!1)})}catch(t){console.warn("[Boxity] normalize",t)}return e}const ht=[],ed=["Rayo","Tornado","Cóndor","Relámpago","Titán","Vórtice","Furia","Sombra","Coloso","Cometa","Puma","Trueno","Halcón","Dinamo","Machete"],Or=[[-25,0],[25,0],[-75,0],[75,0],[0,-25],[0,25],[0,-75],[0,75],[-25,-25],[25,25],[-25,25],[25,-25],[-75,-75],[75,75],[-75,75],[75,-75]],dy=[13777723,3894226,3920491,13808187,10173394,13790011,3920580,11680722,13777802,7066171,3902162,13804091,9059282,3920477,13786427],td=[15186073,13208927,9263675,15913392,7029801],nd=[2895672,2042167,3813926,2503229,3615805],fy=[[25,25],[-25,25],[25,-25],[-25,-25],[75,25],[-75,-25],[25,75],[-25,-75],[31,-14],[-31,14],[14,31],[-14,-31],[69,69],[-69,-69],[81,-25],[-81,25],[0,-30],[0,30],[-50,-50],[50,50],[50,50],[50,-50],[-50,50],[-50,-50]];function Uf(n,e=null){const t=ht.length%ed.length,i=If({shirtColor:dy[t],skinColor:td[(t*3+1)%td.length],pantsColor:nd[(t*2+1)%nd.length]}),r={name:ed[t],team:e??(an==="teams"?ht.length%2===0?"blue":"red":null),hp:100,alive:!0,weapon:"ak27",mesh:i,pos:new b(Ze.x+Or[t][0],0,Ze.z+Or[t][1]),yaw:Math.random()*Math.PI*2,nextShot:0,nextThink:0,strafe:Math.random()<.5?1:-1,respawnAt:0,roundKills:0,markedUntil:0,engaged:!1,marker:null,ammo:{ak27:30,pistol:12},slot:"ak27",burstLeft:0,zone:"town",dropAt:0,target:null,targetIsPlayer:!1,lastKnown:new b,lastSeenAt:-999999,seesPlayer:!1,grenadeCd:0,healUntil:0,nextHealTick:0,reloadAt:0,hitAt:0,jumpCd:0,jumpUntil:0,dashCd:0,dashUntil:0,dashDir:{x:0,z:0},heli:null,heliSeat:-1,heliUntil:0,speedMul:.85+Math.random()*.3,accuracyMul:.6+Math.random()*.4,lastPlayerHitAt:0,walkT:Math.random()*10,legL:null,legR:null,armL:null,armR:null};return i.traverse(s=>{s.name==="legL"?r.legL=s:s.name==="legR"?r.legR=s:s.name==="armL"?r.armL=s:s.name==="armR"&&(r.armR=s)}),ue.add(r.mesh),ht.push(r),r}const on=new Map,Nf=new Map;function id(n,e){if(on.has(n))return;const t=new ft;ue.add(t);const i={root:t,mesh:null,target:{x:Eo.x,y:rt,z:Eo.z+2,yaw:0,crouch:!1,zone:"lobby"}};on.set(n,i),uy(e??{}).then(r=>{on.has(n)&&(i.mesh=r,t.add(r))})}function hy(n){const e=on.get(n);e&&(ue.remove(e.root),on.delete(n),Nf.delete(n))}let an="ffa",Br=!1,Ff=0,fi=!1,_n=null;const Fn={active:!1,endsAt:0,lastBeep:99};function py(){Br=!0,Ff=performance.now()+Gv*1e3,Y.roundClock&&(Y.roundClock.hidden=!1),Bo()}function my(){Fn.active||(Fn.active=!0,Fn.endsAt=performance.now()+1e4,Fn.lastBeep=10,Y.deployCountdown&&(Y.deployCountdown.hidden=!1),Y.modePanel&&(Y.modePanel.hidden=!0))}function gy(n){if(!Fn.active)return;const e=Math.max(0,Fn.endsAt-n),t=Math.ceil(e/1e3);Y.deployCountdown&&(Y.deployCountdown.textContent="⏳ Iniciando partida en 0:"+String(Math.min(10,t)).padStart(2,"0")+"..."),t<=3&&t<Fn.lastBeep&&(Fn.lastBeep=t,hv(t===1)),e<=0&&(Fn.active=!1,Y.deployCountdown&&(Y.deployCountdown.hidden=!0),Wo())}function Wo(){L.dying=!1,L.hp=L.maxHp,L.aiming=!1,L.rmbAim=!1,L.parachuteOpen=!1,L.vel.set(0,0,0),Q.items.grenade=Q.bombUnlock?xs.grenade?.stack??3:0,Q.items.medkit=xs.medkit?.stack??2,L.activeItem.explosive="grenade",L.activeItem.heal="medkit";const n=an==="teams"?L.team==="blue"?yf:Mf:vf;Be.position.copy(n).add(new b(0,.3,1.5)),ke.vision.yaw=Math.PI,ke.applyLook(),L.zone="plane";for(const e of ht)e.pos.set(n.x+(Math.random()-.5)*3,n.y+.4,n.z+2+(Math.random()-.5)*3),e.alive=!0,e.hp=100,e.mesh.visible=!0;for(const[,e]of on)e.target.x=n.x+(Math.random()-.5)*3,e.target.y=n.y+.4,e.target.z=n.z+2+(Math.random()-.5)*3,e.target.zone="lobby";Qd(),dt("🚁 Salta por la compuerta con [E]!"),Y.zone&&(Y.zone.textContent="Avión de Despliegue (inmune)"),py()}function _y(){Be.position.copy(Vv),L.vel.set(0,0,0),L.zone="town",L.parachuteOpen=!1,ke.vision.yaw=0,ke.applyLook(),Y.zone&&(Y.zone.textContent="Cayendo al Pueblo"),gv(),ht.forEach((n,e)=>{const t=Or[e%Or.length];n.pos.set(Ze.x+t[0]+(Math.random()-.5)*8,0,Ze.z+t[1]+(Math.random()-.5)*8)})}function Bl(){if(L.heli){const n=L.heli;L.heliSeat>=0&&L.heliSeat<n.seats.length&&(n.seats[L.heliSeat]=null),L.heli=null,L.heliSeat=-1}L.dying=!1,L.hp=L.maxHp,L.vel.set(0,0,0),L.parachuteOpen=!1,L.zone="lobby",Wo()}function Of(){for(const n of ht)n.heli&&n.heliSeat>=0&&n.heliSeat<n.heli.seats.length&&(n.heli.seats[n.heliSeat]=null),ue.remove(n.mesh);ht.length=0,Y.roomCount&&(Y.roomCount.textContent=1+on.size+"/16")}function xy(){Of();const n=Math.max(0,Math.min(15,15-on.size));for(let t=0;t<n;t++){const i=an==="teams"?t<8?"blue":"red":null;Uf(null,i)}const e=performance.now();ht.forEach((t,i)=>{const r=an==="teams"?ji[t.team==="blue"?"blue":"red"]:ji.ffa;t.zone="plane",t.dropAt=e+1200+i*220,t.pos.set(r.body.position.x+(Math.random()-.5)*2.5,r.body.position.y+.3,r.body.position.z+1.2+(Math.random()-.5)*2.4),t.mesh.visible=!0})}function Bf(){if(ht.length>0){Of(),dt("🤖 Bots simulados retirados de la sala");return}xy(),dt("🤖 Sala llena: tú + 15 bots Pro IA"),!Br&&!Fn.active&&my()}function vy(){const n=Math.max(0,Math.min(15,15-on.size));for(;ht.length<n;)Uf(null,an==="teams"?ht.length%2===0?"blue":"red":null)}function zf(n){if(an=n,n==="teams")L.team="red",ht.forEach((e,t)=>{e.team=t%2===0?"blue":"red"}),dt("🔴🔵 TEAM VS TEAM: 2 aviones de bando");else{for(const e of ht)e.team=null;dt("⚔️ TODOS CONTRA TODOS: avión central")}vy(),Xv(),Y.modePanel&&(Y.modePanel.hidden=!0),Wo()}Y.modeFfa&&Y.modeFfa.addEventListener("click",()=>zf("ffa"));Y.modeTeams&&Y.modeTeams.addEventListener("click",()=>zf("teams"));Y["simulate-16"]&&Y["simulate-16"].addEventListener("click",Bf);let Bn=null;function To(n,e=null){if(L.dying||L.hp<=0||L.zone==="plane")return;let t=n;Bn&&Bn.id==="armor"&&performance.now()<Bn.until&&(t*=.5),L.hp=Math.max(0,L.hp-t),cv(),Y.damageVignette&&(Y.damageVignette.classList.add("hit"),setTimeout(()=>Y.damageVignette.classList.remove("hit"),350)),e&&yy(e),L.hp<=0&&My()}function yy(n){if(!Y.damageIndicator)return;const e=n.x-Be.position.x,t=n.z-Be.position.z,i=Math.atan2(e,t)-ke.vision.yaw+Math.PI;Y.damageIndicator.style.transform="translate(-50%, -50%) rotate("+i*180/Math.PI+"deg)",Y.damageIndicator.classList.add("show"),clearTimeout(Y.damageIndicator._t),Y.damageIndicator._t=setTimeout(()=>Y.damageIndicator.classList.remove("show"),700)}function My(){if(!L.dying){L.dying=!0;try{af({zone:L.zone})}catch(n){console.warn("[Boxity]",n)}try{eh()||(Jf(),Promise.resolve(pf?.()).catch(()=>{}).finally(()=>Qf()))}catch{}document.body.classList.add("in-death"),mv(),setTimeout(()=>{document.body.classList.remove("in-death"),Bl()},1800)}}function kf(){const n=performance.now();if(L.dying||n<L.lastShotAt||n<L.reloadUntil)return;if((L.zone==="plane"||L.heli&&!L.heli.combat)&&L.activeSlot!==3){(!L.blockedFireToastAt||n-L.blockedFireToastAt>2500)&&(L.blockedFireToastAt=n,dt("🚫 Sin disparar a bordo · sáltate con [F] para atacar"));return}if(L.activeSlot===4){Ty();return}if(L.activeSlot===3){Ry();return}if(L.activeSlot===2){by(n);return}const t=ut.spec;if(!t||ut.kind!=="gun")return;const i=Fr(t.id);if(!i)return;if(i.mag<=0){Xo();return}L.lastShotAt=n+6e4/t.rpm,i.mag-=1,$d(t.id),ke.rig.playShot(),ke.recoilKick(.0045+Math.random()*.003);const r=t.pellets??1,s=zt.getWorldPosition(new b),o=zt.getWorldDirection(new b),a=L.aiming?.35:1;for(let c=0;c<r;c++){const l=o.clone();l.x+=(Math.random()-.5)*t.spread*2*a,l.y+=(Math.random()-.5)*t.spread*2*a,l.z+=(Math.random()-.5)*t.spread*2*a,l.normalize(),Ey(s,l,t)}di(),Cn()}function zl(n){for(const e of ht){let t=n;for(;t;){if(e.mesh===t)return e;t=t.parent}}return null}function rd(n){let e=n;for(;e;){for(const t of hi)if(t.body===e)return t;e=e.parent}return null}function Sy(n){let e=n;for(;e;){if(e===Be||e===zt)return!0;e=e.parent}return!1}function Ey(n,e,t){const i=new lc(n,e,.1,t.range),r=ht.filter(u=>u.alive&&Ao(u)).map(u=>u.mesh),s=i.intersectObjects(r,!0),o=i.intersectObjects(ue.children,!0).filter(u=>!r.includes(u.object)&&!zl(u.object)&&!Sy(u.object)&&rd(u.object)!==L.heli),a=o.length?o[0]:null,c=s.length?s[0]:null,l=a?rd(a.object):null;if(l&&l.combat&&l.alive&&l.team!==L.team&&(!c||a.distance<c.distance)){Go(l,t.dmg),ui(a.point,16765562,6,3.4,.05,.35);return}const f=c&&(!a||c.distance<a.distance)?c.point:a?a.point:n.clone().addScaledVector(e,t.range);if(Df(n,f),c&&(!a||c.distance<a.distance)){const u=zl(c.object);if(u){let d=t.id==="ak27"?18:t.dmg;const p=c.distance;t.id==="shotgun"&&(d*=p<=8?1:Math.max(.15,1-(p-8)/12)),t.id==="sniper"&&(d*=p>=20?1.25:1);const g=c.object.name==="head";g&&(d*=2),Hf(g),zr(u,d,null,g),ui(c.point,13777723,6,3,.05,.4),uv()}}else a&&ui(a.point,16765562,5,3,.04,.3)}function Ao(n){return an!=="teams"?!0:n.team!==L.team}function zr(n,e,t=null,i=!1){if(n.alive&&(n.hp-=e,n.hitAt=performance.now(),t||(n.lastPlayerHitAt=performance.now()),n.hp<=0)){if(n.alive=!1,n.mesh.visible=!1,n.heli&&n.heliSeat>=0&&n.heliSeat<n.heli.seats.length&&(n.heli.seats[n.heliSeat]=null),n.heli=null,n.heliSeat=-1,t)t.roundKills+=1,n.lastPlayerHitAt&&performance.now()-n.lastPlayerHitAt<5e3&&(Q.money+=40,di(),dt("🤝 Asistencia en "+n.name+" (+$40)"));else{L.kills+=1,i&&(Q.headshots=(Q.headshots??0)+1);const r=Bn?.id==="magnet"&&performance.now()<Bn.until?2:1,s=(100+(i?50:0))*r;Q.money+=s,di(),Bo(),dt(i?"🎯 Headshot a "+n.name+" (+$"+s+")":"💥 Eliminaste a "+n.name+" (+$"+s+")");try{mc(Q.kills),_c({kills:Q.kills,money:Q.money,headshots:Q.headshots??0})}catch(o){console.warn("[Boxity]",o)}Cn()}n.zone==="town"&&wy(n.pos),n.respawnAt=performance.now()+6e3}}let sd=0;function Hf(n){const e=document.getElementById("crosshair");e&&(e.classList.remove("hit","head"),e.offsetWidth,e.classList.add(n?"head":"hit"),clearTimeout(sd),sd=setTimeout(()=>e.classList.remove("hit","head"),120))}const Xi=[];function wy(n){if(Xi.length>=12){const i=Xi.shift();ue.remove(i.mesh)}const e=Math.random()<.5?"ammo":"medkit",t=new ce(new Je(.5,.5,.5),new De({color:e==="ammo"?4040299:13777723,emissive:e==="ammo"?2055224:6037279,emissiveIntensity:.7}));t.position.set(n.x,.6,n.z),ue.add(t),Xi.push({mesh:t,kind:e,until:performance.now()+3e4})}function by(n){n<L.meleeUntil||(L.meleeUntil=n+450,ke.rig.playMelee(),Rl(!1),setTimeout(()=>{const e=zt.getWorldPosition(new b),t=zt.getWorldDirection(new b),i=ut.spec??Oo.fists,r=(i.range??2.6)+.5,s=new lc(e,t,.1,r),o=ht.filter(l=>l.alive&&Ao(l)).map(l=>l.mesh),a=s.intersectObjects(o,!0);let c=a.length?zl(a[0].object):null;if(!c){const l=Be.position,f=new b(t.x,0,t.z).normalize();for(const u of ht){if(!u.alive||!Ao(u)||u.pos.distanceTo(l)>r+.8)continue;if(new b(u.pos.x-l.x,0,u.pos.z-l.z).normalize().dot(f)>.55){c=u;break}}}if(c){const l=!!(a.length&&a[0].object.name==="head");Hf(l),zr(c,(i.dmg??12)*(l?2:1),null,l),Rl(!0)}},140))}function Xo(){const n=ut.spec;if(!n||ut.kind!=="gun"||n.mag==null)return;const e=performance.now();if(e<L.reloadUntil)return;const t=Fr(n.id);if(!t||t.reserve<=0||t.mag>=n.mag)return;L.aiming=!1;const i=Q.perks.fastReload?1100:1700;L.reloadUntil=e+i,av(),ke.rig.playReload(i),setTimeout(()=>{const r=Math.min(n.mag-t.mag,t.reserve);t.mag+=r,t.reserve-=r,Cn(),di()},i-200)}const qn=[],ro=[];function Ty(){const n=performance.now();if(n<L.useUntil)return;const e=L.activeItem.explosive;if((Q.items[e]??0)<=0)return;L.useUntil=n+700,Q.items[e]-=1,ke.rig.playThrow(600);const t=zt.getWorldPosition(new b),i=zt.getWorldDirection(new b),r=uc(e);r.position.copy(t).addScaledVector(i,.5),ue.add(r),e==="c4"?(qn.push({mesh:r,kind:"c4",vel:i.clone().multiplyScalar(9).add(new b(0,3,0)),bornAt:n,stuck:!1,done:!1}),dt("📡 C4 lanzado — detonas con [Q]")):e==="dynamite"?(r.position.set(Be.position.x,Math.max(.1,Be.position.y-1.4),Be.position.z),qn.push({mesh:r,kind:"dynamite",bornAt:n,fuse:3e3,done:!1}),dt("💣 Dinamita plantada (3s)")):qn.push({mesh:r,kind:e,vel:i.clone().multiplyScalar(13).add(new b(0,5,0)),bornAt:n,fuse:e==="grenade"?2500:1500,done:!1}),Cn(),di()}function Ay(){const n=qn.find(e=>e.kind==="c4"&&!e.done);n&&(Ro(n.mesh.position,130,7),ue.remove(n.mesh),n.done=!0)}function Ro(n,e,t,i=null){hc(),ui(n,16752698,26,9,.14,.7),ui(n,5592405,16,4,.22,1.2);const r=new ac(16755268,30,t*4);r.position.copy(n),ue.add(r),setTimeout(()=>ue.remove(r),120);for(const o of ht){if(!o.alive)continue;const a=o.pos.distanceTo(n);a<t&&zr(o,e*(1-a/t),i)}for(const o of hi){if(!o.combat||!o.alive||o.team&&o.team===L.team)continue;const a=o.body.position.distanceTo(n),c=t+3;a<c&&Go(o,e*(1-a/c))}const s=Be.position.distanceTo(n);s<t&&To(e*(1-s/t),n)}function Ry(){const n=performance.now();if(n<L.useUntil)return;const e=L.activeItem.heal;(Q.items[e]??0)<=0||(L.useUntil=n+1600,ke.rig.playHeal(1400),setTimeout(()=>{Q.items[e]-=1;const t=e==="medkit"?.6:.25;L.hp=Math.min(L.maxHp,L.hp+L.maxHp*t),zo(),dt("🏥 +"+Math.round(L.maxHp*t)+" HP"),Cn(),di()},1300))}function Gf(){const n=Object.keys(Q.abilities);if(!n.length){dt("⚡ Compra una habilidad en la tienda");return}const e=n[L.abilityIdx??0]??n[0],t=tv[e];if(!t)return;const i=performance.now(),r=nv(Q.abilityLevels[e]??1);Bn&&i<Bn.until&&Bn.id===e||(Bn={id:e,until:i+r},Qd(),dt(t.icon+" "+t.name+" activa ("+Math.round(r/1e3)+"s)"),e==="quake"&&Ro(Be.position.clone(),40,8),e==="leap"&&(L.vel.y=14),Y.ability&&(Y.ability.textContent="⚡ [F] "+t.name))}const Cy=wc.map(n=>({x:n.x,y:rt,z:n.z,r:2.8,label:n.label,kind:n.kind}));let Dt=null;function Py(){Dt=null;const n=Be.position;for(const i of Cy)if(Math.hypot(n.x-i.x,n.z-i.z)+Math.abs(n.y-i.y)*.5<i.r){Dt=i;break}if(!Dt&&L.zone==="plane"&&(Dt={label:"🪂 Saltar al Pueblo [E]",kind:"jump"}),!Dt&&!L.heli)for(const i of hi){if(i.combat&&!i.alive)continue;if(Math.hypot(n.x-i.body.position.x,n.z-i.body.position.z)+Math.abs(n.y-i.body.position.y)*.4<5){Dt={label:"🚁 Abordar helicóptero [F]",kind:"info"};break}}if(L.heli&&(Dt={label:"🚁 [F] Saltar del helicóptero",kind:"info"}),!Dt){for(const i of Es)if(Math.hypot(n.x-i.wx,n.z-i.wz)<2.4){Dt={label:i.open?"🚪 Cerrar puerta [F]":"🚪 Abrir puerta [F]",kind:"door"};break}}const e=Ly(),t=Pf?"":"🎥 Haz clic para capturar el mouse · WASD moverse · Shift correr · Espacio saltar · ";Y.roomStatus&&(Y.roomStatus.textContent=t+(Dt?Dt.label+" · ":"")+e)}function Ly(){const n=Be.position,e=Math.round(wt.euclideanModulo(ke.vision.yaw,Math.PI*2)*180/Math.PI),t={x:-Math.sin(ke.vision.yaw),z:-Math.cos(ke.vision.yaw)};let i=null,r=.7;for(const s of Rf){const o=s.x-n.x,a=s.z-n.z,c=Math.hypot(o,a)||1,l=o/c*t.x+a/c*t.z,f=Math.acos(wt.clamp(l,-1,1));f<r&&(r=f,i=s.name)}return"🎥 yaw "+e+"°"+(i?" · Mirando: "+i:"")}function Dy(){return Fn.active?"⏳ Iniciando partida...":Br?"🔥 ¡Combate abierto!":"⏳ Esperando jugadores: "+(ht.length+1+on.size)+"/16 — pulsa [B]"}function Vf(n){_n=n,Y.shopModal&&(Y.shopModal.hidden=!1),Y.shopTitle&&(Y.shopTitle.textContent=n==="weapons"?"🔫 Tienda de Armas":n==="gear"?"🎒 Tienda de Equipamiento":"⚙️ Tienda de Mejoras"),ki=n==="weapons"?"gun1":n==="gear"?"explosive":"perks",bc(),ke.exitLock(),st.clear(),Rn=!1}function Co(){_n=null,Y.shopModal&&(Y.shopModal.hidden=!0)}Y.shopClose&&Y.shopClose.addEventListener("click",Co);let ki="gun1";function bc(){if(!Y.shopTabs||!Y.shopItems)return;const n=Y.shopTabs,e=Y.shopItems;n.innerHTML="",e.innerHTML="";const t=_n==="weapons"?[["melee","👊 Lucha"],["gun1","🔫 Pistolas"],["gun2","🔥 Armas"],["ammo","🧰 Munición"]]:_n==="gear"?[["explosive","💣 Bombas"],["heal","🏥 Curaciones"]]:[["perks","⚙️ Mejoras"]];for(const[r,s]of t){const o=document.createElement("button");o.className="shop-tab"+(ki===r?" active":""),o.textContent=s,o.addEventListener("click",()=>{ki=r,bc()}),n.appendChild(o)}const i=[];if(_n==="perks")for(const r of ny)i.push({kind:"perk",id:r.id,label:r.name,price:r.price,spec:r});else if(_n==="weapons")if(ki==="ammo")i.push({kind:"ammoBuy",id:"pistol",label:"Caja Balas de Pistola (+90)",price:40},{kind:"ammoBuy",id:"ak27",label:"Munición Rifle/Ametralladora (+120)",price:80},{kind:"ammoBuy",id:"shotgun",label:"Cartuchos de Escopeta (+60)",price:60},{kind:"ammoBuy",id:"sniper",label:"Balas de Francotirador (+40)",price:100});else for(const r of Xd.filter(s=>s.slot===ki))i.push({kind:"weapon",id:r.id,label:r.name,price:r.price,spec:r});else{_n==="gear"&&ki==="explosive"&&!Q.bombUnlock&&i.push({kind:"bombUnlock",id:"bombs",label:"💣 Desbloquear Bombas (permanente)",price:150,spec:{desc:"Reapareces siempre con bombas recargadas gratis."}});for(const r of Yd.filter(s=>s.slot===ki))i.push({kind:"item",id:r.id,label:r.name,price:r.price,spec:r})}for(const r of i){const s=document.createElement("div");s.className="shop-row";const o=document.createElement("div");o.className="shop-info";const a=document.createElement("b");if(a.textContent=r.label,o.appendChild(a),r.spec?.desc){const u=document.createElement("span");u.textContent=r.spec.desc,o.appendChild(u)}s.appendChild(o);const c=document.createElement("button");c.className="small-button";const l=r.kind==="weapon"&&Q.owned[r.spec.slot]?.includes(r.id),f=r.kind==="perk"&&Q.perks[r.id]||r.kind==="bombUnlock"&&Q.bombUnlock;l?(c.textContent="Equipar",c.addEventListener("click",()=>{const u=["melee","gun1","gun2"].indexOf(r.spec.slot);L.slotIdx[r.spec.slot]=Q.owned[r.spec.slot].indexOf(r.id),L.activeSlot=u,ut.id=null,bo(),Co()})):f?(c.textContent="✓ Comprado",c.disabled=!0):(c.textContent="$"+r.price,c.disabled=Q.money<r.price,c.addEventListener("click",()=>Iy(r))),s.appendChild(c),e.appendChild(s)}}function Iy(n){if(Q.money<n.price){Cl();return}if(Q.money-=n.price,zo(),n.kind==="weapon"){Q.owned[n.spec.slot].includes(n.id)||Q.owned[n.spec.slot].push(n.id);const e=Fr(n.id);e&&(e.reserve=Math.max(120,e.reserve)),dt("🔓 Compraste "+n.label)}else if(n.kind==="item")Q.items[n.id]=Math.min(n.spec.stack??3,(Q.items[n.id]??0)+1),Q.owned[n.spec.slot].includes(n.id)||Q.owned[n.spec.slot].push(n.id),dt("🎒 "+n.label+" x"+Q.items[n.id]);else if(n.kind==="perk")Q.perks[n.id]=!0,n.id==="vest"&&(L.maxHp=125,L.hp=Math.min(L.maxHp,L.hp+25)),dt("⚙️ Perk activado: "+n.label);else if(n.kind==="bombUnlock")Q.bombUnlock=!0,Q.items.grenade=xs.grenade?.stack??3,Q.owned.explosive.includes("grenade")||Q.owned.explosive.push("grenade"),dt("💣 ¡Bombas desbloqueadas para siempre! Reapareces con ellas recargadas.");else if(n.kind==="ammoBuy"){const e=Fr(n.id);e&&(e.reserve=Math.max(120,e.reserve+(n.id==="ak27"?120:n.id==="sniper"?40:n.id==="shotgun"?60:90))),dt("🧰 Munición comprada")}di(),Cn(),bc()}function Cn(){if(!Y.hotbar)return;const n=ws;for(let t=0;t<n.length;t++){const i=Y.hotbar.querySelector('[data-slot="'+n[t]+'"]');if(!i)continue;i.classList.toggle("active",L.activeSlot===t);const r=i.querySelector(".slot-count");n[t]==="explosive"?r.textContent="x"+(Q.items[L.activeItem.explosive]??0):n[t]==="heal"?r.textContent="x"+(Q.items[L.activeItem.heal]??0):r.textContent=""}const e=ut.spec;if(ut.kind==="gun"&&e?.mag!=null){const t=Fr(e.id);Y.ammo&&(Y.ammo.textContent=t?t.mag+" / "+t.reserve:"—")}else ut.kind==="item"&&Y.ammo?Y.ammo.textContent="x"+(Q.items[ut.id]??0):Y.ammo&&(Y.ammo.textContent="—");Y.weaponLabel&&(Y.weaponLabel.textContent=ut.id?Oo[ut.id]?.name??xs[ut.id]?.name??ut.id:"Puños / Muñequeras")}function Po(){if(Y.health&&(Y.health.textContent=Math.round(L.hp)+" / "+L.maxHp),Y.money&&(Y.money.textContent="$"+Q.money),Y.kills&&(Y.kills.textContent=String(Q.kills)),Y.roomCount&&(Y.roomCount.textContent=ht.length+1+on.size+"/16"),Y.medkits&&(Y.medkits.textContent=String(Q.items.medkit??0)),Y.bombs&&(Y.bombs.textContent=String(Q.items.grenade??0)),Br){const n=Math.max(0,Ff-performance.now()),e=Math.floor(n/6e4),t=Math.floor(n%6e4/1e3);Y.roundClock&&(Y.roundClock.textContent="⏱ "+e+":"+String(t).padStart(2,"0")),n<=0&&Uy()}if(an==="teams"&&Br){const n=ht.filter(t=>t.team==="red").reduce((t,i)=>t+i.roundKills,0),e=ht.filter(t=>t.team==="blue").reduce((t,i)=>t+i.roundKills,0);Y.teamScore&&(Y.teamScore.hidden=!1,Y.teamScore.textContent="🔴 "+n+" vs "+e+" 🔵")}else Y.teamScore&&(Y.teamScore.hidden=!0)}function Uy(){Br=!1;const n=[{name:"TÚ (Jugador)",kills:Q.kills,me:!0},...ht.map(t=>({name:t.name,kills:t.roundKills,me:!1}))];n.sort((t,i)=>i.kills-t.kills);const e=[1e3,500,250];Y.podiumList&&(Y.podiumList.innerHTML="",n.slice(0,3).forEach((t,i)=>{const r=document.createElement("div");r.className="podium-row place-"+(i+1),r.textContent=["🥇","🥈","🥉"][i]+" "+t.name+" — "+t.kills+" kills",Y.podiumList.appendChild(r)})),n.slice(0,3).forEach((t,i)=>{t.me&&e[i]&&(Q.money+=e[i],dt("🏆 Premio: +$"+e[i]))}),di(),Y.podium&&(Y.podium.hidden=!1),fi=!0,ke.exitLock();try{mc(Q.kills),_c({kills:Q.kills,money:Q.money,round:"ended"})}catch(t){console.warn("[Boxity]",t)}}Y.podiumNext&&Y.podiumNext.addEventListener("click",()=>{Y.podium&&(Y.podium.hidden=!0),fi=!1;for(const n of ht)n.roundKills=0;Wo()});function od(n,e,t=.35,i=1.7){for(const r of["x","z","y"]){n[r]+=e[r];for(const s of Gt)n.x+t>s.min.x&&n.x-t<s.max.x&&n.z+t>s.min.z&&n.z-t<s.max.z&&n.y+i>s.min.y&&n.y<s.max.y&&(r==="y"?e.y<=0?(n.y=s.max.y,L.vel.y=0,L.grounded=!0):(n.y=s.min.y-i,L.vel.y=0):r!=="y"&&s.max.y-n.y<=.55&&L.vel.y<=.1?(n.y=s.max.y,L.vel.y=0,L.grounded=!0):e[r]>0?n[r]=s.min[r]-t:n[r]=s.max[r]+t)}}const ri={active:!1,x:0,y:0};function Ny(){return an==="teams"?ji[L.team==="blue"?"blue":"red"]:ji.ffa}function Fy(n,e){if(L.dying)return;if(L.zone==="plane"&&!L.heli){const m=Ny();if(m){const h=Be.position;h.x>m.floor.min.x-.7&&h.x<m.floor.max.x+.7&&h.z>m.floor.min.z-.7&&h.z<m.floor.max.z+.7&&h.y>m.floor.min.y-2&&h.y<m.floor.max.y+3.5||(L.zone="town",Y.zone&&(Y.zone.textContent="Cayendo al Pueblo"))}}if(L.heli){$v(n);return}const t=st.has("shiftleft")||st.has("shiftright");t&&L.aiming&&(st.has("keyw")||st.has("keya")||st.has("keys")||st.has("keyd"))&&(L.aiming=!1);let i=0,r=0;st.has("keyw")&&(r-=1),st.has("keys")&&(r+=1),st.has("keya")&&(i-=1),st.has("keyd")&&(i+=1),ri.active&&(i+=ri.x,r+=ri.y);const s=Math.hypot(i,r);s>1&&(i/=s,r/=s);const o=e<wr.slideUntil,a=e<wr.dashUntil;L.sliding=o;let c=(L.crouch?2.6:t?Q.perks.lightSprint?9.4:8.4:5.2)*(Bn?.id==="speed"&&e<Bn.until?1.5:1);o&&(c=Ev),L.aiming&&(c*=.6);const l=Math.sin(ke.vision.yaw),f=Math.cos(ke.vision.yaw),u=(i*f+r*l)*c*n+(a?wr.dashDir.x*qu*n:0),d=(r*f-i*l)*c*n+(a?wr.dashDir.z*qu*n:0),p=L.grounded,g=L.vel.y;L.grounded=!1,od(Be.position,new b(u,0,d)),L.vel.y-=ys*n,L.parachuteOpen&&(L.vel.y=Math.max(L.vel.y,-4.5)),st.has("keye")&&!L.grounded&&!L.parachuteOpen&&Be.position.y<60&&L.vel.y<-3&&(L.parachuteOpen=!0,pv(),_v(),dt("🪂 ¡Paracaídas abierto!")),od(Be.position,new b(0,L.vel.y*n,0)),L.grounded&&!p&&g<-4&&ke.rig.playLand(Math.min(1,-g/16)),Be.position.y<-10&&(Be.position.copy(Eo),L.vel.set(0,0,0)),L.grounded&&L.parachuteOpen&&(L.parachuteOpen=!1,dt("🛬 Aterrizaje seguro")),st.has("space")&&L.grounded&&!_n&&!fi&&(L.vel.y=8.6,L.crouch=!1);const y=s>.1||o||a?t?1:.6:0;ke.rig.setState({moving:y,sprinting:t&&y>0,crouch:L.crouch,airborne:!L.grounded,aiming:L.aiming,dying:L.dying,slideTilt:o?1:0}),zt.position.set(0,L.crouch||o?Wv:Sf,-.22),Rn&&ut.kind==="gun"&&ut.spec?.auto&&kf()}function ad(n){const e=[];!L.dying&&L.zone==="town"&&(an!=="teams"||L.team!==n.team)&&e.push({pos:Be.position,isPlayer:!0});for(const t of ht)t===n||!t.alive||t.zone!=="town"||an==="teams"&&t.team===n.team||e.push({pos:t.pos,isPlayer:!1,bot:t});return e}const so=new lc;function Wf(n,e){const t=new b().subVectors(e,n),i=t.length();return i<1?!0:(so.set(n,t.normalize()),so.near=.1,so.far=Math.max(.2,i-.6),so.intersectObject(ss,!0).length===0)}function Oy(n){let e=null,t=1/0;for(const[i,r]of fy){const s=Ze.x+i,o=Ze.z+r,a=Math.hypot(s-n.pos.x,o-n.pos.z);a<t&&(t=a,e={x:s,z:o})}return e}function ld(n,e,t){if(!e)return;const i=.4,r=t==="x"?n.pos.x+e:n.pos.x,s=t==="z"?n.pos.z+e:n.pos.z;for(const o of Gt)if(r+i>o.min.x&&r-i<o.max.x&&s+i>o.min.z&&s-i<o.max.z&&o.max.y>.3&&o.min.y<1.7)return;t==="x"?n.pos.x=wt.clamp(r,Ze.x-92,Ze.x+92):n.pos.z=wt.clamp(s,Ze.z-92,Ze.z+92)}function cd(n,e){n.grenadeCd=e+9e3;const t=uc("grenade"),i=n.pos.clone().add(new b(0,1.6,0));t.position.copy(i),ue.add(t);const r=n.lastKnown.clone().add(new b(0,.3,0)),s=i.distanceTo(r),o=new b().subVectors(r,i).normalize().multiplyScalar(Math.min(16,6+s*.45));o.y=Math.max(4,s*.35),qn.push({mesh:t,kind:"grenade",vel:o,bornAt:e,fuse:2500,done:!1,killerBot:n})}function Xf(n,e){n.strafe=Math.random()<.5?1:-1;const t=ad(n),i=n.pos.clone().add(new b(0,1.55,0));let r=null,s=1/0;for(const o of t){const a=n.pos.distanceTo(o.pos);a<s&&a<65&&Wf(i,o.pos.clone().add(new b(0,1.3,0)))&&(s=a,r=o)}if(n.target=r,n.targetIsPlayer=r?r.isPlayer:!1,n.seesPlayer=!!r,r&&(n.lastKnown.copy(r.pos),n.lastSeenAt=e),!n.heli&&(n.hp<38&&e>n.healUntil&&(!r||s>9)?(n.healUntil=e+2600,n.slot="heal"):n.slot==="heal"&&e>n.healUntil&&(n.slot=n.ammo.ak27>0?"ak27":"pistol"),n.slot==="pistol"&&n.ammo.pistol<=0&&(n.slot="melee",n.reloadAt=e+2200),n.reloadAt&&e>=n.reloadAt&&(n.ammo.ak27=30,n.reloadAt=0,n.slot!=="heal"&&(n.slot="ak27")),!n.seesPlayer&&e-n.lastSeenAt<2600&&e>=n.grenadeCd&&n.pos.distanceTo(n.lastKnown)<34?cd(n,e):r&&e>=n.grenadeCd&&Math.random()<.25&&ad(n).filter(a=>a.pos.distanceTo(r.pos)<8).length>=2&&s>9&&(n.lastKnown.copy(r.pos),cd(n,e)),an==="teams"&&Math.random()<.05))for(const o of Ho){const a=o.heli;if(!a.alive||n.pos.distanceTo(a.body.position)>42)continue;const c=a.seats.findIndex(l=>l==null);if(!(c<0)){a.seats[c]=1,n.heli=a,n.heliSeat=c,n.heliUntil=e+14e3+Math.random()*1e4;break}}}function qf(n,e,t){const i=n.target;if(!i||!n.seesPlayer||n.slot==="heal")return;if(n.targetIsPlayer){if(L.dying||L.zone!=="town"){n.target=null;return}}else if(!i.bot.alive){n.target=null;return}const r=n.targetIsPlayer?Be.position:i.bot.pos,s=n.pos.distanceTo(r),o=n.pos.clone().add(new b(0,1.55,0));if(n.slot==="melee"){s<2.2&&t>=n.nextShot&&(n.nextShot=t+650,s<45&&Rl(!1),n.targetIsPlayer?To(13,n.pos):zr(i.bot,18,n));return}if(t<n.nextShot)return;if(n.burstLeft<=0){n.burstLeft=n.slot==="ak27"?3+Math.floor(Math.random()*4):1,n.nextShot=t+(n.slot==="ak27"?350+Math.random()*450:500+Math.random()*400);return}if(n.nextShot=t+(n.slot==="ak27"?110:320),n.burstLeft--,n.ammo[n.slot]<=0){n.burstLeft=0;return}const a=r.clone().add(new b(0,1.3,0));if(!Wf(o,a)){n.seesPlayer=!1;return}n.ammo[n.slot]--,Df(o,a,16746598);const c=n.slot==="ak27"?"ak27":"pistol";s<48&&Math.random()<.55&&$d(c);let l=!0;n.targetIsPlayer&&L.vel&&(l=Math.hypot(L.vel.x??0,L.vel.z??0)>4);const f=Math.max(.15,(1-s/75)*(n.accuracyMul??1)*(l?.75:1));Math.random()<f*.45&&(n.targetIsPlayer?To(n.slot==="ak27"?8:5,n.pos):zr(i.bot,(n.slot==="ak27"?8:5)*1.4,n))}function By(n,e,t,i,r){const s=Math.min(1,i/4.5);n.walkT+=e*(6+s*8)*Math.max(.25,s);const o=Math.sin(n.walkT)*.55*s;n.legL&&(n.legL.rotation.x=o),n.legR&&(n.legR.rotation.x=-o);const a=Math.min(1,e*8);n.armL&&(n.armL.rotation.x=wt.lerp(n.armL.rotation.x,r?-1.15:-o*.7,a)),n.armR&&(n.armR.rotation.x=wt.lerp(n.armR.rotation.x,r?-1.3:o*.7,a))}function zy(n,e,t){const i=n.heli;if(!i||!i.alive){i&&n.heliSeat>=0&&n.heliSeat<i.seats.length&&(i.seats[n.heliSeat]=null),i&&n.pos.set(i.body.position.x,.1,i.body.position.z),n.heli=null,n.heliSeat=-1;return}if(n.heliSeat===0){i.engine=1;const r=Be.position.x-i.body.position.x,s=Be.position.z-i.body.position.z,o=Math.hypot(r,s)||1;let c=Math.atan2(-r,-s)-i.yaw;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;i.yaw+=wt.clamp(c,-1.2*e,1.2*e),i.speed+=((o>25?13:0)-i.speed)*Math.min(1,e*1.2),i.vy+=((22-i.body.position.y)*.4-i.vy)*Math.min(1,e*2);const l=-Math.sin(i.yaw),f=-Math.cos(i.yaw),u=i.body.position.x+l*i.speed*e,d=i.body.position.z+f*i.speed*e;Af(u,i.body.position.y,d)?(Math.abs(i.speed)>8&&Go(i,Math.abs(i.speed)*1.2),i.speed*=-.25):(i.body.position.x=u,i.body.position.z=d),i.body.position.x=wt.clamp(i.body.position.x,Ze.x-92,Ze.x+92),i.body.position.z=wt.clamp(i.body.position.z,Ze.z-92,Ze.z+92),i.body.position.y=wt.clamp(i.body.position.y+i.vy*e,2,60),i.tilt.pitch=wt.lerp(i.tilt.pitch,-i.speed/24*.2,Math.min(1,e*3)),i.tilt.roll=wt.lerp(i.tilt.roll,0,Math.min(1,e*3)),i.body.rotation.set(i.tilt.pitch,i.yaw,i.tilt.roll,"YXZ")}else i.engine=Math.max(i.engine,.6);if(n.pos.copy(i.body.position).add(Ec(i,n.heliSeat)),n.mesh.position.copy(n.pos),n.mesh.rotation.y=i.yaw+Math.PI,n.legL&&(n.legL.rotation.x=.35),n.legR&&(n.legR.rotation.x=.35),t>=n.nextThink&&(n.nextThink=t+500,Xf(n,t)),n.target&&n.seesPlayer&&qf(n,e,t),n.heliSeat!==0&&t>=n.heliUntil){i.seats[n.heliSeat]=null;const r=new b(Math.cos(i.yaw),0,-Math.sin(i.yaw)).multiplyScalar(4.5);n.pos.set(i.body.position.x+r.x,.1,i.body.position.z+r.z),n.heli=null,n.heliSeat=-1}}function ky(n,e,t){let i=0,r=0,s=!1,o=0;const a=n.slot==="heal"&&t<n.healUntil,c=n.target,l=c?n.targetIsPlayer?Be.position:c.bot.pos:null;if(a){const u=Oy(n);if(u){const d=u.x-n.pos.x,p=u.z-n.pos.z,g=Math.hypot(d,p);g>2&&(i=d/g,r=p/g,o=5.2)}}else if(l&&n.seesPlayer){s=!0;const u=l.x-n.pos.x,d=l.z-n.pos.z,p=Math.hypot(u,d)||1;n.yaw=Math.atan2(u,d);const g=u/p,y=d/p,m=n.slot==="melee"?p>1.6?5:0:p>16?4.6:p<7?-2.6:0;i=g*m-y*n.strafe*2.4,r=y*m+g*n.strafe*2.4,o=Math.min(6,Math.hypot(i,r)),t-n.hitAt<700&&t>=n.dashCd&&(n.dashCd=t+2600,n.dashUntil=t+380,n.dashDir={x:-y*n.strafe,z:g*n.strafe}),t>=n.jumpCd&&Math.random()<.015&&(n.jumpCd=t+1800+Math.random()*1600,n.jumpUntil=t+550)}else if(l){const u=l.x-n.pos.x,d=l.z-n.pos.z,p=Math.hypot(u,d)||1;p>3&&(i=u/p,r=d/p,o=5.2,n.yaw=Math.atan2(u,d))}else n.yaw+=Math.sin(t*4e-4+ht.indexOf(n))*e*.7,i=Math.sin(n.yaw)*2.2,r=Math.cos(n.yaw)*2.2,o=2.2;if(n.dashUntil&&t<n.dashUntil?(i=n.dashDir.x*9,r=n.dashDir.z*9,o=9):n.dashUntil=0,o>.01){const u=Math.max(.001,Math.hypot(i,r)),d=Math.min(o,6)*(n.speedMul??1)*e;ld(n,i/u*d,"x"),ld(n,r/u*d,"z")}n.pos.y=0;let f=.1;n.jumpUntil&&t<n.jumpUntil?f=.1+Math.abs(Math.sin((n.jumpUntil-t)/550*Math.PI))*.9:n.jumpUntil=0,n.mesh.position.set(n.pos.x,f,n.pos.z),n.mesh.rotation.y=n.yaw,By(n,e,t,o,s),qf(n,e,t),a&&t>=n.nextHealTick&&(n.nextHealTick=t+400,n.hp=Math.min(100,n.hp+6))}function Hy(n,e){for(const t of ht){if(!t.alive){e>=t.respawnAt&&(t.alive=!0,t.hp=100,t.mesh.visible=!0,t.zone="town",t.heli=null,t.heliSeat=-1,t.ammo={ak27:30,pistol:12},t.slot="ak27",t.burstLeft=0,t.reloadAt=0,t.pos.set(Ze.x+(Math.random()-.5)*90,0,Ze.z+(Math.random()-.5)*90));continue}if(t.zone==="plane")if(e>=t.dropAt){const i=Or[ht.indexOf(t)%Or.length];t.pos.set(Ze.x+i[0]+(Math.random()-.5)*8,0,Ze.z+i[1]+(Math.random()-.5)*8),t.zone="town"}else{t.mesh.position.copy(t.pos);continue}if(t.heli){zy(t,n,e);continue}e>=t.nextThink&&(t.nextThink=e+350+Math.random()*500,Xf(t,e)),ky(t,n,e)}}function Gy(n,e){for(const t of qn)if(!t.done){if(t.kind==="c4"){t.stuck||(t.vel.y-=ys*n,t.mesh.position.addScaledVector(t.vel,n),t.mesh.position.y<=.1&&(t.mesh.position.y=.1,t.stuck=!0));continue}if(t.kind==="dynamite"){e-t.bornAt>=t.fuse&&(Ro(t.mesh.position,100,8),t.done=!0,ue.remove(t.mesh));continue}t.vel.y-=ys*n,t.mesh.position.addScaledVector(t.vel,n),t.mesh.rotation.x+=n*6,(t.mesh.position.y<=.12||e-t.bornAt>=t.fuse)&&(t.kind==="molotov"?(ro.push({pos:t.mesh.position.clone(),until:e+5e3}),ui(t.mesh.position,16742195,18,4,.12,1),hc()):Ro(t.mesh.position,110,7,t.killerBot??null),t.done=!0,ue.remove(t.mesh))}for(let t=qn.length-1;t>=0;t--)qn[t].done&&qn.splice(t,1);for(let t=ro.length-1;t>=0;t--){const i=ro[t];if(e>=i.until){ro.splice(t,1);continue}Math.random()<n*8&&ui(i.pos.clone().add(new b((Math.random()-.5)*3,.2,(Math.random()-.5)*3)),16742195,2,1.5,.08,.4),Math.hypot(Be.position.x-i.pos.x,Be.position.z-i.pos.z)<3&&Be.position.y<2&&To(14*n,i.pos);for(const r of ht)r.alive&&Math.hypot(r.pos.x-i.pos.x,r.pos.z-i.pos.z)<3&&zr(r,16*n)}}function Vy(n,e){for(let t=po.length-1;t>=0;t--){const i=po[t];i.life-=n,i.line.material.opacity=Math.max(0,i.life/.09),i.life<=0&&(ue.remove(i.line),i.line.geometry.dispose(),po.splice(t,1))}for(let t=Rr.length-1;t>=0;t--){const i=Rr[t];if(i.userData.life-=n,i.userData.life<=0){ue.remove(i),Rr.splice(t,1);continue}i.userData.vel.y-=ys*.4*n,i.position.addScaledVector(i.userData.vel,n)}for(let t=Ar.length-1;t>=0;t--){const i=Ar[t];if(i.userData.life-=n,i.userData.life<=0){ue.remove(i),Ar.splice(t,1);continue}i.userData.vel.y-=ys*n,i.position.addScaledVector(i.userData.vel,n),i.rotation.x+=i.userData.spin.x*n,i.rotation.y+=i.userData.spin.y*n}for(const t of yc){t.seats&&(t.engine=Math.max(0,t.engine-n*.5));const i=t.seats?2+t.engine*28:7;t.rotor.rotation.y+=n*i,t.tailRotor.rotation.x+=n*i*1.7}for(const t of hi)Ms(t);jv(e);for(let t=Xi.length-1;t>=0;t--){const i=Xi[t];if(performance.now()>=i.until){ue.remove(i.mesh),Xi.splice(t,1);continue}if(i.mesh.rotation.y+=n*2,L.zone==="town"&&Math.hypot(Be.position.x-i.mesh.position.x,Be.position.z-i.mesh.position.z)<1.4&&Math.abs(Be.position.y-i.mesh.position.y)<2.5){if(i.kind==="ammo"){const r=Fr("ak27");r&&(r.reserve=Math.min(240,r.reserve+30)),dt("📦 Munición recogida (+30 AK-27)")}else Q.items.medkit=(Q.items.medkit??0)+1,dt("🧰 Botiquín recogido (+1)");zo(),Cn(),ue.remove(i.mesh),Xi.splice(t,1)}}}function Wy(n){for(const[e,t]of on){const i=Nf.get(e);if(i&&Object.assign(t.target,i),t.target.heli){const{h:o,seat:a}=t.target.heli;t.root.position.copy(o.body.position).add(Ec(o,a)),t.root.rotation.y=o.yaw+Math.PI,t.root.scale.y=1;continue}t.root.position.lerp(new b(t.target.x,t.target.y,t.target.z),Math.min(1,n*8));const s=t.target.yaw+Math.PI-t.root.rotation.y;t.root.rotation.y+=Math.atan2(Math.sin(s),Math.cos(s))*Math.min(1,n*8),t.root.scale.y=t.target.crouch?.7:1}}const Oe=Y.minimap?Y.minimap.getContext("2d"):null;function Xy(){if(!Oe)return;const n=Y.minimap.width,e=n/210;Oe.clearRect(0,0,n,n),Oe.save();const t=Be.position;Oe.translate(n/2,n/2),Oe.rotate(-ke.vision.yaw);const i=t.x>1500;if(i){const s=Ze.x-t.x,o=Ze.z-t.z;Oe.fillStyle="#6f7d54",Oe.fillRect((s-100)*e,(o-100)*e,200*e,200*e),Oe.fillStyle="#3b3f45";for(const a of[-75,-25,25,75])Oe.fillRect((s+a-6)*e,(o-100)*e,12*e,200*e),Oe.fillRect((s-100)*e,(o+a-6)*e,200*e,12*e);Oe.fillStyle="#4e7a3a",Oe.fillRect((s-17)*e,(o-17)*e,34*e,34*e),Oe.fillStyle="#2e3338",Oe.beginPath(),Oe.arc((s-8)*e,(o+8)*e,6*e,0,Math.PI*2),Oe.fill()}else{const s=-38-t.x,o=0-t.z;Oe.fillStyle="#9aa2ad",Oe.fillRect((s-20)*e,(o-13)*e,40*e,26*e)}const r=performance.now();for(const s of ht)!s.alive||r>=s.markedUntil||(Oe.fillStyle=Ao(s)?"#e23b3b":"#3bd26b",Oe.beginPath(),Oe.arc((s.pos.x-t.x)*e,(s.pos.z-t.z)*e,3,0,Math.PI*2),Oe.fill());for(const[,s]of on)s.target.zone==="town"&&(Oe.fillStyle="#3bd26b",Oe.beginPath(),Oe.arc((s.target.x-t.x)*e,(s.target.z-t.z)*e,3,0,Math.PI*2),Oe.fill());if(an==="teams"&&i){for(const s of Ho){const o=s.heli.pad.x,a=s.heli.pad.z;Oe.fillStyle=s.id==="heli-pad-blue"?"#4d8bff":"#ff5d3a",Oe.fillRect((o-t.x)*e-4,(a-t.z)*e-4,8,8),Oe.fillStyle="#ffffff",Oe.font="bold 7px monospace",Oe.textAlign="center",Oe.fillText("H",(o-t.x)*e,(a-t.z)*e+2.5)}for(const s of hi)!s.combat||!s.alive||(Oe.fillStyle=s.team==="red"?"#ff5d3a":"#4d8bff",Oe.beginPath(),Oe.arc((s.body.position.x-t.x)*e,(s.body.position.z-t.z)*e,2.5,0,Math.PI*2),Oe.fill())}if(!i)for(const s of wc)Oe.fillStyle="#"+s.color.toString(16).padStart(6,"0"),Oe.beginPath(),Oe.arc((s.x-t.x)*e,(s.z-t.z)*e,2.5,0,Math.PI*2),Oe.fill();Oe.restore(),Oe.fillStyle="#ffffff",Oe.beginPath(),Oe.moveTo(n/2,n/2-6),Oe.lineTo(n/2-4,n/2+5),Oe.lineTo(n/2+4,n/2+5),Oe.fill()}let Ua=0,Na=0;function qy(n,e){if(gy(e),!fi&&!_n&&Fy(n,e),Hy(n,e),Gy(n,e),ey(n),Vy(n,e),Wy(n),Py(),ke.update(n,e),Ua-=n,Ua<=0&&(Ua=.15,Po(),Cn(),Xy()),Na-=n,Na<=0){Na=.12;try{const t=L.heli?L.heliSeat===0?{id:L.heli.id,x:L.heli.body.position.x,y:L.heli.body.position.y,z:L.heli.body.position.z,yaw:L.heli.yaw,pitch:L.heli.tilt.pitch,roll:L.heli.tilt.roll,seats:L.heli.seats.map(i=>i==null?0:1)}:{id:L.heli.id,seat:L.heliSeat}:null;rf({x:Be.position.x,y:Be.position.y,z:Be.position.z,yaw:ke.vision.yaw,crouch:L.crouch,zone:L.zone,hp:Math.round(L.hp),team:L.team,weapon:ut.id,heli:t,proportions:Zf?.proportions??null})}catch(t){console.warn("[Boxity]",t)}}ho>0&&(ho-=n,ho<=0&&iy()),zt.parent!==Be&&Be.add(zt),Number.isFinite(zt.position.x+zt.position.y+zt.position.z)||zt.position.set(0,Sf,-.22),zt.rotation.z=0,ke.rig.rig.visible=!0}let kl=performance.now();function Yf(){requestAnimationFrame(Yf);const n=performance.now(),e=Math.min(.1,(n-kl)/1e3);if(kl=n,!kr)try{qy(e,n),Ki.render(ue,zt)}catch(t){console.warn("[frame]",t);try{Ki.render(ue,zt)}catch{}}}function bs(){return!fi&&!_n&&!L.dying}function qo(n=performance.now()){bs()&&(n<L.reloadUntil||n<L.useUntil||kf())}function Tc(){bs()&&Dt&&(Dt.kind==="jump"?_y():Dt.kind==="door"?Cf():(Dt.kind==="weapons"||Dt.kind==="gear"||Dt.kind==="perks")&&Vf(Dt.kind))}function Ac(n=performance.now()){if(!bs())return;const e=st.has("shiftleft")||st.has("shiftright");Av(wr,n,{grounded:L.grounded,sprinting:e})?(dv(),ke.rig.playDash(650)):L.crouch=!L.crouch}function Rc(n=performance.now()){if(!bs())return;let e=0,t=0;st.has("keyw")&&(t-=1),st.has("keys")&&(t+=1),st.has("keya")&&(e-=1),st.has("keyd")&&(e+=1),!e&&!t&&(t=-1);const i=ke.vision.yaw,r=Math.sin(i),s=Math.cos(i),o=e*s+t*r,a=t*s-e*r;Rv(wr,n,o,a)&&(fv(),ke.rig.playDash(300))}window.addEventListener("keydown",n=>{const e=n.code.toLowerCase();if(e==="escape"){try{lf(),gc(),Ji()}catch(t){console.warn("[Boxity] escape",t)}ke.exitLock(),st.clear(),Rn=!1,L.aiming=!1,Co();return}if(!n.repeat){if(e==="space"&&Y.podiumNext&&fi){Y.podiumNext.click();return}if(_n){(e==="keye"||e==="enter")&&Co();return}if(!fi){if(st.add(e),e.startsWith("digit")){const t=Number(e.slice(5));t>=1&&t<=5&&Vo(t-1);return}switch(e){case"keye":Dt?Tc():ut.kind==="gun"&&(L.aiming=!L.aiming);break;case"keyf":if(L.heli){Tf();break}if(Zv())break;Dt&&Dt.kind!=="door"&&Dt.kind!=="jump"?Vf(Dt.kind):Cf();break;case"keyr":Xo();break;case"keyc":Ac();break;case"keyv":Rc();break;case"keyt":ke.rig.playInspect(1800);break;case"keyg":ke.rig.playCelebrate(1200),Bo();break;case"keyq":L.heli||(Rn=!0,qo());break;case"keyb":qn.some(t=>t.kind==="c4"&&!t.done)?Ay():Bf();break;case"keym":Kf();break}}}});window.addEventListener("keyup",n=>{const e=n.code.toLowerCase();st.delete(e),e==="keyq"&&(Rn=!1)});window.addEventListener("mousedown",n=>{fi||_n||n.target&&n.target!==wo&&!wo.contains(n.target)&&n.target.closest&&n.target.closest("#hud, #shop-modal, #quick-bar, #hotbar, #mode-panel, #podium, #touch-controls")||(window.focus(),ke.requestLock(),n.button===0?(Rn=!0,qo()):n.button===2&&ut.kind==="gun"&&(L.aiming=!0,L.rmbAim=!0))});window.addEventListener("mouseup",n=>{n.button===0&&(Rn=!1),n.button===2&&L.rmbAim&&(L.aiming=!1,L.rmbAim=!1)});window.addEventListener("contextmenu",n=>n.preventDefault());window.addEventListener("pagehide",()=>{try{xc?.(),Ji()}catch{}});window.addEventListener("beforeunload",()=>{try{xc?.(),Ji()}catch{}});document.addEventListener("visibilitychange",()=>{try{document.hidden?Ji():vs()}catch{}});function Kf(){const n=sv();Y.mute&&(Y.mute.textContent=n?"🔇":"🔊")}Y.mute&&Y.mute.addEventListener("click",Kf);Y.hotbar&&Y.hotbar.querySelectorAll("[data-slot]").forEach(n=>{n.addEventListener("click",()=>{const t=["melee","gun1","gun2","explosive","heal"].indexOf(n.dataset.slot);t>=0&&Vo(t)})});Y.quickBar&&Y.quickBar.querySelectorAll("[data-action]").forEach(n=>{n.addEventListener("click",e=>{e.stopPropagation();const t=n.dataset.action;t==="slide"?Ac():t==="dash"?Rc():t==="aim"?L.aiming=!L.aiming:t==="reload"?Xo():t==="ability"?Gf():t==="interact"?Tc():t==="attack"?qo():t==="jump"&&L.grounded&&(L.vel.y=8.6)})});window.addEventListener("wheel",n=>{if(!bs())return;const e=[0,1,2,3,4].filter(s=>{const o=ws[s];return o==="melee"?!0:o==="gun1"||o==="gun2"?(Q.owned[o]?.length??0)>0:Q.owned[o].some(a=>(Q.items[a]??0)>0)});if(e.length<2)return;const t=e.indexOf(L.activeSlot),i=t>=0?t:0,r=e[(i+(n.deltaY>0?1:e.length-1))%e.length];r!==L.activeSlot&&Vo(r)},{passive:!0});const Jt={moveId:null,lookId:null,lx:0,ly:0};let ud=!1;function jf(){ud||!Y.touchControls||(ud=!0,Y.touchControls.hidden=!1)}function Yy(){return"ontouchstart"in window||(navigator.maxTouchPoints??0)>0}Yy()&&jf();window.addEventListener("touchstart",jf,{once:!0,passive:!0});const oo=Y["move-pad"]??Y.movePad;if(oo){let t=function(o,a){n&&(n.style.transform="translate("+o*e+"px,"+a*e+"px)")},i=function(o){for(const a of o.changedTouches)if(a.identifier===Jt.moveId){const c=oo.getBoundingClientRect();let l=(a.clientX-(c.left+c.width/2))/e,f=(a.clientY-(c.top+c.height/2))/e;const u=Math.hypot(l,f);u>1&&(l/=u,f/=u),ri.active=!0,ri.x=l,ri.y=f,t(l,f)}else a.identifier===Jt.lookId&&(ke.touchLook(a.clientX-Jt.lx,a.clientY-Jt.ly),Jt.lx=a.clientX,Jt.ly=a.clientY);o.preventDefault()},r=function(o){for(const a of o.changedTouches){const c=oo.getBoundingClientRect();a.clientX>=c.left-20&&a.clientX<=c.right+20&&a.clientY>=c.top-20&&a.clientY<=c.bottom+20&&Jt.moveId===null?Jt.moveId=a.identifier:Jt.lookId===null&&(Jt.lookId=a.identifier,Jt.lx=a.clientX,Jt.ly=a.clientY)}},s=function(o){for(const a of o.changedTouches)a.identifier===Jt.moveId?(Jt.moveId=null,ri.active=!1,ri.x=0,ri.y=0,t(0,0)):a.identifier===Jt.lookId&&(Jt.lookId=null)};var Jy=t,Qy=i,eM=r,tM=s;const n=Y["joy-knob"]??Y.joyKnob,e=55;oo.addEventListener("touchstart",r,{passive:!0}),window.addEventListener("touchmove",i,{passive:!1}),window.addEventListener("touchend",s),window.addEventListener("touchcancel",s)}const dd=document.getElementById("fight-pad");dd&&dd.querySelectorAll("button[data-action]").forEach(n=>{const e=n.dataset.action;n.addEventListener("touchstart",t=>{t.preventDefault(),t.stopPropagation(),e==="attack"?(Rn=!0,qo()):e==="jump"?(st.add("space"),setTimeout(()=>st.delete("space"),120)):e==="interact"?Tc():e==="aim"?L.aiming=!L.aiming:e==="reload"?Xo():e==="slide"?Ac():e==="dash"?Rc():e==="ability"?Gf():e==="slot"?Vo(L.activeSlot):e==="parachute"&&(L.parachuteOpen=!0)},{passive:!1}),n.addEventListener("touchend",t=>{e==="attack"&&(Rn=!1)})});let Zf=null;function Lo(){if(!Lo.done){Lo.done=!0,L.aiming=!1,L.rmbAim=!1;try{ef()}catch(n){console.warn("[Boxity] init",n)}try{xf().then(n=>{if(!n)return;Zf=n;const e={...ko()};n.skinTextureUrl&&(e.skinTexture=n.skinTextureUrl),ke.rig.setPalette(e)}).catch(n=>console.warn("[Boxity] avatar spec",n))}catch(n){console.warn("[Boxity] avatar spec",n)}try{ov()}catch(n){console.warn("[sounds]",n)}try{vs()}catch(n){console.warn("[Boxity] gameplayStart",n)}try{tf(n=>{const e=n?.id??n?.playerId??n?.userId;e!=null&&e!==Ul()?.id&&id(e,n)})}catch(n){console.warn("[Boxity] join",n)}try{nf(n=>{const e=n?.id??n?.playerId??n?.userId;e!=null&&hy(e)})}catch(n){console.warn("[Boxity] leave",n)}try{_f(n=>{const e=Array.isArray(n)?n:n&&typeof n=="object"?[n]:[];for(const t of e){const i=t.id??t.playerId??t.userId;if(i==null||i===Ul()?.id)continue;let r=on.get(i);if(r||(id(i,t),r=on.get(i)),r)if(r.target.x=t.x??r.target.x,r.target.y=t.y??r.target.y,r.target.z=t.z??r.target.z,r.target.yaw=t.yaw??r.target.yaw,r.target.crouch=!!t.crouch,r.target.zone=t.zone??"lobby",t.heli&&t.heli.id){const s=hi.find(o=>o.id===t.heli.id);s&&(t.heli.seat!=null?r.target.heli={h:s,seat:t.heli.seat}:t.heli.x!=null&&(!L.heli||L.heli.id!==s.id)&&(s.body.position.set(t.heli.x,t.heli.y,t.heli.z),s.yaw=t.heli.yaw??s.yaw,s.tilt.pitch=t.heli.pitch??0,s.tilt.roll=t.heli.roll??0,s.body.rotation.set(s.tilt.pitch,s.yaw,s.tilt.roll,"YXZ"),s.engine=1))}else r.target.heli&&(r.target.heli=null)}})}catch(n){console.warn("[Boxity] state",n)}try{cf(n=>{if(n){ke.exitLock(),st.clear(),Rn=!1,L.aiming=!1;try{Ji()}catch{}}else if(!fi&&!_n&&!L.dying){try{vs()}catch{}ke.requestLock()}})}catch(n){console.warn("[Boxity] menu",n)}try{uf(()=>Bl())}catch(n){console.warn("[Boxity] reset",n)}try{gf(()=>Bl())}catch(n){console.warn("[Boxity] respawn",n)}try{df(n=>{const e=typeof n=="string"?n:n?.emote??n?.name??n?.id??"",t=String(e).toLowerCase();t.includes("inspect")||t.includes("point")?ke.rig.playInspect(1400):ke.rig.playCelebrate(1400),Bo()})}catch(n){console.warn("[Boxity] emote",n)}try{hf(n=>{jy(n)})}catch(n){console.warn("[Boxity] settings",n)}try{of("profile").then(n=>{if(n){Q.money=n.money??Q.money,Q.kills=n.kills??Q.kills,Q.rebirths=n.rebirths??Q.rebirths,Object.assign(Q.owned,n.owned??{}),Object.assign(Q.items,n.items??{}),Object.assign(Q.ammo,n.ammo??{}),Object.assign(Q.abilities,n.abilities??{}),Object.assign(Q.abilityLevels,n.abilityLevels??{}),Object.assign(Q.perks,n.perks??{}),Q.bombUnlock=!!n.bombUnlock,Q.bombUnlock||(Q.items.grenade=0),Q.perks.vest&&(L.maxHp=125);for(const e of Object.keys(Q.ammo)){const t=Q.ammo[e];t&&(t.reserve=Math.max(120,Number(t.reserve)||0))}Q.owned.melee?.length||(Q.owned.melee=["fists"]),Q.owned.gun1?.length||(Q.owned.gun1=["pistol"]),Q.owned.explosive?.length||(Q.owned.explosive=["grenade"]),Q.owned.heal?.length||(Q.owned.heal=["medkit"]),Q.owned.gun2?.includes("ak27")||(Q.owned.gun2=["ak27",...Q.owned.gun2??[]]),Q.owned.melee?.includes("knife")||(Q.owned.melee=["knife",...Q.owned.melee??[]]),bo(),Po(),Cn()}}).catch(n=>console.warn("[Boxity] load",n))}catch(n){console.warn("[Boxity] load",n)}Q.owned.gun2?.length||dt("🎯 Tip: gana $ en el pueblo y compra el AK-27 en la Armería"),bo(),Po(),Cn(),Y.roomCount&&(Y.roomCount.textContent="👥 1/6"),Y.roomStatus&&(Y.roomStatus.textContent=Dy()),Be.position.copy(Eo),ke.vision.yaw=-Math.PI/2,ke.applyLook(),kl=performance.now(),Yf()}}function Ky(n){Lf.sensitivity=Math.max(.2,Math.min(3,Number(n)||1))}function jy(n){if(!n||typeof n!="object")return;const e=n.master_volume??n.masterVolume??n.volume;e!=null&&iv(Number(e));const t=n.music_volume??n.musicVolume??n.music;t!=null&&rv(Number(t));const i=n.camera_sensitivity??n.cameraSensitivity??n.sensitivity;i!=null&&Ky(i);const r=n.graphics_quality??n.graphicsQuality??n.quality;r!=null&&Zy(r)}function Zy(n){const e=String(n??"high").toLowerCase(),t=e.includes("low")||e==="0"?.7:e.includes("med")||e==="1"?1:Math.min(window.devicePixelRatio||1,2);try{Ki.setPixelRatio(t),Ki.setSize(window.innerWidth,window.innerHeight)}catch{}}const $y=6e4;let $f=0,kr=!1;function Jf(){if(!kr){kr=!0;try{Zd(!0)}catch{}try{Ji()}catch{}ke.exitLock(),st.clear(),Rn=!1,L.aiming=!1}}function Qf(){if(kr){kr=!1,$f=performance.now()+$y;try{Zd(!1)}catch{}try{vs()}catch{}}}function eh(){return performance.now()<$f}const Si=Y["shop-ad"];Si&&Si.addEventListener("click",async()=>{if(Si.disabled||eh()||kr)return;Jf();const n=Si.textContent;Si.disabled=!0,Si.textContent="📺 Cargando anuncio...";let e=!1;try{e=await mf()}catch{}Qf(),e?(Q.money+=250,di(),Cn(),Po(),zo(),dt("📺 ¡+$250 por ver el anuncio!")):dt("❌ Anuncio no disponible ahora"),Si.disabled=!1,Si.textContent=n});document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Lo):Lo();
