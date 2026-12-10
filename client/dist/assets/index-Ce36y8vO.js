(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const gc="180",Jd=0,rl=1,Qd=2,Ou=1,zu=2,ai=3,Li=0,_n=1,rn=2,Ti=0,Lr=1,sl=2,ol=3,al=4,eh=5,Ji=100,th=101,nh=102,ih=103,rh=104,sh=200,oh=201,ah=202,ch=203,Ta=204,Aa=205,lh=206,uh=207,dh=208,hh=209,fh=210,ph=211,mh=212,gh=213,_h=214,Ra=0,Ca=1,Pa=2,Fr=3,Da=4,La=5,Ia=6,Ua=7,Bu=0,xh=1,vh=2,Ai=0,Mh=1,yh=2,Sh=3,Eh=4,bh=5,wh=6,Th=7,Hu=300,Or=301,zr=302,Na=303,Fa=304,To=306,Oa=1e3,er=1001,za=1002,Bn=1003,Ah=1004,Rs=1005,Zn=1006,Bo=1007,tr=1008,Qn=1009,ku=1010,Gu=1011,ds=1012,_c=1013,ir=1014,ci=1015,Ms=1016,xc=1017,vc=1018,hs=1020,Vu=35902,Wu=35899,Xu=1021,qu=1022,On=1023,fs=1026,ps=1027,Yu=1028,Mc=1029,$u=1030,yc=1031,Sc=1033,eo=33776,to=33777,no=33778,io=33779,Ba=35840,Ha=35841,ka=35842,Ga=35843,Va=36196,Wa=37492,Xa=37496,qa=37808,Ya=37809,$a=37810,Ka=37811,Za=37812,ja=37813,Ja=37814,Qa=37815,ec=37816,tc=37817,nc=37818,ic=37819,rc=37820,sc=37821,oc=36492,ac=36494,cc=36495,lc=36283,uc=36284,dc=36285,hc=36286,Rh=3200,Ch=3201,Ku=0,Ph=1,bi="",mn="srgb",Br="srgb-linear",ho="linear",gt="srgb",dr=7680,cl=519,Dh=512,Lh=513,Ih=514,Zu=515,Uh=516,Nh=517,Fh=518,Oh=519,ll=35044,ul="300 es",jn=2e3,fo=2001;class Vr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let dl=1234567;const cs=Math.PI/180,ms=180/Math.PI;function Wr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Ec(n,e){return(n%e+e)%e}function zh(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Bh(n,e,t){return n!==e?(t-n)/(e-n):0}function ls(n,e,t){return(1-t)*n+t*e}function Hh(n,e,t,i){return ls(n,e,1-Math.exp(-t*i))}function kh(n,e=1){return e-Math.abs(Ec(n,e*2)-e)}function Gh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Vh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Wh(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Xh(n,e){return n+Math.random()*(e-n)}function qh(n){return n*(.5-Math.random())}function Yh(n){n!==void 0&&(dl=n);let e=dl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $h(n){return n*cs}function Kh(n){return n*ms}function Zh(n){return(n&n-1)===0&&n!==0}function jh(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Jh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Qh(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),d=s((e-i)/2),p=o((e-i)/2),f=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*d,c*p,a*l);break;case"YZY":n.set(c*p,a*u,c*d,a*l);break;case"ZXZ":n.set(c*d,c*p,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Rr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function an(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Sn={DEG2RAD:cs,RAD2DEG:ms,generateUUID:Wr,clamp:et,euclideanModulo:Ec,mapLinear:zh,inverseLerp:Bh,lerp:ls,damp:Hh,pingpong:kh,smoothstep:Gh,smootherstep:Vh,randInt:Wh,randFloat:Xh,randFloatSpread:qh,seededRandom:Yh,degToRad:$h,radToDeg:Kh,isPowerOfTwo:Zh,ceilPowerOfTwo:jh,floorPowerOfTwo:Jh,setQuaternionFromProperEuler:Qh,normalize:an,denormalize:Rr};class ot{constructor(e=0,t=0){ot.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3];const p=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=p,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(d!==_||c!==p||l!==f||u!==g){let m=1-a;const h=c*p+l*f+u*g+d*_,w=h>=0?1:-1,E=1-h*h;if(E>Number.EPSILON){const R=Math.sqrt(E),b=Math.atan2(R,h*w);m=Math.sin(m*b)/R,a=Math.sin(a*b)/R}const S=a*w;if(c=c*m+p*S,l=l*m+f*S,u=u*m+g*S,d=d*m+_*S,m===1-a){const R=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=R,l*=R,u*=R,d*=R}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=s[o],p=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+u*d+c*f-l*p,e[t+1]=c*g+u*p+l*d-a*f,e[t+2]=l*g+u*f+a*p-c*d,e[t+3]=u*g-a*d-c*p-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),d=a(s/2),p=c(i/2),f=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=p*u*d+l*f*g,this._y=l*f*d-p*u*g,this._z=l*u*g+p*f*d,this._w=l*u*d-p*f*g;break;case"YXZ":this._x=p*u*d+l*f*g,this._y=l*f*d-p*u*g,this._z=l*u*g-p*f*d,this._w=l*u*d+p*f*g;break;case"ZXY":this._x=p*u*d-l*f*g,this._y=l*f*d+p*u*g,this._z=l*u*g+p*f*d,this._w=l*u*d-p*f*g;break;case"ZYX":this._x=p*u*d-l*f*g,this._y=l*f*d+p*u*g,this._z=l*u*g-p*f*d,this._w=l*u*d+p*f*g;break;case"YZX":this._x=p*u*d+l*f*g,this._y=l*f*d+p*u*g,this._z=l*u*g-p*f*d,this._w=l*u*d-p*f*g;break;case"XZY":this._x=p*u*d-l*f*g,this._y=l*f*d-p*u*g,this._z=l*u*g+p*f*d,this._w=l*u*d+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],p=i+a+d;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(i>a&&i>d){const f=2*Math.sqrt(1+i-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-i-d);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+d-i-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,p=Math.sin(t*u)/l;return this._w=o*d+this._w*p,this._x=i*d+this._x*p,this._y=r*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,i=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-s*d,this.z=r+c*d+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ho.copy(this).projectOnVector(e),this.sub(Ho)}reflect(e){return this.sub(Ho.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ho=new I,hl=new Xr;class Ke{constructor(e,t,i,r,s,o,a,c,l){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],p=i[2],f=i[5],g=i[8],_=r[0],m=r[3],h=r[6],w=r[1],E=r[4],S=r[7],R=r[2],b=r[5],A=r[8];return s[0]=o*_+a*w+c*R,s[3]=o*m+a*E+c*b,s[6]=o*h+a*S+c*A,s[1]=l*_+u*w+d*R,s[4]=l*m+u*E+d*b,s[7]=l*h+u*S+d*A,s[2]=p*_+f*w+g*R,s[5]=p*m+f*E+g*b,s[8]=p*h+f*S+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,p=a*c-u*s,f=l*s-o*c,g=t*d+i*p+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(r*l-u*i)*_,e[2]=(a*i-r*o)*_,e[3]=p*_,e[4]=(u*t-r*c)*_,e[5]=(r*s-a*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ko.makeScale(e,t)),this}rotate(e){return this.premultiply(ko.makeRotation(-e)),this}translate(e,t){return this.premultiply(ko.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ko=new Ke;function ju(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function po(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ef(){const n=po("canvas");return n.style.display="block",n}const fl={};function gs(n){n in fl||(fl[n]=!0,console.warn(n))}function tf(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const pl=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ml=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nf(){const n={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===gt&&(r.r=li(r.r),r.g=li(r.g),r.b=li(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(r.r=Ir(r.r),r.g=Ir(r.g),r.b=Ir(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===bi?ho:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return gs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return gs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Br]:{primaries:e,whitePoint:i,transfer:ho,toXYZ:pl,fromXYZ:ml,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:pl,fromXYZ:ml,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),n}const lt=nf();function li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let hr;class rf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{hr===void 0&&(hr=po("canvas")),hr.width=e.width,hr.height=e.height;const r=hr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=hr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=po("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=li(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(li(t[i]/255)*255):t[i]=li(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let sf=0;class bc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Wr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Go(r[o].image)):s.push(Go(r[o]))}else s=Go(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Go(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let of=0;const Vo=new I;class dn extends Vr{constructor(e=dn.DEFAULT_IMAGE,t=dn.DEFAULT_MAPPING,i=er,r=er,s=Zn,o=tr,a=On,c=Qn,l=dn.DEFAULT_ANISOTROPY,u=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Wr(),this.name="",this.source=new bc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vo).x}get height(){return this.source.getSize(Vo).y}get depth(){return this.source.getSize(Vo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Oa:e.x=e.x-Math.floor(e.x);break;case er:e.x=e.x<0?0:1;break;case za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Oa:e.y=e.y-Math.floor(e.y);break;case er:e.y=e.y<0?0:1;break;case za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Hu;dn.DEFAULT_ANISOTROPY=1;class Nt{constructor(e=0,t=0,i=0,r=1){Nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],u=c[4],d=c[8],p=c[1],f=c[5],g=c[9],_=c[2],m=c[6],h=c[10];if(Math.abs(u-p)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(l+1)/2,S=(f+1)/2,R=(h+1)/2,b=(u+p)/4,A=(d+_)/4,N=(g+m)/4;return E>S&&E>R?E<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(E),r=b/i,s=A/i):S>R?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=b/r,s=N/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=A/s,r=N/s),this.set(i,r,s,t),this}let w=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(p-u)*(p-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-_)/w,this.z=(p-u)/w,this.w=Math.acos((l+f+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class af extends Vr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new dn(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new bc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rr extends af{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ju extends dn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cf extends dn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ys{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,In):In.fromBufferAttribute(s,o),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Cs.copy(i.boundingBox)),Cs.applyMatrix4(e.matrixWorld),this.union(Cs)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jr),Ps.subVectors(this.max,Jr),fr.subVectors(e.a,Jr),pr.subVectors(e.b,Jr),mr.subVectors(e.c,Jr),gi.subVectors(pr,fr),_i.subVectors(mr,pr),ki.subVectors(fr,mr);let t=[0,-gi.z,gi.y,0,-_i.z,_i.y,0,-ki.z,ki.y,gi.z,0,-gi.x,_i.z,0,-_i.x,ki.z,0,-ki.x,-gi.y,gi.x,0,-_i.y,_i.x,0,-ki.y,ki.x,0];return!Wo(t,fr,pr,mr,Ps)||(t=[1,0,0,0,1,0,0,0,1],!Wo(t,fr,pr,mr,Ps))?!1:(Ds.crossVectors(gi,_i),t=[Ds.x,Ds.y,Ds.z],Wo(t,fr,pr,mr,Ps))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ni=[new I,new I,new I,new I,new I,new I,new I,new I],In=new I,Cs=new ys,fr=new I,pr=new I,mr=new I,gi=new I,_i=new I,ki=new I,Jr=new I,Ps=new I,Ds=new I,Gi=new I;function Wo(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Gi.fromArray(n,s);const a=r.x*Math.abs(Gi.x)+r.y*Math.abs(Gi.y)+r.z*Math.abs(Gi.z),c=e.dot(Gi),l=t.dot(Gi),u=i.dot(Gi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const lf=new ys,Qr=new I,Xo=new I;class Ao{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):lf.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qr.subVectors(e,this.center);const t=Qr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Qr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qr.copy(e.center).add(Xo)),this.expandByPoint(Qr.copy(e.center).sub(Xo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ii=new I,qo=new I,Ls=new I,xi=new I,Yo=new I,Is=new I,$o=new I;class Ro{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){qo.copy(e).add(t).multiplyScalar(.5),Ls.copy(t).sub(e).normalize(),xi.copy(this.origin).sub(qo);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ls),a=xi.dot(this.direction),c=-xi.dot(Ls),l=xi.lengthSq(),u=Math.abs(1-o*o);let d,p,f,g;if(u>0)if(d=o*c-a,p=o*a-c,g=s*u,d>=0)if(p>=-g)if(p<=g){const _=1/u;d*=_,p*=_,f=d*(d+o*p+2*a)+p*(o*d+p+2*c)+l}else p=s,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+l;else p=-s,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+l;else p<=-g?(d=Math.max(0,-(-o*s+a)),p=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+p*(p+2*c)+l):p<=g?(d=0,p=Math.min(Math.max(-s,-c),s),f=p*(p+2*c)+l):(d=Math.max(0,-(o*s+a)),p=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+p*(p+2*c)+l);else p=o>0?-s:s,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(qo).addScaledVector(Ls,p),f}intersectSphere(e,t){ii.subVectors(e.center,this.origin);const i=ii.dot(this.direction),r=ii.dot(ii)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),u>=0?(s=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-p.z)*d,c=(e.max.z-p.z)*d):(a=(e.max.z-p.z)*d,c=(e.min.z-p.z)*d),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,i,r,s){Yo.subVectors(t,e),Is.subVectors(i,e),$o.crossVectors(Yo,Is);let o=this.direction.dot($o),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xi.subVectors(this.origin,e);const c=a*this.direction.dot(Is.crossVectors(xi,Is));if(c<0)return null;const l=a*this.direction.dot(Yo.cross(xi));if(l<0||c+l>o)return null;const u=-a*xi.dot($o);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt{constructor(e,t,i,r,s,o,a,c,l,u,d,p,f,g,_,m){Dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,d,p,f,g,_,m)}set(e,t,i,r,s,o,a,c,l,u,d,p,f,g,_,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=p,h[3]=f,h[7]=g,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/gr.setFromMatrixColumn(e,0).length(),s=1/gr.setFromMatrixColumn(e,1).length(),o=1/gr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const p=o*u,f=o*d,g=a*u,_=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=p-_*l,t[9]=-a*c,t[2]=_-p*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){const p=c*u,f=c*d,g=l*u,_=l*d;t[0]=p+_*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=_+p*a,t[10]=o*c}else if(e.order==="ZXY"){const p=c*u,f=c*d,g=l*u,_=l*d;t[0]=p-_*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=_-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const p=o*u,f=o*d,g=a*u,_=a*d;t[0]=c*u,t[4]=g*l-f,t[8]=p*l+_,t[1]=c*d,t[5]=_*l+p,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const p=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-p*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+g,t[10]=p-_*d}else if(e.order==="XZY"){const p=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=p*d+_,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=_*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uf,e,df)}lookAt(e,t,i){const r=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),vi.crossVectors(i,Mn),vi.lengthSq()===0&&(Math.abs(i.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),vi.crossVectors(i,Mn)),vi.normalize(),Us.crossVectors(Mn,vi),r[0]=vi.x,r[4]=Us.x,r[8]=Mn.x,r[1]=vi.y,r[5]=Us.y,r[9]=Mn.y,r[2]=vi.z,r[6]=Us.z,r[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],p=i[9],f=i[13],g=i[2],_=i[6],m=i[10],h=i[14],w=i[3],E=i[7],S=i[11],R=i[15],b=r[0],A=r[4],N=r[8],y=r[12],M=r[1],D=r[5],B=r[9],G=r[13],P=r[2],X=r[6],k=r[10],ie=r[14],q=r[3],pe=r[7],Se=r[11],Pe=r[15];return s[0]=o*b+a*M+c*P+l*q,s[4]=o*A+a*D+c*X+l*pe,s[8]=o*N+a*B+c*k+l*Se,s[12]=o*y+a*G+c*ie+l*Pe,s[1]=u*b+d*M+p*P+f*q,s[5]=u*A+d*D+p*X+f*pe,s[9]=u*N+d*B+p*k+f*Se,s[13]=u*y+d*G+p*ie+f*Pe,s[2]=g*b+_*M+m*P+h*q,s[6]=g*A+_*D+m*X+h*pe,s[10]=g*N+_*B+m*k+h*Se,s[14]=g*y+_*G+m*ie+h*Pe,s[3]=w*b+E*M+S*P+R*q,s[7]=w*A+E*D+S*X+R*pe,s[11]=w*N+E*B+S*k+R*Se,s[15]=w*y+E*G+S*ie+R*Pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],p=e[10],f=e[14],g=e[3],_=e[7],m=e[11],h=e[15];return g*(+s*c*d-r*l*d-s*a*p+i*l*p+r*a*f-i*c*f)+_*(+t*c*f-t*l*p+s*o*p-r*o*f+r*l*u-s*c*u)+m*(+t*l*d-t*a*f-s*o*d+i*o*f+s*a*u-i*l*u)+h*(-r*a*u-t*c*d+t*a*p+r*o*d-i*o*p+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],p=e[10],f=e[11],g=e[12],_=e[13],m=e[14],h=e[15],w=d*m*l-_*p*l+_*c*f-a*m*f-d*c*h+a*p*h,E=g*p*l-u*m*l-g*c*f+o*m*f+u*c*h-o*p*h,S=u*_*l-g*d*l+g*a*f-o*_*f-u*a*h+o*d*h,R=g*d*c-u*_*c-g*a*p+o*_*p+u*a*m-o*d*m,b=t*w+i*E+r*S+s*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return e[0]=w*A,e[1]=(_*p*s-d*m*s-_*r*f+i*m*f+d*r*h-i*p*h)*A,e[2]=(a*m*s-_*c*s+_*r*l-i*m*l-a*r*h+i*c*h)*A,e[3]=(d*c*s-a*p*s-d*r*l+i*p*l+a*r*f-i*c*f)*A,e[4]=E*A,e[5]=(u*m*s-g*p*s+g*r*f-t*m*f-u*r*h+t*p*h)*A,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*h-t*c*h)*A,e[7]=(o*p*s-u*c*s+u*r*l-t*p*l-o*r*f+t*c*f)*A,e[8]=S*A,e[9]=(g*d*s-u*_*s-g*i*f+t*_*f+u*i*h-t*d*h)*A,e[10]=(o*_*s-g*a*s+g*i*l-t*_*l-o*i*h+t*a*h)*A,e[11]=(u*a*s-o*d*s-u*i*l+t*d*l+o*i*f-t*a*f)*A,e[12]=R*A,e[13]=(u*_*r-g*d*r+g*i*p-t*_*p-u*i*m+t*d*m)*A,e[14]=(g*a*r-o*_*r-g*i*c+t*_*c+o*i*m-t*a*m)*A,e[15]=(o*d*r-u*a*r+u*i*c-t*d*c-o*i*p+t*a*p)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,d=a+a,p=s*l,f=s*u,g=s*d,_=o*u,m=o*d,h=a*d,w=c*l,E=c*u,S=c*d,R=i.x,b=i.y,A=i.z;return r[0]=(1-(_+h))*R,r[1]=(f+S)*R,r[2]=(g-E)*R,r[3]=0,r[4]=(f-S)*b,r[5]=(1-(p+h))*b,r[6]=(m+w)*b,r[7]=0,r[8]=(g+E)*A,r[9]=(m-w)*A,r[10]=(1-(p+_))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=gr.set(r[0],r[1],r[2]).length();const o=gr.set(r[4],r[5],r[6]).length(),a=gr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Un.copy(this);const l=1/s,u=1/o,d=1/a;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=d,Un.elements[9]*=d,Un.elements[10]*=d,t.setFromRotationMatrix(Un),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=jn,c=!1){const l=this.elements,u=2*s/(t-e),d=2*s/(i-r),p=(t+e)/(t-e),f=(i+r)/(i-r);let g,_;if(c)g=s/(o-s),_=o*s/(o-s);else if(a===jn)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===fo)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=jn,c=!1){const l=this.elements,u=2/(t-e),d=2/(i-r),p=-(t+e)/(t-e),f=-(i+r)/(i-r);let g,_;if(c)g=1/(o-s),_=o/(o-s);else if(a===jn)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===fo)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const gr=new I,Un=new Dt,uf=new I(0,0,0),df=new I(1,1,1),vi=new I,Us=new I,Mn=new I,gl=new Dt,_l=new Xr;class wn{constructor(e=0,t=0,i=0,r=wn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],p=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _l.setFromEuler(this),this.setFromQuaternion(_l,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wn.DEFAULT_ORDER="XYZ";class wc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let hf=0;const xl=new I,_r=new Xr,ri=new Dt,Ns=new I,es=new I,ff=new I,pf=new Xr,vl=new I(1,0,0),Ml=new I(0,1,0),yl=new I(0,0,1),Sl={type:"added"},mf={type:"removed"},xr={type:"childadded",child:null},Ko={type:"childremoved",child:null};class $t extends Vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$t.DEFAULT_UP.clone();const e=new I,t=new wn,i=new Xr,r=new I(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Ke}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=$t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(vl,e)}rotateY(e){return this.rotateOnAxis(Ml,e)}rotateZ(e){return this.rotateOnAxis(yl,e)}translateOnAxis(e,t){return xl.copy(e).applyQuaternion(this.quaternion),this.position.add(xl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vl,e)}translateY(e){return this.translateOnAxis(Ml,e)}translateZ(e){return this.translateOnAxis(yl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ns.copy(e):Ns.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(es,Ns,this.up):ri.lookAt(Ns,es,this.up),this.quaternion.setFromRotationMatrix(ri),r&&(ri.extractRotation(r.matrixWorld),_r.setFromRotationMatrix(ri),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sl),xr.child=e,this.dispatchEvent(xr),xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mf),Ko.child=e,this.dispatchEvent(Ko),Ko.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sl),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,e,ff),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,pf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),p=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}$t.DEFAULT_UP=new I(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Nn=new I,si=new I,Zo=new I,oi=new I,vr=new I,Mr=new I,El=new I,jo=new I,Jo=new I,Qo=new I,ea=new Nt,ta=new Nt,na=new Nt;class Fn{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Nn.subVectors(e,t),r.cross(Nn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Nn.subVectors(r,t),si.subVectors(i,t),Zo.subVectors(e,t);const o=Nn.dot(Nn),a=Nn.dot(si),c=Nn.dot(Zo),l=si.dot(si),u=si.dot(Zo),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;const p=1/d,f=(l*c-a*u)*p,g=(o*u-a*c)*p;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,oi.x),c.addScaledVector(o,oi.y),c.addScaledVector(a,oi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return ea.setScalar(0),ta.setScalar(0),na.setScalar(0),ea.fromBufferAttribute(e,t),ta.fromBufferAttribute(e,i),na.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ea,s.x),o.addScaledVector(ta,s.y),o.addScaledVector(na,s.z),o}static isFrontFacing(e,t,i,r){return Nn.subVectors(i,t),si.subVectors(e,t),Nn.cross(si).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Nn.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Fn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Fn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Fn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Fn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Fn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;vr.subVectors(r,i),Mr.subVectors(s,i),jo.subVectors(e,i);const c=vr.dot(jo),l=Mr.dot(jo);if(c<=0&&l<=0)return t.copy(i);Jo.subVectors(e,r);const u=vr.dot(Jo),d=Mr.dot(Jo);if(u>=0&&d<=u)return t.copy(r);const p=c*d-u*l;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(vr,o);Qo.subVectors(e,s);const f=vr.dot(Qo),g=Mr.dot(Qo);if(g>=0&&f<=g)return t.copy(s);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Mr,a);const m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return El.subVectors(s,r),a=(d-u)/(d-u+(f-g)),t.copy(r).addScaledVector(El,a);const h=1/(m+_+p);return o=_*h,a=p*h,t.copy(i).addScaledVector(vr,o).addScaledVector(Mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function ia(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class it{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=lt.workingColorSpace){if(e=Ec(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=ia(o,s,e+1/3),this.g=ia(o,s,e),this.b=ia(o,s,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,t=mn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){const i=Qu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return lt.workingToColorSpace(tn.copy(this),e),Math.round(et(tn.r*255,0,255))*65536+Math.round(et(tn.g*255,0,255))*256+Math.round(et(tn.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(tn.copy(this),t);const i=tn.r,r=tn.g,s=tn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=mn){lt.workingToColorSpace(tn.copy(this),e);const t=tn.r,i=tn.g,r=tn.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(Fs);const i=ls(Mi.h,Fs.h,t),r=ls(Mi.s,Fs.s,t),s=ls(Mi.l,Fs.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new it;it.NAMES=Qu;let gf=0;class qr extends Vr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Wr(),this.name="",this.type="Material",this.blending=Lr,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ta,this.blendDst=Aa,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Lr&&(i.blending=this.blending),this.side!==Li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ta&&(i.blendSrc=this.blendSrc),this.blendDst!==Aa&&(i.blendDst=this.blendDst),this.blendEquation!==Ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Fr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==dr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==dr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Lt extends qr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ot=new I,Os=new ot;let _f=0;class Hn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_f++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ll,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Os.fromBufferAttribute(this,t),Os.applyMatrix3(e),this.setXY(t,Os.x,Os.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Rr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=an(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Rr(t,this.array)),t}setX(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Rr(t,this.array)),t}setY(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Rr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Rr(t,this.array)),t}setW(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array),r=an(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array),r=an(r,this.array),s=an(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ll&&(e.usage=this.usage),e}}class ed extends Hn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class td extends Hn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class yt extends Hn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let xf=0;const Rn=new Dt,ra=new $t,yr=new I,yn=new ys,ts=new ys,Xt=new I;class Qt extends Vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ju(e)?td:ed)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,i){return Rn.makeTranslation(e,t,i),this.applyMatrix4(Rn),this}scale(e,t,i){return Rn.makeScale(e,t,i),this.applyMatrix4(Rn),this}lookAt(e){return ra.lookAt(e),ra.updateMatrix(),this.applyMatrix4(ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];yn.setFromBufferAttribute(s),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ao);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ts.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(yn.min,ts.min),yn.expandByPoint(Xt),Xt.addVectors(yn.max,ts.max),yn.expandByPoint(Xt)):(yn.expandByPoint(ts.min),yn.expandByPoint(ts.max))}yn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Xt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Xt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Xt.fromBufferAttribute(a,l),c&&(yr.fromBufferAttribute(e,l),Xt.add(yr)),r=Math.max(r,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Hn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<i.count;N++)a[N]=new I,c[N]=new I;const l=new I,u=new I,d=new I,p=new ot,f=new ot,g=new ot,_=new I,m=new I;function h(N,y,M){l.fromBufferAttribute(i,N),u.fromBufferAttribute(i,y),d.fromBufferAttribute(i,M),p.fromBufferAttribute(s,N),f.fromBufferAttribute(s,y),g.fromBufferAttribute(s,M),u.sub(l),d.sub(l),f.sub(p),g.sub(p);const D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(D),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(D),a[N].add(_),a[y].add(_),a[M].add(_),c[N].add(m),c[y].add(m),c[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let N=0,y=w.length;N<y;++N){const M=w[N],D=M.start,B=M.count;for(let G=D,P=D+B;G<P;G+=3)h(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const E=new I,S=new I,R=new I,b=new I;function A(N){R.fromBufferAttribute(r,N),b.copy(R);const y=a[N];E.copy(y),E.sub(R.multiplyScalar(R.dot(y))).normalize(),S.crossVectors(b,y);const D=S.dot(c[N])<0?-1:1;o.setXYZW(N,E.x,E.y,E.z,D)}for(let N=0,y=w.length;N<y;++N){const M=w[N],D=M.start,B=M.count;for(let G=D,P=D+B;G<P;G+=3)A(e.getX(G+0)),A(e.getX(G+1)),A(e.getX(G+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Hn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);const r=new I,s=new I,o=new I,a=new I,c=new I,l=new I,u=new I,d=new I;if(e)for(let p=0,f=e.count;p<f;p+=3){const g=e.getX(p+0),_=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=t.count;p<f;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,d=a.normalized,p=new l.constructor(c.length*u);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*u;for(let h=0;h<u;h++)p[g++]=l[f++]}return new Hn(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qt,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,i);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,d=l.length;u<d;u++){const p=l[u],f=e(p,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,p=l.length;d<p;d++){const f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],d=s[l];for(let p=0,f=d.length;p<f;p++)u.push(d[p].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bl=new Dt,Vi=new Ro,zs=new Ao,wl=new I,Bs=new I,Hs=new I,ks=new I,sa=new I,Gs=new I,Tl=new I,Vs=new I;class ae extends $t{constructor(e=new Qt,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Gs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],d=s[c];u!==0&&(sa.fromBufferAttribute(d,e),o?Gs.addScaledVector(sa,u):Gs.addScaledVector(sa.sub(t),u))}t.add(Gs)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zs.copy(i.boundingSphere),zs.applyMatrix4(s),Vi.copy(e.ray).recast(e.near),!(zs.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(zs,wl)===null||Vi.origin.distanceToSquared(wl)>(e.far-e.near)**2))&&(bl.copy(s).invert(),Vi.copy(e.ray).applyMatrix4(bl),!(i.boundingBox!==null&&Vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,p=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){const m=p[g],h=o[m.materialIndex],w=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=w,R=E;S<R;S+=3){const b=a.getX(S),A=a.getX(S+1),N=a.getX(S+2);r=Ws(this,h,e,i,l,u,d,b,A,N),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,h=_;m<h;m+=3){const w=a.getX(m),E=a.getX(m+1),S=a.getX(m+2);r=Ws(this,o,e,i,l,u,d,w,E,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){const m=p[g],h=o[m.materialIndex],w=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=w,R=E;S<R;S+=3){const b=S,A=S+1,N=S+2;r=Ws(this,h,e,i,l,u,d,b,A,N),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,h=_;m<h;m+=3){const w=m,E=m+1,S=m+2;r=Ws(this,o,e,i,l,u,d,w,E,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function vf(n,e,t,i,r,s,o,a){let c;if(e.side===_n?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Li,a),c===null)return null;Vs.copy(a),Vs.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Vs);return l<t.near||l>t.far?null:{distance:l,point:Vs.clone(),object:n}}function Ws(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Bs),n.getVertexPosition(c,Hs),n.getVertexPosition(l,ks);const u=vf(n,e,t,i,Bs,Hs,ks,Tl);if(u){const d=new I;Fn.getBarycoord(Tl,Bs,Hs,ks,d),r&&(u.uv=Fn.getInterpolatedAttribute(r,a,c,l,d,new ot)),s&&(u.uv1=Fn.getInterpolatedAttribute(s,a,c,l,d,new ot)),o&&(u.normal=Fn.getInterpolatedAttribute(o,a,c,l,d,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new I,materialIndex:0};Fn.getNormal(Bs,Hs,ks,p.normal),u.face=p,u.barycoord=d}return u}class Rt extends Qt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],d=[];let p=0,f=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(d,2));function g(_,m,h,w,E,S,R,b,A,N,y){const M=S/A,D=R/N,B=S/2,G=R/2,P=b/2,X=A+1,k=N+1;let ie=0,q=0;const pe=new I;for(let Se=0;Se<k;Se++){const Pe=Se*D-G;for(let He=0;He<X;He++){const tt=He*M-B;pe[_]=tt*w,pe[m]=Pe*E,pe[h]=P,l.push(pe.x,pe.y,pe.z),pe[_]=0,pe[m]=0,pe[h]=b>0?1:-1,u.push(pe.x,pe.y,pe.z),d.push(He/A),d.push(1-Se/N),ie+=1}}for(let Se=0;Se<N;Se++)for(let Pe=0;Pe<A;Pe++){const He=p+Pe+X*Se,tt=p+Pe+X*(Se+1),nt=p+(Pe+1)+X*(Se+1),at=p+(Pe+1)+X*Se;c.push(He,tt,at),c.push(tt,nt,at),q+=6}a.addGroup(f,q,y),f+=q,p+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Hr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function cn(n){const e={};for(let t=0;t<n.length;t++){const i=Hr(n[t]);for(const r in i)e[r]=i[r]}return e}function Mf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function nd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const yf={clone:Hr,merge:cn};var Sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ii extends qr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sf,this.fragmentShader=Ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hr(e.uniforms),this.uniformsGroups=Mf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class id extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const yi=new I,Al=new ot,Rl=new ot;class Cn extends id{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(cs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,Al,Rl),t.subVectors(Rl,Al)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(cs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Sr=-90,Er=1;class bf extends $t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Cn(Sr,Er,e,t);r.layers=this.layers,this.add(r);const s=new Cn(Sr,Er,e,t);s.layers=this.layers,this.add(s);const o=new Cn(Sr,Er,e,t);o.layers=this.layers,this.add(o);const a=new Cn(Sr,Er,e,t);a.layers=this.layers,this.add(a);const c=new Cn(Sr,Er,e,t);c.layers=this.layers,this.add(c);const l=new Cn(Sr,Er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===jn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,p,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class rd extends dn{constructor(e=[],t=Or,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wf extends rr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new rd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Rt(5,5,5),s=new Ii({name:"CubemapFromEquirect",uniforms:Hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:Ti});s.uniforms.tEquirect.value=t;const o=new ae(r,s),a=t.minFilter;return t.minFilter===tr&&(t.minFilter=Zn),new bf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class ge extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Tf={type:"move"};class oa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),h=this._getHandJoint(l,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&p>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tf)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ge;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Tc{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new it(e),this.near=t,this.far=i}clone(){return new Tc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Af extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const aa=new I,Rf=new I,Cf=new Ke;class Ki{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=aa.subVectors(i,t).cross(Rf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(aa),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Cf.getNormalMatrix(e),r=this.coplanarPoint(aa).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wi=new Ao,Pf=new ot(.5,.5),Xs=new I;class Ac{constructor(e=new Ki,t=new Ki,i=new Ki,r=new Ki,s=new Ki,o=new Ki){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=jn,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],d=s[5],p=s[6],f=s[7],g=s[8],_=s[9],m=s[10],h=s[11],w=s[12],E=s[13],S=s[14],R=s[15];if(r[0].setComponents(l-o,f-u,h-g,R-w).normalize(),r[1].setComponents(l+o,f+u,h+g,R+w).normalize(),r[2].setComponents(l+a,f+d,h+_,R+E).normalize(),r[3].setComponents(l-a,f-d,h-_,R-E).normalize(),i)r[4].setComponents(c,p,m,S).normalize(),r[5].setComponents(l-c,f-p,h-m,R-S).normalize();else if(r[4].setComponents(l-c,f-p,h-m,R-S).normalize(),t===jn)r[5].setComponents(l+c,f+p,h+m,R+S).normalize();else if(t===fo)r[5].setComponents(c,p,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){Wi.center.set(0,0,0);const t=Pf.distanceTo(e.center);return Wi.radius=.7071067811865476+t,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Xs.x=r.normal.x>0?e.max.x:e.min.x,Xs.y=r.normal.y>0?e.max.y:e.min.y,Xs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Rc extends qr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const mo=new I,go=new I,Cl=new Dt,ns=new Ro,qs=new Ao,ca=new I,Pl=new I;class sd extends $t{constructor(e=new Qt,t=new Rc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)mo.fromBufferAttribute(t,r-1),go.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=mo.distanceTo(go);e.setAttribute("lineDistance",new yt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qs.copy(i.boundingSphere),qs.applyMatrix4(r),qs.radius+=s,e.ray.intersectsSphere(qs)===!1)return;Cl.copy(r).invert(),ns.copy(e.ray).applyMatrix4(Cl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const h=u.getX(_),w=u.getX(_+1),E=Ys(this,e,ns,c,h,w,_);E&&t.push(E)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(f),h=Ys(this,e,ns,c,_,m,g-1);h&&t.push(h)}}else{const f=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const h=Ys(this,e,ns,c,_,_+1,_);h&&t.push(h)}if(this.isLineLoop){const _=Ys(this,e,ns,c,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ys(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(mo.fromBufferAttribute(a,r),go.fromBufferAttribute(a,s),t.distanceSqToSegment(mo,go,ca,Pl)>i)return;ca.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(ca);if(!(l<e.near||l>e.far))return{distance:l,point:Pl.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Dl=new I,Ll=new I;class Df extends sd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Dl.fromBufferAttribute(t,r),Ll.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Dl.distanceTo(Ll);e.setAttribute("lineDistance",new yt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Lf extends dn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class od extends dn{constructor(e,t,i=ir,r,s,o,a=Bn,c=Bn,l,u=fs,d=1){if(u!==fs&&u!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:d};super(p,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ad extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ri extends Qt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],c=[],l=[],u=t/2,d=Math.PI/2*e,p=t,f=2*d+p,g=i*2+s,_=r+1,m=new I,h=new I;for(let w=0;w<=g;w++){let E=0,S=0,R=0,b=0;if(w<=i){const y=w/i,M=y*Math.PI/2;S=-u-e*Math.cos(M),R=e*Math.sin(M),b=-e*Math.cos(M),E=y*d}else if(w<=i+s){const y=(w-i)/s;S=-u+y*t,R=e,b=0,E=d+y*p}else{const y=(w-i-s)/i,M=y*Math.PI/2;S=u+e*Math.sin(M),R=e*Math.cos(M),b=e*Math.sin(M),E=d+p+y*d}const A=Math.max(0,Math.min(1,E/f));let N=0;w===0?N=.5/r:w===g&&(N=-.5/r);for(let y=0;y<=r;y++){const M=y/r,D=M*Math.PI*2,B=Math.sin(D),G=Math.cos(D);h.x=-R*G,h.y=S,h.z=R*B,a.push(h.x,h.y,h.z),m.set(-R*G,b,R*B),m.normalize(),c.push(m.x,m.y,m.z),l.push(M+N,A)}if(w>0){const y=(w-1)*_;for(let M=0;M<r;M++){const D=y+M,B=y+M+1,G=w*_+M,P=w*_+M+1;o.push(D,B,G),o.push(B,P,G)}}}this.setIndex(o),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ri(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Co extends Qt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],c=[],l=new I,u=new ot;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){const f=i+d/t*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[p]/e+1)/2,u.y=(o[p+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(a,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Co(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class bt extends Qt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],p=[],f=[];let g=0;const _=[],m=i/2;let h=0;w(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new yt(d,3)),this.setAttribute("normal",new yt(p,3)),this.setAttribute("uv",new yt(f,2));function w(){const S=new I,R=new I;let b=0;const A=(t-e)/i;for(let N=0;N<=s;N++){const y=[],M=N/s,D=M*(t-e)+e;for(let B=0;B<=r;B++){const G=B/r,P=G*c+a,X=Math.sin(P),k=Math.cos(P);R.x=D*X,R.y=-M*i+m,R.z=D*k,d.push(R.x,R.y,R.z),S.set(X,A,k).normalize(),p.push(S.x,S.y,S.z),f.push(G,1-M),y.push(g++)}_.push(y)}for(let N=0;N<r;N++)for(let y=0;y<s;y++){const M=_[y][N],D=_[y+1][N],B=_[y+1][N+1],G=_[y][N+1];(e>0||y!==0)&&(u.push(M,D,G),b+=3),(t>0||y!==s-1)&&(u.push(D,B,G),b+=3)}l.addGroup(h,b,0),h+=b}function E(S){const R=g,b=new ot,A=new I;let N=0;const y=S===!0?e:t,M=S===!0?1:-1;for(let B=1;B<=r;B++)d.push(0,m*M,0),p.push(0,M,0),f.push(.5,.5),g++;const D=g;for(let B=0;B<=r;B++){const P=B/r*c+a,X=Math.cos(P),k=Math.sin(P);A.x=y*k,A.y=m*M,A.z=y*X,d.push(A.x,A.y,A.z),p.push(0,M,0),b.x=X*.5+.5,b.y=k*.5*M+.5,f.push(b.x,b.y),g++}for(let B=0;B<r;B++){const G=R+B,P=D+B;S===!0?u.push(P,P+1,G):u.push(P+1,P,G),N+=3}l.addGroup(h,N,S===!0?1:2),h+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Po extends bt{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Po(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ui extends Qt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,d=e/a,p=t/c,f=[],g=[],_=[],m=[];for(let h=0;h<u;h++){const w=h*p-o;for(let E=0;E<l;E++){const S=E*d-s;g.push(S,-w,0),_.push(0,0,1),m.push(E/a),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let w=0;w<a;w++){const E=w+l*h,S=w+l*(h+1),R=w+1+l*(h+1),b=w+1+l*h;f.push(E,S,b),f.push(S,R,b)}this.setIndex(f),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(_,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ui(e.width,e.height,e.widthSegments,e.heightSegments)}}class Cc extends Qt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],c=[],l=[],u=[];let d=e;const p=(t-e)/r,f=new I,g=new ot;for(let _=0;_<=r;_++){for(let m=0;m<=i;m++){const h=s+m/i*o;f.x=d*Math.cos(h),f.y=d*Math.sin(h),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=p}for(let _=0;_<r;_++){const m=_*(i+1);for(let h=0;h<i;h++){const w=h+m,E=w,S=w+i+1,R=w+i+2,b=w+1;a.push(E,S,b),a.push(S,R,b)}}this.setIndex(a),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Et extends Qt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const u=[],d=new I,p=new I,f=[],g=[],_=[],m=[];for(let h=0;h<=i;h++){const w=[],E=h/i;let S=0;h===0&&o===0?S=.5/t:h===i&&c===Math.PI&&(S=-.5/t);for(let R=0;R<=t;R++){const b=R/t;d.x=-e*Math.cos(r+b*s)*Math.sin(o+E*a),d.y=e*Math.cos(o+E*a),d.z=e*Math.sin(r+b*s)*Math.sin(o+E*a),g.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),m.push(b+S,1-E),w.push(l++)}u.push(w)}for(let h=0;h<i;h++)for(let w=0;w<t;w++){const E=u[h][w+1],S=u[h][w],R=u[h+1][w],b=u[h+1][w+1];(h!==0||o>0)&&f.push(E,S,b),(h!==i-1||c<Math.PI)&&f.push(S,R,b)}this.setIndex(f),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(_,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Et(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ei extends Qt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],c=[],l=[],u=new I,d=new I,p=new I;for(let f=0;f<=i;f++)for(let g=0;g<=r;g++){const _=g/r*s,m=f/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),p.subVectors(d,u).normalize(),c.push(p.x,p.y,p.z),l.push(g/r),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=r;g++){const _=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,h=(r+1)*(f-1)+g,w=(r+1)*f+g;o.push(_,m,w),o.push(m,h,w)}this.setIndex(o),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ei(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ze extends qr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ku,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class If extends qr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Uf extends qr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class cd extends $t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Nf extends cd{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const la=new Dt,Il=new I,Ul=new I;class Ff{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ac,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Il.setFromMatrixPosition(e.matrixWorld),t.position.copy(Il),Ul.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ul),t.updateMatrixWorld(),la.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(la,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(la)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ld extends id{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Of extends Ff{constructor(){super(new ld(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zf extends cd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Of}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Bf extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Hf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Nl=new Dt;class kf{constructor(e,t,i=0,r=1/0){this.ray=new Ro(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new wc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Nl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nl),this}intersectObject(e,t=!0,i=[]){return fc(e,this,i,t),i.sort(Fl),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)fc(e[r],this,i,t);return i.sort(Fl),i}}function Fl(n,e){return n.distance-e.distance}function fc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)fc(s[o],e,t,!0)}}function Ol(n,e,t,i){const r=Gf(i);switch(t){case Xu:return n*e;case Yu:return n*e/r.components*r.byteLength;case Mc:return n*e/r.components*r.byteLength;case $u:return n*e*2/r.components*r.byteLength;case yc:return n*e*2/r.components*r.byteLength;case qu:return n*e*3/r.components*r.byteLength;case On:return n*e*4/r.components*r.byteLength;case Sc:return n*e*4/r.components*r.byteLength;case eo:case to:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case no:case io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ha:case Ga:return Math.max(n,16)*Math.max(e,8)/4;case Ba:case ka:return Math.max(n,8)*Math.max(e,8)/2;case Va:case Wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case $a:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Za:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ja:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case tc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case nc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ic:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case sc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case oc:case ac:case cc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case lc:case uc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case dc:case hc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gf(n){switch(n){case Qn:case ku:return{byteLength:1,components:1};case ds:case Gu:case Ms:return{byteLength:2,components:1};case xc:case vc:return{byteLength:2,components:4};case ir:case _c:case ci:return{byteLength:4,components:1};case Vu:case Wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gc);function ud(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Vf(n){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,d=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){const u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<d.length;f++){const g=d[p],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,d[p]=_)}d.length=p+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xf=`#ifdef USE_ALPHAHASH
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
#endif`,qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$f=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zf=`#ifdef USE_AOMAP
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
#endif`,jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jf=`#ifdef USE_BATCHING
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
#endif`,Qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,t0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,i0=`#ifdef USE_IRIDESCENCE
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
#endif`,r0=`#ifdef USE_BUMPMAP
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,f0=`#define PI 3.141592653589793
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
} // validated`,p0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,m0=`vec3 transformedNormal = objectNormal;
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
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M0="gl_FragColor = linearToOutputTexel( gl_FragColor );",y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D0=`#ifdef USE_GRADIENTMAP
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
}`,L0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N0=`uniform bool receiveShadow;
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
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k0=`PhysicalMaterial material;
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
#endif`,G0=`struct PhysicalMaterial {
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
}`,V0=`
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
#endif`,W0=`#if defined( RE_IndirectDiffuse )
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
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Z0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q0=`#if defined( USE_POINTS_UV )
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
#endif`,ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`#ifdef USE_MORPHTARGETS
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
#endif`,op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hp=`#ifdef USE_NORMALMAP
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
#endif`,fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ep=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rp=`float getShadowMask() {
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
}`,Cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Dp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lp=`#ifdef USE_SKINNING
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
#endif`,Ip=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,zp=`#ifdef USE_TRANSMISSION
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wp=`uniform sampler2D t2D;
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`#include <common>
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
}`,Zp=`#if DEPTH_PACKING == 3200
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
}`,jp=`#define DISTANCE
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
}`,Jp=`#define DISTANCE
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`uniform float scale;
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#include <common>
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
}`,rm=`uniform vec3 diffuse;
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
}`,sm=`#define LAMBERT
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
}`,om=`#define LAMBERT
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
}`,am=`#define MATCAP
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
}`,cm=`#define MATCAP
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
}`,lm=`#define NORMAL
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
}`,um=`#define NORMAL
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
}`,dm=`#define PHONG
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
}`,hm=`#define PHONG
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
}`,fm=`#define STANDARD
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
}`,pm=`#define STANDARD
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
}`,mm=`#define TOON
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
}`,gm=`#define TOON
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
}`,_m=`uniform float size;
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
}`,xm=`uniform vec3 diffuse;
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
}`,vm=`#include <common>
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
}`,Mm=`uniform vec3 color;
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
}`,ym=`uniform float rotation;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Wf,alphahash_pars_fragment:Xf,alphamap_fragment:qf,alphamap_pars_fragment:Yf,alphatest_fragment:$f,alphatest_pars_fragment:Kf,aomap_fragment:Zf,aomap_pars_fragment:jf,batching_pars_vertex:Jf,batching_vertex:Qf,begin_vertex:e0,beginnormal_vertex:t0,bsdfs:n0,iridescence_fragment:i0,bumpmap_pars_fragment:r0,clipping_planes_fragment:s0,clipping_planes_pars_fragment:o0,clipping_planes_pars_vertex:a0,clipping_planes_vertex:c0,color_fragment:l0,color_pars_fragment:u0,color_pars_vertex:d0,color_vertex:h0,common:f0,cube_uv_reflection_fragment:p0,defaultnormal_vertex:m0,displacementmap_pars_vertex:g0,displacementmap_vertex:_0,emissivemap_fragment:x0,emissivemap_pars_fragment:v0,colorspace_fragment:M0,colorspace_pars_fragment:y0,envmap_fragment:S0,envmap_common_pars_fragment:E0,envmap_pars_fragment:b0,envmap_pars_vertex:w0,envmap_physical_pars_fragment:F0,envmap_vertex:T0,fog_vertex:A0,fog_pars_vertex:R0,fog_fragment:C0,fog_pars_fragment:P0,gradientmap_pars_fragment:D0,lightmap_pars_fragment:L0,lights_lambert_fragment:I0,lights_lambert_pars_fragment:U0,lights_pars_begin:N0,lights_toon_fragment:O0,lights_toon_pars_fragment:z0,lights_phong_fragment:B0,lights_phong_pars_fragment:H0,lights_physical_fragment:k0,lights_physical_pars_fragment:G0,lights_fragment_begin:V0,lights_fragment_maps:W0,lights_fragment_end:X0,logdepthbuf_fragment:q0,logdepthbuf_pars_fragment:Y0,logdepthbuf_pars_vertex:$0,logdepthbuf_vertex:K0,map_fragment:Z0,map_pars_fragment:j0,map_particle_fragment:J0,map_particle_pars_fragment:Q0,metalnessmap_fragment:ep,metalnessmap_pars_fragment:tp,morphinstance_vertex:np,morphcolor_vertex:ip,morphnormal_vertex:rp,morphtarget_pars_vertex:sp,morphtarget_vertex:op,normal_fragment_begin:ap,normal_fragment_maps:cp,normal_pars_fragment:lp,normal_pars_vertex:up,normal_vertex:dp,normalmap_pars_fragment:hp,clearcoat_normal_fragment_begin:fp,clearcoat_normal_fragment_maps:pp,clearcoat_pars_fragment:mp,iridescence_pars_fragment:gp,opaque_fragment:_p,packing:xp,premultiplied_alpha_fragment:vp,project_vertex:Mp,dithering_fragment:yp,dithering_pars_fragment:Sp,roughnessmap_fragment:Ep,roughnessmap_pars_fragment:bp,shadowmap_pars_fragment:wp,shadowmap_pars_vertex:Tp,shadowmap_vertex:Ap,shadowmask_pars_fragment:Rp,skinbase_vertex:Cp,skinning_pars_vertex:Pp,skinning_vertex:Dp,skinnormal_vertex:Lp,specularmap_fragment:Ip,specularmap_pars_fragment:Up,tonemapping_fragment:Np,tonemapping_pars_fragment:Fp,transmission_fragment:Op,transmission_pars_fragment:zp,uv_pars_fragment:Bp,uv_pars_vertex:Hp,uv_vertex:kp,worldpos_vertex:Gp,background_vert:Vp,background_frag:Wp,backgroundCube_vert:Xp,backgroundCube_frag:qp,cube_vert:Yp,cube_frag:$p,depth_vert:Kp,depth_frag:Zp,distanceRGBA_vert:jp,distanceRGBA_frag:Jp,equirect_vert:Qp,equirect_frag:em,linedashed_vert:tm,linedashed_frag:nm,meshbasic_vert:im,meshbasic_frag:rm,meshlambert_vert:sm,meshlambert_frag:om,meshmatcap_vert:am,meshmatcap_frag:cm,meshnormal_vert:lm,meshnormal_frag:um,meshphong_vert:dm,meshphong_frag:hm,meshphysical_vert:fm,meshphysical_frag:pm,meshtoon_vert:mm,meshtoon_frag:gm,points_vert:_m,points_frag:xm,shadow_vert:vm,shadow_frag:Mm,sprite_vert:ym,sprite_frag:Sm},me={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},$n={basic:{uniforms:cn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:cn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new it(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:cn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:cn([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:cn([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new it(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:cn([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:cn([me.points,me.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:cn([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:cn([me.common,me.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:cn([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:cn([me.sprite,me.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:cn([me.common,me.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:cn([me.lights,me.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};$n.physical={uniforms:cn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const $s={r:0,b:0,g:0},Xi=new wn,Em=new Dt;function bm(n,e,t,i,r,s,o){const a=new it(0);let c=s===!0?0:1,l,u,d=null,p=0,f=null;function g(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function _(E){let S=!1;const R=g(E);R===null?h(a,c):R&&R.isColor&&(h(R,1),S=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,S){const R=g(S);R&&(R.isCubeTexture||R.mapping===To)?(u===void 0&&(u=new ae(new Rt(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:Hr($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,A,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Xi.copy(S.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Em.makeRotationFromEuler(Xi)),u.material.toneMapped=lt.getTransfer(R.colorSpace)!==gt,(d!==R||p!==R.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,d=R,p=R.version,f=n.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new ae(new Ui(2,2),new Ii({name:"BackgroundMaterial",uniforms:Hr($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=lt.getTransfer(R.colorSpace)!==gt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||p!==R.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=R,p=R.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function h(E,S){E.getRGB($s,nd(n)),i.buffers.color.setClear($s.r,$s.g,$s.b,S,o)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),c=S,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,h(a,c)},render:_,addToRenderList:m,dispose:w}}function wm(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null);let s=r,o=!1;function a(M,D,B,G,P){let X=!1;const k=d(G,B,D);s!==k&&(s=k,l(s.object)),X=f(M,G,B,P),X&&g(M,G,B,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,S(M,D,B,G),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function d(M,D,B){const G=B.wireframe===!0;let P=i[M.id];P===void 0&&(P={},i[M.id]=P);let X=P[D.id];X===void 0&&(X={},P[D.id]=X);let k=X[G];return k===void 0&&(k=p(c()),X[G]=k),k}function p(M){const D=[],B=[],G=[];for(let P=0;P<t;P++)D[P]=0,B[P]=0,G[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:G,object:M,attributes:{},index:null}}function f(M,D,B,G){const P=s.attributes,X=D.attributes;let k=0;const ie=B.getAttributes();for(const q in ie)if(ie[q].location>=0){const Se=P[q];let Pe=X[q];if(Pe===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(Pe=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(Pe=M.instanceColor)),Se===void 0||Se.attribute!==Pe||Pe&&Se.data!==Pe.data)return!0;k++}return s.attributesNum!==k||s.index!==G}function g(M,D,B,G){const P={},X=D.attributes;let k=0;const ie=B.getAttributes();for(const q in ie)if(ie[q].location>=0){let Se=X[q];Se===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(Se=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(Se=M.instanceColor));const Pe={};Pe.attribute=Se,Se&&Se.data&&(Pe.data=Se.data),P[q]=Pe,k++}s.attributes=P,s.attributesNum=k,s.index=G}function _(){const M=s.newAttributes;for(let D=0,B=M.length;D<B;D++)M[D]=0}function m(M){h(M,0)}function h(M,D){const B=s.newAttributes,G=s.enabledAttributes,P=s.attributeDivisors;B[M]=1,G[M]===0&&(n.enableVertexAttribArray(M),G[M]=1),P[M]!==D&&(n.vertexAttribDivisor(M,D),P[M]=D)}function w(){const M=s.newAttributes,D=s.enabledAttributes;for(let B=0,G=D.length;B<G;B++)D[B]!==M[B]&&(n.disableVertexAttribArray(B),D[B]=0)}function E(M,D,B,G,P,X,k){k===!0?n.vertexAttribIPointer(M,D,B,P,X):n.vertexAttribPointer(M,D,B,G,P,X)}function S(M,D,B,G){_();const P=G.attributes,X=B.getAttributes(),k=D.defaultAttributeValues;for(const ie in X){const q=X[ie];if(q.location>=0){let pe=P[ie];if(pe===void 0&&(ie==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),ie==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor)),pe!==void 0){const Se=pe.normalized,Pe=pe.itemSize,He=e.get(pe);if(He===void 0)continue;const tt=He.buffer,nt=He.type,at=He.bytesPerElement,j=nt===n.INT||nt===n.UNSIGNED_INT||pe.gpuType===_c;if(pe.isInterleavedBufferAttribute){const te=pe.data,be=te.stride,ke=pe.offset;if(te.isInstancedInterleavedBuffer){for(let Ae=0;Ae<q.locationSize;Ae++)h(q.location+Ae,te.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ae=0;Ae<q.locationSize;Ae++)m(q.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Ae=0;Ae<q.locationSize;Ae++)E(q.location+Ae,Pe/q.locationSize,nt,Se,be*at,(ke+Pe/q.locationSize*Ae)*at,j)}else{if(pe.isInstancedBufferAttribute){for(let te=0;te<q.locationSize;te++)h(q.location+te,pe.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let te=0;te<q.locationSize;te++)m(q.location+te);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let te=0;te<q.locationSize;te++)E(q.location+te,Pe/q.locationSize,nt,Se,Pe*at,Pe/q.locationSize*te*at,j)}}else if(k!==void 0){const Se=k[ie];if(Se!==void 0)switch(Se.length){case 2:n.vertexAttrib2fv(q.location,Se);break;case 3:n.vertexAttrib3fv(q.location,Se);break;case 4:n.vertexAttrib4fv(q.location,Se);break;default:n.vertexAttrib1fv(q.location,Se)}}}}w()}function R(){N();for(const M in i){const D=i[M];for(const B in D){const G=D[B];for(const P in G)u(G[P].object),delete G[P];delete D[B]}delete i[M]}}function b(M){if(i[M.id]===void 0)return;const D=i[M.id];for(const B in D){const G=D[B];for(const P in G)u(G[P].object),delete G[P];delete D[B]}delete i[M.id]}function A(M){for(const D in i){const B=i[D];if(B[M.id]===void 0)continue;const G=B[M.id];for(const P in G)u(G[P].object),delete G[P];delete B[M.id]}}function N(){y(),o=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:N,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function Tm(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];t.update(f,i,1)}function c(l,u,d,p){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,u,0,p,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*p[_];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Am(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==On&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const N=A===Ms&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Qn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ci&&!N)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:S,vertexTextures:R,maxSamples:b}}function Rm(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Ki,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const f=d.length!==0||p||i!==0||r;return r=p,i=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,p){t=u(d,p,0)},this.setState=function(d,p,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,h=n.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{const w=s?0:i,E=w*4;let S=h.clippingState||null;c.value=S,S=u(g,p,E,f);for(let R=0;R!==E;++R)S[R]=t[R];h.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,p,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const h=f+_*4,w=p.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<h)&&(m=new Float32Array(h));for(let E=0,S=f;E!==_;++E,S+=4)o.copy(d[E]).applyMatrix4(w,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Cm(n){let e=new WeakMap;function t(o,a){return a===Na?o.mapping=Or:a===Fa&&(o.mapping=zr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Na||a===Fa)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new wf(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Cr=4,zl=[.125,.215,.35,.446,.526,.582],Qi=20,ua=new ld,Bl=new it;let da=null,ha=0,fa=0,pa=!1;const Zi=(1+Math.sqrt(5))/2,br=1/Zi,Hl=[new I(-Zi,br,0),new I(Zi,br,0),new I(-br,0,Zi),new I(br,0,Zi),new I(0,Zi,-br),new I(0,Zi,br),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Pm=new I;class kl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=Pm}=s;da=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(da,ha,fa),this._renderer.xr.enabled=pa,e.scissorTest=!1,Ks(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Or||e.mapping===zr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),da=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:Ms,format:On,colorSpace:Br,depthBuffer:!1},r=Gl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gl(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dm(s)),this._blurMaterial=Lm(s,e,t)}return r}_compileMaterial(e){const t=new ae(this._lodPlanes[0],e);this._renderer.compile(t,ua)}_sceneToCubeUV(e,t,i,r,s){const c=new Cn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,f=d.toneMapping;d.getClearColor(Bl),d.toneMapping=Ai,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const _=new Lt({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),m=new ae(new Rt,_);let h=!1;const w=e.background;w?w.isColor&&(_.color.copy(w),e.background=null,h=!0):(_.color.copy(Bl),h=!0);for(let E=0;E<6;E++){const S=E%3;S===0?(c.up.set(0,l[E],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[E],s.y,s.z)):S===1?(c.up.set(0,0,l[E]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[E],s.z)):(c.up.set(0,l[E],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[E]));const R=this._cubeSize;Ks(r,S*R,E>2?R:0,R,R),d.setRenderTarget(r),h&&d.render(m,c),d.render(e,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=p,e.background=w}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Or||e.mapping===zr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vl());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new ae(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;Ks(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,ua)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Hl[(r-s-1)%Hl.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new ae(this._lodPlanes[r],l),p=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Qi-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):Qi;m>Qi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qi}`);const h=[];let w=0;for(let A=0;A<Qi;++A){const N=A/_,y=Math.exp(-N*N/2);h.push(y),A===0?w+=y:A<m&&(w+=2*y)}for(let A=0;A<h.length;A++)h[A]=h[A]/w;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=h,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:E}=this;p.dTheta.value=g,p.mipInt.value=E-i;const S=this._sizeLods[r],R=3*S*(r>E-Cr?r-E+Cr:0),b=4*(this._cubeSize-S);Ks(t,R,b,3*S,2*S),c.setRenderTarget(t),c.render(d,ua)}}function Dm(n){const e=[],t=[],i=[];let r=n;const s=n-Cr+1+zl.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Cr?c=zl[o-n+Cr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,d=1+l,p=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,_=3,m=2,h=1,w=new Float32Array(_*g*f),E=new Float32Array(m*g*f),S=new Float32Array(h*g*f);for(let b=0;b<f;b++){const A=b%3*2/3-1,N=b>2?0:-1,y=[A,N,0,A+2/3,N,0,A+2/3,N+1,0,A,N,0,A+2/3,N+1,0,A,N+1,0];w.set(y,_*g*b),E.set(p,m*g*b);const M=[b,b,b,b,b,b];S.set(M,h*g*b)}const R=new Qt;R.setAttribute("position",new Hn(w,_)),R.setAttribute("uv",new Hn(E,m)),R.setAttribute("faceIndex",new Hn(S,h)),e.push(R),r>Cr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Gl(n,e,t){const i=new rr(n,e,t);return i.texture.mapping=To,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ks(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Lm(n,e,t){const i=new Float32Array(Qi),r=new I(0,1,0);return new Ii({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Vl(){return new Ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Wl(){return new Ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Pc(){return`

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
	`}function Im(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Na||c===Fa,u=c===Or||c===zr;if(l||u){let d=e.get(a);const p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new kl(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new kl(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Um(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&gs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Nm(n,e,t,i){const r={},s=new WeakMap;function o(d){const p=d.target;p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id];const f=s.get(p);f&&(e.remove(f),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(d,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function c(d){const p=d.attributes;for(const f in p)e.update(p[f],n.ARRAY_BUFFER)}function l(d){const p=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const w=f.array;_=f.version;for(let E=0,S=w.length;E<S;E+=3){const R=w[E+0],b=w[E+1],A=w[E+2];p.push(R,b,b,A,A,R)}}else if(g!==void 0){const w=g.array;_=g.version;for(let E=0,S=w.length/3-1;E<S;E+=3){const R=E+0,b=E+1,A=E+2;p.push(R,b,b,A,A,R)}}else return;const m=new(ju(p)?td:ed)(p,1);m.version=_;const h=s.get(d);h&&e.remove(h),s.set(d,m)}function u(d){const p=s.get(d);if(p){const f=d.index;f!==null&&p.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function Fm(n,e,t){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function c(p,f){n.drawElements(i,f,s,p*o),t.update(f,i,1)}function l(p,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,p*o,g),t.update(f,i,g))}function u(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,p,0,g);let m=0;for(let h=0;h<g;h++)m+=f[h];t.update(m,i,1)}function d(p,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<p.length;h++)l(p[h]/o,f[h],_[h]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,p,0,_,0,g);let h=0;for(let w=0;w<g;w++)h+=f[w]*_[w];t.update(h,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Om(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function zm(n,e,t){const i=new WeakMap,r=new Nt;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let p=i.get(a);if(p===void 0||p.count!==d){let y=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",y)};p!==void 0&&p.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let E=0;f===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let S=a.attributes.position.count*E,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const b=new Float32Array(S*R*4*d),A=new Ju(b,S,R,d);A.type=ci,A.needsUpdate=!0;const N=E*4;for(let M=0;M<d;M++){const D=m[M],B=h[M],G=w[M],P=S*R*4*M;for(let X=0;X<D.count;X++){const k=X*N;f===!0&&(r.fromBufferAttribute(D,X),b[P+k+0]=r.x,b[P+k+1]=r.y,b[P+k+2]=r.z,b[P+k+3]=0),g===!0&&(r.fromBufferAttribute(B,X),b[P+k+4]=r.x,b[P+k+5]=r.y,b[P+k+6]=r.z,b[P+k+7]=0),_===!0&&(r.fromBufferAttribute(G,X),b[P+k+8]=r.x,b[P+k+9]=r.y,b[P+k+10]=r.z,b[P+k+11]=G.itemSize===4?r.w:1)}}p={count:d,texture:A,size:new ot(S,R)},i.set(a,p),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function Bm(n,e,t,i){let r=new WeakMap;function s(c){const l=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return d}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const dd=new dn,Xl=new od(1,1),hd=new Ju,fd=new cf,pd=new rd,ql=[],Yl=[],$l=new Float32Array(16),Kl=new Float32Array(9),Zl=new Float32Array(4);function Yr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=ql[r];if(s===void 0&&(s=new Float32Array(r),ql[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Do(n,e){let t=Yl[e];t===void 0&&(t=new Int32Array(e),Yl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Hm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function km(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function Gm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function Vm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function Wm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,i))return;Zl.set(i),n.uniformMatrix2fv(this.addr,!1,Zl),Gt(t,i)}}function Xm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,i))return;Kl.set(i),n.uniformMatrix3fv(this.addr,!1,Kl),Gt(t,i)}}function qm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,i))return;$l.set(i),n.uniformMatrix4fv(this.addr,!1,$l),Gt(t,i)}}function Ym(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function $m(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function Km(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function Zm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function jm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Jm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function Qm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function eg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function tg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Xl.compareFunction=Zu,s=Xl):s=dd,t.setTexture2D(e||s,r)}function ng(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||fd,r)}function ig(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||pd,r)}function rg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||hd,r)}function sg(n){switch(n){case 5126:return Hm;case 35664:return km;case 35665:return Gm;case 35666:return Vm;case 35674:return Wm;case 35675:return Xm;case 35676:return qm;case 5124:case 35670:return Ym;case 35667:case 35671:return $m;case 35668:case 35672:return Km;case 35669:case 35673:return Zm;case 5125:return jm;case 36294:return Jm;case 36295:return Qm;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return rg}}function og(n,e){n.uniform1fv(this.addr,e)}function ag(n,e){const t=Yr(e,this.size,2);n.uniform2fv(this.addr,t)}function cg(n,e){const t=Yr(e,this.size,3);n.uniform3fv(this.addr,t)}function lg(n,e){const t=Yr(e,this.size,4);n.uniform4fv(this.addr,t)}function ug(n,e){const t=Yr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function dg(n,e){const t=Yr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function hg(n,e){const t=Yr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function fg(n,e){n.uniform1iv(this.addr,e)}function pg(n,e){n.uniform2iv(this.addr,e)}function mg(n,e){n.uniform3iv(this.addr,e)}function gg(n,e){n.uniform4iv(this.addr,e)}function _g(n,e){n.uniform1uiv(this.addr,e)}function xg(n,e){n.uniform2uiv(this.addr,e)}function vg(n,e){n.uniform3uiv(this.addr,e)}function Mg(n,e){n.uniform4uiv(this.addr,e)}function yg(n,e,t){const i=this.cache,r=e.length,s=Do(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||dd,s[o])}function Sg(n,e,t){const i=this.cache,r=e.length,s=Do(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||fd,s[o])}function Eg(n,e,t){const i=this.cache,r=e.length,s=Do(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||pd,s[o])}function bg(n,e,t){const i=this.cache,r=e.length,s=Do(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||hd,s[o])}function wg(n){switch(n){case 5126:return og;case 35664:return ag;case 35665:return cg;case 35666:return lg;case 35674:return ug;case 35675:return dg;case 35676:return hg;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return _g;case 36294:return xg;case 36295:return vg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return bg}}class Tg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=sg(t.type)}}class Ag{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wg(t.type)}}class Rg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const ma=/(\w+)(\])?(\[|\.)?/g;function jl(n,e){n.seq.push(e),n.map[e.id]=e}function Cg(n,e,t){const i=n.name,r=i.length;for(ma.lastIndex=0;;){const s=ma.exec(i),o=ma.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){jl(t,l===void 0?new Tg(a,n,e):new Ag(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Rg(a),jl(t,d)),t=d}}}class ro{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Cg(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Jl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Pg=37297;let Dg=0;function Lg(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Ql=new Ke;function Ig(n){lt._getMatrix(Ql,lt.workingColorSpace,n);const e=`mat3( ${Ql.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case ho:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function eu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Lg(n.getShaderSource(e),a)}else return s}function Ug(n,e){const t=Ig(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ng(n,e){let t;switch(e){case Mh:t="Linear";break;case yh:t="Reinhard";break;case Sh:t="Cineon";break;case Eh:t="ACESFilmic";break;case wh:t="AgX";break;case Th:t="Neutral";break;case bh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Zs=new I;function Fg(){lt.getLuminanceCoefficients(Zs);const n=Zs.x.toFixed(4),e=Zs.y.toFixed(4),t=Zs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Og(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(os).join(`
`)}function zg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Bg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function os(n){return n!==""}function tu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function pc(n){return n.replace(Hg,Gg)}const kg=new Map;function Gg(n,e){let t=je[e];if(t===void 0){const i=kg.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return pc(t)}const Vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iu(n){return n.replace(Vg,Wg)}function Wg(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ru(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Xg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ou?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===zu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function qg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Or:case zr:e="ENVMAP_TYPE_CUBE";break;case To:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Yg(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===zr&&(e="ENVMAP_MODE_REFRACTION"),e}function $g(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bu:e="ENVMAP_BLENDING_MULTIPLY";break;case xh:e="ENVMAP_BLENDING_MIX";break;case vh:e="ENVMAP_BLENDING_ADD";break}return e}function Kg(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Zg(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Xg(t),l=qg(t),u=Yg(t),d=$g(t),p=Kg(t),f=Og(t),g=zg(s),_=r.createProgram();let m,h,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(os).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(os).join(`
`),h.length>0&&(h+=`
`)):(m=[ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(os).join(`
`),h=[ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?je.tonemapping_pars_fragment:"",t.toneMapping!==Ai?Ng("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Ug("linearToOutputTexel",t.outputColorSpace),Fg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(os).join(`
`)),o=pc(o),o=tu(o,t),o=nu(o,t),a=pc(a),a=tu(a,t),a=nu(a,t),o=iu(o),a=iu(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const E=w+m+o,S=w+h+a,R=Jl(r,r.VERTEX_SHADER,E),b=Jl(r,r.FRAGMENT_SHADER,S);r.attachShader(_,R),r.attachShader(_,b),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(D){if(n.debug.checkShaderErrors){const B=r.getProgramInfoLog(_)||"",G=r.getShaderInfoLog(R)||"",P=r.getShaderInfoLog(b)||"",X=B.trim(),k=G.trim(),ie=P.trim();let q=!0,pe=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,R,b);else{const Se=eu(r,R,"vertex"),Pe=eu(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+X+`
`+Se+`
`+Pe)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(k===""||ie==="")&&(pe=!1);pe&&(D.diagnostics={runnable:q,programLog:X,vertexShader:{log:k,prefix:m},fragmentShader:{log:ie,prefix:h}})}r.deleteShader(R),r.deleteShader(b),N=new ro(r,_),y=Bg(r,_)}let N;this.getUniforms=function(){return N===void 0&&A(this),N};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(_,Pg)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=b,this}let jg=0;class Jg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Qg(e),t.set(e,i)),i}}class Qg{constructor(e){this.id=jg++,this.code=e,this.usedTimes=0}}function e_(n,e,t,i,r,s,o){const a=new wc,c=new Jg,l=new Set,u=[],d=r.logarithmicDepthBuffer,p=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,M,D,B,G){const P=B.fog,X=G.geometry,k=y.isMeshStandardMaterial?B.environment:null,ie=(y.isMeshStandardMaterial?t:e).get(y.envMap||k),q=ie&&ie.mapping===To?ie.image.height:null,pe=g[y.type];y.precision!==null&&(f=r.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const Se=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Pe=Se!==void 0?Se.length:0;let He=0;X.morphAttributes.position!==void 0&&(He=1),X.morphAttributes.normal!==void 0&&(He=2),X.morphAttributes.color!==void 0&&(He=3);let tt,nt,at,j;if(pe){const ht=$n[pe];tt=ht.vertexShader,nt=ht.fragmentShader}else tt=y.vertexShader,nt=y.fragmentShader,c.update(y),at=c.getVertexShaderID(y),j=c.getFragmentShaderID(y);const te=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),ke=G.isInstancedMesh===!0,Ae=G.isBatchedMesh===!0,Je=!!y.map,Vt=!!y.matcap,C=!!ie,re=!!y.aoMap,Q=!!y.lightMap,Y=!!y.bumpMap,de=!!y.normalMap,xt=!!y.displacementMap,Ce=!!y.emissiveMap,Ze=!!y.metalnessMap,Wt=!!y.roughnessMap,Ft=y.anisotropy>0,T=y.clearcoat>0,x=y.dispersion>0,H=y.iridescence>0,K=y.sheen>0,ne=y.transmission>0,$=Ft&&!!y.anisotropyMap,Ne=T&&!!y.clearcoatMap,ue=T&&!!y.clearcoatNormalMap,De=T&&!!y.clearcoatRoughnessMap,Ie=H&&!!y.iridescenceMap,ce=H&&!!y.iridescenceThicknessMap,Me=K&&!!y.sheenColorMap,Ge=K&&!!y.sheenRoughnessMap,Ue=!!y.specularMap,xe=!!y.specularColorMap,$e=!!y.specularIntensityMap,L=ne&&!!y.transmissionMap,le=ne&&!!y.thicknessMap,fe=!!y.gradientMap,we=!!y.alphaMap,se=y.alphaTest>0,J=!!y.alphaHash,Re=!!y.extensions;let qe=Ai;y.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(qe=n.toneMapping);const St={shaderID:pe,shaderType:y.type,shaderName:y.name,vertexShader:tt,fragmentShader:nt,defines:y.defines,customVertexShaderID:at,customFragmentShaderID:j,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Ae,batchingColor:Ae&&G._colorsTexture!==null,instancing:ke,instancingColor:ke&&G.instanceColor!==null,instancingMorph:ke&&G.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Br,alphaToCoverage:!!y.alphaToCoverage,map:Je,matcap:Vt,envMap:C,envMapMode:C&&ie.mapping,envMapCubeUVHeight:q,aoMap:re,lightMap:Q,bumpMap:Y,normalMap:de,displacementMap:p&&xt,emissiveMap:Ce,normalMapObjectSpace:de&&y.normalMapType===Ph,normalMapTangentSpace:de&&y.normalMapType===Ku,metalnessMap:Ze,roughnessMap:Wt,anisotropy:Ft,anisotropyMap:$,clearcoat:T,clearcoatMap:Ne,clearcoatNormalMap:ue,clearcoatRoughnessMap:De,dispersion:x,iridescence:H,iridescenceMap:Ie,iridescenceThicknessMap:ce,sheen:K,sheenColorMap:Me,sheenRoughnessMap:Ge,specularMap:Ue,specularColorMap:xe,specularIntensityMap:$e,transmission:ne,transmissionMap:L,thicknessMap:le,gradientMap:fe,opaque:y.transparent===!1&&y.blending===Lr&&y.alphaToCoverage===!1,alphaMap:we,alphaTest:se,alphaHash:J,combine:y.combine,mapUv:Je&&_(y.map.channel),aoMapUv:re&&_(y.aoMap.channel),lightMapUv:Q&&_(y.lightMap.channel),bumpMapUv:Y&&_(y.bumpMap.channel),normalMapUv:de&&_(y.normalMap.channel),displacementMapUv:xt&&_(y.displacementMap.channel),emissiveMapUv:Ce&&_(y.emissiveMap.channel),metalnessMapUv:Ze&&_(y.metalnessMap.channel),roughnessMapUv:Wt&&_(y.roughnessMap.channel),anisotropyMapUv:$&&_(y.anisotropyMap.channel),clearcoatMapUv:Ne&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:ue&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&_(y.sheenRoughnessMap.channel),specularMapUv:Ue&&_(y.specularMap.channel),specularColorMapUv:xe&&_(y.specularColorMap.channel),specularIntensityMapUv:$e&&_(y.specularIntensityMap.channel),transmissionMapUv:L&&_(y.transmissionMap.channel),thicknessMapUv:le&&_(y.thicknessMap.channel),alphaMapUv:we&&_(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(de||Ft),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!X.attributes.uv&&(Je||we),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:be,skinning:G.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:He,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:Je&&y.map.isVideoTexture===!0&&lt.getTransfer(y.map.colorSpace)===gt,decodeVideoTextureEmissive:Ce&&y.emissiveMap.isVideoTexture===!0&&lt.getTransfer(y.emissiveMap.colorSpace)===gt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===rn,flipSided:y.side===_n,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Re&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&y.extensions.multiDraw===!0||Ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function h(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const D in y.defines)M.push(D),M.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(w(M,y),E(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function w(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function E(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function S(y){const M=g[y.type];let D;if(M){const B=$n[M];D=yf.clone(B.uniforms)}else D=y.uniforms;return D}function R(y,M){let D;for(let B=0,G=u.length;B<G;B++){const P=u[B];if(P.cacheKey===M){D=P,++D.usedTimes;break}}return D===void 0&&(D=new Zg(n,M,y,s),u.push(D)),D}function b(y){if(--y.usedTimes===0){const M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function A(y){c.remove(y)}function N(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:S,acquireProgram:R,releaseProgram:b,releaseShaderCache:A,programs:u,dispose:N}}function t_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function n_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function su(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ou(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d,p,f,g,_,m){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:p,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},n[e]=h):(h.id=d.id,h.object=d,h.geometry=p,h.material=f,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=_,h.group=m),e++,h}function a(d,p,f,g,_,m){const h=o(d,p,f,g,_,m);f.transmission>0?i.push(h):f.transparent===!0?r.push(h):t.push(h)}function c(d,p,f,g,_,m){const h=o(d,p,f,g,_,m);f.transmission>0?i.unshift(h):f.transparent===!0?r.unshift(h):t.unshift(h)}function l(d,p){t.length>1&&t.sort(d||n_),i.length>1&&i.sort(p||su),r.length>1&&r.sort(p||su)}function u(){for(let d=e,p=n.length;d<p;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function i_(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new ou,n.set(i,[o])):r>=s.length?(o=new ou,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function r_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new it};break;case"SpotLight":t={position:new I,direction:new I,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function s_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let o_=0;function a_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function c_(n){const e=new r_,t=s_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);const r=new I,s=new Dt,o=new Dt;function a(l){let u=0,d=0,p=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,g=0,_=0,m=0,h=0,w=0,E=0,S=0,R=0,b=0,A=0;l.sort(a_);for(let y=0,M=l.length;y<M;y++){const D=l[y],B=D.color,G=D.intensity,P=D.distance,X=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=B.r*G,d+=B.g*G,p+=B.b*G;else if(D.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(D.sh.coefficients[k],G);A++}else if(D.isDirectionalLight){const k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const ie=D.shadow,q=t.get(D);q.shadowIntensity=ie.intensity,q.shadowBias=ie.bias,q.shadowNormalBias=ie.normalBias,q.shadowRadius=ie.radius,q.shadowMapSize=ie.mapSize,i.directionalShadow[f]=q,i.directionalShadowMap[f]=X,i.directionalShadowMatrix[f]=D.shadow.matrix,w++}i.directional[f]=k,f++}else if(D.isSpotLight){const k=e.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(B).multiplyScalar(G),k.distance=P,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,i.spot[_]=k;const ie=D.shadow;if(D.map&&(i.spotLightMap[R]=D.map,R++,ie.updateMatrices(D),D.castShadow&&b++),i.spotLightMatrix[_]=ie.matrix,D.castShadow){const q=t.get(D);q.shadowIntensity=ie.intensity,q.shadowBias=ie.bias,q.shadowNormalBias=ie.normalBias,q.shadowRadius=ie.radius,q.shadowMapSize=ie.mapSize,i.spotShadow[_]=q,i.spotShadowMap[_]=X,S++}_++}else if(D.isRectAreaLight){const k=e.get(D);k.color.copy(B).multiplyScalar(G),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=k,m++}else if(D.isPointLight){const k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){const ie=D.shadow,q=t.get(D);q.shadowIntensity=ie.intensity,q.shadowBias=ie.bias,q.shadowNormalBias=ie.normalBias,q.shadowRadius=ie.radius,q.shadowMapSize=ie.mapSize,q.shadowCameraNear=ie.camera.near,q.shadowCameraFar=ie.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=D.shadow.matrix,E++}i.point[g]=k,g++}else if(D.isHemisphereLight){const k=e.get(D);k.skyColor.copy(D.color).multiplyScalar(G),k.groundColor.copy(D.groundColor).multiplyScalar(G),i.hemi[h]=k,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=p;const N=i.hash;(N.directionalLength!==f||N.pointLength!==g||N.spotLength!==_||N.rectAreaLength!==m||N.hemiLength!==h||N.numDirectionalShadows!==w||N.numPointShadows!==E||N.numSpotShadows!==S||N.numSpotMaps!==R||N.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=S+R-b,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=A,N.directionalLength=f,N.pointLength=g,N.spotLength=_,N.rectAreaLength=m,N.hemiLength=h,N.numDirectionalShadows=w,N.numPointShadows=E,N.numSpotShadows=S,N.numSpotMaps=R,N.numLightProbes=A,i.version=o_++)}function c(l,u){let d=0,p=0,f=0,g=0,_=0;const m=u.matrixWorldInverse;for(let h=0,w=l.length;h<w;h++){const E=l[h];if(E.isDirectionalLight){const S=i.directional[d];S.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),d++}else if(E.isSpotLight){const S=i.spot[f];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),f++}else if(E.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),o.identity(),s.copy(E.matrixWorld),s.premultiply(m),o.extractRotation(s),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){const S=i.point[p];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),p++}else if(E.isHemisphereLight){const S=i.hemi[_];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function au(n){const e=new c_(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function l_(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new au(n),e.set(r,[a])):s>=o.length?(a=new au(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const u_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d_=`uniform sampler2D shadow_pass;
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
}`;function h_(n,e,t){let i=new Ac;const r=new ot,s=new ot,o=new Nt,a=new If({depthPacking:Ch}),c=new Uf,l={},u=t.maxTextureSize,d={[Li]:_n,[_n]:Li,[rn]:rn},p=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:u_,fragmentShader:d_}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const g=new Qt;g.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ae(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ou;let h=this.type;this.render=function(b,A,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const y=n.getRenderTarget(),M=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Ti),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const G=h!==ai&&this.type===ai,P=h===ai&&this.type!==ai;for(let X=0,k=b.length;X<k;X++){const ie=b[X],q=ie.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);const pe=q.getFrameExtents();if(r.multiply(pe),s.copy(q.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/pe.x),r.x=s.x*pe.x,q.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/pe.y),r.y=s.y*pe.y,q.mapSize.y=s.y)),q.map===null||G===!0||P===!0){const Pe=this.type!==ai?{minFilter:Bn,magFilter:Bn}:{};q.map!==null&&q.map.dispose(),q.map=new rr(r.x,r.y,Pe),q.map.texture.name=ie.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();const Se=q.getViewportCount();for(let Pe=0;Pe<Se;Pe++){const He=q.getViewport(Pe);o.set(s.x*He.x,s.y*He.y,s.x*He.z,s.y*He.w),B.viewport(o),q.updateMatrices(ie,Pe),i=q.getFrustum(),S(A,N,q.camera,ie,this.type)}q.isPointLightShadow!==!0&&this.type===ai&&w(q,N),q.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(y,M,D)};function w(b,A){const N=e.update(_);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new rr(r.x,r.y)),p.uniforms.shadow_pass.value=b.map.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(A,null,N,p,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(A,null,N,f,_,null)}function E(b,A,N,y){let M=null;const D=N.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)M=D;else if(M=N.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const B=M.uuid,G=A.uuid;let P=l[B];P===void 0&&(P={},l[B]=P);let X=P[G];X===void 0&&(X=M.clone(),P[G]=X,A.addEventListener("dispose",R)),M=X}if(M.visible=A.visible,M.wireframe=A.wireframe,y===ai?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,N.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const B=n.properties.get(M);B.light=N}return M}function S(b,A,N,y,M){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===ai)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,b.matrixWorld);const G=e.update(b),P=b.material;if(Array.isArray(P)){const X=G.groups;for(let k=0,ie=X.length;k<ie;k++){const q=X[k],pe=P[q.materialIndex];if(pe&&pe.visible){const Se=E(b,pe,y,M);b.onBeforeShadow(n,b,A,N,G,Se,q),n.renderBufferDirect(N,null,G,Se,b,q),b.onAfterShadow(n,b,A,N,G,Se,q)}}}else if(P.visible){const X=E(b,P,y,M);b.onBeforeShadow(n,b,A,N,G,X,null),n.renderBufferDirect(N,null,G,X,b,null),b.onAfterShadow(n,b,A,N,G,X,null)}}const B=b.children;for(let G=0,P=B.length;G<P;G++)S(B[G],A,N,y,M)}function R(b){b.target.removeEventListener("dispose",R);for(const N in l){const y=l[N],M=b.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const f_={[Ra]:Ca,[Pa]:Ia,[Da]:Ua,[Fr]:La,[Ca]:Ra,[Ia]:Pa,[Ua]:Da,[La]:Fr};function p_(n,e){function t(){let L=!1;const le=new Nt;let fe=null;const we=new Nt(0,0,0,0);return{setMask:function(se){fe!==se&&!L&&(n.colorMask(se,se,se,se),fe=se)},setLocked:function(se){L=se},setClear:function(se,J,Re,qe,St){St===!0&&(se*=qe,J*=qe,Re*=qe),le.set(se,J,Re,qe),we.equals(le)===!1&&(n.clearColor(se,J,Re,qe),we.copy(le))},reset:function(){L=!1,fe=null,we.set(-1,0,0,0)}}}function i(){let L=!1,le=!1,fe=null,we=null,se=null;return{setReversed:function(J){if(le!==J){const Re=e.get("EXT_clip_control");J?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),le=J;const qe=se;se=null,this.setClear(qe)}},getReversed:function(){return le},setTest:function(J){J?te(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function(J){fe!==J&&!L&&(n.depthMask(J),fe=J)},setFunc:function(J){if(le&&(J=f_[J]),we!==J){switch(J){case Ra:n.depthFunc(n.NEVER);break;case Ca:n.depthFunc(n.ALWAYS);break;case Pa:n.depthFunc(n.LESS);break;case Fr:n.depthFunc(n.LEQUAL);break;case Da:n.depthFunc(n.EQUAL);break;case La:n.depthFunc(n.GEQUAL);break;case Ia:n.depthFunc(n.GREATER);break;case Ua:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}we=J}},setLocked:function(J){L=J},setClear:function(J){se!==J&&(le&&(J=1-J),n.clearDepth(J),se=J)},reset:function(){L=!1,fe=null,we=null,se=null,le=!1}}}function r(){let L=!1,le=null,fe=null,we=null,se=null,J=null,Re=null,qe=null,St=null;return{setTest:function(ht){L||(ht?te(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function(ht){le!==ht&&!L&&(n.stencilMask(ht),le=ht)},setFunc:function(ht,ti,Wn){(fe!==ht||we!==ti||se!==Wn)&&(n.stencilFunc(ht,ti,Wn),fe=ht,we=ti,se=Wn)},setOp:function(ht,ti,Wn){(J!==ht||Re!==ti||qe!==Wn)&&(n.stencilOp(ht,ti,Wn),J=ht,Re=ti,qe=Wn)},setLocked:function(ht){L=ht},setClear:function(ht){St!==ht&&(n.clearStencil(ht),St=ht)},reset:function(){L=!1,le=null,fe=null,we=null,se=null,J=null,Re=null,qe=null,St=null}}}const s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let u={},d={},p=new WeakMap,f=[],g=null,_=!1,m=null,h=null,w=null,E=null,S=null,R=null,b=null,A=new it(0,0,0),N=0,y=!1,M=null,D=null,B=null,G=null,P=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ie=0;const q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=ie>=1):q.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=ie>=2);let pe=null,Se={};const Pe=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),tt=new Nt().fromArray(Pe),nt=new Nt().fromArray(He);function at(L,le,fe,we){const se=new Uint8Array(4),J=n.createTexture();n.bindTexture(L,J),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Re=0;Re<fe;Re++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,we,0,n.RGBA,n.UNSIGNED_BYTE,se):n.texImage2D(le+Re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,se);return J}const j={};j[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(n.DEPTH_TEST),o.setFunc(Fr),Y(!1),de(rl),te(n.CULL_FACE),re(Ti);function te(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function be(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function ke(L,le){return d[L]!==le?(n.bindFramebuffer(L,le),d[L]=le,L===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=le),L===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=le),!0):!1}function Ae(L,le){let fe=f,we=!1;if(L){fe=p.get(le),fe===void 0&&(fe=[],p.set(le,fe));const se=L.textures;if(fe.length!==se.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let J=0,Re=se.length;J<Re;J++)fe[J]=n.COLOR_ATTACHMENT0+J;fe.length=se.length,we=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,we=!0);we&&n.drawBuffers(fe)}function Je(L){return g!==L?(n.useProgram(L),g=L,!0):!1}const Vt={[Ji]:n.FUNC_ADD,[th]:n.FUNC_SUBTRACT,[nh]:n.FUNC_REVERSE_SUBTRACT};Vt[ih]=n.MIN,Vt[rh]=n.MAX;const C={[sh]:n.ZERO,[oh]:n.ONE,[ah]:n.SRC_COLOR,[Ta]:n.SRC_ALPHA,[fh]:n.SRC_ALPHA_SATURATE,[dh]:n.DST_COLOR,[lh]:n.DST_ALPHA,[ch]:n.ONE_MINUS_SRC_COLOR,[Aa]:n.ONE_MINUS_SRC_ALPHA,[hh]:n.ONE_MINUS_DST_COLOR,[uh]:n.ONE_MINUS_DST_ALPHA,[ph]:n.CONSTANT_COLOR,[mh]:n.ONE_MINUS_CONSTANT_COLOR,[gh]:n.CONSTANT_ALPHA,[_h]:n.ONE_MINUS_CONSTANT_ALPHA};function re(L,le,fe,we,se,J,Re,qe,St,ht){if(L===Ti){_===!0&&(be(n.BLEND),_=!1);return}if(_===!1&&(te(n.BLEND),_=!0),L!==eh){if(L!==m||ht!==y){if((h!==Ji||S!==Ji)&&(n.blendEquation(n.FUNC_ADD),h=Ji,S=Ji),ht)switch(L){case Lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sl:n.blendFunc(n.ONE,n.ONE);break;case ol:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case al:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ol:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case al:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,E=null,R=null,b=null,A.set(0,0,0),N=0,m=L,y=ht}return}se=se||le,J=J||fe,Re=Re||we,(le!==h||se!==S)&&(n.blendEquationSeparate(Vt[le],Vt[se]),h=le,S=se),(fe!==w||we!==E||J!==R||Re!==b)&&(n.blendFuncSeparate(C[fe],C[we],C[J],C[Re]),w=fe,E=we,R=J,b=Re),(qe.equals(A)===!1||St!==N)&&(n.blendColor(qe.r,qe.g,qe.b,St),A.copy(qe),N=St),m=L,y=!1}function Q(L,le){L.side===rn?be(n.CULL_FACE):te(n.CULL_FACE);let fe=L.side===_n;le&&(fe=!fe),Y(fe),L.blending===Lr&&L.transparent===!1?re(Ti):re(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);const we=L.stencilWrite;a.setTest(we),we&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ce(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function Y(L){M!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),M=L)}function de(L){L!==Jd?(te(n.CULL_FACE),L!==D&&(L===rl?n.cullFace(n.BACK):L===Qd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),D=L}function xt(L){L!==B&&(k&&n.lineWidth(L),B=L)}function Ce(L,le,fe){L?(te(n.POLYGON_OFFSET_FILL),(G!==le||P!==fe)&&(n.polygonOffset(le,fe),G=le,P=fe)):be(n.POLYGON_OFFSET_FILL)}function Ze(L){L?te(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function Wt(L){L===void 0&&(L=n.TEXTURE0+X-1),pe!==L&&(n.activeTexture(L),pe=L)}function Ft(L,le,fe){fe===void 0&&(pe===null?fe=n.TEXTURE0+X-1:fe=pe);let we=Se[fe];we===void 0&&(we={type:void 0,texture:void 0},Se[fe]=we),(we.type!==L||we.texture!==le)&&(pe!==fe&&(n.activeTexture(fe),pe=fe),n.bindTexture(L,le||j[L]),we.type=L,we.texture=le)}function T(){const L=Se[pe];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{n.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{n.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ue(){try{n.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function De(){try{n.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ie(){try{n.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ce(){try{n.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(L){tt.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),tt.copy(L))}function Ge(L){nt.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),nt.copy(L))}function Ue(L,le){let fe=l.get(le);fe===void 0&&(fe=new WeakMap,l.set(le,fe));let we=fe.get(L);we===void 0&&(we=n.getUniformBlockIndex(le,L.name),fe.set(L,we))}function xe(L,le){const we=l.get(le).get(L);c.get(le)!==we&&(n.uniformBlockBinding(le,we,L.__bindingPointIndex),c.set(le,we))}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},pe=null,Se={},d={},p=new WeakMap,f=[],g=null,_=!1,m=null,h=null,w=null,E=null,S=null,R=null,b=null,A=new it(0,0,0),N=0,y=!1,M=null,D=null,B=null,G=null,P=null,tt.set(0,0,n.canvas.width,n.canvas.height),nt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:te,disable:be,bindFramebuffer:ke,drawBuffers:Ae,useProgram:Je,setBlending:re,setMaterial:Q,setFlipSided:Y,setCullFace:de,setLineWidth:xt,setPolygonOffset:Ce,setScissorTest:Ze,activeTexture:Wt,bindTexture:Ft,unbindTexture:T,compressedTexImage2D:x,compressedTexImage3D:H,texImage2D:Ie,texImage3D:ce,updateUBOMapping:Ue,uniformBlockBinding:xe,texStorage2D:ue,texStorage3D:De,texSubImage2D:K,texSubImage3D:ne,compressedTexSubImage2D:$,compressedTexSubImage3D:Ne,scissor:Me,viewport:Ge,reset:$e}}function m_(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,u=new WeakMap;let d;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return f?new OffscreenCanvas(T,x):po("canvas")}function _(T,x,H){let K=1;const ne=Ft(T);if((ne.width>H||ne.height>H)&&(K=H/Math.max(ne.width,ne.height)),K<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const $=Math.floor(K*ne.width),Ne=Math.floor(K*ne.height);d===void 0&&(d=g($,Ne));const ue=x?g($,Ne):d;return ue.width=$,ue.height=Ne,ue.getContext("2d").drawImage(T,0,0,$,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+$+"x"+Ne+")."),ue}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),T;return T}function m(T){return T.generateMipmaps}function h(T){n.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(T,x,H,K,ne=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=x;if(x===n.RED&&(H===n.FLOAT&&($=n.R32F),H===n.HALF_FLOAT&&($=n.R16F),H===n.UNSIGNED_BYTE&&($=n.R8)),x===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.R8UI),H===n.UNSIGNED_SHORT&&($=n.R16UI),H===n.UNSIGNED_INT&&($=n.R32UI),H===n.BYTE&&($=n.R8I),H===n.SHORT&&($=n.R16I),H===n.INT&&($=n.R32I)),x===n.RG&&(H===n.FLOAT&&($=n.RG32F),H===n.HALF_FLOAT&&($=n.RG16F),H===n.UNSIGNED_BYTE&&($=n.RG8)),x===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RG8UI),H===n.UNSIGNED_SHORT&&($=n.RG16UI),H===n.UNSIGNED_INT&&($=n.RG32UI),H===n.BYTE&&($=n.RG8I),H===n.SHORT&&($=n.RG16I),H===n.INT&&($=n.RG32I)),x===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGB8UI),H===n.UNSIGNED_SHORT&&($=n.RGB16UI),H===n.UNSIGNED_INT&&($=n.RGB32UI),H===n.BYTE&&($=n.RGB8I),H===n.SHORT&&($=n.RGB16I),H===n.INT&&($=n.RGB32I)),x===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGBA8UI),H===n.UNSIGNED_SHORT&&($=n.RGBA16UI),H===n.UNSIGNED_INT&&($=n.RGBA32UI),H===n.BYTE&&($=n.RGBA8I),H===n.SHORT&&($=n.RGBA16I),H===n.INT&&($=n.RGBA32I)),x===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),x===n.RGBA){const Ne=ne?ho:lt.getTransfer(K);H===n.FLOAT&&($=n.RGBA32F),H===n.HALF_FLOAT&&($=n.RGBA16F),H===n.UNSIGNED_BYTE&&($=Ne===gt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function S(T,x){let H;return T?x===null||x===ir||x===hs?H=n.DEPTH24_STENCIL8:x===ci?H=n.DEPTH32F_STENCIL8:x===ds&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ir||x===hs?H=n.DEPTH_COMPONENT24:x===ci?H=n.DEPTH_COMPONENT32F:x===ds&&(H=n.DEPTH_COMPONENT16),H}function R(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Bn&&T.minFilter!==Zn?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function b(T){const x=T.target;x.removeEventListener("dispose",b),N(x),x.isVideoTexture&&u.delete(x)}function A(T){const x=T.target;x.removeEventListener("dispose",A),M(x)}function N(T){const x=i.get(T);if(x.__webglInit===void 0)return;const H=T.source,K=p.get(H);if(K){const ne=K[x.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&y(T),Object.keys(K).length===0&&p.delete(H)}i.remove(T)}function y(T){const x=i.get(T);n.deleteTexture(x.__webglTexture);const H=T.source,K=p.get(H);delete K[x.__cacheKey],o.memory.textures--}function M(T){const x=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let ne=0;ne<x.__webglFramebuffer[K].length;ne++)n.deleteFramebuffer(x.__webglFramebuffer[K][ne]);else n.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)n.deleteFramebuffer(x.__webglFramebuffer[K]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const H=T.textures;for(let K=0,ne=H.length;K<ne;K++){const $=i.get(H[K]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(H[K])}i.remove(T)}let D=0;function B(){D=0}function G(){const T=D;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),D+=1,T}function P(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function X(T,x){const H=i.get(T);if(T.isVideoTexture&&Ze(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&H.__version!==T.version){const K=T.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(H,T,x);return}}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+x)}function k(T,x){const H=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){j(H,T,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+x)}function ie(T,x){const H=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){j(H,T,x);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+x)}function q(T,x){const H=i.get(T);if(T.version>0&&H.__version!==T.version){te(H,T,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+x)}const pe={[Oa]:n.REPEAT,[er]:n.CLAMP_TO_EDGE,[za]:n.MIRRORED_REPEAT},Se={[Bn]:n.NEAREST,[Ah]:n.NEAREST_MIPMAP_NEAREST,[Rs]:n.NEAREST_MIPMAP_LINEAR,[Zn]:n.LINEAR,[Bo]:n.LINEAR_MIPMAP_NEAREST,[tr]:n.LINEAR_MIPMAP_LINEAR},Pe={[Dh]:n.NEVER,[Oh]:n.ALWAYS,[Lh]:n.LESS,[Zu]:n.LEQUAL,[Ih]:n.EQUAL,[Fh]:n.GEQUAL,[Uh]:n.GREATER,[Nh]:n.NOTEQUAL};function He(T,x){if(x.type===ci&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Zn||x.magFilter===Bo||x.magFilter===Rs||x.magFilter===tr||x.minFilter===Zn||x.minFilter===Bo||x.minFilter===Rs||x.minFilter===tr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,pe[x.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,pe[x.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,pe[x.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,Se[x.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,Se[x.minFilter]),x.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Pe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Bn||x.minFilter!==Rs&&x.minFilter!==tr||x.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function tt(T,x){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",b));const K=x.source;let ne=p.get(K);ne===void 0&&(ne={},p.set(K,ne));const $=P(x);if($!==T.__cacheKey){ne[$]===void 0&&(ne[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ne[$].usedTimes++;const Ne=ne[T.__cacheKey];Ne!==void 0&&(ne[T.__cacheKey].usedTimes--,Ne.usedTimes===0&&y(x)),T.__cacheKey=$,T.__webglTexture=ne[$].texture}return H}function nt(T,x,H){return Math.floor(Math.floor(T/H)/x)}function at(T,x,H,K){const $=T.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,H,K,x.data);else{$.sort((ce,Me)=>ce.start-Me.start);let Ne=0;for(let ce=1;ce<$.length;ce++){const Me=$[Ne],Ge=$[ce],Ue=Me.start+Me.count,xe=nt(Ge.start,x.width,4),$e=nt(Me.start,x.width,4);Ge.start<=Ue+1&&xe===$e&&nt(Ge.start+Ge.count-1,x.width,4)===xe?Me.count=Math.max(Me.count,Ge.start+Ge.count-Me.start):(++Ne,$[Ne]=Ge)}$.length=Ne+1;const ue=n.getParameter(n.UNPACK_ROW_LENGTH),De=n.getParameter(n.UNPACK_SKIP_PIXELS),Ie=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let ce=0,Me=$.length;ce<Me;ce++){const Ge=$[ce],Ue=Math.floor(Ge.start/4),xe=Math.ceil(Ge.count/4),$e=Ue%x.width,L=Math.floor(Ue/x.width),le=xe,fe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$e),n.pixelStorei(n.UNPACK_SKIP_ROWS,L),t.texSubImage2D(n.TEXTURE_2D,0,$e,L,le,fe,H,K,x.data)}T.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,De),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function j(T,x,H){let K=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(K=n.TEXTURE_3D);const ne=tt(T,x),$=x.source;t.bindTexture(K,T.__webglTexture,n.TEXTURE0+H);const Ne=i.get($);if($.version!==Ne.__version||ne===!0){t.activeTexture(n.TEXTURE0+H);const ue=lt.getPrimaries(lt.workingColorSpace),De=x.colorSpace===bi?null:lt.getPrimaries(x.colorSpace),Ie=x.colorSpace===bi||ue===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ce=_(x.image,!1,r.maxTextureSize);ce=Wt(x,ce);const Me=s.convert(x.format,x.colorSpace),Ge=s.convert(x.type);let Ue=E(x.internalFormat,Me,Ge,x.colorSpace,x.isVideoTexture);He(K,x);let xe;const $e=x.mipmaps,L=x.isVideoTexture!==!0,le=Ne.__version===void 0||ne===!0,fe=$.dataReady,we=R(x,ce);if(x.isDepthTexture)Ue=S(x.format===ps,x.type),le&&(L?t.texStorage2D(n.TEXTURE_2D,1,Ue,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,Ue,ce.width,ce.height,0,Me,Ge,null));else if(x.isDataTexture)if($e.length>0){L&&le&&t.texStorage2D(n.TEXTURE_2D,we,Ue,$e[0].width,$e[0].height);for(let se=0,J=$e.length;se<J;se++)xe=$e[se],L?fe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,xe.width,xe.height,Me,Ge,xe.data):t.texImage2D(n.TEXTURE_2D,se,Ue,xe.width,xe.height,0,Me,Ge,xe.data);x.generateMipmaps=!1}else L?(le&&t.texStorage2D(n.TEXTURE_2D,we,Ue,ce.width,ce.height),fe&&at(x,ce,Me,Ge)):t.texImage2D(n.TEXTURE_2D,0,Ue,ce.width,ce.height,0,Me,Ge,ce.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){L&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Ue,$e[0].width,$e[0].height,ce.depth);for(let se=0,J=$e.length;se<J;se++)if(xe=$e[se],x.format!==On)if(Me!==null)if(L){if(fe)if(x.layerUpdates.size>0){const Re=Ol(xe.width,xe.height,x.format,x.type);for(const qe of x.layerUpdates){const St=xe.data.subarray(qe*Re/xe.data.BYTES_PER_ELEMENT,(qe+1)*Re/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,qe,xe.width,xe.height,1,Me,St)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,xe.width,xe.height,ce.depth,Me,xe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,Ue,xe.width,xe.height,ce.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,xe.width,xe.height,ce.depth,Me,Ge,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,Ue,xe.width,xe.height,ce.depth,0,Me,Ge,xe.data)}else{L&&le&&t.texStorage2D(n.TEXTURE_2D,we,Ue,$e[0].width,$e[0].height);for(let se=0,J=$e.length;se<J;se++)xe=$e[se],x.format!==On?Me!==null?L?fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,xe.width,xe.height,Me,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,se,Ue,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?fe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,xe.width,xe.height,Me,Ge,xe.data):t.texImage2D(n.TEXTURE_2D,se,Ue,xe.width,xe.height,0,Me,Ge,xe.data)}else if(x.isDataArrayTexture)if(L){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Ue,ce.width,ce.height,ce.depth),fe)if(x.layerUpdates.size>0){const se=Ol(ce.width,ce.height,x.format,x.type);for(const J of x.layerUpdates){const Re=ce.data.subarray(J*se/ce.data.BYTES_PER_ELEMENT,(J+1)*se/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,ce.width,ce.height,1,Me,Ge,Re)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Me,Ge,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ue,ce.width,ce.height,ce.depth,0,Me,Ge,ce.data);else if(x.isData3DTexture)L?(le&&t.texStorage3D(n.TEXTURE_3D,we,Ue,ce.width,ce.height,ce.depth),fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Me,Ge,ce.data)):t.texImage3D(n.TEXTURE_3D,0,Ue,ce.width,ce.height,ce.depth,0,Me,Ge,ce.data);else if(x.isFramebufferTexture){if(le)if(L)t.texStorage2D(n.TEXTURE_2D,we,Ue,ce.width,ce.height);else{let se=ce.width,J=ce.height;for(let Re=0;Re<we;Re++)t.texImage2D(n.TEXTURE_2D,Re,Ue,se,J,0,Me,Ge,null),se>>=1,J>>=1}}else if($e.length>0){if(L&&le){const se=Ft($e[0]);t.texStorage2D(n.TEXTURE_2D,we,Ue,se.width,se.height)}for(let se=0,J=$e.length;se<J;se++)xe=$e[se],L?fe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Me,Ge,xe):t.texImage2D(n.TEXTURE_2D,se,Ue,Me,Ge,xe);x.generateMipmaps=!1}else if(L){if(le){const se=Ft(ce);t.texStorage2D(n.TEXTURE_2D,we,Ue,se.width,se.height)}fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Ge,ce)}else t.texImage2D(n.TEXTURE_2D,0,Ue,Me,Ge,ce);m(x)&&h(K),Ne.__version=$.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function te(T,x,H){if(x.image.length!==6)return;const K=tt(T,x),ne=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+H);const $=i.get(ne);if(ne.version!==$.__version||K===!0){t.activeTexture(n.TEXTURE0+H);const Ne=lt.getPrimaries(lt.workingColorSpace),ue=x.colorSpace===bi?null:lt.getPrimaries(x.colorSpace),De=x.colorSpace===bi||Ne===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const Ie=x.isCompressedTexture||x.image[0].isCompressedTexture,ce=x.image[0]&&x.image[0].isDataTexture,Me=[];for(let J=0;J<6;J++)!Ie&&!ce?Me[J]=_(x.image[J],!0,r.maxCubemapSize):Me[J]=ce?x.image[J].image:x.image[J],Me[J]=Wt(x,Me[J]);const Ge=Me[0],Ue=s.convert(x.format,x.colorSpace),xe=s.convert(x.type),$e=E(x.internalFormat,Ue,xe,x.colorSpace),L=x.isVideoTexture!==!0,le=$.__version===void 0||K===!0,fe=ne.dataReady;let we=R(x,Ge);He(n.TEXTURE_CUBE_MAP,x);let se;if(Ie){L&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,$e,Ge.width,Ge.height);for(let J=0;J<6;J++){se=Me[J].mipmaps;for(let Re=0;Re<se.length;Re++){const qe=se[Re];x.format!==On?Ue!==null?L?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re,0,0,qe.width,qe.height,Ue,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re,$e,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re,0,0,qe.width,qe.height,Ue,xe,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re,$e,qe.width,qe.height,0,Ue,xe,qe.data)}}}else{if(se=x.mipmaps,L&&le){se.length>0&&we++;const J=Ft(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,$e,J.width,J.height)}for(let J=0;J<6;J++)if(ce){L?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Me[J].width,Me[J].height,Ue,xe,Me[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,$e,Me[J].width,Me[J].height,0,Ue,xe,Me[J].data);for(let Re=0;Re<se.length;Re++){const St=se[Re].image[J].image;L?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re+1,0,0,St.width,St.height,Ue,xe,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re+1,$e,St.width,St.height,0,Ue,xe,St.data)}}else{L?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ue,xe,Me[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,$e,Ue,xe,Me[J]);for(let Re=0;Re<se.length;Re++){const qe=se[Re];L?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re+1,0,0,Ue,xe,qe.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re+1,$e,Ue,xe,qe.image[J])}}}m(x)&&h(n.TEXTURE_CUBE_MAP),$.__version=ne.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function be(T,x,H,K,ne,$){const Ne=s.convert(H.format,H.colorSpace),ue=s.convert(H.type),De=E(H.internalFormat,Ne,ue,H.colorSpace),Ie=i.get(x),ce=i.get(H);if(ce.__renderTarget=x,!Ie.__hasExternalTextures){const Me=Math.max(1,x.width>>$),Ge=Math.max(1,x.height>>$);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,$,De,Me,Ge,x.depth,0,Ne,ue,null):t.texImage2D(ne,$,De,Me,Ge,0,Ne,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Ce(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,ne,ce.__webglTexture,0,xt(x)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,ne,ce.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(T,x,H){if(n.bindRenderbuffer(n.RENDERBUFFER,T),x.depthBuffer){const K=x.depthTexture,ne=K&&K.isDepthTexture?K.type:null,$=S(x.stencilBuffer,ne),Ne=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=xt(x);Ce(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,$,x.width,x.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,$,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,$,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ne,n.RENDERBUFFER,T)}else{const K=x.textures;for(let ne=0;ne<K.length;ne++){const $=K[ne],Ne=s.convert($.format,$.colorSpace),ue=s.convert($.type),De=E($.internalFormat,Ne,ue,$.colorSpace),Ie=xt(x);H&&Ce(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,De,x.width,x.height):Ce(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,De,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,De,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(x.depthTexture);K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),X(x.depthTexture,0);const ne=K.__webglTexture,$=xt(x);if(x.depthTexture.format===fs)Ce(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(x.depthTexture.format===ps)Ce(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Je(T){const x=i.get(T),H=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const K=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),K){const ne=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,K.removeEventListener("dispose",ne)};K.addEventListener("dispose",ne),x.__depthDisposeCallback=ne}x.__boundDepthTexture=K}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const K=T.texture.mipmaps;K&&K.length>0?Ae(x.__webglFramebuffer[0],T):Ae(x.__webglFramebuffer,T)}else if(H){x.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[K]),x.__webglDepthbuffer[K]===void 0)x.__webglDepthbuffer[K]=n.createRenderbuffer(),ke(x.__webglDepthbuffer[K],T,!1);else{const ne=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,$)}}else{const K=T.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),ke(x.__webglDepthbuffer,T,!1);else{const ne=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Vt(T,x,H){const K=i.get(T);x!==void 0&&be(K.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Je(T)}function C(T){const x=T.texture,H=i.get(T),K=i.get(x);T.addEventListener("dispose",A);const ne=T.textures,$=T.isWebGLCubeRenderTarget===!0,Ne=ne.length>1;if(Ne||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=x.version,o.memory.textures++),$){H.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(x.mipmaps&&x.mipmaps.length>0){H.__webglFramebuffer[ue]=[];for(let De=0;De<x.mipmaps.length;De++)H.__webglFramebuffer[ue][De]=n.createFramebuffer()}else H.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){H.__webglFramebuffer=[];for(let ue=0;ue<x.mipmaps.length;ue++)H.__webglFramebuffer[ue]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ne)for(let ue=0,De=ne.length;ue<De;ue++){const Ie=i.get(ne[ue]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&Ce(T)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ue=0;ue<ne.length;ue++){const De=ne[ue];H.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ue]);const Ie=s.convert(De.format,De.colorSpace),ce=s.convert(De.type),Me=E(De.internalFormat,Ie,ce,De.colorSpace,T.isXRRenderTarget===!0),Ge=xt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,Me,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,H.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(H.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),He(n.TEXTURE_CUBE_MAP,x);for(let ue=0;ue<6;ue++)if(x.mipmaps&&x.mipmaps.length>0)for(let De=0;De<x.mipmaps.length;De++)be(H.__webglFramebuffer[ue][De],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,De);else be(H.__webglFramebuffer[ue],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(x)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let ue=0,De=ne.length;ue<De;ue++){const Ie=ne[ue],ce=i.get(Ie);let Me=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Me=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,ce.__webglTexture),He(Me,Ie),be(H.__webglFramebuffer,T,Ie,n.COLOR_ATTACHMENT0+ue,Me,0),m(Ie)&&h(Me)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ue=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,K.__webglTexture),He(ue,x),x.mipmaps&&x.mipmaps.length>0)for(let De=0;De<x.mipmaps.length;De++)be(H.__webglFramebuffer[De],T,x,n.COLOR_ATTACHMENT0,ue,De);else be(H.__webglFramebuffer,T,x,n.COLOR_ATTACHMENT0,ue,0);m(x)&&h(ue),t.unbindTexture()}T.depthBuffer&&Je(T)}function re(T){const x=T.textures;for(let H=0,K=x.length;H<K;H++){const ne=x[H];if(m(ne)){const $=w(T),Ne=i.get(ne).__webglTexture;t.bindTexture($,Ne),h($),t.unbindTexture()}}}const Q=[],Y=[];function de(T){if(T.samples>0){if(Ce(T)===!1){const x=T.textures,H=T.width,K=T.height;let ne=n.COLOR_BUFFER_BIT;const $=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=i.get(T),ue=x.length>1;if(ue)for(let Ie=0;Ie<x.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);const De=T.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ie=0;Ie<x.length;Ie++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ie]);const ce=i.get(x[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,H,K,0,0,H,K,ne,n.NEAREST),c===!0&&(Q.length=0,Y.length=0,Q.push(n.COLOR_ATTACHMENT0+Ie),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Q.push($),Y.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Y)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let Ie=0;Ie<x.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ie]);const ce=i.get(x[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const x=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function xt(T){return Math.min(r.maxSamples,T.samples)}function Ce(T){const x=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ze(T){const x=o.render.frame;u.get(T)!==x&&(u.set(T,x),T.update())}function Wt(T,x){const H=T.colorSpace,K=T.format,ne=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==Br&&H!==bi&&(lt.getTransfer(H)===gt?(K!==On||ne!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),x}function Ft(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=B,this.setTexture2D=X,this.setTexture2DArray=k,this.setTexture3D=ie,this.setTextureCube=q,this.rebindTextures=Vt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ce}function g_(n,e){function t(i,r=bi){let s;const o=lt.getTransfer(r);if(i===Qn)return n.UNSIGNED_BYTE;if(i===xc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ku)return n.BYTE;if(i===Gu)return n.SHORT;if(i===ds)return n.UNSIGNED_SHORT;if(i===_c)return n.INT;if(i===ir)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===Ms)return n.HALF_FLOAT;if(i===Xu)return n.ALPHA;if(i===qu)return n.RGB;if(i===On)return n.RGBA;if(i===fs)return n.DEPTH_COMPONENT;if(i===ps)return n.DEPTH_STENCIL;if(i===Yu)return n.RED;if(i===Mc)return n.RED_INTEGER;if(i===$u)return n.RG;if(i===yc)return n.RG_INTEGER;if(i===Sc)return n.RGBA_INTEGER;if(i===eo||i===to||i===no||i===io)if(o===gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===eo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===eo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===to)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===no)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===io)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ba||i===Ha||i===ka||i===Ga)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ba)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ha)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ka)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ga)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Va||i===Wa||i===Xa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Va||i===Wa)return o===gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Xa)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===qa||i===Ya||i===$a||i===Ka||i===Za||i===ja||i===Ja||i===Qa||i===ec||i===tc||i===nc||i===ic||i===rc||i===sc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===qa)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ya)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$a)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ka)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Za)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ja)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ja)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qa)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ec)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ic)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oc||i===ac||i===cc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===oc)return o===gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ac)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lc||i===uc||i===dc||i===hc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===lc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===uc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const __=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x_=`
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

}`;class v_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new ad(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ii({vertexShader:__,fragmentShader:x_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ae(new Ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class M_ extends Vr{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,p=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new v_,h={},w=t.getContextAttributes();let E=null,S=null;const R=[],b=[],A=new ot;let N=null;const y=new Cn;y.viewport=new Nt;const M=new Cn;M.viewport=new Nt;const D=[y,M],B=new Bf;let G=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let te=R[j];return te===void 0&&(te=new oa,R[j]=te),te.getTargetRaySpace()},this.getControllerGrip=function(j){let te=R[j];return te===void 0&&(te=new oa,R[j]=te),te.getGripSpace()},this.getHand=function(j){let te=R[j];return te===void 0&&(te=new oa,R[j]=te),te.getHandSpace()};function X(j){const te=b.indexOf(j.inputSource);if(te===-1)return;const be=R[te];be!==void 0&&(be.update(j.inputSource,j.frame,l||o),be.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",ie);for(let j=0;j<R.length;j++){const te=b[j];te!==null&&(b[j]=null,R[j].disconnect(te))}G=null,P=null,m.reset();for(const j in h)delete h[j];e.setRenderTarget(E),f=null,p=null,d=null,r=null,S=null,at.stop(),i.isPresenting=!1,e.setPixelRatio(N),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",k),r.addEventListener("inputsourceschange",ie),w.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,ke=null,Ae=null;w.depth&&(Ae=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=w.stencil?ps:fs,ke=w.stencil?hs:ir);const Je={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:s};d=this.getBinding(),p=d.createProjectionLayer(Je),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new rr(p.textureWidth,p.textureHeight,{format:On,type:Qn,depthTexture:new od(p.textureWidth,p.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const be={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,be),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new rr(f.framebufferWidth,f.framebufferHeight,{format:On,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),at.setContext(r),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(j){for(let te=0;te<j.removed.length;te++){const be=j.removed[te],ke=b.indexOf(be);ke>=0&&(b[ke]=null,R[ke].disconnect(be))}for(let te=0;te<j.added.length;te++){const be=j.added[te];let ke=b.indexOf(be);if(ke===-1){for(let Je=0;Je<R.length;Je++)if(Je>=b.length){b.push(be),ke=Je;break}else if(b[Je]===null){b[Je]=be,ke=Je;break}if(ke===-1)break}const Ae=R[ke];Ae&&Ae.connect(be)}}const q=new I,pe=new I;function Se(j,te,be){q.setFromMatrixPosition(te.matrixWorld),pe.setFromMatrixPosition(be.matrixWorld);const ke=q.distanceTo(pe),Ae=te.projectionMatrix.elements,Je=be.projectionMatrix.elements,Vt=Ae[14]/(Ae[10]-1),C=Ae[14]/(Ae[10]+1),re=(Ae[9]+1)/Ae[5],Q=(Ae[9]-1)/Ae[5],Y=(Ae[8]-1)/Ae[0],de=(Je[8]+1)/Je[0],xt=Vt*Y,Ce=Vt*de,Ze=ke/(-Y+de),Wt=Ze*-Y;if(te.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Wt),j.translateZ(Ze),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ae[10]===-1)j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Ft=Vt+Ze,T=C+Ze,x=xt-Wt,H=Ce+(ke-Wt),K=re*C/T*Ft,ne=Q*C/T*Ft;j.projectionMatrix.makePerspective(x,H,K,ne,Ft,T),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Pe(j,te){te===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(te.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let te=j.near,be=j.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(be=m.depthFar)),B.near=M.near=y.near=te,B.far=M.far=y.far=be,(G!==B.near||P!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),G=B.near,P=B.far),B.layers.mask=j.layers.mask|6,y.layers.mask=B.layers.mask&3,M.layers.mask=B.layers.mask&5;const ke=j.parent,Ae=B.cameras;Pe(B,ke);for(let Je=0;Je<Ae.length;Je++)Pe(Ae[Je],ke);Ae.length===2?Se(B,y,M):B.projectionMatrix.copy(y.projectionMatrix),He(j,B,ke)};function He(j,te,be){be===null?j.matrix.copy(te.matrixWorld):(j.matrix.copy(be.matrixWorld),j.matrix.invert(),j.matrix.multiply(te.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ms*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(j){c=j,p!==null&&(p.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(j){return h[j]};let tt=null;function nt(j,te){if(u=te.getViewerPose(l||o),g=te,u!==null){const be=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let ke=!1;be.length!==B.cameras.length&&(B.cameras.length=0,ke=!0);for(let C=0;C<be.length;C++){const re=be[C];let Q=null;if(f!==null)Q=f.getViewport(re);else{const de=d.getViewSubImage(p,re);Q=de.viewport,C===0&&(e.setRenderTargetTextures(S,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(S))}let Y=D[C];Y===void 0&&(Y=new Cn,Y.layers.enable(C),Y.viewport=new Nt,D[C]=Y),Y.matrix.fromArray(re.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(re.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(Q.x,Q.y,Q.width,Q.height),C===0&&(B.matrix.copy(Y.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ke===!0&&B.cameras.push(Y)}const Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){d=i.getBinding();const C=d.getDepthInformation(be[0]);C&&C.isValid&&C.texture&&m.init(C,r.renderState)}if(Ae&&Ae.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let C=0;C<be.length;C++){const re=be[C].camera;if(re){let Q=h[re];Q||(Q=new ad,h[re]=Q);const Y=d.getCameraImage(re);Q.sourceTexture=Y}}}}for(let be=0;be<R.length;be++){const ke=b[be],Ae=R[be];ke!==null&&Ae!==void 0&&Ae.update(ke,te,l||o)}tt&&tt(j,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}const at=new ud;at.setAnimationLoop(nt),this.setAnimationLoop=function(j){tt=j},this.dispose=function(){}}}const qi=new wn,y_=new Dt;function S_(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,nd(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,w,E,S){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),d(m,h)):h.isMeshPhongMaterial?(s(m,h),u(m,h)):h.isMeshStandardMaterial?(s(m,h),p(m,h),h.isMeshPhysicalMaterial&&f(m,h,S)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),_(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?c(m,h,w,E):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===_n&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===_n&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const w=e.get(h),E=w.envMap,S=w.envMapRotation;E&&(m.envMap.value=E,qi.copy(S),qi.x*=-1,qi.y*=-1,qi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),m.envMapRotation.value.setFromMatrix4(y_.makeRotationFromEuler(qi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,w,E){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*w,m.scale.value=E*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function p(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function f(m,h,w){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===_n&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){const w=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function E_(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,E){const S=E.program;i.uniformBlockBinding(w,S)}function l(w,E){let S=r[w.id];S===void 0&&(g(w),S=u(w),r[w.id]=S,w.addEventListener("dispose",m));const R=E.program;i.updateUBOMapping(w,R);const b=e.render.frame;s[w.id]!==b&&(p(w),s[w.id]=b)}function u(w){const E=d();w.__bindingPointIndex=E;const S=n.createBuffer(),R=w.__size,b=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,R,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,S),S}function d(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){const E=r[w.id],S=w.uniforms,R=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let b=0,A=S.length;b<A;b++){const N=Array.isArray(S[b])?S[b]:[S[b]];for(let y=0,M=N.length;y<M;y++){const D=N[y];if(f(D,b,y,R)===!0){const B=D.__offset,G=Array.isArray(D.value)?D.value:[D.value];let P=0;for(let X=0;X<G.length;X++){const k=G[X],ie=_(k);typeof k=="number"||typeof k=="boolean"?(D.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,B+P,D.__data)):k.isMatrix3?(D.__data[0]=k.elements[0],D.__data[1]=k.elements[1],D.__data[2]=k.elements[2],D.__data[3]=0,D.__data[4]=k.elements[3],D.__data[5]=k.elements[4],D.__data[6]=k.elements[5],D.__data[7]=0,D.__data[8]=k.elements[6],D.__data[9]=k.elements[7],D.__data[10]=k.elements[8],D.__data[11]=0):(k.toArray(D.__data,P),P+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,E,S,R){const b=w.value,A=E+"_"+S;if(R[A]===void 0)return typeof b=="number"||typeof b=="boolean"?R[A]=b:R[A]=b.clone(),!0;{const N=R[A];if(typeof b=="number"||typeof b=="boolean"){if(N!==b)return R[A]=b,!0}else if(N.equals(b)===!1)return N.copy(b),!0}return!1}function g(w){const E=w.uniforms;let S=0;const R=16;for(let A=0,N=E.length;A<N;A++){const y=Array.isArray(E[A])?E[A]:[E[A]];for(let M=0,D=y.length;M<D;M++){const B=y[M],G=Array.isArray(B.value)?B.value:[B.value];for(let P=0,X=G.length;P<X;P++){const k=G[P],ie=_(k),q=S%R,pe=q%ie.boundary,Se=q+pe;S+=pe,Se!==0&&R-Se<ie.storage&&(S+=R-Se),B.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=S,S+=ie.storage}}}const b=S%R;return b>0&&(S+=R-b),w.__size=S,w.__cache={},this}function _(w){const E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=48,E.storage=48):w.isMatrix4?(E.boundary=64,E.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),E}function m(w){const E=w.target;E.removeEventListener("dispose",m);const S=o.indexOf(E.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function h(){for(const w in r)n.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:c,update:l,dispose:h}}class b_{constructor(e={}){const{canvas:t=ef(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,h=null;const w=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let R=!1;this._outputColorSpace=mn;let b=0,A=0,N=null,y=-1,M=null;const D=new Nt,B=new Nt;let G=null;const P=new it(0);let X=0,k=t.width,ie=t.height,q=1,pe=null,Se=null;const Pe=new Nt(0,0,k,ie),He=new Nt(0,0,k,ie);let tt=!1;const nt=new Ac;let at=!1,j=!1;const te=new Dt,be=new I,ke=new Nt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Je=!1;function Vt(){return N===null?q:1}let C=i;function re(v,F){return t.getContext(v,F)}try{const v={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${gc}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",se,!1),C===null){const F="webgl2";if(C=re(F,v),C===null)throw re(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Q,Y,de,xt,Ce,Ze,Wt,Ft,T,x,H,K,ne,$,Ne,ue,De,Ie,ce,Me,Ge,Ue,xe,$e;function L(){Q=new Um(C),Q.init(),Ue=new g_(C,Q),Y=new Am(C,Q,e,Ue),de=new p_(C,Q),Y.reversedDepthBuffer&&p&&de.buffers.depth.setReversed(!0),xt=new Om(C),Ce=new t_,Ze=new m_(C,Q,de,Ce,Y,Ue,xt),Wt=new Cm(S),Ft=new Im(S),T=new Vf(C),xe=new wm(C,T),x=new Nm(C,T,xt,xe),H=new Bm(C,x,T,xt),ce=new zm(C,Y,Ze),ue=new Rm(Ce),K=new e_(S,Wt,Ft,Q,Y,xe,ue),ne=new S_(S,Ce),$=new i_,Ne=new l_(Q),Ie=new bm(S,Wt,Ft,de,H,f,c),De=new h_(S,H,Y),$e=new E_(C,xt,Y,de),Me=new Tm(C,Q,xt),Ge=new Fm(C,Q,xt),xt.programs=K.programs,S.capabilities=Y,S.extensions=Q,S.properties=Ce,S.renderLists=$,S.shadowMap=De,S.state=de,S.info=xt}L();const le=new M_(S,C);this.xr=le,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const v=Q.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=Q.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(v){v!==void 0&&(q=v,this.setSize(k,ie,!1))},this.getSize=function(v){return v.set(k,ie)},this.setSize=function(v,F,V=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=v,ie=F,t.width=Math.floor(v*q),t.height=Math.floor(F*q),V===!0&&(t.style.width=v+"px",t.style.height=F+"px"),this.setViewport(0,0,v,F)},this.getDrawingBufferSize=function(v){return v.set(k*q,ie*q).floor()},this.setDrawingBufferSize=function(v,F,V){k=v,ie=F,q=V,t.width=Math.floor(v*V),t.height=Math.floor(F*V),this.setViewport(0,0,v,F)},this.getCurrentViewport=function(v){return v.copy(D)},this.getViewport=function(v){return v.copy(Pe)},this.setViewport=function(v,F,V,W){v.isVector4?Pe.set(v.x,v.y,v.z,v.w):Pe.set(v,F,V,W),de.viewport(D.copy(Pe).multiplyScalar(q).round())},this.getScissor=function(v){return v.copy(He)},this.setScissor=function(v,F,V,W){v.isVector4?He.set(v.x,v.y,v.z,v.w):He.set(v,F,V,W),de.scissor(B.copy(He).multiplyScalar(q).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(v){de.setScissorTest(tt=v)},this.setOpaqueSort=function(v){pe=v},this.setTransparentSort=function(v){Se=v},this.getClearColor=function(v){return v.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(v=!0,F=!0,V=!0){let W=0;if(v){let z=!1;if(N!==null){const oe=N.texture.format;z=oe===Sc||oe===yc||oe===Mc}if(z){const oe=N.texture.type,ve=oe===Qn||oe===ir||oe===ds||oe===hs||oe===xc||oe===vc,Te=Ie.getClearColor(),Ee=Ie.getClearAlpha(),Be=Te.r,Ve=Te.g,Fe=Te.b;ve?(g[0]=Be,g[1]=Ve,g[2]=Fe,g[3]=Ee,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Be,_[1]=Ve,_[2]=Fe,_[3]=Ee,C.clearBufferiv(C.COLOR,0,_))}else W|=C.COLOR_BUFFER_BIT}F&&(W|=C.DEPTH_BUFFER_BIT),V&&(W|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Ie.dispose(),$.dispose(),Ne.dispose(),Ce.dispose(),Wt.dispose(),Ft.dispose(),H.dispose(),xe.dispose(),$e.dispose(),K.dispose(),le.dispose(),le.removeEventListener("sessionstart",Wn),le.removeEventListener("sessionend",Jc),Bi.stop()};function fe(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const v=xt.autoReset,F=De.enabled,V=De.autoUpdate,W=De.needsUpdate,z=De.type;L(),xt.autoReset=v,De.enabled=F,De.autoUpdate=V,De.needsUpdate=W,De.type=z}function se(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function J(v){const F=v.target;F.removeEventListener("dispose",J),Re(F)}function Re(v){qe(v),Ce.remove(v)}function qe(v){const F=Ce.get(v).programs;F!==void 0&&(F.forEach(function(V){K.releaseProgram(V)}),v.isShaderMaterial&&K.releaseShaderCache(v))}this.renderBufferDirect=function(v,F,V,W,z,oe){F===null&&(F=Ae);const ve=z.isMesh&&z.matrixWorld.determinant()<0,Te=qd(v,F,V,W,z);de.setMaterial(W,ve);let Ee=V.index,Be=1;if(W.wireframe===!0){if(Ee=x.getWireframeAttribute(V),Ee===void 0)return;Be=2}const Ve=V.drawRange,Fe=V.attributes.position;let Qe=Ve.start*Be,mt=(Ve.start+Ve.count)*Be;oe!==null&&(Qe=Math.max(Qe,oe.start*Be),mt=Math.min(mt,(oe.start+oe.count)*Be)),Ee!==null?(Qe=Math.max(Qe,0),mt=Math.min(mt,Ee.count)):Fe!=null&&(Qe=Math.max(Qe,0),mt=Math.min(mt,Fe.count));const Ut=mt-Qe;if(Ut<0||Ut===1/0)return;xe.setup(z,W,Te,V,Ee);let wt,vt=Me;if(Ee!==null&&(wt=T.get(Ee),vt=Ge,vt.setIndex(wt)),z.isMesh)W.wireframe===!0?(de.setLineWidth(W.wireframeLinewidth*Vt()),vt.setMode(C.LINES)):vt.setMode(C.TRIANGLES);else if(z.isLine){let Oe=W.linewidth;Oe===void 0&&(Oe=1),de.setLineWidth(Oe*Vt()),z.isLineSegments?vt.setMode(C.LINES):z.isLineLoop?vt.setMode(C.LINE_LOOP):vt.setMode(C.LINE_STRIP)}else z.isPoints?vt.setMode(C.POINTS):z.isSprite&&vt.setMode(C.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)gs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))vt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Oe=z._multiDrawStarts,Ct=z._multiDrawCounts,ct=z._multiDrawCount,xn=Ee?T.get(Ee).bytesPerElement:1,ur=Ce.get(W).currentProgram.getUniforms();for(let vn=0;vn<ct;vn++)ur.setValue(C,"_gl_DrawID",vn),vt.render(Oe[vn]/xn,Ct[vn])}else if(z.isInstancedMesh)vt.renderInstances(Qe,Ut,z.count);else if(V.isInstancedBufferGeometry){const Oe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ct=Math.min(V.instanceCount,Oe);vt.renderInstances(Qe,Ut,Ct)}else vt.render(Qe,Ut)};function St(v,F,V){v.transparent===!0&&v.side===rn&&v.forceSinglePass===!1?(v.side=_n,v.needsUpdate=!0,As(v,F,V),v.side=Li,v.needsUpdate=!0,As(v,F,V),v.side=rn):As(v,F,V)}this.compile=function(v,F,V=null){V===null&&(V=v),h=Ne.get(V),h.init(F),E.push(h),V.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),v!==V&&v.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),h.setupLights();const W=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const oe=z.material;if(oe)if(Array.isArray(oe))for(let ve=0;ve<oe.length;ve++){const Te=oe[ve];St(Te,V,z),W.add(Te)}else St(oe,V,z),W.add(oe)}),h=E.pop(),W},this.compileAsync=function(v,F,V=null){const W=this.compile(v,F,V);return new Promise(z=>{function oe(){if(W.forEach(function(ve){Ce.get(ve).currentProgram.isReady()&&W.delete(ve)}),W.size===0){z(v);return}setTimeout(oe,10)}Q.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let ht=null;function ti(v){ht&&ht(v)}function Wn(){Bi.stop()}function Jc(){Bi.start()}const Bi=new ud;Bi.setAnimationLoop(ti),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(v){ht=v,le.setAnimationLoop(v),v===null?Bi.stop():Bi.start()},le.addEventListener("sessionstart",Wn),le.addEventListener("sessionend",Jc),this.render=function(v,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(F),F=le.getCamera()),v.isScene===!0&&v.onBeforeRender(S,v,F,N),h=Ne.get(v,E.length),h.init(F),E.push(h),te.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),nt.setFromProjectionMatrix(te,jn,F.reversedDepth),j=this.localClippingEnabled,at=ue.init(this.clippingPlanes,j),m=$.get(v,w.length),m.init(),w.push(m),le.enabled===!0&&le.isPresenting===!0){const oe=S.xr.getDepthSensingMesh();oe!==null&&Oo(oe,F,-1/0,S.sortObjects)}Oo(v,F,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(pe,Se),Je=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Je&&Ie.addToRenderList(m,v),this.info.render.frame++,at===!0&&ue.beginShadows();const V=h.state.shadowsArray;De.render(V,v,F),at===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,z=m.transmissive;if(h.setupLights(),F.isArrayCamera){const oe=F.cameras;if(z.length>0)for(let ve=0,Te=oe.length;ve<Te;ve++){const Ee=oe[ve];el(W,z,v,Ee)}Je&&Ie.render(v);for(let ve=0,Te=oe.length;ve<Te;ve++){const Ee=oe[ve];Qc(m,v,Ee,Ee.viewport)}}else z.length>0&&el(W,z,v,F),Je&&Ie.render(v),Qc(m,v,F);N!==null&&A===0&&(Ze.updateMultisampleRenderTarget(N),Ze.updateRenderTargetMipmap(N)),v.isScene===!0&&v.onAfterRender(S,v,F),xe.resetDefaultState(),y=-1,M=null,E.pop(),E.length>0?(h=E[E.length-1],at===!0&&ue.setGlobalState(S.clippingPlanes,h.state.camera)):h=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Oo(v,F,V,W){if(v.visible===!1)return;if(v.layers.test(F.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(F);else if(v.isLight)h.pushLight(v),v.castShadow&&h.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||nt.intersectsSprite(v)){W&&ke.setFromMatrixPosition(v.matrixWorld).applyMatrix4(te);const ve=H.update(v),Te=v.material;Te.visible&&m.push(v,ve,Te,V,ke.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||nt.intersectsObject(v))){const ve=H.update(v),Te=v.material;if(W&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),ke.copy(v.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),ke.copy(ve.boundingSphere.center)),ke.applyMatrix4(v.matrixWorld).applyMatrix4(te)),Array.isArray(Te)){const Ee=ve.groups;for(let Be=0,Ve=Ee.length;Be<Ve;Be++){const Fe=Ee[Be],Qe=Te[Fe.materialIndex];Qe&&Qe.visible&&m.push(v,ve,Qe,V,ke.z,Fe)}}else Te.visible&&m.push(v,ve,Te,V,ke.z,null)}}const oe=v.children;for(let ve=0,Te=oe.length;ve<Te;ve++)Oo(oe[ve],F,V,W)}function Qc(v,F,V,W){const z=v.opaque,oe=v.transmissive,ve=v.transparent;h.setupLightsView(V),at===!0&&ue.setGlobalState(S.clippingPlanes,V),W&&de.viewport(D.copy(W)),z.length>0&&Ts(z,F,V),oe.length>0&&Ts(oe,F,V),ve.length>0&&Ts(ve,F,V),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function el(v,F,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[W.id]===void 0&&(h.state.transmissionRenderTarget[W.id]=new rr(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Ms:Qn,minFilter:tr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));const oe=h.state.transmissionRenderTarget[W.id],ve=W.viewport||D;oe.setSize(ve.z*S.transmissionResolutionScale,ve.w*S.transmissionResolutionScale);const Te=S.getRenderTarget(),Ee=S.getActiveCubeFace(),Be=S.getActiveMipmapLevel();S.setRenderTarget(oe),S.getClearColor(P),X=S.getClearAlpha(),X<1&&S.setClearColor(16777215,.5),S.clear(),Je&&Ie.render(V);const Ve=S.toneMapping;S.toneMapping=Ai;const Fe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),h.setupLightsView(W),at===!0&&ue.setGlobalState(S.clippingPlanes,W),Ts(v,V,W),Ze.updateMultisampleRenderTarget(oe),Ze.updateRenderTargetMipmap(oe),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let mt=0,Ut=F.length;mt<Ut;mt++){const wt=F[mt],vt=wt.object,Oe=wt.geometry,Ct=wt.material,ct=wt.group;if(Ct.side===rn&&vt.layers.test(W.layers)){const xn=Ct.side;Ct.side=_n,Ct.needsUpdate=!0,tl(vt,V,W,Oe,Ct,ct),Ct.side=xn,Ct.needsUpdate=!0,Qe=!0}}Qe===!0&&(Ze.updateMultisampleRenderTarget(oe),Ze.updateRenderTargetMipmap(oe))}S.setRenderTarget(Te,Ee,Be),S.setClearColor(P,X),Fe!==void 0&&(W.viewport=Fe),S.toneMapping=Ve}function Ts(v,F,V){const W=F.isScene===!0?F.overrideMaterial:null;for(let z=0,oe=v.length;z<oe;z++){const ve=v[z],Te=ve.object,Ee=ve.geometry,Be=ve.group;let Ve=ve.material;Ve.allowOverride===!0&&W!==null&&(Ve=W),Te.layers.test(V.layers)&&tl(Te,F,V,Ee,Ve,Be)}}function tl(v,F,V,W,z,oe){v.onBeforeRender(S,F,V,W,z,oe),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(S,F,V,W,v,oe),z.transparent===!0&&z.side===rn&&z.forceSinglePass===!1?(z.side=_n,z.needsUpdate=!0,S.renderBufferDirect(V,F,W,z,v,oe),z.side=Li,z.needsUpdate=!0,S.renderBufferDirect(V,F,W,z,v,oe),z.side=rn):S.renderBufferDirect(V,F,W,z,v,oe),v.onAfterRender(S,F,V,W,z,oe)}function As(v,F,V){F.isScene!==!0&&(F=Ae);const W=Ce.get(v),z=h.state.lights,oe=h.state.shadowsArray,ve=z.state.version,Te=K.getParameters(v,z.state,oe,F,V),Ee=K.getProgramCacheKey(Te);let Be=W.programs;W.environment=v.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(v.isMeshStandardMaterial?Ft:Wt).get(v.envMap||W.environment),W.envMapRotation=W.environment!==null&&v.envMap===null?F.environmentRotation:v.envMapRotation,Be===void 0&&(v.addEventListener("dispose",J),Be=new Map,W.programs=Be);let Ve=Be.get(Ee);if(Ve!==void 0){if(W.currentProgram===Ve&&W.lightsStateVersion===ve)return il(v,Te),Ve}else Te.uniforms=K.getUniforms(v),v.onBeforeCompile(Te,S),Ve=K.acquireProgram(Te,Ee),Be.set(Ee,Ve),W.uniforms=Te.uniforms;const Fe=W.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Fe.clippingPlanes=ue.uniform),il(v,Te),W.needsLights=$d(v),W.lightsStateVersion=ve,W.needsLights&&(Fe.ambientLightColor.value=z.state.ambient,Fe.lightProbe.value=z.state.probe,Fe.directionalLights.value=z.state.directional,Fe.directionalLightShadows.value=z.state.directionalShadow,Fe.spotLights.value=z.state.spot,Fe.spotLightShadows.value=z.state.spotShadow,Fe.rectAreaLights.value=z.state.rectArea,Fe.ltc_1.value=z.state.rectAreaLTC1,Fe.ltc_2.value=z.state.rectAreaLTC2,Fe.pointLights.value=z.state.point,Fe.pointLightShadows.value=z.state.pointShadow,Fe.hemisphereLights.value=z.state.hemi,Fe.directionalShadowMap.value=z.state.directionalShadowMap,Fe.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Fe.spotShadowMap.value=z.state.spotShadowMap,Fe.spotLightMatrix.value=z.state.spotLightMatrix,Fe.spotLightMap.value=z.state.spotLightMap,Fe.pointShadowMap.value=z.state.pointShadowMap,Fe.pointShadowMatrix.value=z.state.pointShadowMatrix),W.currentProgram=Ve,W.uniformsList=null,Ve}function nl(v){if(v.uniformsList===null){const F=v.currentProgram.getUniforms();v.uniformsList=ro.seqWithValue(F.seq,v.uniforms)}return v.uniformsList}function il(v,F){const V=Ce.get(v);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function qd(v,F,V,W,z){F.isScene!==!0&&(F=Ae),Ze.resetTextureUnits();const oe=F.fog,ve=W.isMeshStandardMaterial?F.environment:null,Te=N===null?S.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Br,Ee=(W.isMeshStandardMaterial?Ft:Wt).get(W.envMap||ve),Be=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ve=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Fe=!!V.morphAttributes.position,Qe=!!V.morphAttributes.normal,mt=!!V.morphAttributes.color;let Ut=Ai;W.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ut=S.toneMapping);const wt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,vt=wt!==void 0?wt.length:0,Oe=Ce.get(W),Ct=h.state.lights;if(at===!0&&(j===!0||v!==M)){const on=v===M&&W.id===y;ue.setState(W,v,on)}let ct=!1;W.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Ct.state.version||Oe.outputColorSpace!==Te||z.isBatchedMesh&&Oe.batching===!1||!z.isBatchedMesh&&Oe.batching===!0||z.isBatchedMesh&&Oe.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Oe.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Oe.instancing===!1||!z.isInstancedMesh&&Oe.instancing===!0||z.isSkinnedMesh&&Oe.skinning===!1||!z.isSkinnedMesh&&Oe.skinning===!0||z.isInstancedMesh&&Oe.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Oe.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Oe.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Oe.instancingMorph===!1&&z.morphTexture!==null||Oe.envMap!==Ee||W.fog===!0&&Oe.fog!==oe||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ue.numPlanes||Oe.numIntersection!==ue.numIntersection)||Oe.vertexAlphas!==Be||Oe.vertexTangents!==Ve||Oe.morphTargets!==Fe||Oe.morphNormals!==Qe||Oe.morphColors!==mt||Oe.toneMapping!==Ut||Oe.morphTargetsCount!==vt)&&(ct=!0):(ct=!0,Oe.__version=W.version);let xn=Oe.currentProgram;ct===!0&&(xn=As(W,F,z));let ur=!1,vn=!1,jr=!1;const Pt=xn.getUniforms(),Tn=Oe.uniforms;if(de.useProgram(xn.program)&&(ur=!0,vn=!0,jr=!0),W.id!==y&&(y=W.id,vn=!0),ur||M!==v){de.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Pt.setValue(C,"projectionMatrix",v.projectionMatrix),Pt.setValue(C,"viewMatrix",v.matrixWorldInverse);const fn=Pt.map.cameraPosition;fn!==void 0&&fn.setValue(C,be.setFromMatrixPosition(v.matrixWorld)),Y.logarithmicDepthBuffer&&Pt.setValue(C,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Pt.setValue(C,"isOrthographic",v.isOrthographicCamera===!0),M!==v&&(M=v,vn=!0,jr=!0)}if(z.isSkinnedMesh){Pt.setOptional(C,z,"bindMatrix"),Pt.setOptional(C,z,"bindMatrixInverse");const on=z.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Pt.setValue(C,"boneTexture",on.boneTexture,Ze))}z.isBatchedMesh&&(Pt.setOptional(C,z,"batchingTexture"),Pt.setValue(C,"batchingTexture",z._matricesTexture,Ze),Pt.setOptional(C,z,"batchingIdTexture"),Pt.setValue(C,"batchingIdTexture",z._indirectTexture,Ze),Pt.setOptional(C,z,"batchingColorTexture"),z._colorsTexture!==null&&Pt.setValue(C,"batchingColorTexture",z._colorsTexture,Ze));const An=V.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&ce.update(z,V,xn),(vn||Oe.receiveShadow!==z.receiveShadow)&&(Oe.receiveShadow=z.receiveShadow,Pt.setValue(C,"receiveShadow",z.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Tn.envMap.value=Ee,Tn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(Tn.envMapIntensity.value=F.environmentIntensity),vn&&(Pt.setValue(C,"toneMappingExposure",S.toneMappingExposure),Oe.needsLights&&Yd(Tn,jr),oe&&W.fog===!0&&ne.refreshFogUniforms(Tn,oe),ne.refreshMaterialUniforms(Tn,W,q,ie,h.state.transmissionRenderTarget[v.id]),ro.upload(C,nl(Oe),Tn,Ze)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ro.upload(C,nl(Oe),Tn,Ze),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Pt.setValue(C,"center",z.center),Pt.setValue(C,"modelViewMatrix",z.modelViewMatrix),Pt.setValue(C,"normalMatrix",z.normalMatrix),Pt.setValue(C,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const on=W.uniformsGroups;for(let fn=0,zo=on.length;fn<zo;fn++){const Hi=on[fn];$e.update(Hi,xn),$e.bind(Hi,xn)}}return xn}function Yd(v,F){v.ambientLightColor.needsUpdate=F,v.lightProbe.needsUpdate=F,v.directionalLights.needsUpdate=F,v.directionalLightShadows.needsUpdate=F,v.pointLights.needsUpdate=F,v.pointLightShadows.needsUpdate=F,v.spotLights.needsUpdate=F,v.spotLightShadows.needsUpdate=F,v.rectAreaLights.needsUpdate=F,v.hemisphereLights.needsUpdate=F}function $d(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(v,F,V){const W=Ce.get(v);W.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ce.get(v.texture).__webglTexture=F,Ce.get(v.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:V,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,F){const V=Ce.get(v);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0};const Kd=C.createFramebuffer();this.setRenderTarget=function(v,F=0,V=0){N=v,b=F,A=V;let W=!0,z=null,oe=!1,ve=!1;if(v){const Ee=Ce.get(v);if(Ee.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(C.FRAMEBUFFER,null),W=!1;else if(Ee.__webglFramebuffer===void 0)Ze.setupRenderTarget(v);else if(Ee.__hasExternalTextures)Ze.rebindTextures(v,Ce.get(v.texture).__webglTexture,Ce.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const Fe=v.depthTexture;if(Ee.__boundDepthTexture!==Fe){if(Fe!==null&&Ce.has(Fe)&&(v.width!==Fe.image.width||v.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(v)}}const Be=v.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(ve=!0);const Ve=Ce.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ve[F])?z=Ve[F][V]:z=Ve[F],oe=!0):v.samples>0&&Ze.useMultisampledRTT(v)===!1?z=Ce.get(v).__webglMultisampledFramebuffer:Array.isArray(Ve)?z=Ve[V]:z=Ve,D.copy(v.viewport),B.copy(v.scissor),G=v.scissorTest}else D.copy(Pe).multiplyScalar(q).floor(),B.copy(He).multiplyScalar(q).floor(),G=tt;if(V!==0&&(z=Kd),de.bindFramebuffer(C.FRAMEBUFFER,z)&&W&&de.drawBuffers(v,z),de.viewport(D),de.scissor(B),de.setScissorTest(G),oe){const Ee=Ce.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ee.__webglTexture,V)}else if(ve){const Ee=F;for(let Be=0;Be<v.textures.length;Be++){const Ve=Ce.get(v.textures[Be]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Be,Ve.__webglTexture,V,Ee)}}else if(v!==null&&V!==0){const Ee=Ce.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ee.__webglTexture,V)}y=-1},this.readRenderTargetPixels=function(v,F,V,W,z,oe,ve,Te=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ce.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0&&(Ee=Ee[ve]),Ee){de.bindFramebuffer(C.FRAMEBUFFER,Ee);try{const Be=v.textures[Te],Ve=Be.format,Fe=Be.type;if(!Y.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=v.width-W&&V>=0&&V<=v.height-z&&(v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Te),C.readPixels(F,V,W,z,Ue.convert(Ve),Ue.convert(Fe),oe))}finally{const Be=N!==null?Ce.get(N).__webglFramebuffer:null;de.bindFramebuffer(C.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(v,F,V,W,z,oe,ve,Te=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ce.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0&&(Ee=Ee[ve]),Ee)if(F>=0&&F<=v.width-W&&V>=0&&V<=v.height-z){de.bindFramebuffer(C.FRAMEBUFFER,Ee);const Be=v.textures[Te],Ve=Be.format,Fe=Be.type;if(!Y.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Qe),C.bufferData(C.PIXEL_PACK_BUFFER,oe.byteLength,C.STREAM_READ),v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Te),C.readPixels(F,V,W,z,Ue.convert(Ve),Ue.convert(Fe),0);const mt=N!==null?Ce.get(N).__webglFramebuffer:null;de.bindFramebuffer(C.FRAMEBUFFER,mt);const Ut=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await tf(C,Ut,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Qe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,oe),C.deleteBuffer(Qe),C.deleteSync(Ut),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,F=null,V=0){const W=Math.pow(2,-V),z=Math.floor(v.image.width*W),oe=Math.floor(v.image.height*W),ve=F!==null?F.x:0,Te=F!==null?F.y:0;Ze.setTexture2D(v,0),C.copyTexSubImage2D(C.TEXTURE_2D,V,0,0,ve,Te,z,oe),de.unbindTexture()};const Zd=C.createFramebuffer(),jd=C.createFramebuffer();this.copyTextureToTexture=function(v,F,V=null,W=null,z=0,oe=null){oe===null&&(z!==0?(gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=z,z=0):oe=0);let ve,Te,Ee,Be,Ve,Fe,Qe,mt,Ut;const wt=v.isCompressedTexture?v.mipmaps[oe]:v.image;if(V!==null)ve=V.max.x-V.min.x,Te=V.max.y-V.min.y,Ee=V.isBox3?V.max.z-V.min.z:1,Be=V.min.x,Ve=V.min.y,Fe=V.isBox3?V.min.z:0;else{const An=Math.pow(2,-z);ve=Math.floor(wt.width*An),Te=Math.floor(wt.height*An),v.isDataArrayTexture?Ee=wt.depth:v.isData3DTexture?Ee=Math.floor(wt.depth*An):Ee=1,Be=0,Ve=0,Fe=0}W!==null?(Qe=W.x,mt=W.y,Ut=W.z):(Qe=0,mt=0,Ut=0);const vt=Ue.convert(F.format),Oe=Ue.convert(F.type);let Ct;F.isData3DTexture?(Ze.setTexture3D(F,0),Ct=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ze.setTexture2DArray(F,0),Ct=C.TEXTURE_2D_ARRAY):(Ze.setTexture2D(F,0),Ct=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);const ct=C.getParameter(C.UNPACK_ROW_LENGTH),xn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),ur=C.getParameter(C.UNPACK_SKIP_PIXELS),vn=C.getParameter(C.UNPACK_SKIP_ROWS),jr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,wt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,wt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Be),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ve),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Fe);const Pt=v.isDataArrayTexture||v.isData3DTexture,Tn=F.isDataArrayTexture||F.isData3DTexture;if(v.isDepthTexture){const An=Ce.get(v),on=Ce.get(F),fn=Ce.get(An.__renderTarget),zo=Ce.get(on.__renderTarget);de.bindFramebuffer(C.READ_FRAMEBUFFER,fn.__webglFramebuffer),de.bindFramebuffer(C.DRAW_FRAMEBUFFER,zo.__webglFramebuffer);for(let Hi=0;Hi<Ee;Hi++)Pt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ce.get(v).__webglTexture,z,Fe+Hi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ce.get(F).__webglTexture,oe,Ut+Hi)),C.blitFramebuffer(Be,Ve,ve,Te,Qe,mt,ve,Te,C.DEPTH_BUFFER_BIT,C.NEAREST);de.bindFramebuffer(C.READ_FRAMEBUFFER,null),de.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||Ce.has(v)){const An=Ce.get(v),on=Ce.get(F);de.bindFramebuffer(C.READ_FRAMEBUFFER,Zd),de.bindFramebuffer(C.DRAW_FRAMEBUFFER,jd);for(let fn=0;fn<Ee;fn++)Pt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,An.__webglTexture,z,Fe+fn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,An.__webglTexture,z),Tn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,on.__webglTexture,oe,Ut+fn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,on.__webglTexture,oe),z!==0?C.blitFramebuffer(Be,Ve,ve,Te,Qe,mt,ve,Te,C.COLOR_BUFFER_BIT,C.NEAREST):Tn?C.copyTexSubImage3D(Ct,oe,Qe,mt,Ut+fn,Be,Ve,ve,Te):C.copyTexSubImage2D(Ct,oe,Qe,mt,Be,Ve,ve,Te);de.bindFramebuffer(C.READ_FRAMEBUFFER,null),de.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Tn?v.isDataTexture||v.isData3DTexture?C.texSubImage3D(Ct,oe,Qe,mt,Ut,ve,Te,Ee,vt,Oe,wt.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(Ct,oe,Qe,mt,Ut,ve,Te,Ee,vt,wt.data):C.texSubImage3D(Ct,oe,Qe,mt,Ut,ve,Te,Ee,vt,Oe,wt):v.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,oe,Qe,mt,ve,Te,vt,Oe,wt.data):v.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,oe,Qe,mt,wt.width,wt.height,vt,wt.data):C.texSubImage2D(C.TEXTURE_2D,oe,Qe,mt,ve,Te,vt,Oe,wt);C.pixelStorei(C.UNPACK_ROW_LENGTH,ct),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,xn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ur),C.pixelStorei(C.UNPACK_SKIP_ROWS,vn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,jr),oe===0&&F.generateMipmaps&&C.generateMipmap(Ct),de.unbindTexture()},this.initRenderTarget=function(v){Ce.get(v).__webglFramebuffer===void 0&&Ze.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ze.setTextureCube(v,0):v.isData3DTexture?Ze.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ze.setTexture2DArray(v,0):Ze.setTexture2D(v,0),de.unbindTexture()},this.resetState=function(){b=0,A=0,N=null,de.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}function w_(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new Qt;let l=0;for(let u=0;u<n.length;++u){const d=n[u];let p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0;const d=[];for(let p=0;p<n.length;++p){const f=n[p].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=n[p].attributes.position.count}c.setIndex(d)}for(const u in s){const d=cu(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(const u in o){const d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let p=0;p<d;++p){const f=[];for(let _=0;_<o[u].length;++_)f.push(o[u][_][p]);const g=cu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function cu(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){const u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new Hn(o,t,i);let c=0;for(let l=0;l<n.length;++l){const u=n[l];if(u.isInterleavedBufferAttribute){const d=c/t;for(let p=0,f=u.count;p<f;p++)for(let g=0;g<t;g++){const _=u.getComponent(p,g);a.setComponent(p+d,g,_)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}const ga=new Map;function U(n){const e=n.join("-");return ga.has(e)||ga.set(e,new ze({color:n[0],metalness:n[1],roughness:n[2]})),ga.get(e)}const ut=[2436149,.92,.3],st=[1316893,.88,.34],We=[8226189,.85,.28],zn=[9067051,.12,.62],Ci=[5978652,.1,.68],Jt=[2764339,.18,.72],Tt=[13211183,.95,.26],Jn=[12597803,.4,.5],lu=[7328767,.6,.15],_a=[15782579,.05,.85],xa=new Map;function hn(n){return xa.has(n)||xa.set(n,new Lt({color:n})),xa.get(n)}function Z(n,e,t,i){const r=new ae(new Rt(...e),t);return r.position.set(...i),n.add(r),r}function _e(n,e,t,i,r,s,o="z"){const a=new ae(new bt(e,t,i,12),r);return o==="z"?a.rotation.x=Math.PI/2:o==="x"&&(a.rotation.z=Math.PI/2),a.position.set(...s),n.add(a),a}function $r(n,e,t,i,r=1){const s=new ae(new Et(e,10,8),t);return s.position.set(...i),s.scale.z=r,n.add(s),s}function kn(n,e,t){const i=new ae(new Et(.008,6,5),hn(e));return i.position.set(...t),n.add(i),i}function fi(n,e,t){n.userData[e]=t,n.userData[`${e}Home`]=t.position.clone()}function ar(n,e){const t=new ae(new Et(.085,8,6),new Lt({color:16765803,transparent:!0,opacity:.95}));t.position.set(0,0,e),t.scale.set(1,1,1.9),t.visible=!1,n.add(t),n.userData.flash=t}function cr(n,e,t,i){const r=new ae(new Rt(.02,.02,.02),hn(16769658));r.position.set(e,t,i),r.visible=!1,n.add(r),n.userData.eject=r}function T_(n,e,t,i=8191851){const r=Z(n,[.014,.024,.018],U(st),[0,.085,e]);kn(r,i,[0,.013,0]),Z(n,[.055,.018,.02],U(st),[0,.082,t]),kn(n,16733525,[.014,.095,t+.006]),kn(n,16733525,[-.014,.095,t+.006])}function Lo(n,e,t=0,i=.03){const r=Z(n,[.05,.19,.075],e,[t,-.115,i]);r.rotation.x=.22,Z(n,[.052,.1,.02],U(Tt),[t,-.075,i+.038]).rotation.x=.22,Z(n,[.052,.06,.015],U(Tt),[t,-.175,i-.03]).rotation.x=.22,Z(n,[.038,.02,.09],U(st),[t,-.215,i+.005]);for(const s of[-.05,-.02,.01,.04])Z(n,[.056,.012,.01],U(st),[t,-.13+s*.6,i+.005+s*.35]).rotation.x=.22;return Z(n,[.014,.045,.016],U(We),[t,-.045,i-.055]),Z(n,[.02,.065,.008],U(We),[t,-.05,i-.085]),Z(n,[.02,.026,.03],U(We),[t,-.012,i-.075]),r}function A_(){const n=new ge,e=new ge;Z(e,[.042,.055,.3],U(Jt),[0,-.01,-.02]),Z(e,[.036,.02,.34],U(st),[0,.042,-.03]),Lo(n,U(Jt)),cr(e,.03,.055,.05);const t=new ge;Z(t,[.05,.055,.36],U(ut),[0,.068,-.04]),_e(t,.016,.016,.05,U(st),[0,.062,-.24]);const i=_e(t,.011,.011,.04,hn(657930),[0,.062,-.252]);i.rotation.x=0;for(let s=0;s<5;s+=1)Z(t,[.056,.04,.006],U(st),[0,.068,.1+s*.016]);T_(t,-.2,.09),fi(e,"slide",t);const r=new ge;Z(r,[.034,.16,.06],U(We),[0,-.12,.045]),Z(r,[.04,.016,.07],U(Tt),[0,-.205,.05]);for(const s of[.02,-.01,-.04])Z(r,[.038,.012,.02],hn(2236962),[0,s,.045]);return fi(n,"magazine",r),n.add(e),ar(n,-.29),n}function R_(){const n=new ge,e=new ge;Z(e,[.04,.055,.16],U(ut),[0,.05,-.02]),Z(e,[.03,.03,.14],U(We),[0,.09,-.01]),_e(e,.018,.018,.34,U(We),[0,.075,-.26]),_e(e,.02,.02,.3,U(ut),[0,.098,-.24]),Z(e,[.012,.026,.016],U(st),[0,.128,-.4]),kn(e,16733525,[0,.143,-.4]),Z(e,[.045,.014,.03],U(Tt),[0,.02,-.24]),_e(e,.008,.008,.12,U(We),[0,.028,-.22]),Z(e,[.014,.05,.014],U(We),[0,0,0]),cr(e,.028,.06,.03);const t=new ge,i=_e(t,.05,.05,.1,U(st),[0,.05,-.12],"y");i.rotation.z=Math.PI/2;for(let s=0;s<6;s+=1){const o=s/6*Math.PI*2,a=_e(t,.016,.016,.104,hn(526344),[0,.05+Math.cos(o)*.03,-.12+Math.sin(o)*.03],"y");a.rotation.z=Math.PI/2;const c=Z(t,[.104,.008,.012],U(Tt),[.052,.05+Math.cos(o+.5)*.03,-.12+Math.sin(o+.5)*.03]);c.rotation.x=-o}t.userData.spin=i,n.add(t),n.userData.drum=t;const r=Z(e,[.012,.05,.02],U(We),[0,.105,.04]);return r.rotation.x=-.3,Lo(n,U(Ci),0,.05),n.add(e),ar(n,-.46),n}function uu(n=!1){const e=new ge,t=n?-1:1;Z(e,[.038,.05,.26],U(Jt),[0,-.01,-.02]);const i=new ge;Z(i,[.046,.048,.3],U(ut),[0,.055,-.04]),_e(i,.014,.014,.05,U(st),[0,.05,-.2]);for(let s=0;s<4;s+=1)Z(i,[.052,.034,.005],U(st),[0,.055,.08+s*.014]);Z(i,[.012,.02,.014],U(st),[0,.082,-.17]),kn(i,8191851,[0,.095,-.17]),Z(i,[.05,.014,.016],U(st),[0,.078,.08]),kn(i,16733525,[t*.012,.088,.086]),fi(e,"slide",i),Lo(e,U(Jt)),cr(e,t*.026,.045,.04);const r=new ge;return Z(r,[.03,.13,.05],U(We),[0,-.1,.04]),Z(r,[.036,.014,.06],U(Tt),[0,-.17,.042]),fi(e,"magazine",r),ar(e,-.24),e}function C_(){const n=new ge,e=uu(!1);e.position.set(.06,0,0);const t=uu(!0);return t.position.set(-.06,-.01,-.02),t.rotation.y=.12,n.add(e,t),n.userData.slide=e.userData.slide,n.userData.slideHome=e.userData.slideHome.clone(),n.userData.magazine=t.userData.magazine,n.userData.magazineHome=t.userData.magazineHome.clone(),n.userData.eject=t.userData.eject,n.userData.flash=t.userData.flash,n}function P_(){const n=new ge,e=new ge;Z(e,[.05,.075,.42],U(ut),[0,.02,-.08]),Z(e,[.054,.02,.2],U(st),[0,.07,-.04]);for(const f of[-.028,.028])for(const g of[-.22,-.08,.06])$r(e,.006,U(We),[f,.02,g]);const t=Z(e,[.056,.012,.06],U(We),[0,.045,.04]);t.rotation.z=.15,Z(e,[.012,.03,.03],U(We),[.028,.045,-.12]),fi(e,"bolt",(()=>{const f=new ge;return Z(f,[.058,.018,.1],U(We),[0,.075,-.02]),Z(f,[.06,.012,.03],U(st),[0,.075,.045]),f})()),n.add(e);const i=new ge;Z(i,[.045,.09,.3],U(Ci),[0,-.005,.32]),Z(i,[.05,.1,.03],U(Tt),[0,-.005,.48]),Z(i,[.048,.05,.1],U(Ci),[0,.035,.17]),n.add(i);const r=new ge;Z(r,[.05,.05,.2],U(zn),[0,-.005,-.36]),Z(r,[.052,.02,.2],U(zn),[0,.045,-.36]),_e(r,.014,.014,.22,U(ut),[0,.075,-.36]),n.add(r),_e(n,.013,.013,.3,U(st),[0,.05,-.62]);for(let f=0;f<4;f+=1)_e(n,.0135,.0135,.28,U(We),[.009*Math.cos(f*1.57),.05+.006*Math.sin(f*1.57),-.61]);const s=_e(n,.02,.016,.06,U(ut),[0,.05,-.78]);s.rotation.y=.12,Z(n,[.05,.02,.012],U(ut),[0,.062,-.74]);const o=new ge;Z(o,[.014,.045,.012],U(ut),[0,.1,-.72]),Z(o,[.045,.01,.012],U(ut),[0,.115,-.72]),kn(o,16733525,[0,.126,-.716]),Z(o,[.014,.03,.012],U(ut),[0,.095,-.72]),n.add(o);const a=Z(n,[.036,.014,.03],U(st),[0,.09,.02]);a.rotation.z=.05;const c=new ge,l=Z(c,[.042,.09,.075],U(Tt),[0,-.08,-.1]);l.rotation.x=.12;const u=Z(c,[.042,.09,.07],U(Tt),[0,-.155,-.125]);u.rotation.x=.34;const d=Z(c,[.042,.07,.062],U(Tt),[0,-.215,-.165]);d.rotation.x=.58;for(let f=0;f<4;f+=1){const g=Z(c,[.046,.012,.01],U(st),[0,-.05-f*.045,-.095-f*.022]);g.rotation.x=.2+f*.12}Z(c,[.048,.014,.07],U(We),[0,-.25,-.185]).rotation.x=.6,fi(n,"magazine",c);const p=Z(n,[.042,.13,.06],U(zn),[0,-.1,.1]);return p.rotation.x=.3,cr(n,.032,.05,-.02),ar(n,-.84),n}function D_(){const n=new ge,e=new ge;Z(e,[.05,.08,.3],U(ut),[0,.015,-.02]),Z(e,[.054,.024,.1],U(st),[0,.06,.02]),Z(e,[.03,.024,.14],U(We),[.032,.03,-.02]),n.add(e),_e(n,.024,.024,.62,U(st),[0,.055,-.45]),_e(n,.017,.017,.5,U(We),[0,-.005,-.42]),_e(n,.02,.02,.05,U(ut),[0,.055,-.77]),_e(n,.009,.009,.03,hn(592137),[0,.055,-.78]),Z(n,[.014,.028,.014],U(ut),[0,.09,-.74]),kn(n,8191851,[0,.107,-.74]);const t=new ge;Z(t,[.045,.085,.3],U(zn),[0,-.01,.26]),Z(t,[.05,.095,.025],U(st),[0,-.01,.42]),Z(t,[.048,.04,.14],U(zn),[0,.03,.13]);for(const o of[-.01,.01])Z(t,[.052,.006,.22],U(Ci),[0,-.01+o,.26]);n.add(t);const i=new ge,r=_e(i,.034,.034,.2,U(Ci),[0,-.005,-.34],"y");r.rotation.z=Math.PI/2;for(let o=0;o<6;o+=1){const a=_e(i,.036,.036,.014,U(zn),[0,-.005,-.42+o*.032],"y");a.rotation.z=Math.PI/2}Z(i,[.06,.02,.04],U(Ci),[0,-.02,-.26]),fi(n,"slide",i);const s=new ge;Z(s,[.014,.02,.2],U(st),[.033,.02,-.02]);for(let o=0;o<4;o+=1){const a=_e(s,.011,.011,.05,U(Jn),[.035,.02,.05-o*.056],"z");a.rotation.x=Math.PI/2,_e(s,.0115,.0115,.014,U(Tt),[.035,.02,.076-o*.056])}return n.add(s),Lo(n,U(zn),0,.09),cr(n,.032,.06,0),ar(n,-.8),n}function L_(){const n=new ge,e=new ge;Z(e,[.045,.07,.4],U(Jt),[0,.015,-.04]),Z(e,[.05,.018,.28],U(st),[0,.062,-.04]);for(const l of[-4,-2,0,2,4])Z(e,[.014,.01,.024],U(st),[0,.075,l*.03]);Z(e,[.014,.05,.1],U(Jt),[0,.05,.1]),fi(e,"bolt",(()=>{const l=new ge;return $r(l,.016,U(We),[.042,.03,.06]),_e(l,.008,.008,.07,U(We),[.03,.03,.02],"x"),l})()),n.add(e),_e(n,.017,.019,.72,U(st),[0,.045,-.58]);for(let l=0;l<4;l+=1){const u=l*1.57;_e(n,.018,.018,.6,U(ut),[.008*Math.cos(u),.045+.008*Math.sin(u),-.57])}_e(n,.022,.017,.07,U(ut),[0,.045,-.94]),_e(n,.008,.008,.03,hn(592137),[0,.045,-.955]),Z(n,[.012,.024,.01],U(ut),[0,.078,-.9]),kn(n,8191851,[0,.093,-.9]);const t=new ge;_e(t,.032,.032,.26,U(st),[0,.13,-.1],"y"),_e(t,.045,.034,.08,U(ut),[0,.13,-.26],"y"),_e(t,.034,.042,.05,U(ut),[0,.13,.06],"y"),_e(t,.038,.038,.006,U(lu),[0,.13,.088],"y"),_e(t,.04,.04,.005,U(lu),[0,.13,-.298],"y"),_e(t,.018,.018,.09,U(st),[0,.105,-.08],"y"),_e(t,.018,.018,.09,U(st),[0,.105,-.2],"y"),_e(t,.02,.02,.03,U(We),[.034,.13,-.02],"x"),_e(t,.016,.016,.024,U(We),[0,.164,-.05],"y"),_e(t,.016,.016,.024,U(We),[0,.164,-.13],"y"),_e(t,.016,.016,.024,U(We),[.032,.155,-.09],"x"),n.add(t);const i=new ge;Z(i,[.042,.08,.34],U(Jt),[0,-.01,.3]),Z(i,[.048,.09,.025],U(st),[0,-.01,.48]),Z(i,[.03,.05,.12],U(Jt),[0,.045,.2]),Z(i,[.036,.026,.1],U(st),[0,.062,.2]);for(const l of[-.02,0,.02])Z(i,[.04,.006,.09],U(Jt),[0,.072+l,.2]);n.add(i);const r=new ge,s=Z(r,[.012,.14,.012],U(st),[-.03,-.03,-.85]);s.rotation.z=1.35;const o=Z(r,[.012,.14,.012],U(st),[.03,-.03,-.85]);o.rotation.z=-1.35,Z(r,[.02,.02,.03],U(We),[0,.005,-.85]),n.add(r);const a=new ge;Z(a,[.035,.11,.07],U(st),[0,-.07,-.05]),Z(a,[.04,.012,.075],U(We),[0,-.13,-.05]);for(const l of[0,-.03,-.06])Z(a,[.037,.01,.02],hn(1710618),[0,l-.02,-.05]);fi(n,"magazine",a);const c=Z(n,[.038,.12,.055],U(Jt),[0,-.09,.09]);return c.rotation.x=.28,cr(n,.03,.055,.02),ar(n,-1),n}function I_(){const n=new ge,e=new ge;Z(e,[.14,.17,.5],U(Jt),[0,.01,-.05]),Z(e,[.15,.03,.3],U(ut),[0,.11,-.05]),Z(e,[.16,.02,.22],U(ut),[0,-.09,-.05]);for(const a of[-.14,-.06,.02,.1])Z(e,[.16,.014,.024],hn(16742195),[0,.055,a]),Z(e,[.16,.014,.024],hn(16742195),[0,-.06,a]);n.add(e);const t=new ge;_e(t,.035,.04,.1,U(We),[0,.01,-.32],"y");for(let a=0;a<6;a+=1){const c=a/6*Math.PI*2;_e(t,.017,.017,.5,U(st),[.045*Math.cos(c),.01+.045*Math.sin(c),-.58],"y"),_e(t,.019,.019,.03,U(Tt),[.045*Math.cos(c),.01+.045*Math.sin(c),-.82],"y")}for(const a of[-.42,-.56,-.7]){const c=_e(t,.075,.075,.02,U(We),[0,.01,a],"y");for(let l=0;l<6;l+=1){const u=l/6*Math.PI*2;_e(t,.019,.019,.024,hn(657930),[.045*Math.cos(u),.01+.045*Math.sin(u),a],"y")}c.rotation.z=Math.PI/2}const i=_e(t,.085,.085,.025,U(Tt),[0,.01,-.84],"y");i.rotation.z=Math.PI/2,n.add(t),n.userData.barrels=t;for(let a=0;a<6;a+=1){const c=_e(n,.008,.008,.03,U(Tt),[.085,-.02-a*.038,-.14+a%2*.01],"z"),l=_e(n,.011,.011,.05,U(Tt),[.085,-.002-a*.038,-.11+a%2*.01],"z");c.visible=!0,l.visible=!0}Z(n,[.016,.2,.02],U(We),[.1,-.13,-.11]);const r=Z(n,[.05,.02,.16],U(ut),[0,.14,.08]);r.rotation.x=-.15;const s=Z(n,[.05,.02,.16],U(ut),[0,.08,.24]);s.rotation.x=.5;const o=Z(n,[.05,.14,.06],U(Jt),[0,-.13,.12]);return o.rotation.x=.3,Z(n,[.06,.03,.14],U(We),[0,-.04,.2]),Z(n,[.05,.05,.05],U(We),[0,-.05,-.3]),cr(n,.09,.04,-.02),ar(n,-.88),n}function U_(){const n=new ge,e=Z(n,[.22,.24,.36],U(_a),[0,0,-.02]);e.rotation.x=-.1;for(const t of[-.1,-.02,.06])Z(n,[.245,.045,.385],U(Jn),[0,t,-.015]);Z(n,[.2,.06,.1],U(_a),[0,.12,.1]).rotation.x=.3;for(const t of[-.06,0,.06])Z(n,[.05,.05,.14],U(_a),[t,.14,.06]).rotation.x=.5;return Z(n,[.19,.1,.28],U(Jn),[0,-.14,.08]),n}function N_(){const n=new ge;_e(n,.028,.032,.34,U(Ci),[0,-.14,.14],"z");for(const e of[.02,.09,.16,.23])_e(n,.036,.036,.028,U(Jt),[0,-.14+e*.4,.22-e*.36],"z");return _e(n,.032,.05,.1,U(zn),[0,.02,-.02],"z"),_e(n,.05,.075,.42,U(zn),[0,.18,-.28],"z"),_e(n,.075,.08,.18,U(zn),[0,.4,-.56],"z"),_e(n,.08,.06,.05,U(zn),[0,.5,-.67],"z"),_e(n,.062,.062,.014,U(Tt),[0,.53,-.7],"z"),Z(n,[.016,.05,.016],U(Tt),[0,.51,-.7]),n}function F_(){const n=new ge;_e(n,.03,.03,.5,U(We),[0,-.1,.16],"z"),_e(n,.034,.034,.06,U(We),[0,-.02,-.06],"z");const e=_e(n,.034,.034,.09,U(We),[0,.04,-.11],"x");e.rotation.z=.35,_e(n,.034,.034,.24,U(We),[0,.14,-.18],"z"),_e(n,.042,.042,.045,U(ut),[0,.23,-.28],"z"),_e(n,.038,.038,.045,U(We),[0,-.28,.3],"z");const t=_e(n,.03,.03,.05,U(Jn),[.04,0,-.06],"x");t.rotation.z=1.1,$r(n,.026,U(Jn),[.07,.03,-.06]);for(const i of[-.19,-.16])_e(n,.032,.032,.016,U(ut),[0,.14,-.2+i*.4],"z");return _e(n,.036,.036,.02,U(ut),[0,-.3,.31],"z"),n}function O_(){const n=new ge;Z(n,[.4,.035,.36],U(We),[0,.02,0]);for(const i of[-.1,0,.1])Z(n,[.42,.01,.03],U(ut),[0,.045,i]);Z(n,[.4,.3,.03],U(We),[0,.19,-.18]),Z(n,[.36,.02,.035],U(ut),[0,.28,-.18]);for(const i of[-.17,.17])for(const r of[-.15,.15]){const s=Z(n,[.03,.34,.03],U(ut),[i,-.15,r]);s.rotation.x=r>0?.08:-.08}const e=Z(n,[.37,.02,.02],U(We),[0,-.3,0]);e.rotation.z=.18;const t=Z(n,[.37,.02,.02],U(We),[0,-.3,0]);t.rotation.z=-.18;for(const i of[-.15,.15])Z(n,[.34,.02,.02],U(We),[0,-.3,i]);Z(n,[.02,.02,.4],U(We),[-.17,-.3,0]),Z(n,[.02,.02,.4],U(We),[.17,-.3,0]);for(const i of[-.15,0,.15])$r(n,.02,U(Jn),[i,.36,-.19]);return n}function z_(){const n=new ge;_e(n,.115,.13,.5,U(Jn),[0,.02,-.02],"y"),_e(n,.13,.115,.06,U(Jn),[0,-.23,-.02],"y"),_e(n,.06,.11,.05,U(Jn),[0,.29,-.02],"y"),Z(n,[.02,.02,.02],U(Tt),[0,.02,-.02]);const e=_e(n,.035,.035,.02,U(Tt),[.06,.33,-.02],"x");e.rotation.z=Math.PI/2;const t=Z(n,[.012,.024,.006],hn(8191851),[.078,.33,-.02]);t.rotation.z=.6,_e(n,.012,.012,.07,U(We),[.04,.3,-.02],"x"),Z(n,[.11,.016,.05],U(We),[0,.36,-.02]),Z(n,[.05,.02,.06],U(ut),[0,.37,.045]);const i=_e(n,.007,.007,.08,U(Tt),[.03,.4,.02],"x");i.rotation.z=Math.PI/2,$r(n,.016,U(Jn),[.08,.4,.02]);const r=_e(n,.011,.011,.28,U(Jt),[.06,.22,.06],"z");r.rotation.x=-.7,r.rotation.y=.4,_e(n,.013,.013,.07,U(Jt),[.09,.16,-.12],"z"),_e(n,.024,.016,.05,U(Jt),[.09,.15,-.16],"z");for(const s of[-.1,.02,.14])_e(n,.132,.132,.05,hn(16117990),[0,s,-.02],"y");return n}function B_(){const n=new ge;_e(n,.026,.032,.56,U(Ci),[0,-.06,.14],"z"),_e(n,.033,.033,.05,U(Tt),[0,-.28,.3],"z"),_e(n,.033,.033,.05,U(Tt),[0,.16,0],"z");for(const t of[.04,.12,.2])_e(n,.034,.034,.024,U(Jt),[0,-.24+t*.5,.26-t*.32],"z");const e=Z(n,[.1,.12,.24],U(Tt),[0,.22,-.05]);return Z(e,[.104,.03,.244],U(ut),[0,0,0]),Z(e,[.13,.13,.05],U(ut),[0,0,-.11]),$r(e,.055,U(Tt),[0,0,.11]),Z(e,[.12,.012,.02],hn(16773808),[0,.035,-.02]),Z(e,[.12,.012,.02],hn(16773808),[0,-.035,-.02]),kn(e,16773808,[0,0,.12]),kn(e,16733525,[0,0,-.14]),n}const Io=[{id:"pistol",name:"🔫 Pistola",type:"gun",category:"pistols",damage:15,mag:12,fireRate:260,range:60,auto:!1,price:0,createMesh:A_},{id:"revolver",name:"💥 Revólver Pesado",type:"gun",category:"pistols",damage:42,mag:6,fireRate:650,range:70,auto:!1,price:650,createMesh:R_},{id:"duals",name:"🔱 Pistolas Duales",type:"gun",category:"pistols",damage:11,mag:24,fireRate:150,range:55,auto:!0,price:1400,createMesh:C_},{id:"ak27",name:"🔥 AK-27",type:"gun",category:"rifles",damage:9,mag:30,fireRate:110,range:80,auto:!0,price:0,createMesh:P_},{id:"shotgun",name:"💥 Escopeta de Corredera",type:"gun",category:"rifles",damage:11,pellets:6,spread:.09,mag:6,fireRate:950,range:28,auto:!1,price:2500,createMesh:D_},{id:"sniper",name:"🎯 Rifle Francotirador",type:"gun",category:"rifles",damage:95,mag:5,fireRate:1500,range:130,auto:!1,price:6e3,createMesh:L_},{id:"mg",name:"⚙️ Ametralladora Pesada",type:"gun",category:"rifles",damage:12,mag:100,fireRate:85,range:80,auto:!0,requiredKills:2e3,price:1e5,createMesh:I_},{id:"fists",name:"Puños / Muñequeras",type:"melee",category:"melee",damage:8,reach:1.7,cooldown:440,price:0,createMesh:U_},{id:"bat",name:"Bate de Béisbol",type:"melee",category:"melee",damage:19,reach:2.5,cooldown:720,price:140,createMesh:N_},{id:"pipe",name:"Tubería de Acero",type:"melee",category:"melee",damage:21,reach:2.3,cooldown:780,price:260,createMesh:F_},{id:"chair",name:"Silla Metálica Plegable",type:"melee",category:"melee",damage:23,reach:2.35,cooldown:900,price:450,createMesh:O_},{id:"extinguisher",name:"Extintor",type:"melee",category:"melee",damage:25,reach:2.15,cooldown:950,price:750,createMesh:z_},{id:"hammer",name:"Martillo de Campeón",type:"melee",category:"melee",damage:30,reach:2.2,cooldown:1050,price:15e3,createMesh:B_}],Gn=Object.fromEntries(Io.map(n=>[n.id,n]));function js(n,e){const t=new ge,i=new ae(new Rt(.72,.13,.08),new ze({color:n,metalness:.25,roughness:.5}));t.add(i);const r=new ae(new Rt(.2,.2,.045),new ze({color:e,metalness:.72,roughness:.25}));return t.add(r),t}function H_(){const n=new ge,e=new ae(new bt(.11,.11,.16,14),new ze({color:15922423,roughness:.6}));e.rotation.z=Math.PI/2,n.add(e);const t=new ae(new ei(.115,.02,8,16),new ze({color:14857888,roughness:.7}));return t.rotation.y=Math.PI/2,t.position.x=.02,n.add(t),n}function k_(){const n=new ge,e=new ae(new bt(.075,.075,.3,14),new ze({color:1628068,metalness:.6,roughness:.3}));n.add(e);const t=new ae(new bt(.078,.078,.12,14),new ze({color:16769611,roughness:.5}));n.add(t);const i=new ae(new ei(.03,.012,6,10),new ze({color:14147043,metalness:.7,roughness:.3}));return i.rotation.x=Math.PI/2,i.position.y=.17,n.add(i),n}function G_(){const n=new ge,e=new ae(new Rt(.3,.22,.14),new ze({color:15922423,roughness:.5}));n.add(e);const t=new ze({color:14826299,roughness:.4}),i=new ae(new Rt(.06,.16,.02),t);i.position.z=.075,n.add(i);const r=new ae(new Rt(.16,.06,.02),t);return r.position.z=.075,n.add(r),n}function V_(){const n=new ge,e=new ae(new bt(.075,.075,.42,12),new ze({color:12859180,roughness:.55}));n.add(e);const t=new ae(new bt(.05,.05,.08,10),new ze({color:7171956,metalness:.6,roughness:.35}));t.position.y=.24,n.add(t);const i=new ae(new bt(.016,.016,.16,8),new ze({color:14205584,roughness:.9}));i.position.set(.03,.34,0),i.rotation.z=-.4,n.add(i);const r=new ae(new bt(.082,.082,.06,12),new ze({color:15325373,roughness:.6}));return r.position.y=-.05,n.add(r),n}function W_(){const n=new ge,e=new ae(new Et(.085,14,12),new ze({color:4020794,roughness:.55}));e.scale.y=1.15,n.add(e);for(const s of[-.03,0,.03]){const o=new ae(new ei(.082,.008,6,18),new ze({color:2900523,roughness:.6}));o.rotation.x=Math.PI/2,o.position.y=s,n.add(o)}const t=new ae(new Rt(.03,.09,.02),new ze({color:10134187,metalness:.7,roughness:.35}));t.position.set(.02,.11,0),t.rotation.z=.3,n.add(t);const i=new ae(new ei(.028,.007,6,12),new ze({color:13225684,metalness:.75,roughness:.3}));i.position.set(-.03,.13,0),n.add(i);const r=new ae(new bt(.016,.016,.07,8),new ze({color:7171956,metalness:.6,roughness:.35}));return r.position.y=.11,n.add(r),n}function X_(){const n=new ge,e=new ae(new bt(.06,.075,.24,12),new ze({color:8364117,roughness:.25,metalness:.1,transparent:!0,opacity:.9}));n.add(e);const t=new ae(new bt(.055,.07,.15,12),new ze({color:14251819,roughness:.4}));t.position.y=-.03,n.add(t);const i=new ae(new bt(.028,.045,.1,10),new ze({color:8364117,roughness:.25,transparent:!0,opacity:.9}));i.position.y=.17,n.add(i);const r=new ae(new Et(.045,8,6),new ze({color:14205584,roughness:.95}));r.position.y=.23,n.add(r);const s=new ae(new Po(.025,.09,8),new Lt({color:16753981}));s.position.set(.01,.31,0),s.rotation.z=.2,n.add(s);for(const o of[-.06,.02]){const a=new ae(new bt(.062,.062,.02,12),new ze({color:12859180,roughness:.6}));a.position.y=o,n.add(a)}return n}function q_(){const n=new ge,e=new ae(new Rt(.22,.1,.14),new ze({color:14209981,roughness:.7}));n.add(e);const t=new ae(new Rt(.224,.034,.144),new ze({color:3817285,roughness:.6}));t.position.y=.01,n.add(t);const i=new ae(new Rt(.05,.05,.05),new ze({color:2764339,metalness:.5,roughness:.4}));i.position.set(.08,.07,0),n.add(i);const r=new ae(new Et(.012,8,6),new Lt({color:16723245}));r.position.set(.08,.1,0),n.add(r);const s=new ae(new bt(.004,.004,.1,6),new ze({color:10134187,metalness:.7,roughness:.35}));return s.position.set(-.08,.09,0),s.rotation.z=-.25,n.add(s),n}function Y_(){const n=new ge,e=new ae(new Rt(.36,.4,.12),new ze({color:3955263,roughness:.6}));n.add(e);const t=new ae(new Rt(.22,.07,.13),new ze({color:2900528,roughness:.6}));t.position.y=.22,n.add(t);const i=new ae(new Rt(.12,.12,.02),new ze({color:16765515,metalness:.5,roughness:.35}));return i.position.z=.07,n.add(i),n}const Ni=[{id:"rookie-belt",name:"Cinturón de Novato",type:"belt",damage:1,reach:0,cooldown:0,price:0,createMesh:()=>js(3422784,12107461)},{id:"street-belt",name:"Cinturón Callejero",type:"belt",damage:3,reach:.1,cooldown:-20,price:250,createMesh:()=>js(9194020,15777093)},{id:"cloud-belt",name:"Cinturón del Cielo",type:"belt",damage:6,reach:.2,cooldown:-35,price:600,createMesh:()=>js(3233706,6809343)},{id:"champion-belt",name:"Cinturón de Campeón",type:"belt",damage:10,reach:.25,cooldown:-55,price:1200,createMesh:()=>js(7414079,16765515)},{id:"bandage",name:"🩹 Vendas Rápidas",type:"tactic",slot:"heal",price:80,heal:.25,createMesh:H_},{id:"energy",name:"⚡ Bebida Energética",type:"tactic",price:120,speedBoost:15,speedMultiplier:1.35,createMesh:k_},{id:"medkit",name:"🏥 Botiquín",type:"tactic",slot:"heal",price:200,heal:.6,createMesh:G_},{id:"grenade",name:"🧨 Granada de Mano",type:"tactic",slot:"explosive",price:180,fuse:2.5,blastRadius:5,blastDamage:55,createMesh:W_},{id:"bomb",name:"💣 Dinamita con Mecha",type:"tactic",slot:"explosive",price:250,fuse:3,blastRadius:6,blastDamage:65,createMesh:V_},{id:"molotov",name:"🔥 Cóctel Molotov",type:"tactic",slot:"explosive",price:300,burnTime:5,burnRadius:3,burnDamage:14,createMesh:X_},{id:"c4",name:"📡 Carga C4 Remota",type:"tactic",slot:"explosive",price:450,blastRadius:6.5,blastDamage:85,createMesh:q_},{id:"vest",name:"🛡️ Chaleco de Luchador",type:"tactic",price:400,shield:50,createMesh:Y_}],Dn=Object.fromEntries(Ni.map(n=>[n.id,n]));let is=null,nr=!1,Js=null;function Ss(){if(typeof window>"u")return null;if(!is){const n=window.AudioContext??window.webkitAudioContext;if(!n)return null;is=new n}return is.state==="suspended"&&is.resume(),is}function md(n){if(!Js){Js=n.createBuffer(1,n.sampleRate*.6,n.sampleRate);const e=Js.getChannelData(0);for(let t=0;t<e.length;t+=1)e[t]=Math.random()*2-1}return Js}function Mt({duration:n=.15,volume:e=.3,type:t="lowpass",freq:i=1200,freqEnd:r=null,delay:s=0,q:o=1}={}){const a=Ss();if(!a||nr)return;const c=a.currentTime+s,l=a.createBufferSource();l.buffer=md(a),l.loop=!0;const u=a.createBiquadFilter();u.type=t,u.Q.value=o,u.frequency.setValueAtTime(i,c),r!==null&&u.frequency.exponentialRampToValueAtTime(Math.max(40,r),c+n);const d=a.createGain();d.gain.setValueAtTime(e,c),d.gain.exponentialRampToValueAtTime(8e-4,c+n),l.connect(u).connect(d).connect(a.destination),l.start(c),l.stop(c+n+.02)}function _t({type:n="sine",freq:e=440,freqEnd:t=null,duration:i=.12,volume:r=.2,delay:s=0}={}){const o=Ss();if(!o||nr)return;const a=o.currentTime+s,c=o.createOscillator();c.type=n,c.frequency.setValueAtTime(e,a),t!==null&&c.frequency.exponentialRampToValueAtTime(Math.max(30,t),a+i);const l=o.createGain();l.gain.setValueAtTime(r,a),l.gain.exponentialRampToValueAtTime(8e-4,a+i),c.connect(l).connect(o.destination),c.start(a),c.stop(a+i+.02)}function $_(){return nr=!nr,nr||Ss(),nr}function K_(n){switch(n){case"pistol":Mt({duration:.12,volume:.4,freq:2600,freqEnd:500}),_t({type:"square",freq:210,freqEnd:70,duration:.1,volume:.22});break;case"revolver":Mt({duration:.2,volume:.5,freq:1900,freqEnd:320}),_t({type:"square",freq:150,freqEnd:55,duration:.16,volume:.3});break;case"duals":Mt({duration:.09,volume:.32,freq:2900,freqEnd:700}),_t({type:"square",freq:240,freqEnd:90,duration:.08,volume:.18});break;case"ak27":Mt({duration:.1,volume:.4,freq:2200,freqEnd:420}),_t({type:"sawtooth",freq:180,freqEnd:60,duration:.1,volume:.24});break;case"shotgun":Mt({duration:.32,volume:.55,freq:1500,freqEnd:160}),_t({type:"square",freq:110,freqEnd:40,duration:.26,volume:.36});break;case"sniper":Mt({duration:.4,volume:.5,freq:3400,freqEnd:220,q:2}),_t({type:"sawtooth",freq:130,freqEnd:45,duration:.32,volume:.3});break;case"mg":Mt({duration:.07,volume:.34,freq:2600,freqEnd:600}),_t({type:"square",freq:200,freqEnd:80,duration:.06,volume:.16});break;default:Mt({duration:.12,volume:.35,freq:2400,freqEnd:500})}}function Z_(){_t({type:"square",freq:700,freqEnd:420,duration:.07,volume:.14}),Mt({duration:.06,volume:.12,freq:3400,delay:.42,q:4}),_t({type:"square",freq:520,freqEnd:300,duration:.06,volume:.14,delay:.85}),Mt({duration:.08,volume:.16,freq:4200,delay:1.12,q:5}),_t({type:"square",freq:880,freqEnd:620,duration:.05,volume:.18,delay:1.2})}function du(n){Mt({duration:.1,volume:.14,freq:900,freqEnd:2400,type:"highpass"}),n&&(Mt({duration:.12,volume:.3,freq:700,freqEnd:180}),_t({type:"triangle",freq:160,freqEnd:60,duration:.12,volume:.26}))}function j_(){_t({type:"triangle",freq:190,freqEnd:80,duration:.14,volume:.24}),Mt({duration:.09,volume:.16,freq:900,freqEnd:300})}function J_(){_t({type:"square",freq:1150,freqEnd:900,duration:.05,volume:.1})}function Q_(){Mt({duration:.85,volume:.65,freq:900,freqEnd:60}),_t({type:"sine",freq:120,freqEnd:32,duration:.7,volume:.5}),Mt({duration:.3,volume:.3,freq:4200,freqEnd:900,delay:.02,q:.8})}function ex(){for(const[n,e,t]of[[1420,.32,0],[2130,.18,0],[3560,.09,0]])_t({type:"sine",freq:n,duration:1.6,volume:e,delay:t});_t({type:"sine",freq:1420,duration:1.4,volume:.14,delay:.45})}function Es(){_t({type:"square",freq:640,duration:.08,volume:.14}),_t({type:"square",freq:960,duration:.12,volume:.14,delay:.09})}function Yi(n="mag"){const e={mag:{freq:760,end:440,burst:3600,volume:.16},holster:{freq:520,end:340,burst:2400,volume:.1},draw:{freq:640,end:420,burst:3e3,volume:.13}},t=e[n]??e.mag;_t({type:"square",freq:t.freq,freqEnd:t.end,duration:.06,volume:t.volume}),Mt({duration:.05,volume:t.volume*.7,freq:t.burst,q:4})}function tx(){Mt({duration:.05,volume:.18,freq:4400,q:6}),_t({type:"square",freq:1e3,freqEnd:600,duration:.05,volume:.18,delay:.06}),Mt({duration:.1,volume:.28,freq:3e3,freqEnd:800,delay:.12,q:3}),_t({type:"triangle",freq:230,freqEnd:110,duration:.09,volume:.24,delay:.13})}let us=null;function nx(){const n=Ss();if(!n||nr||us)return;const e=n.createBufferSource();e.buffer=md(n),e.loop=!0;const t=n.createBiquadFilter();t.type="bandpass",t.Q.value=2.2,t.frequency.setValueAtTime(640,n.currentTime),t.frequency.linearRampToValueAtTime(980,n.currentTime+2.4);const i=n.createGain();i.gain.setValueAtTime(1e-4,n.currentTime),i.gain.exponentialRampToValueAtTime(.22,n.currentTime+.6),e.connect(t).connect(i).connect(n.destination),e.start(),us={src:e,gain:i}}function hu(){if(!us)return;const{src:n,gain:e}=us;us=null;const t=Ss();if(!t){try{n.stop()}catch{}return}try{e.gain.cancelScheduledValues(t.currentTime),e.gain.setValueAtTime(Math.max(1e-4,e.gain.value),t.currentTime),e.gain.exponentialRampToValueAtTime(8e-4,t.currentTime+.5),n.stop(t.currentTime+.55)}catch{try{n.stop()}catch{}}}function ix(){Mt({duration:.5,volume:.42,freq:1400,freqEnd:260,q:1.4}),_t({type:"sine",freq:160,freqEnd:70,duration:.35,volume:.3}),Mt({duration:.12,volume:.2,freq:3800,freqEnd:1200,delay:.05,q:2})}function rx(){Mt({duration:1.2,volume:.7,freq:700,freqEnd:45}),_t({type:"sine",freq:95,freqEnd:26,duration:1.1,volume:.55}),Mt({duration:.5,volume:.34,freq:4800,freqEnd:700,delay:.02,q:.7}),Mt({duration:.7,volume:.2,freq:420,freqEnd:60,delay:.38}),Mt({duration:.9,volume:.12,freq:320,freqEnd:50,delay:.8})}function sx(){Mt({duration:.45,volume:.3,freq:950,freqEnd:280,q:1.2}),_t({type:"triangle",freq:140,freqEnd:70,duration:.3,volume:.14})}function ox(){Mt({duration:.18,volume:.24,freq:700,freqEnd:2600,type:"highpass"}),_t({type:"sine",freq:320,freqEnd:720,duration:.14,volume:.12})}function ax(){for(const[n,e]of[[261.63,.16],[329.63,.13],[392,.13],[523.25,.11],[659.25,.07]])_t({type:"sine",freq:n,duration:2.8,volume:e}),_t({type:"triangle",freq:n*2.002,duration:2.4,volume:e*.35,delay:.03});_t({type:"sine",freq:130.81,duration:3,volume:.2}),Mt({duration:1.4,volume:.08,freq:2600,freqEnd:600,q:.6})}const cx=[{id:"common",name:"Común",color:"#9aa5b1"},{id:"rare",name:"Rara",color:"#4da3ff"},{id:"epic",name:"Épica",color:"#b06cff"},{id:"mythic",name:"Mítica",color:"#ff8a3d"},{id:"legendary",name:"Legendaria",color:"#ffd24b"}],Dc=Object.fromEntries(cx.map(n=>[n.id,n])),lx=3e3,ux=4,Lc=1+ux,gd=[{id:"dash",name:"💨 Embestida de Luchador",rarity:"common",price:0,cooldown:8e3},{id:"guard",name:"🛡️ Guardia Inquebrantable",rarity:"common",price:1e3,cooldown:14e3},{id:"smoke",name:"💨 Bomba de Humo Ninja",rarity:"common",price:1e3,cooldown:14e3},{id:"grapple",name:"🧲 Gancho de Cuerda",rarity:"rare",price:1500,cooldown:1e4},{id:"quake",name:"⚡ Onda Sísmica",rarity:"rare",price:1500,cooldown:12e3},{id:"frost",name:"❄️ Aura Congelante",rarity:"rare",price:2e3,cooldown:16e3},{id:"vampire",name:"🩸 Vampiro del Ring",rarity:"epic",price:3e3,cooldown:18e3},{id:"paralyze",name:"⚡ Relámpago Paralizante",rarity:"epic",price:3500,cooldown:15e3},{id:"decoy",name:"🪞 Clon Señuelo",rarity:"epic",price:4e3,cooldown:16e3},{id:"rocket",name:"🚀 Salto Cohete",rarity:"mythic",price:6e3,cooldown:14e3},{id:"fury",name:"🔥 Furia de Campeón",rarity:"mythic",price:7500,cooldown:2e4},{id:"ghost",name:"👻 Paso Fantasma",rarity:"mythic",price:9e3,cooldown:18e3},{id:"explosive",name:"🔫 Munición Explosiva",rarity:"legendary",price:15e3,cooldown:22e3},{id:"vortex",name:"🧲 Vórtice de Atracción",rarity:"legendary",price:2e4,cooldown:18e3},{id:"godmode",name:"👑 Modo Dios del Ring",rarity:"legendary",price:35e3,cooldown:3e4}],Ic=Object.fromEntries(gd.map(n=>[n.id,n]));function Uo(n){return lx+(Math.max(1,Math.min(Lc,n))-1)*1e3}function dx(n,e){return e>=Lc?null:n.price===0?Math.round(500*Math.pow(2.5,e-1)):Math.round(n.price*Math.pow(2.5,e-1))}const Ht={x:.34,y:-.3,z:-.18},mc=.6;function fu(n,e,t){return new I(...n).multiplyScalar(e).applyEuler(new wn(t[0],t[1],t[2]))}const pu={grenade:{grip:[0,-.08,.02],rot:[.12,0,0]},bomb:{grip:[0,-.08,.02],rot:[.12,0,0]},molotov:{grip:[0,-.04,.02],rot:[.2,0,0]},c4:{grip:[0,-.02,.02],rot:[.35,0,0]},medkit:{grip:[0,-.02,.02],rot:[.35,0,0]},bandage:{grip:[0,-.03,.02],rot:[.12,0,0]}},hx=new I(0,0,-1),va={x:-.34-.08,y:Ht.y-.1,z:Ht.z},fx=new Xr().setFromAxisAngle(new I(0,0,1),-.55);function px(n){const e=n.weapon;if(!e||!n.twoHanded||!n.weaponBase)return null;const t=n.foregripLocal?n.foregripLocal.clone().applyEuler(e.rotation).add(e.position):new I(n.leftHandHome.x,n.leftHandHome.y,n.leftHandHome.z);return n.rightArm.updateWorldMatrix(!0,!1),n.rig.worldToLocal(n.rightArm.localToWorld(t))}function mx(n,e){const t=new I(va.x,va.y,va.z),i=e.clone().sub(t),r=Math.max(.3,i.length());n.leftArm.position.copy(t),n.leftArm.quaternion.setFromUnitVectors(hx,i.normalize()),n.leftArm.quaternion.multiply(fx);const s=n.leftArm.userData.forearm;s&&(s.scale.z=Sn.clamp(r/mc,1,3));const o=n.leftArm.userData.fist;o&&(o.position.z=-r)}function Xn(n,e){return new ae(n,e)}function mu(n,e=!1){const t=new ge,i=new ze({color:15186073,roughness:.82}),r=new ze({color:n,roughness:.78}),s=new ze({color:2377082,roughness:.7}),o=new ze({color:15920608,roughness:.9}),a=new ze({color:12597803,roughness:.6}),c=new ze({color:3108804,roughness:.6}),l=e?-1:1,u=new ge,d=Xn(new Ri(.098,.16,6,14),r);d.rotation.x=Math.PI/2,d.position.z=-.14,u.add(d);const p=Xn(new bt(.104,.104,.045,14),s);p.rotation.x=Math.PI/2,p.position.z=-.26,u.add(p);const f=Xn(new Ri(.072,.14,6,14),i);f.rotation.x=Math.PI/2,f.position.z=-.38,u.add(f);const g=Xn(new bt(.066,.066,.07,14),o);g.rotation.x=Math.PI/2,g.position.z=-.5,u.add(g);const _=Xn(new bt(.068,.068,.014,14),a);_.rotation.x=Math.PI/2,_.position.z=-.478,u.add(_);const m=Xn(new bt(.068,.068,.014,14),c);m.rotation.x=Math.PI/2,m.position.z=-.522,u.add(m),t.add(u);const h=new ge;h.position.set(0,0,-.6);const w=Xn(new Et(.088,16,12),i);w.scale.set(1,.92,1.08),h.add(w);for(let b=0;b<4;b+=1){const A=Xn(new Et(.021,10,8),i);A.position.set((-.042+b*.028)*(e?-1:1),.042,-.055),h.add(A)}const E=new ge;E.position.set(l*.072,.006,-.028);const S=Xn(new Ri(.026,.05,6,10),i);S.rotation.x=Math.PI/2,S.rotation.z=l*.55,E.add(S);const R=Xn(new Et(.026,10,8),i);return R.position.set(l*.018,0,-.052),E.add(R),h.add(E),t.add(h),t.userData.forearm=u,t.userData.fist=h,t.userData.thumb=E,t.userData.mirror=e,t}function Kt(n,e,t){const i=Sn.clamp((t-n)/(e-n),0,1);return i*i*(3-2*i)}function rs(n,e){const t=n.userData.fist;t&&t.scale.setScalar(1-e*.08);const i=n.userData.thumb;i&&(i.rotation.x=-e*.3)}function gx(n){const e=new ge,t=mu(3235228,!0),i=mu(3235228,!1);return t.position.set(-.34,Ht.y,Ht.z),i.position.set(Ht.x,Ht.y,Ht.z),e.add(t,i),n.add(e),{rig:e,leftArm:t,rightArm:i,action:"idle",actionStarted:0,combo:0,weapon:null,weaponBase:null,ads:0,bob:0,move:0,swayX:0,swayY:0,twoHanded:!1,presetName:"item",hideLeftPreset:!1,dualParts:null,leftAnchorRot:null,reloadHand:0,leftHandHome:{x:-.34,y:Ht.y,z:Ht.z},lastShot:0,shotCount:0,spin:0,lastNow:performance.now(),setWeapon(r,s="item"){const o={gun1h:{scale:1.81,grip:[0,-.07,.05],rot:[.04,.08,.05],twoHanded:!1},gun2h:{scale:1.6,grip:[0,-.08,.12],foregrip:[0,-.01,-.36],rot:[.04,.08,.05],leftRot:[.14,-.55,-.28],twoHanded:!0},duals:{scale:1.81,grip:[.06,-.07,.045],foregrip:[-.06,-.07,.045],rot:[.04,.05,.05],twoHanded:!0},melee:{scale:1.19,grip:[0,-.06,.18],rot:[.42,-.2,.12],twoHanded:!1},melee2h:{scale:1.19,grip:[0,-.11,.1],foregrip:[0,-.13,.3],rot:[.35,-.3,.1],twoHanded:!0},chair:{scale:1,grip:[.17,.02,.06],foregrip:[-.17,.02,.06],rot:[.12,-.22,.04],twoHanded:!0},item:{scale:1.63,grip:[0,-.08,.02],rot:[.12,0,0],twoHanded:!1}},c={...o[s]??o.item};if(r&&r.userData.barrels&&(c.grip=[0,.08,.24],c.foregrip=[0,.14,.08]),this.weapon&&i.remove(this.weapon),this.weapon=r,this.presetName=s,this.twoHanded=!!c.twoHanded&&!!r,this.dualParts=null,this.hideLeftPreset=!!r&&(s==="gun1h"||s==="melee"||s==="item"),r&&r.userData.itemId&&pu[r.userData.itemId]){const l=pu[r.userData.itemId];c.grip=l.grip,c.rot=l.rot}if(this.leftAnchorRot=c.leftRot?new wn(...c.leftRot):new wn(.12,-.5,.15),r){r.scale.setScalar(c.scale);const l=fu(c.grip,c.scale,c.rot),u=[Ht.x-l.x,Ht.y-l.y,Ht.z-mc-l.z];if(r.position.set(...u),r.rotation.set(...c.rot),this.weaponBase={pos:u,rot:c.rot.slice()},c.foregrip){const d=fu(c.foregrip,c.scale,c.rot);this.leftHandHome={x:u[0]+d.x,y:u[1]+d.y,z:u[2]+d.z},this.foregripLocal=new I(...c.foregrip).multiplyScalar(c.scale)}else this.leftHandHome={x:-.34,y:Ht.y,z:Ht.z},this.foregripLocal=null;i.add(r),s==="duals"&&(this.dualParts=r.children.map(d=>({slide:d.userData.slide??null,slideHome:d.userData.slideHome??null,magazine:d.userData.magazine??null,magazineHome:d.userData.magazineHome??null})))}},play(r,s=performance.now()){r==="attack"&&(this.combo+=1),r==="reload"&&(this.reloadHand=(this.reloadHand??0)+1),r==="shoot"&&(this.lastShot=s,this.shotCount+=1),this.action=r,this.actionStarted=s},update(r=performance.now()){const s=Math.min(.05,Math.max(.001,(r-this.lastNow)/1e3));this.lastNow=r;const o=1e3/40;for(this.stepClock===void 0&&(this.stepClock=r-o,this.stepAccum=o),this.stepAccum=Math.min(this.stepAccum+s*1e3,o*3);this.stepAccum>=o;)this.stepAccum-=o,this.stepClock+=o;const a=this.stepClock,c=Math.max(0,(a-this.actionStarted)/1e3),u=Math.max(0,1-c/({block:.16,shoot:.16,equip:.35,attack:.3,land:.28,throw:.5,heal:1.05,detonate:.4}[this.action]??.3)),d=this.action==="shoot"&&u>0?Math.sin(Math.min(1,c/.12)*Math.PI):0,p=Math.min(1,s*40);this.smoothFade=(this.smoothFade??0)+(u-(this.smoothFade??0))*p,this.smoothKick=(this.smoothKick??0)+(d-(this.smoothKick??0))*p;const f=this.smoothFade,g=this.smoothKick;this.leftArm.rotation.set(0,0,0),this.rightArm.rotation.set(0,0,0),this.leftArm.position.set(-.34,Ht.y,Ht.z),this.rightArm.position.set(Ht.x,Ht.y,Ht.z);for(const P of[this.leftArm,this.rightArm])P.userData.fist&&(P.userData.fist.rotation.z=0,P.userData.fist.position.z=-mc),P.userData.forearm&&P.userData.forearm.scale.set(1,1,1);let _=0,m=0,h=0,w=1,E=0,S=0;const R=this.ads??0,b=Math.min(this.move??0,1.6),A=Math.min(1,b),N=a/(b>1.2?105:165);this.action==="reload"&&(_=(Kt(0,.35,c)-Kt(1.15,1.4,c))*.55,m=Kt(.35,.7,c)*(1-Kt(.75,1.05,c)),S=Kt(1.05,1.2,c)*(1-Kt(1.25,1.38,c)),h=S,w=1-Kt(.35,.55,c)+Kt(.9,1.1,c),E=Kt(.3,.5,c)*(1-Kt(.8,1,c))),this.leftArm.visible=!this.hideLeftPreset||this.action==="reload"&&E>.02||this.action==="heal";const y=this.action==="reload"&&this.dualParts?(this.reloadHand%2===0?-1:1)*.22*(_/.55):0;if(this.weapon&&this.weaponBase){const P=this.weaponBase,X=g*.007,k=this.action==="reload"&&m>.3&&m<.95?Math.sin(a/24)*.006:0;this.weapon.position.x=P.pos[0]+(.02-P.pos[0])*R-this.swayX*4e-4,this.weapon.position.y=P.pos[1]+(.09-P.pos[1])*R+Math.sin(a/620)*.004,this.weapon.position.z=P.pos[2]+X+Math.sin(N+Math.PI)*.025*A+k,this.weapon.rotation.x=P.rot[0]+_-g*.012+this.swayY*8e-4,this.weapon.rotation.y=P.rot[1]*(1-R)+this.swayX*8e-4,this.weapon.rotation.z=P.rot[2]+.3*(this.action==="reload"?_/.55:0)*.5+y,this.weapon.visible=!(this.action==="throw"&&c>=.22)}if(this.action==="attack"&&f>0){const P=this.combo%2===0,X=Math.sin(Math.min(1,c/.3)*Math.PI)*f;if(this.twoHanded&&this.weapon){const k=X;this.rightArm.position.z-=k*.5,this.rightArm.position.y+=k*.12,this.rightArm.rotation.x=-.85*k,this.rightArm.rotation.z=-1.15*k;const ie=this.leftArm.position;this.leftArm.position.set(ie.x,ie.y+k*.1,ie.z-k*.42),this.leftArm.rotation.set(-.75*k,0,.85*k),rs(this.rightArm,.9),rs(this.leftArm,.9)}else this.rightArm.position.z-=X*.44,this.rightArm.rotation.y=(P?-.9:.2)*X,this.rightArm.rotation.x=-.32*X,this.rightArm.rotation.z=(P?-1.1:.4)*X,this.leftArm.rotation.x=-.5*X,this.leftArm.position.z-=.14*X}else if(this.action==="block"&&f>0)this.leftArm.position.set(-.2,-.18,-.62),this.rightArm.position.set(.2,-.18,-.62),this.leftArm.rotation.x=-.45,this.rightArm.rotation.x=-.45;else if(this.action==="shoot"&&f>0)this.rightArm.position.z+=.011*g,this.rightArm.rotation.x-=.032*g,this.leftArm.position.z+=.006*g,this.leftArm.rotation.x-=.017*g;else if(this.action==="equip"&&f>0){const P=Math.max(0,1-c/.32);this.rightArm.position.y-=.3*P,this.rightArm.rotation.x+=.95*P,this.leftArm.rotation.x+=.35*P}else if(this.action==="land"&&f>0){const P=Math.sin(Math.min(1,c/.28)*Math.PI)*f;this.rightArm.position.y-=.16*P,this.leftArm.position.y-=.16*P,this.rightArm.rotation.x+=.5*P,this.leftArm.rotation.x+=.5*P}else if(this.action==="reload"){const P=_/.55;this.rightArm.position.y-=.06*P,this.rightArm.rotation.z=.32*P,this.rightArm.rotation.x=.18*P;const X=this.leftArm.position;this.leftArm.position.set(X.x-.06*E,X.y-.3*E-.12*(1-Kt(1.05,1.25,c))*Kt(1,1.1,c),X.z-.1*E),this.leftArm.rotation.set(-.9*E+.5*S,0,0),c>1.38&&(this.action="idle")}else if(this.action==="throw"&&f>0){const P=Kt(0,.22,c)*(1-Kt(.22,.34,c)),X=Kt(.24,.42,c);this.rightArm.position.z+=P*.28-X*.6,this.rightArm.position.y+=P*.16-X*.06,this.rightArm.rotation.x=.55*P-.75*X,this.rightArm.rotation.z=-.35*P}else if(this.action==="detonate"&&f>0){const P=Math.sin(Math.min(1,c/.32)*Math.PI);this.rightArm.position.z-=.16*P,this.rightArm.position.y-=.04*P,this.rightArm.rotation.x=-.5*P}else if(this.action==="heal"&&f>0){const P=Kt(0,.3,c)*(1-Kt(.78,1.02,c));this.rightArm.position.set(.3-.18*P,-.3+.1*P,-.18-.3*P),this.leftArm.position.set(-.34+.18*P,-.3+.08*P,-.18-.32*P),this.rightArm.rotation.x=-.5*P,this.leftArm.rotation.x=-.55*P,this.leftArm.rotation.z=.3*P}else this.action!=="idle"&&(this.action="idle");const M=!["block","reload","attack","throw","heal","detonate"].includes(this.action);this.weapon&&!this.twoHanded&&M&&(this.leftArm.position.set(-.42,-.6,-.28),this.leftArm.rotation.set(.4,.15,-.1),rs(this.leftArm,.5)),!this.weapon&&this.action==="idle"&&(this.rightArm.position.set(.3,-.58,-.2),this.leftArm.position.set(-.3,-.58,-.2),this.rightArm.rotation.x=.9,this.leftArm.rotation.x=.9,this.rightArm.rotation.z=-.15,this.leftArm.rotation.z=.15);const D=R*(1-m*.9);if(D>.001&&(this.rightArm.position.x+=(.1-this.rightArm.position.x)*D,this.rightArm.position.y+=.12*D,this.rightArm.position.z+=.08*D),A>.01){const P=Math.sin(N)*.05*A;this.leftArm.position.z+=P,this.rightArm.position.z-=P,this.leftArm.position.y+=Math.abs(Math.cos(N))*.02*A,this.rightArm.position.y+=Math.abs(Math.sin(N))*.02*A,this.leftArm.position.x+=Math.sin(N)*.045*A}this.leftArm.position.y+=Math.sin(a/900)*.006,this.rightArm.position.y+=Math.sin(a/900+.8)*.006;const B=this.bob??0;if(this.rig.rotation.z=B>0?Math.sin(a/190)*.012*B:0,B>0&&(this.leftArm.position.y+=Math.sin(a/95)*.03*B,this.rightArm.position.y+=Math.sin(a/95+1.7)*.03*B),this.rig.rotation.x=-this.swayY*.0016,this.rig.rotation.y=-this.swayX*.0016,M&&w>=1){const P=px(this);P&&mx(this,P)}this.action!=="attack"&&(rs(this.rightArm,this.weapon?.78:.42),rs(this.leftArm,this.twoHanded&&this.action!=="block"?.78:.3));const G=this.weapon;if(G){const P=G.userData;if(this.dualParts){const X=this.action==="reload"?this.reloadHand%2===0?1:0:-1;this.dualParts.forEach((k,ie)=>{const q=ie===X;k.magazine&&k.magazineHome&&(k.magazine.position.y=k.magazineHome.y-(q?m*.5:0),k.magazine.position.z=k.magazineHome.z+(q?m*.12:0),k.magazine.visible=!q||m<.92),k.slide&&k.slideHome&&(k.slide.position.z=k.slideHome.z+(q?h*.06:ie===0?g*.05:0))})}else P.magazine&&P.magazineHome&&(P.magazine.position.y=P.magazineHome.y-m*.5,P.magazine.position.z=P.magazineHome.z+m*.12,P.magazine.visible=m<.92),P.slide&&P.slideHome&&(P.slide.position.z=P.slideHome.z+Math.max(g*.05,h*.06));if(P.bolt&&P.boltHome&&(P.bolt.position.z=P.boltHome.z+h*.07),P.drum&&(P.drum.rotation.z=this.shotCount*1.05+h*1.2),P.barrels){const X=r-this.lastShot<200?14:2;this.spin+=(X-this.spin)*Math.min(1,s*6),P.barrels.rotation.z+=this.spin*s}P.flash&&this.action!=="shoot"&&(P.flash.visible=r-this.lastShot<60)}}}}function _x({camera:n,playerRoot:e,head:t,canvas:i}){n.position.set(0,1.62,0),e.add(n),t&&(t.visible=!1);const r=gx(n),s=76;let o=0,a=0,c=!1,l=0,u=0,d=!1,p=0,f=0,g=0,_=0;const m=E=>{c&&(o-=E.movementX*.0022,a=Sn.clamp(a-E.movementY*.002,-1.35,1.35),p+=E.movementX,f+=E.movementY,n.rotation.set(a,o,0,"YXZ"))},h=()=>{c=document.pointerLockElement===i},w=()=>{!("ontouchstart"in window)&&document.pointerLockElement!==i&&i.requestPointerLock()};return i.addEventListener("click",w),document.addEventListener("mousemove",m),document.addEventListener("pointerlockchange",h),{camera:n,rig:r,get yaw(){return o},set yaw(E){o=E,n.rotation.set(a,o,0,"YXZ")},lookBy(E,S){o-=E*.004,a=Sn.clamp(a-S*.004,-1.35,1.35),p+=E*2.5,f+=S*2.5,n.rotation.set(a,o,0,"YXZ")},setAim(E){l=E?1:0},setScope(E){d=!!E},getSway(){return{x:g,y:_}},updateView(E,S){u+=(l-u)*Math.min(1,E*10);const R=d?1:0,b=s-u*24-R*26+(S?5:0);Math.abs(n.fov-b)>.03&&(n.fov+=(b-n.fov)*Math.min(1,E*9),n.updateProjectionMatrix()),g+=(p-g)*Math.min(1,E*14),_+=(f-_)*Math.min(1,E*14),p*=Math.max(0,1-E*8),f*=Math.max(0,1-E*8)},dispose(){i.removeEventListener("click",w),document.removeEventListener("mousemove",m),document.removeEventListener("pointerlockchange",h),document.pointerLockElement===i&&document.exitPointerLock()}}}const Qs=1e3/40,gu=2e4,_u="lucha-libre:trailer-v1",pn=(n,e,t)=>new I(n,e,t),rt=Sn.lerp,as=n=>Math.min(1,Math.max(0,n)),_o=n=>n*n*(3-2*n),qn=(n,e,t)=>_o(as((n-e)/(t-e))),wr={x:.18,y:1.3,z:.45},Tr={x:.2,y:1.28,z:.45},xx=[1800,5e3,5740];function xu(n,e,t){const i=new ge,r=new ae(new Rt(.12,e,n),new ze({color:t,roughness:.45,metalness:.55}));i.add(r);const s=new ae(new Rt(.09,.2,.1),new ze({color:2895670,roughness:.8}));return s.position.set(0,-e/2-.08,n*.28),i.add(s),i}function vu(){const n=new ge,e=new ae(new Ri(.13,.46,4,10),new ze({color:3235228,roughness:.85}));e.position.y=-.26,e.castShadow=!0,n.add(e);const t=new ae(new bt(.145,.13,.09,10),new ze({color:2377082,roughness:.9}));t.position.y=-.5,n.add(t);const i=new ae(new Et(.14,12,10),new ze({color:14989722,roughness:.7}));return i.position.y=-.6,i.castShadow=!0,n.add(i),n}function Mu(n,e,t){if(n<=e[0][0]){t.pos.set(e[0][1],e[0][2],e[0][3]),t.rx=e[0][4],t.rz=e[0][5];return}for(let r=0;r<e.length-1;r+=1){const s=e[r],o=e[r+1];if(n>=s[0]&&n<=o[0]){const a=_o((n-s[0])/(o[0]-s[0]));t.pos.set(rt(s[1],o[1],a),rt(s[2],o[2],a),rt(s[3],o[3],a)),t.rx=rt(s[4],o[4],a),t.rz=rt(s[5],o[5],a);return}}const i=e[e.length-1];t.pos.set(i[1],i[2],i[3]),t.rx=i[4],t.rz=i[5]}const vx=[[0,-.4,1.52,.02,.35,.12],[300,-.4,1.52,.02,.35,.12],[1100,-.34,1.35,.08,.05,.05],[1200,-.34,1.35,.08,.05,.05],[1800,-.25,1.52,.05,1.05,-.45],[2400,-.4,1.52,.02,.35,.12],[3e3,-.4,1.52,.02,.35,.12],[3400,-.34,1.35,.08,.05,.05],[3550,-.34,1.35,.08,.05,.05],[5e3,-.25,1.52,.05,1.05,-.45],[5300,-.05,1.55,.14,.35,-.6],[5480,-.05,1.55,.3,.3,-.6],[5750,-.4,1.52,.02,.35,.12],[6600,-.4,1.52,.02,.35,.12]],Mx=[[0,.42,1.45,.04,.25,-.15],[300,.36,1.44,.14,.85,-.2],[2400,.42,1.45,.04,.25,-.15],[3e3,.42,1.45,.04,.25,-.15],[3400,.36,1.44,.14,.85,-.2],[6600,.36,1.44,.14,.85,-.2],[6900,.42,1.45,.04,.25,-.15]];function yx({scene:n,camera:e,playerRoot:t,head:i,parachute:r,rig:s,onDone:o}){const a=document.querySelector("#cinema"),c=document.querySelector("#cinema-subtitle"),l=document.querySelector("#cinema-final"),u=document.querySelector("#cinema-skip");let d=!1,p=0,f=0,g=null,_=0,m=-1,h=null,w=e.fov,E=null,S=!1,R=[];const b=xu(.34,.13,3356735),A=xu(.85,.15,4863268);b.position.set(wr.x,wr.y,wr.z),A.position.set(Tr.x,Tr.y,Tr.z),b.visible=!1,A.visible=!1,t.add(b,A);const N=vu(),y=vu();t.add(N,y);const M=new ae(new Et(.13,10,8),new ze({color:5913130,roughness:.7,metalness:.3}));M.position.set(.28,1.34,.42),M.visible=!1,t.add(M);const D=pn(3,.35,-11),B=[{at:300,run:()=>{b.visible=!0,Yi("mag")}},{at:1100,run:()=>Yi("mag")},{at:1800,run:()=>Yi("mag")},{at:2400,run:()=>{b.visible=!1,Yi("holster")}},{at:3e3,run:()=>{A.visible=!0,Yi("draw")}},{at:3400,run:()=>Yi("mag")},{at:5e3,run:()=>Yi("mag")},{at:5300,run:()=>tx()},{at:8800,run:()=>nx()},{at:13100,run:()=>{r.visible=!0,hu(),ix()}},{at:13600,run:()=>{M.visible=!0}},{at:14300,run:()=>{M.visible=!1,E=new ae(new Et(.16,10,8),new ze({color:5913130,roughness:.7,metalness:.3})),E.position.copy(t.position).add(pn(0,1.4,0)),n.add(E),S=!0}},{at:15800,run:()=>{rx();const re=new ae(new Et(.6,14,10),new Lt({color:16761963,transparent:!0,opacity:1}));re.position.copy(D),n.add(re),R.push({mesh:re,kind:"flash",born:15800});for(let Q=0;Q<10;Q+=1){const Y=new ae(new Et(.7+Math.random()*.7,10,8),new ze({color:3948616,transparent:!0,opacity:.75,roughness:1}));Y.position.copy(D).add(pn((Math.random()-.5)*2.4,.3+Math.random()*.6,(Math.random()-.5)*2.4)),n.add(Y),R.push({mesh:Y,kind:"smoke",born:15800+Math.random()*500,drift:pn((Math.random()-.5)*.8,1.1+Math.random()*.9,(Math.random()-.5)*.8)})}}},{at:17200,run:()=>{l?.classList.add("show"),ax()}},{at:17700,run:()=>{r.visible=!1;for(let re=0;re<4;re+=1){const Q=new ae(new Et(.4+Math.random()*.3,8,6),new ze({color:9078135,transparent:!0,opacity:.5,roughness:1}));Q.position.copy(t.position).add(pn((Math.random()-.5)*1.4,.2,(Math.random()-.5)*1.4)),n.add(Q),R.push({mesh:Q,kind:"smoke",born:17700,drift:pn((Math.random()-.5)*1.2,.5,(Math.random()-.5)*1.2)})}}},{at:19100,run:()=>a?.classList.add("fade")}],G=[{at:0,text:"PREPÁRATE PARA EL COMBATE"},{at:6e3,text:"SALTA SIN MIEDO AL PUEBLO"},{at:11e3,text:"DOMINA EL CIELO Y LAS CALLES"},{at:16500,text:""}];function P(re,Q){if(re<6e3){Q.pos.set(0,65,8),Q.yaw=.62;return}if(re<8600){const Y=qn(re,6e3,8600);Q.pos.set(Math.sin(Y*Math.PI)*1.1,65+Math.abs(Math.sin(re/130))*.1,rt(8,5.3,Y)),Q.yaw=Math.PI+(Y-.5)*.25;return}if(re<9400){const Y=as((re-8600)/800),de=as(Y/.258);Q.pos.set(0,de<1?rt(65,67.15,_o(de)):rt(67.15,69.3,_o((Y-.258)/.742)),rt(5.3,2.2,Y)),Q.yaw=Math.PI;return}if(re<11300){const Y=(re-9400)/1900;Q.pos.set(rt(0,1.2,Y),69.3-4.8*Y*Y,rt(2.2,-10.5,Y)),Q.yaw=Math.PI;return}if(re<13100){const Y=(re-11300)/1800;Q.pos.set(rt(1.2,2,Y),64.5-30*Y*Y,rt(-10.5,-11.5,Y)),Q.yaw=Math.PI;return}if(re<17700){const Y=as((re-13100)/4600);Q.pos.set(rt(2,4,Y),Math.max(0,34.5-7.5*((re-13100)/1e3)),rt(-11.5,-13,Y)),Q.yaw=Math.PI;return}Q.pos.set(4,0,-13),Q.yaw=Math.PI}function X(re){let Q=0;for(const Y of xx){const de=(re-Y)/260;de>0&&de<1&&(Q=Math.max(Q,Math.sin(de*Math.PI)))}return Q}const k={pos:pn(0,0,0),rx:0,rz:0},ie={pos:pn(0,0,0),rx:0,rz:0};function q(re){const Q=re<6600;N.visible=Q,y.visible=Q,Q&&(Mu(re,vx,k),N.position.copy(k.pos),N.rotation.set(k.rx,0,k.rz),Mu(re,Mx,ie),y.position.copy(ie.pos),y.rotation.set(ie.rx,0,ie.rz))}function pe(re){const Q=X(re);if(b.visible){const Y=qn(re,300,700);b.position.set(wr.x,rt(1.05,wr.y,Y)+Math.sin(re/150)*.012,wr.z+Q*.06),b.rotation.x=Q*.14-(1-Y)*.5}if(A.visible){const Y=qn(re,3e3,3400);A.position.set(Tr.x,rt(.72,Tr.y,Y)+Math.sin(re/170)*.014,rt(.6,Tr.z,Y)+Q*.07),A.rotation.x=Q*.12-(1-Y)*.6}}function Se(re){for(let Q=R.length-1;Q>=0;Q-=1){const Y=R[Q],de=(re-Y.born)/1e3;de<0||(Y.kind==="flash"?(Y.mesh.scale.setScalar(1+de*9),Y.mesh.material.opacity=Math.max(0,1-de*2.6),de>.45&&(n.remove(Y.mesh),R.splice(Q,1))):(Y.mesh.position.addScaledVector(Y.drift,Qs/1e3),Y.mesh.scale.setScalar(1+de*.7),Y.mesh.material.opacity=Math.max(0,.75-de*.34),de>2.3&&(n.remove(Y.mesh),R.splice(Q,1))))}}const Pe={pos:pn(0,65,8),yaw:0},He=pn(0,0,0),tt=pn(0,0,0),nt=pn(0,0,0),at=pn(0,0,0);function j(re){if(P(re,Pe),t.position.copy(Pe.pos),t.rotation.y=Pe.yaw,q(re),pe(re),S&&E){const Y=as((re-14300)/1500);nt.copy(t.position).add(pn(0,1.4,0)),E.position.lerpVectors(nt,D,Y),E.position.y+=Math.sin(Y*Math.PI)*2,E.rotation.x+=.22}Se(re);let Q=58;if(re<3e3){const Y=qn(re,0,3e3);He.set(rt(2.4,1.7,Y),rt(66.8,66.5,Y),rt(10.9,10.3,Y)),tt.set(.15,66.9,8),Q=54}else if(re<6e3){const Y=qn(re,3e3,6e3),de=rt(.85,2.15,Y);He.set(Math.sin(de)*3.4,66.35+Math.sin(Y*Math.PI)*.4,8+Math.cos(de)*3.4),tt.set(0,66.35,8),Q=50}else if(re<8600){const Y=qn(re,6e3,8600);nt.set(rt(4.2,-3.8,Y),rt(.9,1.5,Y),rt(2.6,-2.4,Y)),He.copy(t.position).add(nt),tt.copy(t.position).add(at.set(0,1.2,0)),Q=60}else if(re<11300){const Y=qn(re,8600,11300);nt.set(rt(3.2,2.2,Y),rt(2.6,1.8,Y),rt(5.5,4,Y)),He.copy(t.position).add(nt),tt.copy(t.position),Q=66}else if(re<14300){const Y=qn(re,11300,14300);nt.set(rt(8,11,Y),rt(3,2.5,Y),rt(11,14,Y)),He.copy(t.position).add(nt),tt.copy(t.position),Q=68}else if(re<16500){const Y=qn(re,14300,15400);nt.set(11,2.5,14),He.copy(t.position).add(nt),tt.lerpVectors(t.position,D,Y),Q=70}else{const Y=qn(re,16500,2e4),de=rt(2.2,3.7,Y),xt=rt(6.5,7.6,Y);He.set(t.position.x+Math.sin(de)*xt,t.position.y+rt(1.6,2.8,Y),t.position.z+Math.cos(de)*xt),tt.copy(t.position).add(at.set(0,1.35,0)),Q=52}He.x+=Math.sin(re/700)*.06,He.y+=Math.sin(re/560)*.05,e.position.copy(He),e.lookAt(tt),Math.abs(e.fov-Q)>.01&&(e.fov=Q,e.updateProjectionMatrix())}function te(re){let Q=-1;for(let Y=G.length-1;Y>=0;Y-=1)if(re>=G[Y].at){Q=Y;break}if(!(Q===m||!c)){if(m=Q,Q<0||!G[Q].text){c.classList.remove("show");return}c.textContent=G[Q].text,c.classList.add("show")}}function be(){hu();for(const re of R)n.remove(re.mesh);R=[],E&&n.remove(E),E=null,t.remove(b,A,M,N,y),r.visible=!1,i&&(i.visible=!1),s&&(s.visible=!0),h&&(h.add(e),e.position.set(0,1.62,0),e.rotation.set(0,0,0),e.fov=w,e.updateProjectionMatrix()),t.position.set(0,65,8),t.rotation.set(0,0,0),a&&(a.hidden=!0,a.classList.remove("play","fade")),c?.classList.remove("show"),l?.classList.remove("show"),document.removeEventListener("keydown",ke),u?.removeEventListener("click",Ae),d=!1,o?.()}function ke(re){re.code==="Space"&&(re.preventDefault(),Ae())}function Ae(){d&&be()}function Je(){try{return sessionStorage.getItem(_u)===null}catch{return!0}}function Vt(){if(!d){try{sessionStorage.setItem(_u,"1")}catch{}d=!0,p=0,f=0,g=null,_=0,m=-1,S=!1,w=e.fov,h=e.parent,i&&(i.visible=!0),s&&(s.visible=!1),n.attach(e),document.pointerLockElement&&document.exitPointerLock(),a&&(a.hidden=!1,requestAnimationFrame(()=>a.classList.add("play"))),document.addEventListener("keydown",ke),u?.addEventListener("click",Ae)}}function C(re){if(d)for(g===null&&(g=re),f+=Math.min(200,re-g),g=re;f>=Qs&&d;){f-=Qs,p+=1;const Q=p*Qs;for(;_<B.length&&Q>=B[_].at;)B[_].run(),_+=1;te(Q),j(Math.min(Q,gu)),Q>=gu&&be()}}return{get active(){return d},shouldPlay:Je,start:Vt,skip:Ae,update:C}}const Sx=650,Ex=2200,yu=9,bx=220,wx=2500,Su=13;function Tx(){return{slideUntil:0,slideReadyAt:0,slideDir:{x:0,z:-1},dashUntil:0,dashReadyAt:0,dashDir:{x:0,z:-1}}}function Ax(n,e,{grounded:t,sprinting:i}){return!t||!i||e<n.slideReadyAt||e<n.slideUntil?!1:(n.slideUntil=e+Sx,n.slideReadyAt=e+Ex,!0)}function Rx(n,e){return e<n.dashReadyAt||e<n.dashUntil?!1:(n.dashUntil=e+bx,n.dashReadyAt=e+wx,!0)}const Cx="lucha-libre",Px="lucha-libre:",qt={id:`local-${Math.random().toString(36).slice(2,9)}`,name:"Luchador",guest:!0,outfit:null,creator:!1},xo=new Set,Eu=new Set,Dx=[],vo=new Map;let Ma={};function bs(){return typeof window<"u"&&window.Legion&&window.Legion.SDK||null}function Fi(n){return Px+n}function No(n,e){for(const t of e)if(typeof n?.[t]=="function")return n[t].bind(n);return null}function _d(n){try{n?.game?.setRoomPlayers?.(Array.from(vo.values()))}catch{}}async function xd(){const n=bs();if(n){try{await n.init?.({gameSlug:Cx})}catch{}try{await n.game?.loadingStart?.()}catch{}let e=null;try{e=await n.auth?.getUser?.()}catch{}if(!e)try{e=await n.auth?.getGuest?.()}catch{}e&&typeof e=="object"&&(qt.id=e.id??e.playerId??qt.id,qt.name=e.name??e.displayName??e.username??qt.name,qt.guest=!!(e.guest??e.isGuest??!1),qt.creator=!!(e.isCreator??e.creator??e.role==="creator"));try{const t=await n.avatar?.getOutfitKey?.();t&&(qt.outfit=t,await n.character?.dress?.(t))}catch{}try{const t=No(n.api,["loadData","getData","load","get"]),i=t?await t("profile"):null;i&&typeof i=="object"&&localStorage.getItem(Fi("profile"))===null&&localStorage.setItem(Fi("profile"),JSON.stringify(i))}catch{}try{n.chat?.onMessage?.(t=>{Dx.push({...typeof t=="object"?t:{text:String(t)},at:Date.now()})}),n.chat?.attachBubble?.(qt.id)}catch{}vo.set(qt.id,{id:qt.id,name:qt.name}),_d(n);try{await n.game?.loadingEnd?.(),n.game?.gameplayStart?.()}catch{}for(const t of xo)t();return qt}for(const e of xo)e();return qt}function vd(){return qt}function Md(n){return xo.add(n),()=>xo.delete(n)}function yd(n){return Eu.add(n),()=>Eu.delete(n)}function Sd(n){if(n&&typeof n=="object"&&n.id){const e=vo.get(n.id)||{};vo.set(n.id,{...e,...n})}return Ma={...Ma,...n},_d(bs()),Ma}function Ed(n,e){localStorage.setItem(Fi(n),JSON.stringify(e));const t=No(bs()?.api,["saveData","setData","save","put"]);if(t)try{Promise.resolve(t(n,e)).catch(()=>{})}catch{}}function bd(n,e=null){const t=localStorage.getItem(Fi(n));return t===null?e:JSON.parse(t)}function Uc(){return qt.creator||!1}function wd(n=0){const e=No(bs()?.api,["submitScore","sendScore","reportScore"]);if(e)try{Promise.resolve(e("kills",n)).catch(()=>{})}catch{}try{const t=JSON.parse(localStorage.getItem(Fi("leaderboard"))||"[]");t.push({id:qt.id,name:qt.name,kills:n,at:Date.now()}),t.sort((i,r)=>r.kills-i.kills),localStorage.setItem(Fi("leaderboard"),JSON.stringify(t.slice(0,50)))}catch{}return n}function Td(n={}){const e=No(bs()?.api,["reportDeath","reportEvent"]);if(e)try{Promise.resolve(e("death",n)).catch(()=>{})}catch{}try{const t=JSON.parse(localStorage.getItem(Fi("deaths"))||"[]");t.push({at:Date.now(),id:qt.id,...n}),localStorage.setItem(Fi("deaths"),JSON.stringify(t.slice(-50)))}catch{}return!0}typeof window<"u"&&(window.Boxity={init:xd,getPlayer:vd,onPlayerJoin:Md,onPlayerLeave:yd,sendPlayerState:Sd,saveData:Ed,loadData:bd,isCreator:Uc,submitScore:wd,reportDeath:Td});const Oi=document.querySelector("#world"),sr=new b_({canvas:Oi,antialias:!0});sr.setPixelRatio(Math.min(window.devicePixelRatio,2));sr.shadowMap.enabled=!0;sr.shadowMap.type=zu;sr.outputColorSpace=mn;const ft=new Af;ft.background=new it(10213887);ft.fog=new Tc(10213887,90,260);const gn=new Cn(76,1,.1,500);ft.add(new Nf(14217983,6967612,2.15));const Fo=new zf(16774105,3.2);Fo.position.set(-35,75,35);Fo.castShadow=!0;Fo.shadow.mapSize.set(2048,2048);ft.add(Fo);const ui=(n,e=.82)=>new ze({color:n,roughness:e}),sn=(n,e,t,i,r={})=>{const s=new ae(new Rt(...e),ui(t));return s.position.set(...i),s.castShadow=r.castShadow??!0,s.receiveShadow=r.receiveShadow??!0,n.add(s),s},Ad=(n,e,t,i)=>{const r=new ae(new Ui(...e),ui(t));return r.rotation.x=-Math.PI/2,r.position.y=i,r.receiveShadow=!0,n.add(r),r},bn=new ge,It=new ge;ft.add(bn,It);Ad(bn,[18,18],6867123,65);sn(bn,[18,1.1,18],15137023,[0,64.35,0]);function Lx(n,e,t,i=1){const r=new ge,s=ui(16055551);for(const[o,a,c,l]of[[0,0,0,2.8],[2.4,.2,.2,2.2],[-2.2,.1,.1,2.1],[.8,1.1,0,2.2]]){const u=new ae(new Et(l,14,11),s);u.position.set(o,a,c),r.add(u)}r.position.set(n,e,t),r.scale.setScalar(i),bn.add(r)}for(let n=0;n<17;n+=1){const e=n*Math.PI*2/17;Lx(Math.cos(e)*47,49+n%3*3,Math.sin(e)*47,1.7)}sn(bn,[.32,.32,.32],4474961,[-7,65.16,5]);const Nc=new ae(new bt(.4,.46,1.85,16),ui(9517624));Nc.position.set(-7,66.15,5);Nc.castShadow=!0;bn.add(Nc);const Rd=new ae(new Et(.4,16,10),ui(9517624));Rd.position.set(-7,67.05,5);bn.add(Rd);sn(bn,[1,.12,.12],7830403,[-7,67.17,5]);const zi=new ge,Cd=new ae(new ei(1.6,.18,12,40),new ze({color:16765515,emissive:14263361,emissiveIntensity:.9,roughness:.3,metalness:.6}));Cd.position.y=2.15;zi.add(Cd);sn(zi,[1.7,.26,1.7],9069112,[0,.13,0]);sn(zi,[1.2,.2,1.2],7031343,[0,.36,0]);sn(zi,[.16,1.2,.16],6111269,[-1.5,1.1,0]);sn(zi,[.16,1.2,.16],6111269,[1.5,1.1,0]);zi.position.set(0,65,4.5);bn.add(zi);const Fc=[{shop:"guns",x:-6,z:-6.5,accent:"#7ec8ff",title:"🏪 ARMERÍA"},{shop:"supplies",x:0,z:-6.5,accent:"#7dffbd",title:"🎒 BOTIQUINES Y BOMBAS"},{shop:"abilities",x:6,z:-6.5,accent:"#d19bff",title:"⚡ TIENDA DE HABILIDADES"}];function Ix(n,e){const t=document.createElement("canvas");t.width=512,t.height=160;const i=t.getContext("2d");i.fillStyle="#101827",i.fillRect(0,0,512,160),i.strokeStyle=e,i.lineWidth=10,i.strokeRect(8,8,496,144),i.textAlign="center";let r=46;for(i.font=`bold ${r}px Inter, sans-serif`;i.measureText(n).width>470&&r>22;)r-=4,i.font=`bold ${r}px Inter, sans-serif`;i.fillStyle=e,i.fillText(n,256,72),i.fillStyle="#ffd875",i.font="bold 34px Inter, sans-serif",i.fillText("[E] Abrir tienda",256,126);const s=new Lf(t);return s.colorSpace=mn,s}for(const n of Fc){const e=new ge;sn(e,[3.4,1.05,1.1],7031343,[0,.52,0]),sn(e,[3.6,.12,1.3],9069112,[0,1.1,0]);for(const i of[-1,1])sn(e,[.14,2.6,.14],6111269,[i*1.6,1.3,-.4]);sn(e,[3.8,.14,1.6],3232381,[0,2.7,-.1]);const t=new ae(new Ui(3.1,1),new Lt({map:Ix(n.title,n.accent),side:rn}));t.position.set(0,2.05,.35),e.add(t),e.position.set(n.x,65,n.z),bn.add(e)}for(const[n,e,t,i]of[[0,-8.85,18,.24],[0,8.85,18,.24],[-8.85,0,.24,18],[8.85,0,.24,18]])sn(bn,[t,.22,i],14150133,[n,66.05,e]),sn(bn,[t,.18,i],12573162,[n,65.55,e]),sn(bn,[t,.85,i],15923452,[n,65.85,e]);const ya=new Map;function Oc(n,e={}){const t=`${n}|${e.transparent?1:0}|${e.opacity??1}|${e.roughness??.82}|${e.metalness??.15}`;return ya.has(t)||ya.set(t,new ze({color:n,roughness:e.roughness??.82,metalness:e.metalness??.15,transparent:!!e.transparent,opacity:e.opacity??1})),ya.get(t)}function he(n,e,t,i,r={}){const s=new ae(new Rt(...e),Oc(t,r));return s.position.set(...i),s.castShadow=r.castShadow??!1,s.receiveShadow=r.receiveShadow??!0,n.add(s),s}function Pn(n,e,t,i,r,s,o={}){const a=new ae(new bt(e,t,i,o.segments??10),Oc(r,o));return a.position.set(...s),a.castShadow=o.castShadow??!1,a.receiveShadow=!0,n.add(a),a}function Si(n,e,t,i,r={}){const s=new ae(new Et(e,r.segments??9,Math.max(6,(r.segments??9)-2)),Oc(t,r));return s.position.set(...i),s.castShadow=r.castShadow??!1,s.receiveShadow=!0,n.add(s),s}Ad(It,[200,200],6928482,0);sn(It,[20,.14,20],15323798,[0,.07,0]);for(const[n,e]of[[-13,0],[13,0],[0,-13],[0,13]])sn(It,[5,.1,5],13877401,[n,.08,e]);const At=new ge;At.position.set(0,0,-25);he(At,[11.6,.5,11.6],8014372,[0,.25,0],{castShadow:!0});he(At,[11,.12,11],15128509,[0,.56,0],{castShadow:!0});he(At,[2.6,.03,2.6],12729147,[0,.63,0]);he(At,[1.5,.03,1.5],3027768,[0,.64,0]);for(const[n,e,t,i]of[[0,5.42,11,.36],[0,-5.42,11,.36],[5.42,0,.36,11],[-5.42,0,.36,11]])he(At,[t,.56,i],11750214,[n,.28,e],{castShadow:!0});const zc=[[-5.2,-5.2],[5.2,-5.2],[-5.2,5.2],[5.2,5.2]];for(const[n,e]of zc){he(At,[.34,2.6,.34],13189955,[n,1.86,e],{castShadow:!0}),he(At,[.46,.16,.46],9383727,[n,3.2,e]);for(const t of[1.06,1.66,2.26])he(At,[.42,.3,.42],2572687,[n,t,e])}for(const n of[1.05,1.65,2.25]){for(const e of[-5.2,5.2])he(At,[10.4,.075,.075],15325373,[0,n,e]);for(const e of[-5.2,5.2])he(At,[.075,.075,10.4],15325373,[e,n,0])}for(const[n,e]of zc)he(At,[.1,.1,.26],14147043,[n,1.66,e+.26]),he(At,[.26,.1,.1],14147043,[n+.26,1.66,e]);he(At,[.1,1,.1],7304057,[6.3,.5,6.26]);he(At,[.1,1,.1],7304057,[7.3,.5,6.26]);for(let n=0;n<4;n+=1)he(At,[.9,.06,.12],10133928,[6.8,.15+n*.15,6.5-n*.16]);he(At,[.14,1.1,.14],3948616,[-5.2,3.7,-5.2]);he(At,[.5,.34,.5],16765515,[-5.2,4.4,-5.2]);he(At,[.2,.1,.2],3027768,[-5.2,4.62,-5.2]);for(const n of[-8.6,8.6])he(At,[.18,4.6,.18],4869975,[n,2.3,5.2],{castShadow:!0}),he(At,[1.5,.09,.09],4869975,[n+(n<0?.7:-.7),4.5,5.2]),he(At,[.56,.3,.42],2830132,[n+(n<0?1.35:-1.35),4.4,5.2]),he(At,[.4,.2,.06],16774084,[n+(n<0?1.35:-1.35),4.4,5.44]);It.add(At);const Yt=new ge;Yt.position.set(0,0,12);he(Yt,[3.2,.35,3.2],10133928,[0,.17,0],{castShadow:!0});Pn(Yt,1.25,1.35,.5,12107461,[0,.55,0],{segments:14});Pn(Yt,1.1,1.1,.12,4831462,[0,.78,0],{transparent:!0,opacity:.7,roughness:.2,segments:14});Pn(Yt,.16,.2,1.1,12107461,[0,1.2,0],{segments:10});Pn(Yt,.62,.68,.22,12107461,[0,1.8,0],{segments:14});Pn(Yt,.5,.5,.1,4831462,[0,1.94,0],{transparent:!0,opacity:.7,roughness:.2,segments:14});for(let n=0;n<3;n+=1){const e=Pn(Yt,.035,.035,.5,10213887,[Math.cos(n*2.1)*.18,2.2,Math.sin(n*2.1)*.18],{segments:6});e.rotation.x=Math.cos(n*2.1)*.25,e.rotation.z=Math.sin(n*2.1)*.25}for(let n=0;n<8;n+=1)he(Yt,[1.5,.07,1.05],n%2?11054515:10133928,[Math.sin(n*1.7)*2.6,.04,3.4+n*1.35]);for(const[n,e,t]of[[-2.6,-1.4,1.7],[2.6,-1.4,1.7],[-2.6,1.6,1.7],[2.6,1.6,1.7],[0,2.6,2.2],[0,-2.6,2.2]])he(Yt,[t,.66,.5],4160836,[n,.33,e],{castShadow:!0});for(const n of[-4.6,4.6])he(Yt,[.09,.44,.55],2830132,[n-.6,.22,0]),he(Yt,[.09,.44,.55],2830132,[n+.6,.22,0]),he(Yt,[1.7,.06,.16],10251069,[n,.45,-.14]),he(Yt,[1.7,.06,.16],10251069,[n,.45,.02]),he(Yt,[1.7,.06,.16],10251069,[n,.45,.18]),he(Yt,[1.7,.16,.06],10251069,[n,.72,-.24]),he(Yt,[1.7,.16,.06],10251069,[n,.92,-.24]);It.add(Yt);for(const[n,e,t]of[[-10,16,1],[10,19,1.15],[-14,-2,.95]]){const i=new ge;i.position.set(n,0,e),i.scale.setScalar(t),he(i,[.3,.22,.5],6045736,[-.18,.08,.1]),he(i,[.5,.22,.3],6045736,[.16,.08,-.12]),Pn(i,.24,.34,1.5,7031343,[0,.95,0],{segments:8,castShadow:!0}),Pn(i,.18,.26,1.3,7031343,[.07,2.2,.05],{segments:8,castShadow:!0}),Si(i,.16,6045736,[-.2,1.5,.14],{segments:8});const r=he(i,[1.5,.14,.14],7031343,[.5,2.9,.1]);r.rotation.z=-.5;const s=he(i,[.14,.14,1.2],7031343,[-.35,2.7,-.1]);s.rotation.x=.45;const o=he(i,[.9,.12,.12],7031343,[.9,3.3,.15]);o.rotation.z=-.8,Si(i,1.15,4165450,[.1,3.7,0],{segments:10,castShadow:!0}),Si(i,.85,5088090,[-.75,3.3,.2],{segments:9}),Si(i,.8,3504705,[.75,3.25,-.15],{segments:9}),Si(i,.5,5088090,[.15,4.4,.1],{segments:8}),Si(i,.09,15227226,[-.5,3.1,.45],{segments:6}),Si(i,.09,15905076,[.85,3.5,.4],{segments:6}),It.add(i)}for(const[n,e]of[[-8,8],[8,8],[-8,-8],[8,-8]]){const t=new ge;t.position.set(n,0,e),Pn(t,.3,.4,.5,3948616,[0,.25,0],{segments:10}),Pn(t,.09,.13,2.6,2830132,[0,1.75,0],{segments:10,castShadow:!0}),he(t,[.44,.07,.16],2830132,[.22,2.95,0]),he(t,[.4,.4,.4],1909030,[0,3.25,0]);for(const[s,o]of[[.14,0],[-.14,0],[0,.14],[0,-.14]])he(t,[.2,.3,.02],16771496,[s,3.25,o],{transparent:!0,opacity:.85,roughness:.3});const i=Pn(t,.02,.3,.24,1909030,[0,3.56,0],{segments:4});i.rotation.y=Math.PI/4;const r=Si(t,.07,16774084,[0,3.22,0],{segments:8});r.material=new Lt({color:16771496}),It.add(t)}const Bc=[],bu=[16747110,16042594,6924776,12684e3,7653524,15896495],Pd={transparent:!0,opacity:.6,roughness:.15,metalness:.4};function Ar(n,e,t,i,r){const s=new ge;he(s,[.95,.95,.1],15984335,[0,0,0]),he(s,[.72,.72,.06],10216179,[0,0,.05],Pd),he(s,[1.14,.1,.16],13616043,[0,-.56,.06]),r&&(he(s,[.28,.82,.05],7420448,[-.66,0,.05]),he(s,[.28,.82,.05],7420448,[.66,0,.05])),s.position.set(e,2.45,t),s.rotation.y=i,n.add(s)}for(let n=0;n<16;n+=1){const e=n*Math.PI*2/16,t=Math.cos(e)*42,i=Math.sin(e)*42,r=n%3===0?9:7,s=n%3===0?8:7,o=3.5+n%3*.25,a=new ge,c=o+.55;he(a,[r+.35,.5,s+.35],9407364,[0,.25,0],{castShadow:!0}),he(a,[r,o,s],bu[n%bu.length],[0,o/2+.5,0],{castShadow:!0});for(const p of[-1,1])for(const f of[-1,1])he(a,[.3,o,.3],15984335,[p*(r/2-.15),o/2+.5,f*(s/2-.15)],{castShadow:!0});const l=s/2+.03;if(he(a,[1.56,2.34,.14],7160867,[0,1.5,l],{castShadow:!0}),he(a,[.68,2.12,.1],9067051,[-.37,1.45,l+.05]),he(a,[.68,2.12,.1],9067051,[.37,1.45,l+.05]),he(a,[.06,.22,.06],16765515,[-.13,1.4,l+.13]),he(a,[.06,.22,.06],16765515,[.13,1.4,l+.13]),he(a,[2.1,.16,1.1],11575434,[0,.58,l+.55],{castShadow:!0}),Ar(a,-r*.31,s/2+.06,0,!0),Ar(a,r*.31,s/2+.06,0,!0),Ar(a,r/2+.06,s*.2,-Math.PI/2,!1),Ar(a,r/2+.06,-s*.2,-Math.PI/2,!1),Ar(a,-r/2-.06,s*.2,Math.PI/2,!1),Ar(a,0,-s/2-.06,Math.PI,!1),n%3===0){he(a,[1.7,.1,.9],9069112,[r*.31,1.85,s/2+.45],{castShadow:!0});for(let p=0;p<3;p+=1)he(a,[.05,.4,.05],3948616,[r*.31-.7+p*.7,2.1,s/2+.86])}he(a,[r+.5,.14,s+.5],10248010,[0,c-.07,0],{castShadow:!0});for(const[p,f,g,_]of[[0,(s+.5)/2-.09,r+.5,.18],[0,-((s+.5)/2-.09),r+.5,.18],[(r+.5)/2-.09,0,.18,s+.5],[-((r+.5)/2-.09),0,.18,s+.5]])he(a,[g,.34,_],8733767,[p,c+.14,f]);he(a,[.66,1.15,.66],10571839,[r*.24,c+.5,-s*.18],{castShadow:!0}),he(a,[.8,.14,.8],7224110,[r*.24,c+1.1,-s*.18]),he(a,[.16,.16,.5],8211002,[r*.24,c+.72,-s*.18-.4]);const u=4,d=s/2+.05;for(let p=0;p<5;p+=1){const f=c*(5-p)/5,g=d+(p+.5)*u/5;he(a,[2.1,f,u/5+.04],11963232,[0,f/2,g],{castShadow:p===0})}for(const p of[-1,1])he(a,[.08,.08,u],6042668,[p*1,c*.5+.45,d+u/2]);he(a,[.1,.5,.1],3948616,[-r*.31,2.75,s/2+.62]),he(a,[.6,.42,.05],3027768,[-r*.31,2.52,s/2+.66]),a.position.set(t,0,i),a.rotation.y=-e,It.add(a),Bc.push({x:t,z:i,angle:e,width:r,depth:s,roofHeight:c,stairLength:u})}const Sa=Io.filter(n=>n.type==="melee"&&n.id!=="fists");for(let n=0;n<Sa.length;n+=1){const e=n*Math.PI*2/Sa.length,t=Sa[n],i=t.createMesh();i.scale.setScalar(.85),i.position.set(Math.cos(e)*15,.65,Math.sin(e)*15-5),i.rotation.y=e,i.userData.weaponId=t.id,It.add(i);const r=new ae(new bt(.42,.42,.08,20),ui(16766814));r.position.set(i.position.x,.05,i.position.z),It.add(r)}const Hc=[];function _s(n,e){let t=0;for(const i of Bc){const r=n-i.x,s=e-i.z,o=Math.cos(i.angle),a=Math.sin(i.angle),c=r*o+s*a,l=-r*a+s*o;Math.abs(c)<=i.width/2&&Math.abs(l)<=i.depth/2&&(t=Math.max(t,i.roofHeight));const u=i.depth/2+.05,d=u+i.stairLength;if(Math.abs(c)<1.15&&l>=u&&l<=d){const p=(l-u)/i.stairLength;t=Math.max(t,i.roofHeight*(1-p))}}Math.abs(n)<5.8&&e<=-19.2&&e>=-30.8&&(t=Math.max(t,.6)),Math.abs(n)>6.2&&Math.abs(n)<7.4&&e<-17.6&&e>=-19.2&&(t=Math.max(t,.6*Math.min(1,(-17.6-e)/1.6)));for(const i of Hc)Math.abs(n-i.x)<=i.hx&&Math.abs(e-i.z)<=i.hz&&(t=Math.max(t,i.h));return t}const Zt=.45,lr=[],Kr=[];for(const n of Fc)lr.push({minX:n.x-1.7,maxX:n.x+1.7,minZ:n.z-.55,maxZ:n.z+.55,bottom:65,top:66.65});lr.push({minX:-1.7,maxX:1.7,minZ:10.3,maxZ:13.7,bottom:0,top:.9});for(const n of[-4.6,4.6])lr.push({minX:n-.95,maxX:n+.95,minZ:11.55,maxZ:12.45,bottom:0,top:1});for(const[n,e]of[[-10,16],[10,19],[-14,-2]])Kr.push({x:n,z:e,r:.45,bottom:0,top:6});for(const[n,e]of[[-8,8],[8,8],[-8,-8],[8,-8]])Kr.push({x:n,z:e,r:.3,bottom:0,top:3.7});for(const[n,e]of zc)Kr.push({x:n,z:e-25,r:.42,bottom:0,top:3.3});for(const n of[-8.6,8.6])Kr.push({x:n,z:-19.8,r:.32,bottom:0,top:4.7});Kr.push({x:-7,z:5,r:.6,bottom:65,top:67.2});const Ux=3816770;function Zr(n,e,t,i){he(It,[t,.06,i],Ux,[n,.03,e])}function Ln(n,e,t,i){he(It,[t,.1,i],11581117,[n,.05,e])}function kc(n,e,t){for(let i=n;i<=e;i+=3.4)he(It,[1.7,.02,.2],15913547,[i,.07,t])}function Gc(n,e,t){for(let i=n;i<=e;i+=3.4)he(It,[.2,.02,1.7],15913547,[t,.07,i])}Zr(19.9,-25,28.2,6);Zr(-19.9,-25,28.2,6);Zr(0,24,68,6);Zr(-34,-.5,6,55);Zr(34,-.5,6,55);Zr(0,-14.6,6,9.6);kc(7.4,33,-25);kc(-33,-7.4,-25);kc(-32,32,24);Gc(-26,25,-34);Gc(-26,25,34);Gc(-18,-11.5,0);Ln(19.9,-28.7,28.2,1.3);Ln(19.9,-21.3,28.2,1.3);Ln(-19.9,-28.7,28.2,1.3);Ln(-19.9,-21.3,28.2,1.3);Ln(0,20.7,68,1.3);Ln(0,27.3,68,1.3);Ln(-36.6,-.5,1.3,55);Ln(-30.3,-.5,1.3,55);Ln(36.6,-.5,1.3,55);Ln(30.3,-.5,1.3,55);Ln(-3.7,-14.6,1.3,9.6);Ln(3.7,-14.6,1.3,9.6);for(const[n,e,t,i]of[[0,-47.5,97,1],[0,47.5,97,1],[-47.5,0,1,97],[47.5,0,1,97]])he(It,[t,3,i],9407364,[n,1.5,e],{castShadow:!0}),he(It,[t+.2,.25,i+.2],7224110,[n,3.12,e]),lr.push({minX:n-t/2,maxX:n+t/2,minZ:e-i/2,maxZ:e+i/2,bottom:0,top:3});function Dd(n,e,t,i,r,s){he(It,[t,r,i],s,[n,r/2,e],{castShadow:!0}),he(It,[t+.2,.14,i+.2],7224110,[n,r+.07,e]),lr.push({minX:n-t/2,maxX:n+t/2,minZ:e-i/2,maxZ:e+i/2,bottom:0,top:r}),Hc.push({x:n,z:e,hx:t/2,hz:i/2,h:r})}for(const[n,e,t,i,r,s]of[[13,-25,5,.7,2.4,10248010],[-13,-25,5,.7,2.4,10248010],[22,-21.5,6,.7,1.35,11054515],[-22,-28.5,6,.7,1.35,11054515],[12,21.5,6,.7,1.35,11054515],[-12,26.5,6,.7,1.35,11054515],[30.9,-12,.7,5,2.4,10248010],[-30.9,10,.7,5,2.4,10248010],[16,8,4,.7,1.35,11054515],[-16,8,4,.7,1.35,11054515]])Dd(n,e,t,i,r,s);for(const[n,e]of[[8,-21.5],[-8,-28.5],[18,26.5],[-18,21.5],[31.5,16],[-31.5,-16],[-2.9,-17]])Dd(n,e,2.4,.55,.95,13225684);function ws(n,e,t,i=!1){const r=new ge;he(r,[4.2,.72,1.8],t,[0,.66,0],{castShadow:!0}),he(r,[2.2,.6,1.62],10216179,[-.1,1.28,0],Pd),he(r,[2.3,.5,1.7],t,[-.1,1.66,0],{castShadow:!0});for(const[a,c]of[[1.35,.82],[-1.35,.82],[1.35,-.82],[-1.35,-.82]]){const l=Pn(r,.33,.33,.24,1909030,[a,.33,c],{segments:10});l.rotation.x=Math.PI/2}he(r,[.1,.16,.42],16774084,[2.12,.72,.55]),he(r,[.1,.16,.42],16774084,[2.12,.72,-.55]),he(r,[.1,.14,.42],12729147,[-2.12,.72,.55]),he(r,[.1,.14,.42],12729147,[-2.12,.72,-.55]),r.position.set(n,0,e),i&&(r.rotation.y=Math.PI/2),It.add(r);const s=i?1.05:2.2,o=i?2.2:1.05;lr.push({minX:n-s,maxX:n+s,minZ:e-o,maxZ:e+o,bottom:0,top:1.4}),Hc.push({x:n,z:e,hx:s,hz:o,h:1.4})}ws(24,-26.9,12729147);ws(-24,-23.1,3042776);ws(28,25.8,15315516);ws(-28,22.2,5088090);ws(2.2,-12.4,3042776,!0);function Nx(n){n.updateWorldMatrix(!0,!0);const e=new Map,t=[];n.traverse(i=>{i.isMesh&&!i.userData.weaponId&&t.push(i)});for(const i of t){const r=i.geometry.clone().applyMatrix4(i.matrixWorld),s=i.material.uuid;e.has(s)||e.set(s,{material:i.material,geometries:[],casts:!1});const o=e.get(s);o.geometries.push(r),o.casts=o.casts||i.castShadow}for(const i of t)i.removeFromParent(),i.geometry.dispose();for(const{material:i,geometries:r,casts:s}of e.values()){const o=r.length>1?w_(r):r[0];if(!o)continue;const a=new ae(o,i);a.castShadow=s,a.receiveShadow=!0,n.add(a);for(const c of r)c!==o&&c.dispose()}}Nx(It);function wu(n){const e=n.y+1.7;for(const t of lr){if(n.y>=t.top-.55||e<=t.bottom)continue;const i=Math.max(t.minX,Math.min(n.x,t.maxX)),r=Math.max(t.minZ,Math.min(n.z,t.maxZ)),s=n.x-i,o=n.z-r,a=s*s+o*o;if(!(a>=Zt*Zt))if(a>1e-6){const c=Math.sqrt(a);n.x=i+s/c*Zt,n.z=r+o/c*Zt}else{const c=n.x-t.minX,l=t.maxX-n.x,u=n.z-t.minZ,d=t.maxZ-n.z,p=Math.min(c,l,u,d);p===c?n.x=t.minX-Zt:p===l?n.x=t.maxX+Zt:p===u?n.z=t.minZ-Zt:n.z=t.maxZ+Zt}}for(const t of Kr){if(n.y>=t.top-.55||e<=t.bottom)continue;const i=n.x-t.x,r=n.z-t.z,s=i*i+r*r,o=t.r+Zt;if(s>=o*o||s<=1e-6)continue;const a=Math.sqrt(s);n.x=t.x+i/a*o,n.z=t.z+r/a*o}for(const t of Bc){if(n.y>=t.roofHeight-.55)continue;const i=n.x-t.x,r=n.z-t.z,s=Math.cos(t.angle),o=Math.sin(t.angle),a=i*s+r*o,c=-i*o+r*s,l=t.width/2,u=t.depth/2,d=Math.max(-l,Math.min(a,l)),p=Math.max(-u,Math.min(c,u)),f=a-d,g=c-p,_=f*f+g*g;if(_>=Zt*Zt)continue;let m=a,h=c;if(_>1e-6){const w=Math.sqrt(_);m=d+f/w*Zt,h=p+g/w*Zt}else{const w=l+Zt-Math.abs(a),E=u+Zt-Math.abs(c);w<E?m=(a<0?-1:1)*(l+Zt):h=(c<0?-1:1)*(u+Zt)}n.x=t.x+m*s-h*o,n.z=t.z+m*o+h*s}}function Vc(n=3503301){const e=new ge,t=new ae(new Ri(.36,.58,5,10),ui(n));t.position.y=1.03,t.castShadow=!0,e.add(t);const i=new ae(new Et(.28,16,12),ui(14989722));i.position.y=1.8,i.castShadow=!0,e.add(i);for(const r of[-1,1]){const s=new ae(new Ri(.14,.45,4,8),ui(3160912));s.position.set(r*.2,.43,0),e.add(s)}return{root:e,head:i}}function Fx(){const n=new ge,e=new ae(new Ui(1.1,.16),new Lt({color:2106412,transparent:!0,opacity:.85,side:rn,depthWrite:!1}));n.add(e);const t=new ae(new Ui(1.02,.1),new Lt({color:4906624,side:rn,depthWrite:!1}));return t.position.z=.012,t.renderOrder=1,n.add(t),{group:n,fill:t}}const Ox=await xd()??vd(),Ye=bd("profile",{}),Ld={pistol:{mag:12,reserve:36},revolver:{mag:6,reserve:24},duals:{mag:24,reserve:72},ak27:{mag:30,reserve:90},shotgun:{mag:6,reserve:24},sniper:{mag:5,reserve:20},mg:{mag:100,reserve:200}},so=["bandage","medkit"],zx=["grenade","bomb","molotov","c4"],Tu=Array.isArray(Ye.ownedWeapons)?Ye.ownedWeapons:[],O={health:Number(Ye.health)||100,maxHealth:Number(Ye.maxHealth)||100,money:Number(Ye.money)||0,kills:Number(Ye.kills)||0,rebirths:Number(Ye.rebirths)||0,strength:Number(Ye.strength)||0,weaponId:Gn[Ye.weaponId]?Ye.weaponId:"fists",ownedWeapons:Array.isArray(Ye.ownedWeapons)?[...new Set(["fists","pistol","ak27",...Ye.ownedWeapons])]:["fists","pistol","ak27"],ownedItems:Array.isArray(Ye.ownedItems)?[...new Set(["rookie-belt",...Ye.ownedItems])]:["rookie-belt"],itemId:Ye.itemId||"rookie-belt",supplies:{bandage:Math.max(0,Number(Ye.supplies?.bandage??0))||0,energy:Math.max(0,Number(Ye.supplies?.energy??0))||0,medkit:Math.max(0,Number(Ye.supplies?.medkit??1))||0,grenade:Math.max(0,Number(Ye.supplies?.grenade??0))||0,bomb:Math.max(0,Number(Ye.supplies?.bomb??1))||0,molotov:Math.max(0,Number(Ye.supplies?.molotov??0))||0,c4:Math.max(0,Number(Ye.supplies?.c4??0))||0,vest:Math.max(0,Number(Ye.supplies?.vest??0))||0},shield:Math.max(0,Number(Ye.shield??0))||0,abilities:Ye.abilities&&typeof Ye.abilities=="object"?{...Ye.abilities}:{},equippedAbility:Ic[Ye.equippedAbility]?Ye.equippedAbility:null,pistolId:Gn[Ye.pistolId]?.category==="pistols"&&Tu.includes(Ye.pistolId)?Ye.pistolId:"pistol",rifleId:Gn[Ye.rifleId]?.category==="rifles"&&Tu.includes(Ye.rifleId)?Ye.rifleId:"ak27",utilityId:so.includes(Ye.utilityId)?Ye.utilityId:"medkit",explosiveId:Dn[Ye.explosiveId]?.slot==="explosive"?Ye.explosiveId:"bomb",slot:["melee","gun1","gun2","explosive","heal"].includes(Ye.slot)?Ye.slot:"gun1",ammo:Object.fromEntries(Object.entries(Ld).map(([n,e])=>[n,{mag:Math.min(e.mag,Math.max(0,Number(Ye.ammo?.[n]?.mag??e.mag)))||0,reserve:Math.max(0,Number(Ye.ammo?.[n]?.reserve??e.reserve))||0}]))};O.maxHealth=Math.max(100,O.maxHealth);O.health=Math.min(O.maxHealth,O.health);const xs=Vc();ft.add(xs.root);const Xe=_x({camera:gn,playerRoot:xs.root,head:xs.head,canvas:Oi}),ee=xs.root;ee.position.set(0,65,8);const Vn=new ge,Bx=new ae(new Et(1.7,18,10,0,Math.PI*2,0,Math.PI/2),new ze({color:16736109,roughness:.85,side:rn}));Vn.add(Bx);const Id=[];for(let n=0;n<6;n+=1){const e=n*Math.PI/3;Id.push(new I(Math.cos(e)*1.6,.1,Math.sin(e)*1.6),new I(0,-2.2,0))}Vn.add(new Df(new Qt().setFromPoints(Id),new Rc({color:2830132})));Vn.position.y=3.6;Vn.visible=!1;ee.add(Vn);const pi=new ae(new ei(.95,.06,10,32),new Lt({color:16777215,transparent:!0,opacity:.85}));pi.rotation.x=-Math.PI/2;pi.position.y=.18;pi.visible=!1;ee.add(pi);const un=[];let di=1,or=!1,Wc=!1,zt="sky",ln=0,nn=!1,Au=!1,Ru=0,Cu=0,Pu=0,Du;const jt=new Set,Kn=new Set;let Xc=!1,ji=!1;const Yn=Tx();let Pr=null,Lu=0;const Dr=[],oo=[],ao=[],co=["melee","gun1","gun2","explosive","heal"],Hx=[{id:"melee",label:"👊 Lucha"},{id:"pistols",label:"🔫 Pistolas"},{id:"rifles",label:"🔥 Armas"}],dt={activeId:null,endsAt:0,readyAt:0,data:{}},Pi=[];let qc=!1,wi=65,Ei=!1,Di=null,Ea=0,vs=!1,Ud=0,ss="pistols",Yc=0;const Le={room:document.querySelector("#room-count"),status:document.querySelector("#room-status"),health:document.querySelector("#health"),damage:document.querySelector("#damage"),money:document.querySelector("#money"),kills:document.querySelector("#kills"),medkits:document.querySelector("#medkits"),bombs:document.querySelector("#bombs"),shield:document.querySelector("#shield"),ability:document.querySelector("#ability"),rebirths:document.querySelector("#rebirths"),rebirth:document.querySelector("#rebirth"),zone:document.querySelector("#zone"),weapon:document.querySelector("#weapon-label"),ammo:document.querySelector("#ammo"),shopModal:document.querySelector("#shop-modal"),shopTitle:document.querySelector("#shop-title"),shopTabs:document.querySelector("#shop-tabs"),shopItems:document.querySelector("#shop-items"),shopClose:document.querySelector("#shop-close"),training:document.querySelector("#training"),portal:document.querySelector("#portal"),toast:document.querySelector("#toast"),dev:document.querySelector("#dev-simulate"),hotbarSlots:Array.from(document.querySelectorAll(".hotbar-slot")),mute:document.querySelector("#mute"),crosshair:document.querySelector("#crosshair"),damageIndicator:document.querySelector("#damage-indicator"),damageVignette:document.querySelector("#damage-vignette")},kx={fists:"Puños",bat:"Bate",pipe:"Tubería",chair:"Silla",extinguisher:"Extintor",hammer:"Martillo",pistol:"Pistola",revolver:"Revólver",duals:"Duales",ak27:"AK-27",shotgun:"Escopeta",sniper:"Francotirador",mg:"Ametralladora",grenade:"Granada",bomb:"Dinamita",molotov:"Molotov",c4:"C4",bandage:"Vendas",medkit:"Botiquín"};for(const n of Le.hotbarSlots)n.addEventListener("click",()=>Mo(n.dataset.slot)),n.addEventListener("touchstart",e=>{e.preventDefault(),Mo(n.dataset.slot)},{passive:!1});Le.mute&&Le.mute.addEventListener("click",()=>{Le.mute.textContent=$_()?"🔇":"🔊"});function Iu(n){const e=O.ammo[n];return e?`${e.mag}/${e.reserve}`:""}function Gx(){const n={melee:{id:O.weaponId,count:""},gun1:{id:O.pistolId,count:Iu(O.pistolId)},gun2:{id:O.rifleId,count:Iu(O.rifleId)},explosive:{id:O.explosiveId,count:`x${O.supplies[O.explosiveId]??0}`},heal:{id:O.utilityId,count:`x${O.supplies[O.utilityId]??0}`}};for(const e of Le.hotbarSlots){const t=n[e.dataset.slot];if(!t)continue;const i=e.querySelector(".slot-name"),r=e.querySelector(".slot-count");i&&(i.textContent=kx[t.id]??i.textContent),r&&(r.textContent=t.count),e.classList.toggle("active",O.slot===e.dataset.slot)}}function ye(n){Le.toast.textContent=n,Le.toast.classList.add("visible"),clearTimeout(Du),Du=setTimeout(()=>Le.toast.classList.remove("visible"),1800)}function Nd(){const n=Gn[O.weaponId],e=Ni.find(t=>t.id===O.itemId)??Ni[0];return Math.round((n.damage+O.strength+(e.damage??0))*(1+O.rebirths*.2))}function Vx(){return Gn[O.weaponId]??Gn.fists}function Bt(){Ed("profile",O)}function Wx(n){Di=n,Le.shopTitle.textContent=n==="guns"?"🏪 Armería":n==="abilities"?"⚡ Tienda de Habilidades":"🎒 Botiquines y Bombas",hi(),Le.shopModal.hidden=!1,document.pointerLockElement&&document.exitPointerLock()}function $c(){Di=null,Le.shopModal.hidden=!0}function $i(n,e,t){if(O.money<t){ye("No tienes suficiente dinero.");return}O.money-=t,O.ammo[n].reserve+=e,Es(),Bt(),pt(),hi(),ye(`Munición +${e} (reserva: ${O.ammo[n].reserve}).`)}function Xx(n,e,t){if(t){ye(`🔒 Necesitas ${n.requiredKills.toLocaleString("es-ES")} kills para la ${n.name}.`);return}if(!e){if(O.money<n.price){ye("No tienes suficiente dinero.");return}O.money-=n.price,O.ownedWeapons.push(n.id);const i=Ld[n.id];i&&(O.ammo[n.id]={mag:i.mag,reserve:i.reserve}),Es()}n.type==="gun"?n.category==="pistols"?(O.pistolId=n.id,O.slot="gun1"):(O.rifleId=n.id,O.slot="gun2"):(O.weaponId=n.id,O.slot="melee"),Bt(),Ur(),pt(),hi(),ye(`${n.name} equipado.`)}function qx(n){if(n.price&&O.money<n.price){ye("No tienes suficiente dinero.");return}n.price&&(O.money-=n.price),O.abilities[n.id]=1,Es(),O.equippedAbility=n.id,dt.readyAt=0,Bt(),pt(),hi(),ye(`${n.name} comprada y equipada en [F] (3.0s).`)}function Yx(n){O.equippedAbility=n.id,Bt(),pt(),hi(),ye(`${n.name} equipada en [F].`)}function $x(n,e,t){if(O.money<t){ye("No tienes suficiente dinero.");return}O.money-=t,O.abilities[n.id]=e+1,Es(),Bt(),pt(),hi(),ye(`${n.name} mejorada a Nv${e+1} (${(Uo(e+1)/1e3).toFixed(1)}s).`)}function hi(){if(Le.shopItems.replaceChildren(),!Di)return;const n=(e,t,i,r)=>{const s=document.createElement("div");s.className="catalog-item",r&&Object.assign(s.style,r);const o=document.createElement("span");o.textContent=e;const a=document.createElement("button");return a.textContent=t,a.addEventListener("click",i),s.append(o,a),Le.shopItems.append(s),s};if(Di==="guns"){Le.shopTabs.replaceChildren();for(const e of Hx){const t=document.createElement("button");t.textContent=e.label,t.className="shop-tab",ss===e.id&&t.classList.add("active"),t.addEventListener("click",()=>{ss=e.id,hi()}),Le.shopTabs.append(t)}for(const e of Io.filter(t=>t.category===ss)){const t=O.ownedWeapons.includes(e.id),i=e.category==="pistols"?O.pistolId===e.id:e.category==="rifles"?O.rifleId===e.id:O.weaponId===e.id,r=!!e.requiredKills&&O.kills<e.requiredKills,s=e.requiredKills?`⚔️ ${e.requiredKills.toLocaleString("es-ES")} Kills + $${e.price.toLocaleString("es-ES")}`:e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis";n(`${e.name} · ${s}${r?" · 🔒":""}`,i?"Equipado":t?"Equipar":"Comprar",()=>Xx(e,t,r))}if(ss==="melee")for(const e of Ni.filter(t=>t.type==="belt")){const t=O.ownedItems.includes(e.id),i=O.itemId===e.id;n(`${e.name} · ${e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis"}`,i?"Equipado":t?"Equipar":"Comprar",()=>{if(!t){if(O.money<e.price){ye("No tienes suficiente dinero.");return}O.money-=e.price,O.ownedItems.push(e.id)}O.itemId=e.id,Bt(),pt(),hi(),ye(`${e.name} equipado.`)})}else ss==="pistols"?(n("🔩 Munición de Pistola (+36) · $60","Comprar",()=>$i("pistol",36,60)),n("🔩 Munición de Revólver (+24) · $100","Comprar",()=>$i("revolver",24,100)),n("🔩 Munición de Pistolas Duales (+72) · $130","Comprar",()=>$i("duals",72,130))):(n("🔩 Munición de AK-27 (+90) · $120","Comprar",()=>$i("ak27",90,120)),n("🔩 Munición de Escopeta (+24) · $150","Comprar",()=>$i("shotgun",24,150)),n("🔩 Munición de Francotirador (+20) · $200","Comprar",()=>$i("sniper",20,200)),n("🔩 Munición de Ametralladora (+200) · $300","Comprar",()=>$i("mg",200,300)))}else if(Di==="abilities")for(const e of gd){const t=O.abilities[e.id]??0,i=Dc[e.rarity],r=O.equippedAbility===e.id,s=e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis",o=n(t?`${e.name} · ${i.name} · Nv${t} · ${(Uo(t)/1e3).toFixed(1)}s`:`${e.name} · ${i.name} · ${s} · ${e.cooldown/1e3}s CD`,t===0?"Comprar":r?"Equipada [F]":"Equipar",()=>t===0?qx(e):Yx(e),{borderColor:i.color}),a=document.createElement("span");if(a.className="ability-actions",t>=1)if(t<Lc){const c=dx(e,t),l=document.createElement("button");l.textContent=`⬆️ Mejorar (+1s) · $${c.toLocaleString("es-ES")}`,l.addEventListener("click",()=>$x(e,t,c)),a.append(l)}else{const c=document.createElement("span");c.textContent="⬆️ MÁX 7s",c.className="ability-max",a.append(c)}o.append(a)}else for(const e of Ni.filter(t=>t.type==="tactic")){const t=e.id==="energy"||e.id==="vest",i=t?"":` · x${O.supplies[e.id]??0}`;n(`${e.name}${i} · $${e.price}`,t?"Comprar y usar":"Comprar +1",()=>{if(O.money<e.price){ye("No tienes suficiente dinero.");return}O.money-=e.price,t?e.id==="vest"?(O.shield=Math.min(100,O.shield+e.shield),ye(`${e.name}: escudo ${O.shield}.`)):(Yc=performance.now()+e.speedBoost*1e3,ye(`⚡ Energía: +35% de velocidad por ${e.speedBoost}s.`)):(O.supplies[e.id]=(O.supplies[e.id]??0)+1,Es(),ye(`${e.name} comprado (llevas ${O.supplies[e.id]}).`)),Bt(),pt(),hi()})}}function kr(){return O.slot==="gun1"?Gn[O.pistolId]??null:O.slot==="gun2"?Gn[O.rifleId]??null:null}function Mo(n){if(co.includes(n)){if(O.slot===n){if(n==="heal"){const e=so[(so.indexOf(O.utilityId)+1)%so.length];O.utilityId=e,Bt(),Ur(),Xe.rig.play("equip",performance.now()),pt(),ye(`Curación: ${Dn[e].name}`)}if(n==="explosive"){if(Nr){Gd(performance.now());return}const e=zx.filter(r=>(O.supplies[r]??0)>0);if(!e.length){ye("No tienes explosivos: cómpralos en la tienda.");return}const t=e.indexOf(O.explosiveId),i=e[(t+1)%e.length]??e[0];O.explosiveId=i,Bt(),Ur(),Xe.rig.play("equip",performance.now()),pt(),ye(`Explosivo: ${Dn[i].name}`)}return}O.slot=n,Bt(),Ur(),Xe.rig.play("equip",performance.now()),pt()}}function Ur(){const n=kr();if(n){const e=n.id==="duals"?"duals":n.category==="pistols"?"gun1h":"gun2h";Xe.rig.setWeapon(n.createMesh(),e)}else if(O.slot==="melee"){const e=O.weaponId,t=e==="bat"||e==="hammer"?"melee2h":e==="chair"?"chair":"melee";Xe.rig.setWeapon(e==="fists"?null:Gn[e].createMesh(),t)}else if(O.slot==="explosive"){const e=Dn[O.explosiveId].createMesh();e.userData.itemId=O.explosiveId,Xe.rig.setWeapon(e,"item")}else if(O.slot==="heal"){const e=Dn[O.utilityId].createMesh();e.userData.itemId=O.utilityId,Xe.rig.setWeapon(e,"item")}else Xe.rig.setWeapon(null,"melee")}function pt(){const n=`${di}/16`;Le.room.textContent=n,Le.status.textContent=or?"🔥 ¡Combate Todos contra Todos abierto en el pueblo!":`⏳ Esperando jugadores: ${di}/3 mínimo para iniciar la pelea en el pueblo`,Le.health.textContent=`${Math.ceil(O.health)} / ${O.maxHealth}`,Le.damage.textContent=Nd(),Le.money.textContent=`$${O.money}`,Le.kills.textContent=O.kills,Le.medkits.textContent=O.supplies[O.utilityId]??0,Le.bombs.textContent=O.supplies[O.explosiveId]??0,Le.shield.textContent=O.shield??0,Le.rebirths.textContent=O.rebirths,Le.zone.textContent=zt==="sky"?"Lobby en el Cielo · y = 65":"Pueblo-Ciudad · y = 0";const e=kr(),t=e?O.ammo[e.id]:null;Le.ammo.textContent=t?`${t.mag} / ${t.reserve}`:"—";let i;e?i=`${e.name} · ${t.mag}/${t.reserve}`:O.slot==="melee"?i=`${Gn[O.weaponId].name} · ${Ni.find(r=>r.id===O.itemId)?.name??""}`:O.slot==="heal"?i=`${Dn[O.utilityId].name} · click para usar`:O.slot==="explosive"?i=`${Dn[O.explosiveId].name} · click para usar`:i="Puños · guardia de lucha",Le.weapon.textContent=i,Le.training.hidden=zt!=="sky",Le.portal.hidden=!0,Le.rebirth.disabled=O.money<1500,Gx(),Hd()}const Uu=["bat","chair","pistol","ak27"];function Nu(n,e,t=!1){const i=Vc([12144465,9197757,3249806][n%3]);i.root.position.set(e.x,e.y,e.z);const r=Fx();r.group.position.y=2.35,i.root.add(r.group);const s=Gn[Uu[n%Uu.length]],o=s.createMesh();o.scale.setScalar(2.4),o.position.set(.42,1.12,-.22),o.rotation.set(.2,Math.PI,.12),i.root.add(o),ft.add(i.root),un.push({id:t?`practice-bot-${n}`:`dev-bot-${n}`,root:i.root,head:i.head,health:100,maxHealth:100,damage:t?6:8,yaw:0,nextAttack:0,nextShot:0,weaponId:s.id,ranged:s.type==="gun",respawnAt:0,alive:!0,isBot:!0,practice:t,bar:r})}function Fd(){if(!or){or=!0,ex();for(let n=un.length-1;n>=0;n-=1)un[n].practice||(ft.remove(un[n].root),un.splice(n,1));di>=3&&Uc()&&(Nu(0,{x:4,y:0,z:-6}),Nu(1,{x:-5,y:0,z:-8})),ye("¡Combate abierto! Usa el portal para saltar al pueblo."),pt()}}function Kx(n){zt=n,Ei=!1,Vn.visible=!1,ee.position.set(0,65,8),ln=0,nn=!0,wi=65,O.health=O.maxHealth,ye("Has vuelto al Lobby en el Cielo."),pt()}function Zx(){zt="town",Ei=!1,Vn.visible=!1,ee.position.set(0,40,0),ln=-2,nn=!1,wi=40,pt(),ye("🪂 ¡Salto al vacío sobre el pueblo! Mantén E para abrir el paracaídas.")}function jx(n=1/0){let e=null,t=n;for(const i of un){if(!i.alive)continue;const r=Math.hypot(i.root.position.x-ee.position.x,i.root.position.z-ee.position.z),s=new I(i.root.position.x-ee.position.x,0,i.root.position.z-ee.position.z).normalize(),o=new I(-Math.sin(Xe.yaw),0,-Math.cos(Xe.yaw));r<t&&(o.dot(s)>.1||r<1.25)&&(e=i,t=r)}return e?{opponent:e,distance:t}:null}function Jx(){const n=performance.now(),e=Vx(),t=Ni.find(s=>s.id===O.itemId)??Ni[0];if(n<Ru)return;Ru=n+Math.max(230,e.cooldown+(t.cooldown??0)),Xe.rig.play("attack",n),du(!1);const i=jx(e.reach+t.reach);if(!i||zt!=="town")return;du(!0),Eo(i.opponent.root.position.clone().setY(i.opponent.root.position.y+1.1),12729147,8,2.4);let r=Nd();En("fury")&&(r=Math.round(r*1.5)),En("godmode")&&(r*=2),i.opponent.health-=r,i.opponent.health<=0?(Gr(i.opponent,n),ye("¡Victoria! +$100"),pt()):(En("vampire")&&Zc(Math.round(r*.5)),ye(`Golpe: ${r} de daño`))}function Qx(){const n=kr();if(n){Od(n);return}if(O.slot==="explosive"){kd(O.explosiveId);return}if(O.slot==="heal"){zd(O.utilityId);return}Jx()}function yo(n,e){const t=new sd(new Qt().setFromPoints([n,e]),new Rc({color:16769658,transparent:!0,opacity:.9}));ft.add(t),oo.push({line:t,expires:performance.now()+90})}const ev=new ze({color:14263361,metalness:.9,roughness:.3});function tv(n,e){const t=new ae(new bt(.018,.018,.055,8),ev);t.position.copy(n),t.rotation.z=Math.PI/2,ft.add(t);const i=new I().crossVectors(e,new I(0,1,0)).normalize();Pi.push({mesh:t,expires:performance.now()+1400,growScale:1,sharedMaterial:!0,velocity:i.multiplyScalar(1.8+Math.random()*1.2).addScaledVector(e,.5).add(new I(0,1.7,0)),spin:new I(Math.random()*14,Math.random()*14,Math.random()*14)})}function Od(n){const e=performance.now();if(e<Ea||vs)return;const t=O.ammo[n.id];if(t.mag<=0){Ea=e+320,ye(`${n.name} sin balas: pulsa R o compra munición.`);return}Ea=e+n.fireRate,t.mag-=1,t.mag<=0&&t.reserve>0&&Kc(),Xe.rig.play("shoot",e),K_(n.id);const i=new kf;i.far=n.range;const r=gn.getWorldPosition(new I),s=gn.getWorldDirection(new I),o=Xe.rig.weapon?.userData.flash,a=o?o.getWorldPosition(new I):r;o&&(o.visible=!0,ao.push({mesh:o,until:e+60}));const c=Xe.rig.weapon?.userData.eject;tv(c?c.getWorldPosition(new I):a.clone(),s);const l=n.pellets??1,u=new Map;for(let d=0;d<l;d+=1){const p=s.clone(),f=n.spread*(ji?.45:1);f&&d>0&&(p.x+=(Math.random()-.5)*f*2,p.y+=(Math.random()-.5)*f*2,p.z+=(Math.random()-.5)*f*2,p.normalize());const g=new Ro(r,p);let _=null,m=n.range;for(const E of un){if(!E.alive)continue;const S=E.root.position.clone();if(S.y+=1.1,g.distanceToPoint(S)>.62)continue;const R=S.sub(r).dot(p);R>0&&R<m&&(_=E,m=R)}const h=r.clone().addScaledVector(p,m);if(!_&&zt==="town"){i.set(r,p);const E=i.intersectObject(It,!0).find(S=>!S.object.userData.weaponId);E&&E.distance<m&&(m=E.distance,h.copy(E.point),Eo(E.point,16765515,6,3.2))}if(yo(a,h),!_)continue;let w=n.damage*(1+O.rebirths*.2);n.id==="shotgun"&&(w*=m<=8?1:Math.max(.35,1-(m-8)*.0325)),n.id==="sniper"&&(w*=m>=50?1.4:m<=15?.7:1),w=Math.round(w),En("fury")&&(w=Math.round(w*1.5)),En("godmode")&&(w*=2),u.set(_,(u.get(_)??0)+w)}for(const[d,p]of u)if(d.health-=p,Eo(d.root.position.clone().setY(d.root.position.y+1.1),12729147,8,2.6),J_(),En("vampire")&&Zc(Math.round(p*.5)),d.health<=0?(Gr(d,e),ye("¡Baja! +$100")):l===1&&ye(`Impacto: ${p} de daño`),En("explosive")){const f=new ae(new Et(.8,14,10),new Lt({color:16753981,transparent:!0,opacity:.8}));f.position.copy(d.root.position),f.position.y+=1.1,lo(f,380,2.6);for(const g of un)!g.alive||g===d||Math.hypot(g.root.position.x-d.root.position.x,g.root.position.z-d.root.position.z)<=3&&(g.health-=25,g.health<=0&&Gr(g,e))}pt()}function Kc(){const n=kr();if(!n||vs)return;const e=O.ammo[n.id];e.mag>=n.mag||e.reserve<=0||(vs=!0,Ud=performance.now()+1400,Xe.rig.play("reload",performance.now()),Z_(),ye("🔄 Recargando..."))}function nv(){O.health=O.maxHealth,Bt(),Kx("sky")}function Zc(n){O.health=Math.min(O.maxHealth,O.health+n)}function So(n,e=null){if(j_(),sv(),ov(e),En("godmode")){pt();return}if(En("guard")&&(n*=.2),O.shield>0){const t=Math.min(O.shield,n);O.shield-=t,n-=t}O.health=Math.max(0,O.health-n),O.health<=0&&(Td({zone:zt,kills:O.kills}),nv()),pt()}function Gr(n,e){n.alive=!1,n.root.visible=!1,n.respawnAt=e+5e3,O.kills+=1,O.money+=100,wd(O.kills),Bt()}function zd(n){const e=Dn[n];if(e){if((O.supplies[n]??0)<=0){ye(`No tienes ${e.name}. Cómpralo en la tienda de ítems.`);return}if(e.heal&&O.health>=O.maxHealth){ye("Ya tienes la salud completa.");return}O.supplies[n]-=1,Bt(),Xe.rig.play("heal"),e.shield?(O.shield=Math.min(100,O.shield+e.shield),ye(`${e.name}: escudo ${O.shield}.`)):e.speedBoost?(Yc=performance.now()+e.speedBoost*1e3,ye(`⚡ Energía: +35% de velocidad por ${e.speedBoost}s.`)):e.heal&&(Zc(Math.round(O.maxHealth*e.heal)),ye(`${e.name} usado: ${Math.ceil(O.health)} / ${O.maxHealth} HP.`)),pt()}}function En(n,e=performance.now()){return dt.activeId===n&&e<dt.endsAt}function lo(n,e,t=1){ft.add(n),Pi.push({mesh:n,expires:performance.now()+e,growScale:t})}const ba=new Map;function iv(n,e=1){const t=`${n}|${e}`;return ba.has(t)||ba.set(t,new Lt({color:n,transparent:e<1,opacity:e})),ba.get(t)}function Eo(n,e,t,i){for(let r=0;r<t;r+=1){const s=new ae(new Rt(.06,.06,.06),iv(e));s.position.copy(n);const o=Math.random()*Math.PI*2;Pi.push({mesh:s,expires:performance.now()+380+Math.random()*280,velocity:new I(Math.cos(o)*i*Math.random(),1.6+Math.random()*2.6,Math.sin(o)*i*Math.random()),spin:new I(Math.random()*9,Math.random()*9,Math.random()*9),sharedMaterial:!0}),ft.add(s)}}function rv(n,e,t){Q_();const i=new ae(new Cc(.6,1,28),new Lt({color:16769704,transparent:!0,opacity:.75,side:rn,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.set(n,e+.15,t),Pi.push({mesh:i,expires:performance.now()+480,growScale:7,fade:1.8}),ft.add(i);for(let r=0;r<7;r+=1){const s=Math.random()*Math.PI*2,o=new ae(new Et(.32+Math.random()*.3,8,6),new Lt({color:5330524,transparent:!0,opacity:.55}));o.position.set(n+Math.cos(s)*.7,e+.6+Math.random()*.8,t+Math.sin(s)*.7),Pi.push({mesh:o,expires:performance.now()+900+Math.random()*500,growScale:2.2,velocity:new I(Math.cos(s)*1.6,1.4+Math.random()*1.2,Math.sin(s)*1.6),gravity:.6,fade:.7}),ft.add(o)}Eo(new I(n,e+1,t),16753981,14,5)}function sv(){Le.damageVignette&&(Le.damageVignette.classList.add("active"),clearTimeout(Le.damageVignette._hideTimer),Le.damageVignette._hideTimer=setTimeout(()=>Le.damageVignette.classList.remove("active"),320))}function ov(n){if(!Le.damageIndicator||!n)return;const e=n.x-ee.position.x,t=n.z-ee.position.z,i=-Math.sin(Xe.yaw),r=-Math.cos(Xe.yaw),s=i*e+r*t,o=i*t-r*e;Le.damageIndicator.style.transform=`rotate(${Math.atan2(o,s)}rad)`,Le.damageIndicator.classList.add("visible"),clearTimeout(Le.damageIndicator._hideTimer),Le.damageIndicator._hideTimer=setTimeout(()=>Le.damageIndicator.classList.remove("visible"),650)}function av(){return new I(-Math.sin(Xe.yaw),0,-Math.cos(Xe.yaw))}function wa(n,e,t){n.health-=e,n.health<=0&&(Gr(n,t),ye("¡Baja! +$100"))}function Bd(){const n=performance.now(),e=O.equippedAbility?Ic[O.equippedAbility]:null;if(!e){ye("No tienes habilidad equipada: cómprala en ⚡ Tienda de Habilidades.");return}if(dt.activeId){ye("Tu habilidad ya está activa.");return}if(n<dt.readyAt){ye(`⏳ Habilidad lista en ${Math.ceil((dt.readyAt-n)/1e3)}s.`);return}if(!O.abilities[e.id]){ye("Primero compra la habilidad en la tienda.");return}dt.activeId=e.id,dt.data={},dt.endsAt=n+Uo(O.abilities[e.id]),dt.readyAt=dt.endsAt+e.cooldown,pi.material.color.set(Dc[e.rarity].color),pi.visible=!0,cv(e,n),Bt(),pt()}function cv(n,e){const t=dt.endsAt;switch(n.id){case"dash":{const i=av().multiplyScalar(7);ee.position.add(i),ee.position.x=Sn.clamp(ee.position.x,-90,90),ee.position.z=Sn.clamp(ee.position.z,-90,90),ye("💨 ¡Embestida!");for(const r of un)r.alive&&Math.hypot(r.root.position.x-ee.position.x,r.root.position.z-ee.position.z)<=2.4&&wa(r,25,e);break}case"quake":{const i=new ae(new ei(1,.14,10,32),new Lt({color:16761963,transparent:!0,opacity:.9}));i.rotation.x=-Math.PI/2,i.position.set(ee.position.x,.25,ee.position.z),lo(i,600,8);for(const r of un){if(!r.alive)continue;const s=r.root.position.x-ee.position.x,o=r.root.position.z-ee.position.z,a=Math.hypot(s,o);a<=8&&(wa(r,30,e),r.root.position.x+=s/(a||1)*4,r.root.position.z+=o/(a||1)*4)}ye("⚡ ¡Onda Sísmica!");break}case"smoke":{const i=new ae(new Et(3.2,14,10),new Lt({color:10133928,transparent:!0,opacity:.55}));i.position.set(ee.position.x,1.4,ee.position.z),lo(i,Uo(O.abilities[n.id])+400),dt.data.smokePos={x:i.position.x,z:i.position.z},ye("💨 Bomba de Humo: los bots se confunden.");break}case"grapple":{const i=gn.getWorldDirection(new I),r=ee.position.clone().addScaledVector(i,24);r.x=Sn.clamp(r.x,-90,90),r.z=Sn.clamp(r.z,-90,90),r.y=zt==="town"?Math.max(_s(r.x,r.z),r.y-6):65,yo(gn.getWorldPosition(new I),ee.position.clone().setY(ee.position.y+1.4)),ee.position.copy(r),ye("🧲 ¡Gancho de Cuerda!");break}case"paralyze":{const i=un.filter(r=>r.alive&&Math.hypot(r.root.position.x-ee.position.x,r.root.position.z-ee.position.z)<=15).sort((r,s)=>Math.hypot(r.root.position.x-ee.position.x,r.root.position.z-ee.position.z)-Math.hypot(s.root.position.x-ee.position.x,s.root.position.z-ee.position.z))[0];i&&(i.stunnedUntil=t,wa(i,25,e),yo(ee.position.clone().setY(ee.position.y+1.5),i.root.position.clone().setY(i.root.position.y+1.2))),ye("⚡ Relámpago Paralizante.");break}case"decoy":{const i=Vc(8308991);i.root.position.copy(ee.position),i.root.position.y=_s(ee.position.x,ee.position.z),ft.add(i.root),dt.data.decoy=i.root,ye("🪞 Clon Señuelo activo.");break}case"rocket":{ln=16,nn=!1,wi=Math.max(wi,ee.position.y),ye("🚀 ¡Salto Cohete!");break}case"vortex":{const i=new ae(new ei(2,.12,10,32),new Lt({color:10185727,transparent:!0,opacity:.9}));i.rotation.x=-Math.PI/2,i.position.set(ee.position.x,.35,ee.position.z),lo(i,700,3);for(const r of un){if(!r.alive)continue;const s=ee.position.x-r.root.position.x,o=ee.position.z-r.root.position.z,a=Math.hypot(s,o);a<=15&&(r.root.position.x+=s/(a||1)*Math.max(0,a-3),r.root.position.z+=o/(a||1)*Math.max(0,a-3))}ye("🧲 ¡Vórtice de Atracción!");break}case"guard":ye("🛡️ Guardia Inquebrantable: daño recibido -80%.");break;case"frost":ye("❄️ Aura Congelante: los cercanos van lento.");break;case"vampire":ye("🩸 Vampiro del Ring: te curas al golpear.");break;case"fury":ye("🔥 Furia de Campeón: +50% de daño.");break;case"ghost":ye("👻 Paso Fantasma: los bots no te ven.");break;case"explosive":ye("🔫 Munición Explosiva: impactos con daño en área.");break;case"godmode":ye("👑 Modo Dios del Ring: invencible + doble daño.");break}}function lv(n){!dt.activeId||n<dt.endsAt||(dt.data.decoy&&ft.remove(dt.data.decoy),dt.activeId=null,dt.data={},pi.visible=!1,pt())}function Hd(n=performance.now()){if(!Le.ability)return;const e=O.equippedAbility?Ic[O.equippedAbility]:null;if(!e||!(O.abilities[e.id]>0)){Le.ability.textContent="⚡ [F] —",Le.ability.style.color="";return}const t=Dc[e.rarity];En(e.id,n)?(Le.ability.textContent=`${e.name} · ${((dt.endsAt-n)/1e3).toFixed(1)}s`,Le.ability.style.color=t.color):n<dt.readyAt?(Le.ability.textContent=`⏳ ${Math.ceil((dt.readyAt-n)/1e3)}s`,Le.ability.style.color="#94a3b8"):(Le.ability.textContent="⚡ [F] ✅",Le.ability.style.color=t.color)}let Nr=null;const uo=[];function kd(n){const e=Dn[n];if(e){if(n==="c4"&&Nr){Xe.rig.play("detonate"),Gd(performance.now());return}if((O.supplies[n]??0)<=0){ye(`No tienes ${e.name}. Cómpralo en la tienda de ítems.`);return}O.supplies[n]-=1,Bt(),pt(),n==="bomb"?dv(e):uv(e)}}function uv(n){Xe.rig.play("throw");const e=Xe.yaw,t=ee.position.x-Math.sin(e)*.9,i=ee.position.z-Math.cos(e)*.9,r=zt==="town"?_s(t,i):65,s=n.createMesh();s.position.set(t,ee.position.y+1.45,i),ft.add(s),Dr.push({mesh:s,itemId:n.id,velocity:new I(-Math.sin(e)*6.5,4.4,-Math.cos(e)*6.5),ground:r,fuseEnd:n.fuse?performance.now()+n.fuse*1e3:0,zoneMesh:null,flash:null}),n.id==="grenade"?ye("🧨 Granada lanzada: explota en 2.5s, ¡aléjate!"):n.id==="molotov"?ye("🔥 Molotov lanzado: fuego en el área, ¡no pises las llamas!"):ye("📡 C4 lanzada: detona con Q o [4].")}function dv(n){Xe.rig.play("throw");const e=Xe.yaw,t=ee.position.x-Math.sin(e)*1.1,i=ee.position.z-Math.cos(e)*1.1,r=zt==="town"?_s(t,i):65,s=n.createMesh();s.position.set(t,ee.position.y+1.45,i),ft.add(s);const o=new ae(new Co(n.blastRadius,36),new Lt({color:16723245,transparent:!0,opacity:.3,side:rn,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.set(t,r+.04,i),ft.add(o),Dr.push({mesh:s,itemId:n.id,velocity:new I(-Math.sin(e)*5,3.4,-Math.cos(e)*5),ground:r,fuseEnd:performance.now()+n.fuse*1e3,zoneMesh:o,flash:null}),ye("💣 Dinamita encendida: ¡aléjate, el daño alcanza a todos!")}function Gd(n){if(!Nr)return;const e=Nr;Nr=null,Vd(e,n)}function hv(n,e,t,i,r){const s=new ge;s.position.set(n,t+.05,e);const o=new ae(new Co(i.burnRadius,30),new Lt({color:16743213,transparent:!0,opacity:.35,side:rn,depthWrite:!1}));o.rotation.x=-Math.PI/2,s.add(o);for(let a=0;a<7;a+=1){const c=new ae(new Po(.22+Math.random()*.14,.8+Math.random()*.7,8),new Lt({color:a%2?16753981:16733986,transparent:!0,opacity:.75})),l=Math.random()*Math.PI*2,u=Math.random()*i.burnRadius*.8;c.position.set(Math.cos(l)*u,.4,Math.sin(l)*u),s.add(c)}ft.add(s),uo.push({mesh:s,until:r+i.burnTime*1e3,nextTick:0,config:i})}function fv(n,e){for(let t=uo.length-1;t>=0;t-=1){const i=uo[t];if(e>=i.until){ft.remove(i.mesh),i.mesh.traverse(s=>{s.geometry&&s.geometry.dispose(),s.material&&s.material.dispose()}),uo.splice(t,1);continue}i.mesh.children[0].material.opacity=.26+.16*Math.abs(Math.sin(e/130));for(let s=1;s<i.mesh.children.length;s+=1)i.mesh.children[s].scale.y=.8+.35*Math.sin(e/90+s*1.7);if(e<i.nextTick)continue;i.nextTick=e+500;const r=i.mesh.position;zt==="town"&&Math.hypot(ee.position.x-r.x,ee.position.z-r.z)<=i.config.burnRadius&&Math.abs(ee.position.y-r.y)<2.2&&So(i.config.burnDamage,r);for(const s of un)s.alive&&Math.hypot(s.root.position.x-r.x,s.root.position.z-r.z)<=i.config.burnRadius&&(s.health-=i.config.burnDamage,s.health<=0&&Gr(s,e))}}function Vd(n,e){const t=Dn[n.itemId]??Dn.bomb,i=(n.zoneMesh??n.mesh).position,r=new ae(new Et(1.1,20,14),new Lt({color:16757069,transparent:!0,opacity:.85}));r.position.set(i.x,i.y+.9,i.z),ft.add(r),n.flash=r,rv(i.x,i.y,i.z),n.mesh.visible=!1,n.zoneMesh&&(n.zoneMesh.visible=!1);for(const o of un)!o.alive||Math.hypot(o.root.position.x-i.x,o.root.position.z-i.z)>t.blastRadius||(o.health-=t.blastDamage,o.health<=0&&Gr(o,e));Math.hypot(ee.position.x-i.x,ee.position.z-i.z)<=t.blastRadius&&So(t.blastDamage,i),Bt(),pt(),ye(n.itemId==="c4"?"📡 ¡La C4 estalló!":"💥 ¡La explosión estalló!")}function pv(n,e){for(let t=Dr.length-1;t>=0;t-=1){const i=Dr[t];if(i.flash){i.flash.scale.addScalar(n*13),i.flash.material.opacity-=n*1.9,i.flash.material.opacity<=0&&(ft.remove(i.flash,i.mesh),i.zoneMesh&&ft.remove(i.zoneMesh),Dr.splice(t,1));continue}if(i.itemId==="c4"&&i.stuck){i.mesh.rotation.y+=n*2;continue}if(i.velocity.y-=18*n,i.mesh.position.addScaledVector(i.velocity,n),i.mesh.position.y<=i.ground+.14){if(i.mesh.position.y=i.ground+.14,i.velocity.set(0,0,0),i.itemId==="molotov"){hv(i.mesh.position.x,i.mesh.position.z,i.ground,Dn.molotov,e),ft.remove(i.mesh),Dr.splice(t,1),ye("🔥 ¡El molotov prendió el suelo!");continue}if(i.itemId==="c4"){i.stuck=!0,Nr=i,ye("📡 C4 adherida: pulsa Q o [4] para detonarla.");continue}}else i.zoneMesh&&(i.zoneMesh.position.x=i.mesh.position.x,i.zoneMesh.position.z=i.mesh.position.z);if(i.mesh.rotation.y+=n*5,i.zoneMesh){const r=.5+.5*Math.sin(e/110);i.zoneMesh.material.opacity=.16+r*.3,i.zoneMesh.scale.setScalar(.9+r*.1)}i.fuseEnd&&e>=i.fuseEnd&&Vd(i,e)}}function jc(){const n=performance.now();if(zt==="sky"){for(const e of Fc)if(Math.hypot(ee.position.x-e.x,ee.position.z-e.z)<2.9){Di===e.shop?$c():Wx(e.shop);return}}if(zt==="sky"&&Math.hypot(ee.position.x+7,ee.position.z-5)<2.2&&n-Cu>1800){Cu=n,O.strength+=1,O.maxHealth+=5,O.health=Math.min(O.maxHealth,O.health+15),Bt(),pt(),ye(`Entrenamiento: Fuerza ${O.strength} · Salud máxima ${O.maxHealth}`);return}if(zt==="sky"&&Math.hypot(ee.position.x,ee.position.z-4.5)<2.6){or||Wc?Zx():ye("⏳ El aro se activará cuando haya 3 luchadores.");return}if(zt==="town"){const e=mv();if(e){const t=Io.find(i=>i.id===e.userData.weaponId);t&&O.ownedWeapons.includes(t.id)?(O.weaponId=t.id,O.slot="melee",Bt(),Ur(),pt(),ye(`${t.name} recogido.`)):t&&ye(`Arma disponible en la armería: $${t.price}.`)}}}function mv(){let n=null,e=2.1;for(const t of It.children){if(!t.userData.weaponId)continue;const i=Math.hypot(t.position.x-ee.position.x,t.position.z-ee.position.z);i<e&&(n=t,e=i)}return n}function mi(n,e){n==="attack"&&(qc=e,e&&Qx()),n==="aim"&&(Xc=e),n==="reload"&&e&&Kc(),n==="jump"&&e&&nn&&(ln=7.5,nn=!1),n==="interact"&&e&&jc(),n==="parachute"&&(e?Kn.add("parachute"):Kn.delete("parachute")),n==="slot"&&e&&Mo(co[(co.indexOf(O.slot)+1)%co.length]),n==="ability"&&e&&Bd()}const Fu={Digit1:"melee",Numpad1:"melee",Digit2:"gun1",Numpad2:"gun1",Digit3:"gun2",Numpad3:"gun2",Digit4:"explosive",Numpad4:"explosive",Digit5:"heal",Numpad5:"heal"};document.addEventListener("keydown",n=>{jt.add(n.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),n.code==="KeyE"&&!n.repeat&&jc(),n.code==="KeyR"&&Kc(),n.code==="KeyQ"&&!n.repeat&&!Di&&mi("attack",!0),n.code==="KeyF"&&!n.repeat&&Bd(),n.code==="Escape"&&$c(),Fu[n.code]&&Mo(Fu[n.code]),n.code==="Space"&&!n.repeat&&mi("jump",!0)});document.addEventListener("keyup",n=>{jt.delete(n.code),n.code==="KeyQ"&&mi("attack",!1)});window.addEventListener("blur",()=>{jt.clear(),Kn.clear(),Xc=!1,qc=!1});Oi.addEventListener("contextmenu",n=>n.preventDefault());Oi.addEventListener("mousedown",n=>{n.button===0&&mi("attack",!0),n.button===2&&mi("aim",!0)});window.addEventListener("mouseup",n=>{n.button===0&&mi("attack",!1),n.button===2&&mi("aim",!1)});for(const n of document.querySelectorAll("[data-move]")){const e=n.dataset.move;n.addEventListener("pointerdown",t=>{t.preventDefault(),Kn.add(e)});for(const t of["pointerup","pointercancel","pointerleave"])n.addEventListener(t,()=>Kn.delete(e))}for(const n of document.querySelectorAll("[data-action]")){const e=n.dataset.action;n.addEventListener("pointerdown",t=>{t.preventDefault(),mi(e,!0)});for(const t of["pointerup","pointercancel","pointerleave"])n.addEventListener(t,()=>mi(e,!1))}for(const n of document.querySelectorAll("[data-supply]"))n.addEventListener("pointerdown",e=>{e.preventDefault(),n.dataset.supply==="medkit"?zd(O.utilityId):kd(O.explosiveId)});let bo=null;Oi.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&(bo=n.pointerId,Pr={x:n.clientX,y:n.clientY},Oi.setPointerCapture(n.pointerId))});Oi.addEventListener("pointermove",n=>{n.pointerId!==bo||!Pr||(Xe.lookBy(n.clientX-Pr.x,n.clientY-Pr.y),Pr={x:n.clientX,y:n.clientY})});Oi.addEventListener("pointerup",n=>{n.pointerId===bo&&(bo=null,Pr=null)});Le.training.addEventListener("click",jc);Le.shopClose.addEventListener("click",$c);Le.dev.hidden=!Uc();Le.dev.addEventListener("click",()=>{or||(di=3,pt(),Fd())});Le.rebirth.addEventListener("click",()=>{if(O.money<1500){ye("Necesitas $1500 para renacer.");return}O.money-=1500,O.rebirths+=1,O.maxHealth+=25,O.health=O.maxHealth,Bt(),pt(),ye("¡Renacimiento! Daño permanente +20% y salud máxima +25.")});Md(()=>{di=Math.min(16,di+1),di>=3?Fd():pt()});yd(()=>{di=Math.max(1,di-1),pt()});const wo=yx({scene:ft,camera:gn,playerRoot:ee,head:xs.head,parachute:Vn,rig:Xe.rig.rig,onDone:()=>{Xe.yaw=0}});wo.shouldPlay()&&wo.start();function Wd(){const n=window.innerWidth,e=window.innerHeight;sr.setSize(n,e,!1),gn.aspect=n/e,gn.updateProjectionMatrix()}window.addEventListener("resize",Wd);Wd();Ur();pt();const gv=new Hf;function _v(n,e){if(!(zt!=="town"||!or&&!Wc))for(const t of un){t.bar.group.lookAt(gn.position);const i=Math.max(0,Math.min(1,t.health/t.maxHealth));if(t.bar.fill.scale.x=Math.max(i,.001),t.bar.fill.position.x=-(1-i)*.53,!t.alive){e>=t.respawnAt&&(t.alive=!0,t.health=t.maxHealth,t.root.visible=!0,t.root.position.set(Math.random()*18-9,0,-Math.random()*16-4));continue}if(En("ghost",e)||t.stunnedUntil>e||dt.data.smokePos&&Math.hypot(t.root.position.x-dt.data.smokePos.x,t.root.position.z-dt.data.smokePos.z)<8)continue;let r=ee.position.x-t.root.position.x,s=ee.position.z-t.root.position.z;dt.data.decoy&&(r=dt.data.decoy.position.x-t.root.position.x,s=dt.data.decoy.position.z-t.root.position.z);const o=Math.hypot(r,s);let a=1.8;En("frost",e)&&o<=6&&(a*=.3);const c=t.ranged?12:1.65;o>c?(t.root.position.x+=r/o*n*a,t.root.position.z+=s/o*n*a,t.root.rotation.y=Math.atan2(r,s)):t.ranged&&!dt.data.decoy?(t.root.rotation.y=Math.atan2(r,s),e>t.nextShot&&(t.nextShot=e+900,yo(t.root.position.clone().setY(t.root.position.y+1.3),ee.position.clone().setY(ee.position.y+1.2)),So(t.damage,t.root.position))):!dt.data.decoy&&e>t.nextAttack&&(t.nextAttack=e+1400,So(t.damage,t.root.position))}}function Xd(){requestAnimationFrame(Xd);const n=Math.min(gv.getDelta(),.05),e=performance.now();if(wo.active){wo.update(e),sr.render(ft,gn);return}const t=jt.has("KeyW")||jt.has("ArrowUp")||Kn.has("forward"),i=jt.has("KeyS")||jt.has("ArrowDown")||Kn.has("back"),r=jt.has("KeyA")||jt.has("ArrowLeft")||Kn.has("left"),s=jt.has("KeyD")||jt.has("ArrowRight")||Kn.has("right"),o=Number(t)-Number(i),a=Number(s)-Number(r),c=kr();ji=(Xc||jt.has("KeyE"))&&!!c&&zt==="town"&&!Di;const l=(jt.has("ShiftLeft")||jt.has("ShiftRight"))&&(o!==0||a!==0)&&!ji,u=5.5*(l?1.45:1)*(e<Yc?1.35:1)*(En("godmode",e)?1.25:1),d=Math.round(Math.max(3,4+(Math.abs(o)+Math.abs(a))*2.5+(l?4:0)+(Xe.rig.smoothKick??0)*9-(ji?3:0)));Le.crosshair&&Le.crosshair.style.setProperty("--gap",`${d}px`);const p=Math.hypot(o,a)||1,f=Xe.yaw,g=(-Math.sin(f)*o+Math.cos(f)*a)/p,_=(-Math.cos(f)*o-Math.sin(f)*a)/p;jt.has("KeyC")&&Ax(Yn,e,{grounded:nn,sprinting:l})&&(Yn.slideDir=g||_?{x:g,z:_}:{x:-Math.sin(f),z:-Math.cos(f)},sx());const m=e<Yn.slideUntil;if(m?(ee.position.x+=Yn.slideDir.x*yu*n,ee.position.z+=Yn.slideDir.z*yu*n):(ee.position.x+=g*u*n,ee.position.z+=_*u*n),jt.has("KeyV")&&Rx(Yn,e)){const b=Math.hypot(o,a)||1;Yn.dashDir=o||a?{x:(-Math.sin(f)*o+Math.cos(f)*a)/b,z:(-Math.cos(f)*o-Math.sin(f)*a)/b}:{x:-Math.sin(f),z:-Math.cos(f)},ox()}e<Yn.dashUntil&&(ee.position.x+=Yn.dashDir.x*Su*n,ee.position.z+=Yn.dashDir.z*Su*n);const h=m?.95:1.62;if(Math.abs(gn.position.y-h)>.01&&(gn.position.y+=(h-gn.position.y)*Math.min(1,n*9)),zt==="town"){ee.position.x=Sn.clamp(ee.position.x,-90,90),ee.position.z=Sn.clamp(ee.position.z,-90,90),wu(ee.position);const b=_s(ee.position.x,ee.position.z);Ei=(jt.has("KeyE")||Kn.has("parachute"))&&!nn&&ln<0&&ee.position.y>b+.5,Vn.visible=Ei,Ei&&(Vn.rotation.z=Math.sin(e/260)*.07),ee.position.y>b||ln>0?(Ei||(wi=Math.max(wi,ee.position.y)),ln=Ei?-4.5:ln-18*n,ee.position.y+=ln*n,nn=!1,ee.position.y<=b&&(ee.position.y=b,ln=0,nn=!0,Vn.visible=!1,wi=b,Ei&&ye("🪂 Aterrizaje suave y seguro: 0 de daño."))):(ee.position.y=b,ln=0,nn=!0,wi=b)}else{ee.position.x=Sn.clamp(ee.position.x,-8.4,8.4),ee.position.z=Sn.clamp(ee.position.z,-8.4,8.4),wu(ee.position);const b=65;ee.position.y>b||ln>0?(ln-=18*n,ee.position.y+=ln*n,ee.position.y<=b?(ee.position.y=b,ln=0,nn=!0):nn=!1):(ee.position.y=b,nn=!0)}zt==="sky"&&(or||Wc)&&Math.hypot(ee.position.x,ee.position.z-4.5)<2.6&&e-Pu>4500&&(Pu=e,ye("🟡 [E] Saltar al Pueblo")),nn&&!Au&&Xe.rig.play("land",e),Au=nn,Xe.setAim(ji),Xe.setScope(ji&&c?.id==="sniper");const w=Xe.getSway();Xe.rig.swayX=w.x,Xe.rig.swayY=w.y,Xe.updateView(n,l),Xe.rig.ads+=((ji?1:0)-Xe.rig.ads)*Math.min(1,n*10),Xe.rig.bob=l?1:0;const E=Math.min(1,Math.hypot(o,a)),S=nn&&E>0?l?1.6:1:0;Xe.rig.move+=(S-Xe.rig.move)*Math.min(1,n*9),Xe.rig.update(e),_v(n,e),pv(n,e),fv(n,e),lv(e),Hd(e),zi.scale.setScalar(1+Math.sin(e/300)*.04),pi.visible&&(pi.rotation.z+=n*1.5);const R=kr();if(qc&&R?.auto&&Od(R),vs&&e>=Ud){vs=!1,Xe.rig.play("idle",e);const b=R;if(b?.type==="gun"){const A=O.ammo[b.id],N=Math.min(b.mag-A.mag,A.reserve);A.mag+=N,A.reserve-=N,Bt(),ye(`🔄 Recargada: ${A.mag} / reserva ${A.reserve}`)}}for(let b=ao.length-1;b>=0;b-=1){const A=ao[b];e>=A.until&&(A.mesh.visible=!1,ao.splice(b,1))}for(let b=oo.length-1;b>=0;b-=1){const A=oo[b];e>=A.expires?(ft.remove(A.line),A.line.geometry.dispose(),A.line.material.dispose(),oo.splice(b,1)):A.line.material.opacity=Math.max(0,(A.expires-e)/90)*.9}for(let b=Pi.length-1;b>=0;b-=1){const A=Pi[b];e>=A.expires?(ft.remove(A.mesh),A.mesh.geometry.dispose(),A.sharedMaterial||A.mesh.material.dispose(),Pi.splice(b,1)):(A.growScale>1&&A.mesh.scale.addScalar((A.growScale-1)*n*4),A.fade&&(A.mesh.material.opacity=Math.max(0,A.mesh.material.opacity-n*A.fade)),A.velocity&&(A.velocity.y-=(A.gravity??9)*n,A.mesh.position.addScaledVector(A.velocity,n),A.mesh.rotation.x+=A.spin.x*n,A.mesh.rotation.y+=A.spin.y*n,A.mesh.rotation.z+=A.spin.z*n),A.mesh.material.transparent&&(A.mesh.material.opacity=Math.max(0,A.mesh.material.opacity-n*1.4)))}e-Lu>100&&(Sd({id:Ox?.id,position:{x:ee.position.x,y:ee.position.y,z:ee.position.z},health:O.health,zone:zt}),Lu=e),sr.render(ft,gn)}Xd();
