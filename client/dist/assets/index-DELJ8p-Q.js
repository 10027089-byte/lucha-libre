(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(o){if(o.ep)return;o.ep=!0;const r=t(o);fetch(o.href,r)}})();const Hc="180",nf=0,zl=1,of=2,Md=1,yd=2,xi=3,Wi=0,Sn=1,ln=2,Bi=0,ko=1,Bl=2,kl=3,Hl=4,rf=5,co=100,sf=101,af=102,cf=103,lf=104,uf=200,df=201,hf=202,ff=203,Va=204,Wa=205,pf=206,mf=207,gf=208,_f=209,xf=210,vf=211,Mf=212,yf=213,Sf=214,Xa=0,qa=1,Ya=2,Wo=3,$a=4,Ka=5,Za=6,ja=7,Sd=0,Ef=1,bf=2,ki=0,wf=1,Tf=2,Af=3,Rf=4,Cf=5,Pf=6,Df=7,Ed=300,Xo=301,qo=302,Ja=303,Qa=304,Os=306,ec=1e3,ho=1001,tc=1002,Kn=1003,Lf=1004,Hr=1005,ii=1006,Qs=1007,fo=1008,ci=1009,bd=1010,wd=1011,Er=1012,Gc=1013,po=1014,vi=1015,Nr=1016,Vc=1017,Wc=1018,br=1020,Td=35902,Ad=35899,Rd=1021,Cd=1022,Yn=1023,wr=1026,Tr=1027,Pd=1028,Xc=1029,Dd=1030,qc=1031,Yc=1033,fs=33776,ps=33777,ms=33778,gs=33779,nc=35840,ic=35841,oc=35842,rc=35843,sc=36196,ac=37492,cc=37496,lc=37808,uc=37809,dc=37810,hc=37811,fc=37812,pc=37813,mc=37814,gc=37815,_c=37816,xc=37817,vc=37818,Mc=37819,yc=37820,Sc=37821,Ec=36492,bc=36494,wc=36495,Tc=36283,Ac=36284,Rc=36285,Cc=36286,If=3200,Uf=3201,Ld=0,Nf=1,Fi="",Mn="srgb",Yo="srgb-linear",bs="linear",_t="srgb",Mo=7680,Gl=519,Ff=512,Of=513,zf=514,Id=515,Bf=516,kf=517,Hf=518,Gf=519,Vl=35044,Wl="300 es",oi=2e3,ws=2001;class Zo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const o=i[e];if(o!==void 0){const r=o.indexOf(t);r!==-1&&o.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const o=i.slice(0);for(let r=0,s=o.length;r<s;r++)o[r].call(this,e);e.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xl=1234567;const vr=Math.PI/180,Ar=180/Math.PI;function jo(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function $c(n,e){return(n%e+e)%e}function Vf(n,e,t,i,o){return i+(n-e)*(o-i)/(t-e)}function Wf(n,e,t){return n!==e?(t-n)/(e-n):0}function Mr(n,e,t){return(1-t)*n+t*e}function Xf(n,e,t,i){return Mr(n,e,1-Math.exp(-t*i))}function qf(n,e=1){return e-Math.abs($c(n,e*2)-e)}function Yf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function $f(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Kf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Zf(n,e){return n+Math.random()*(e-n)}function jf(n){return n*(.5-Math.random())}function Jf(n){n!==void 0&&(Xl=n);let e=Xl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qf(n){return n*vr}function ep(n){return n*Ar}function tp(n){return(n&n-1)===0&&n!==0}function np(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ip(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function op(n,e,t,i,o){const r=Math.cos,s=Math.sin,a=r(t/2),l=s(t/2),c=r((e+i)/2),u=s((e+i)/2),d=r((e-i)/2),f=s((e-i)/2),h=r((i-e)/2),_=s((i-e)/2);switch(o){case"XYX":n.set(a*u,l*d,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*_,l*h,a*c);break;case"YXY":n.set(l*h,a*u,l*_,a*c);break;case"ZYZ":n.set(l*_,l*h,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function No(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function dn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Gt={DEG2RAD:vr,RAD2DEG:Ar,generateUUID:jo,clamp:ot,euclideanModulo:$c,mapLinear:Vf,inverseLerp:Wf,lerp:Mr,damp:Xf,pingpong:qf,smoothstep:Yf,smootherstep:$f,randInt:Kf,randFloat:Zf,randFloatSpread:jf,seededRandom:Jf,degToRad:Qf,radToDeg:ep,isPowerOfTwo:tp,ceilPowerOfTwo:np,floorPowerOfTwo:ip,setQuaternionFromProperEuler:op,normalize:dn,denormalize:No};class nt{constructor(e=0,t=0){nt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6],this.y=o[1]*t+o[4]*i+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),o=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*i-s*o+e.x,this.y=r*o+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jo{constructor(e=0,t=0,i=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=o}static slerpFlat(e,t,i,o,r,s,a){let l=i[o+0],c=i[o+1],u=i[o+2],d=i[o+3];const f=r[s+0],h=r[s+1],_=r[s+2],g=r[s+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=h,e[t+2]=_,e[t+3]=g;return}if(d!==g||l!==f||c!==h||u!==_){let m=1-a;const p=l*f+c*h+u*_+d*g,y=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const R=Math.sqrt(b),w=Math.atan2(R,p*y);m=Math.sin(m*w)/R,a=Math.sin(a*w)/R}const v=a*y;if(l=l*m+f*v,c=c*m+h*v,u=u*m+_*v,d=d*m+g*v,m===1-a){const R=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=R,c*=R,u*=R,d*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,o,r,s){const a=i[o],l=i[o+1],c=i[o+2],u=i[o+3],d=r[s],f=r[s+1],h=r[s+2],_=r[s+3];return e[t]=a*_+u*d+l*h-c*f,e[t+1]=l*_+u*f+c*d-a*h,e[t+2]=c*_+u*h+a*f-l*d,e[t+3]=u*_-a*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,o){return this._x=e,this._y=t,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,o=e._y,r=e._z,s=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(o/2),d=a(r/2),f=l(i/2),h=l(o/2),_=l(r/2);switch(s){case"XYZ":this._x=f*u*d+c*h*_,this._y=c*h*d-f*u*_,this._z=c*u*_+f*h*d,this._w=c*u*d-f*h*_;break;case"YXZ":this._x=f*u*d+c*h*_,this._y=c*h*d-f*u*_,this._z=c*u*_-f*h*d,this._w=c*u*d+f*h*_;break;case"ZXY":this._x=f*u*d-c*h*_,this._y=c*h*d+f*u*_,this._z=c*u*_+f*h*d,this._w=c*u*d-f*h*_;break;case"ZYX":this._x=f*u*d-c*h*_,this._y=c*h*d+f*u*_,this._z=c*u*_-f*h*d,this._w=c*u*d+f*h*_;break;case"YZX":this._x=f*u*d+c*h*_,this._y=c*h*d+f*u*_,this._z=c*u*_-f*h*d,this._w=c*u*d-f*h*_;break;case"XZY":this._x=f*u*d-c*h*_,this._y=c*h*d-f*u*_,this._z=c*u*_+f*h*d,this._w=c*u*d+f*h*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,o=Math.sin(i);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],o=t[4],r=t[8],s=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(s-o)*h}else if(i>a&&i>d){const h=2*Math.sqrt(1+i-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(o+s)/h,this._z=(r+c)/h}else if(a>d){const h=2*Math.sqrt(1+a-i-d);this._w=(r-c)/h,this._x=(o+s)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+d-i-a);this._w=(s-o)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const o=Math.min(1,t/i);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,o=e._y,r=e._z,s=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+s*a+o*c-r*l,this._y=o*u+s*l+r*a-i*c,this._z=r*u+s*c+i*l-o*a,this._w=s*u-i*a-o*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,o=this._y,r=this._z,s=this._w;let a=s*e._w+i*e._x+o*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=i,this._y=o,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const h=1-t;return this._w=h*s+t*this._w,this._x=h*i+t*this._x,this._y=h*o+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=s*d+this._w*f,this._x=i*d+this._x*f,this._y=o*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(o*Math.sin(e),o*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,i=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ql.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ql.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,o=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*o,this.y=r[1]*t+r[4]*i+r[7]*o,this.z=r[2]*t+r[5]*i+r[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,r=e.elements,s=1/(r[3]*t+r[7]*i+r[11]*o+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*o+r[12])*s,this.y=(r[1]*t+r[5]*i+r[9]*o+r[13])*s,this.z=(r[2]*t+r[6]*i+r[10]*o+r[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,o=this.z,r=e.x,s=e.y,a=e.z,l=e.w,c=2*(s*o-a*i),u=2*(a*t-r*o),d=2*(r*i-s*t);return this.x=t+l*c+s*d-a*u,this.y=i+l*u+a*c-r*d,this.z=o+l*d+r*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,o=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*o,this.y=r[1]*t+r[5]*i+r[9]*o,this.z=r[2]*t+r[6]*i+r[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,o=e.y,r=e.z,s=t.x,a=t.y,l=t.z;return this.x=o*l-r*a,this.y=r*s-i*l,this.z=i*a-o*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ea.copy(this).projectOnVector(e),this.sub(ea)}reflect(e){return this.sub(ea.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,o=this.z-e.z;return t*t+i*i+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const o=Math.sin(t)*e;return this.x=o*Math.sin(i),this.y=Math.cos(t)*e,this.z=o*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ea=new D,ql=new Jo;class Ke{constructor(e,t,i,o,r,s,a,l,c){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,o,r,s,a,l,c)}set(e,t,i,o,r,s,a,l,c){const u=this.elements;return u[0]=e,u[1]=o,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,r=this.elements,s=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],h=i[5],_=i[8],g=o[0],m=o[3],p=o[6],y=o[1],b=o[4],v=o[7],R=o[2],w=o[5],T=o[8];return r[0]=s*g+a*y+l*R,r[3]=s*m+a*b+l*w,r[6]=s*p+a*v+l*T,r[1]=c*g+u*y+d*R,r[4]=c*m+u*b+d*w,r[7]=c*p+u*v+d*T,r[2]=f*g+h*y+_*R,r[5]=f*m+h*b+_*w,r[8]=f*p+h*v+_*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],o=e[2],r=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*a*c-i*r*u+i*a*l+o*r*c-o*s*l}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],r=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*s-a*c,f=a*l-u*r,h=c*r-s*l,_=t*d+i*f+o*h;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=d*g,e[1]=(o*c-u*i)*g,e[2]=(a*i-o*s)*g,e[3]=f*g,e[4]=(u*t-o*l)*g,e[5]=(o*r-a*t)*g,e[6]=h*g,e[7]=(i*l-c*t)*g,e[8]=(s*t-i*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,o,r,s,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*s+c*a)+s+e,-o*c,o*l,-o*(-c*s+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ta.makeScale(e,t)),this}rotate(e){return this.premultiply(ta.makeRotation(-e)),this}translate(e,t){return this.premultiply(ta.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<9;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ta=new Ke;function Ud(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ts(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rp(){const n=Ts("canvas");return n.style.display="block",n}const Yl={};function Rr(n){n in Yl||(Yl[n]=!0,console.warn(n))}function sp(n,e,t){return new Promise(function(i,o){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const $l=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kl=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ap(){const n={enabled:!0,workingColorSpace:Yo,spaces:{},convert:function(o,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===_t&&(o.r=Mi(o.r),o.g=Mi(o.g),o.b=Mi(o.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(o.applyMatrix3(this.spaces[r].toXYZ),o.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===_t&&(o.r=Ho(o.r),o.g=Ho(o.g),o.b=Ho(o.b))),o},workingToColorSpace:function(o,r){return this.convert(o,this.workingColorSpace,r)},colorSpaceToWorking:function(o,r){return this.convert(o,r,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Fi?bs:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,r=this.workingColorSpace){return o.fromArray(this.spaces[r].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,r,s){return o.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,r){return Rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(o,r)},toWorkingColorSpace:function(o,r){return Rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(o,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Yo]:{primaries:e,whitePoint:i,transfer:bs,toXYZ:$l,fromXYZ:Kl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:$l,fromXYZ:Kl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}const ut=ap();function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ho(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let yo;class cp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{yo===void 0&&(yo=Ts("canvas")),yo.width=e.width,yo.height=e.height;const o=yo.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),i=yo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ts("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const o=i.getImageData(0,0,e.width,e.height),r=o.data;for(let s=0;s<r.length;s++)r[s]=Mi(r[s]/255)*255;return i.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mi(t[i]/255)*255):t[i]=Mi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let lp=0;class Kc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=jo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let r;if(Array.isArray(o)){r=[];for(let s=0,a=o.length;s<a;s++)o[s].isDataTexture?r.push(na(o[s].image)):r.push(na(o[s]))}else r=na(o);i.url=r}return t||(e.images[this.uuid]=i),i}}function na(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let up=0;const ia=new D;class mn extends Zo{constructor(e=mn.DEFAULT_IMAGE,t=mn.DEFAULT_MAPPING,i=ho,o=ho,r=ii,s=fo,a=Yn,l=ci,c=mn.DEFAULT_ANISOTROPY,u=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=jo(),this.name="",this.source=new Kc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ia).x}get height(){return this.source.getSize(ia).y}get depth(){return this.source.getSize(ia).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}o&&i&&o.isVector2&&i.isVector2||o&&i&&o.isVector3&&i.isVector3||o&&i&&o.isMatrix3&&i.isMatrix3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ed)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ec:e.x=e.x-Math.floor(e.x);break;case ho:e.x=e.x<0?0:1;break;case tc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ec:e.y=e.y-Math.floor(e.y);break;case ho:e.y=e.y<0?0:1;break;case tc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Ed;mn.DEFAULT_ANISOTROPY=1;class zt{constructor(e=0,t=0,i=0,o=1){zt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,o){return this.x=e,this.y=t,this.z=i,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*o+s[12]*r,this.y=s[1]*t+s[5]*i+s[9]*o+s[13]*r,this.z=s[2]*t+s[6]*i+s[10]*o+s[14]*r,this.w=s[3]*t+s[7]*i+s[11]*o+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,o,r;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,v=(h+1)/2,R=(p+1)/2,w=(u+f)/4,T=(d+g)/4,I=(_+m)/4;return b>v&&b>R?b<.01?(i=0,o=.707106781,r=.707106781):(i=Math.sqrt(b),o=w/i,r=T/i):v>R?v<.01?(i=.707106781,o=0,r=.707106781):(o=Math.sqrt(v),i=w/o,r=I/o):R<.01?(i=.707106781,o=.707106781,r=0):(r=Math.sqrt(R),i=T/r,o=I/r),this.set(i,o,r,t),this}let y=Math.sqrt((m-_)*(m-_)+(d-g)*(d-g)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(d-g)/y,this.z=(f-u)/y,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dp extends Zo{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t);const o={width:e,height:t,depth:i.depth},r=new mn(o);this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let o=0,r=this.textures.length;o<r;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=i,this.textures[o].isArrayTexture=this.textures[o].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Kc(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mo extends dp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Nd extends mn{constructor(e=null,t=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=ho,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hp extends mn{constructor(e=null,t=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=ho,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fr{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=r.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,Hn):Hn.fromBufferAttribute(r,s),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Gr.copy(i.boundingBox)),Gr.applyMatrix4(e.matrixWorld),this.union(Gr)}const o=e.children;for(let r=0,s=o.length;r<s;r++)this.expandByObject(o[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sr),Vr.subVectors(this.max,sr),So.subVectors(e.a,sr),Eo.subVectors(e.b,sr),bo.subVectors(e.c,sr),Ai.subVectors(Eo,So),Ri.subVectors(bo,Eo),Qi.subVectors(So,bo);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Qi.z,Qi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Qi.z,0,-Qi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Qi.y,Qi.x,0];return!oa(t,So,Eo,bo,Vr)||(t=[1,0,0,0,1,0,0,0,1],!oa(t,So,Eo,bo,Vr))?!1:(Wr.crossVectors(Ai,Ri),t=[Wr.x,Wr.y,Wr.z],oa(t,So,Eo,bo,Vr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const fi=[new D,new D,new D,new D,new D,new D,new D,new D],Hn=new D,Gr=new Fr,So=new D,Eo=new D,bo=new D,Ai=new D,Ri=new D,Qi=new D,sr=new D,Vr=new D,Wr=new D,eo=new D;function oa(n,e,t,i,o){for(let r=0,s=n.length-3;r<=s;r+=3){eo.fromArray(n,r);const a=o.x*Math.abs(eo.x)+o.y*Math.abs(eo.y)+o.z*Math.abs(eo.z),l=e.dot(eo),c=t.dot(eo),u=i.dot(eo);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const fp=new Fr,ar=new D,ra=new D;class zs{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):fp.setFromPoints(e).getCenter(i);let o=0;for(let r=0,s=e.length;r<s;r++)o=Math.max(o,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);const t=ar.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),o=(i-this.radius)*.5;this.center.addScaledVector(ar,o/i),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ra.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(ra)),this.expandByPoint(ar.copy(e.center).sub(ra))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const pi=new D,sa=new D,Xr=new D,Ci=new D,aa=new D,qr=new D,ca=new D;class Bs{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,o){sa.copy(e).add(t).multiplyScalar(.5),Xr.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(sa);const r=e.distanceTo(t)*.5,s=-this.direction.dot(Xr),a=Ci.dot(this.direction),l=-Ci.dot(Xr),c=Ci.lengthSq(),u=Math.abs(1-s*s);let d,f,h,_;if(u>0)if(d=s*l-a,f=s*a-l,_=r*u,d>=0)if(f>=-_)if(f<=_){const g=1/u;d*=g,f*=g,h=d*(d+s*f+2*a)+f*(s*d+f+2*l)+c}else f=r,d=Math.max(0,-(s*f+a)),h=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(s*f+a)),h=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-s*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-r,-l),r),h=f*(f+2*l)+c):(d=Math.max(0,-(s*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c);else f=s>0?-r:r,d=Math.max(0,-(s*f+a)),h=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),o&&o.copy(sa).addScaledVector(Xr,f),h}intersectSphere(e,t){pi.subVectors(e.center,this.origin);const i=pi.dot(this.direction),o=pi.dot(pi)-i*i,r=e.radius*e.radius;if(o>r)return null;const s=Math.sqrt(r-o),a=i-s,l=i+s;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,o,r,s,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,o=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,o=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,s=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,s=(e.min.y-f.y)*u),i>s||r>o||((r>i||isNaN(i))&&(i=r),(s<o||isNaN(o))&&(o=s),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||a>o)||((a>i||i!==i)&&(i=a),(l<o||o!==o)&&(o=l),o<0)?null:this.at(i>=0?i:o,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,i,o,r){aa.subVectors(t,e),qr.subVectors(i,e),ca.crossVectors(aa,qr);let s=this.direction.dot(ca),a;if(s>0){if(o)return null;a=1}else if(s<0)a=-1,s=-s;else return null;Ci.subVectors(this.origin,e);const l=a*this.direction.dot(qr.crossVectors(Ci,qr));if(l<0)return null;const c=a*this.direction.dot(aa.cross(Ci));if(c<0||l+c>s)return null;const u=-a*Ci.dot(ca);return u<0?null:this.at(u/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class It{constructor(e,t,i,o,r,s,a,l,c,u,d,f,h,_,g,m){It.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,o,r,s,a,l,c,u,d,f,h,_,g,m)}set(e,t,i,o,r,s,a,l,c,u,d,f,h,_,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=o,p[1]=r,p[5]=s,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=f,p[3]=h,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new It().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,o=1/wo.setFromMatrixColumn(e,0).length(),r=1/wo.setFromMatrixColumn(e,1).length(),s=1/wo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*o,t[1]=i[1]*o,t[2]=i[2]*o,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,o=e.y,r=e.z,s=Math.cos(i),a=Math.sin(i),l=Math.cos(o),c=Math.sin(o),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=s*u,h=s*d,_=a*u,g=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+_*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=_+h*c,t[10]=s*l}else if(e.order==="YXZ"){const f=l*u,h=l*d,_=c*u,g=c*d;t[0]=f+g*a,t[4]=_*a-h,t[8]=s*c,t[1]=s*d,t[5]=s*u,t[9]=-a,t[2]=h*a-_,t[6]=g+f*a,t[10]=s*l}else if(e.order==="ZXY"){const f=l*u,h=l*d,_=c*u,g=c*d;t[0]=f-g*a,t[4]=-s*d,t[8]=_+h*a,t[1]=h+_*a,t[5]=s*u,t[9]=g-f*a,t[2]=-s*c,t[6]=a,t[10]=s*l}else if(e.order==="ZYX"){const f=s*u,h=s*d,_=a*u,g=a*d;t[0]=l*u,t[4]=_*c-h,t[8]=f*c+g,t[1]=l*d,t[5]=g*c+f,t[9]=h*c-_,t[2]=-c,t[6]=a*l,t[10]=s*l}else if(e.order==="YZX"){const f=s*l,h=s*c,_=a*l,g=a*c;t[0]=l*u,t[4]=g-f*d,t[8]=_*d+h,t[1]=d,t[5]=s*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*d+_,t[10]=f-g*d}else if(e.order==="XZY"){const f=s*l,h=s*c,_=a*l,g=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+g,t[5]=s*u,t[9]=h*d-_,t[2]=_*d-h,t[6]=a*u,t[10]=g*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pp,e,mp)}lookAt(e,t,i){const o=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Pi.crossVectors(i,wn),Pi.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Pi.crossVectors(i,wn)),Pi.normalize(),Yr.crossVectors(wn,Pi),o[0]=Pi.x,o[4]=Yr.x,o[8]=wn.x,o[1]=Pi.y,o[5]=Yr.y,o[9]=wn.y,o[2]=Pi.z,o[6]=Yr.z,o[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,r=this.elements,s=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],h=i[13],_=i[2],g=i[6],m=i[10],p=i[14],y=i[3],b=i[7],v=i[11],R=i[15],w=o[0],T=o[4],I=o[8],S=o[12],M=o[1],L=o[5],z=o[9],G=o[13],X=o[2],Z=o[6],q=o[10],se=o[14],W=o[3],F=o[7],oe=o[11],me=o[15];return r[0]=s*w+a*M+l*X+c*W,r[4]=s*T+a*L+l*Z+c*F,r[8]=s*I+a*z+l*q+c*oe,r[12]=s*S+a*G+l*se+c*me,r[1]=u*w+d*M+f*X+h*W,r[5]=u*T+d*L+f*Z+h*F,r[9]=u*I+d*z+f*q+h*oe,r[13]=u*S+d*G+f*se+h*me,r[2]=_*w+g*M+m*X+p*W,r[6]=_*T+g*L+m*Z+p*F,r[10]=_*I+g*z+m*q+p*oe,r[14]=_*S+g*G+m*se+p*me,r[3]=y*w+b*M+v*X+R*W,r[7]=y*T+b*L+v*Z+R*F,r[11]=y*I+b*z+v*q+R*oe,r[15]=y*S+b*G+v*se+R*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],o=e[8],r=e[12],s=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],_=e[3],g=e[7],m=e[11],p=e[15];return _*(+r*l*d-o*c*d-r*a*f+i*c*f+o*a*h-i*l*h)+g*(+t*l*h-t*c*f+r*s*f-o*s*h+o*c*u-r*l*u)+m*(+t*c*d-t*a*h-r*s*d+i*s*h+r*a*u-i*c*u)+p*(-o*a*u-t*l*d+t*a*f+o*s*d-i*s*f+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],r=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],_=e[12],g=e[13],m=e[14],p=e[15],y=d*m*c-g*f*c+g*l*h-a*m*h-d*l*p+a*f*p,b=_*f*c-u*m*c-_*l*h+s*m*h+u*l*p-s*f*p,v=u*g*c-_*d*c+_*a*h-s*g*h-u*a*p+s*d*p,R=_*d*l-u*g*l-_*a*f+s*g*f+u*a*m-s*d*m,w=t*y+i*b+o*v+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=y*T,e[1]=(g*f*r-d*m*r-g*o*h+i*m*h+d*o*p-i*f*p)*T,e[2]=(a*m*r-g*l*r+g*o*c-i*m*c-a*o*p+i*l*p)*T,e[3]=(d*l*r-a*f*r-d*o*c+i*f*c+a*o*h-i*l*h)*T,e[4]=b*T,e[5]=(u*m*r-_*f*r+_*o*h-t*m*h-u*o*p+t*f*p)*T,e[6]=(_*l*r-s*m*r-_*o*c+t*m*c+s*o*p-t*l*p)*T,e[7]=(s*f*r-u*l*r+u*o*c-t*f*c-s*o*h+t*l*h)*T,e[8]=v*T,e[9]=(_*d*r-u*g*r-_*i*h+t*g*h+u*i*p-t*d*p)*T,e[10]=(s*g*r-_*a*r+_*i*c-t*g*c-s*i*p+t*a*p)*T,e[11]=(u*a*r-s*d*r-u*i*c+t*d*c+s*i*h-t*a*h)*T,e[12]=R*T,e[13]=(u*g*o-_*d*o+_*i*f-t*g*f-u*i*m+t*d*m)*T,e[14]=(_*a*o-s*g*o-_*i*l+t*g*l+s*i*m-t*a*m)*T,e[15]=(s*d*o-u*a*o+u*i*l-t*d*l-s*i*f+t*a*f)*T,this}scale(e){const t=this.elements,i=e.x,o=e.y,r=e.z;return t[0]*=i,t[4]*=o,t[8]*=r,t[1]*=i,t[5]*=o,t[9]*=r,t[2]*=i,t[6]*=o,t[10]*=r,t[3]*=i,t[7]*=o,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,o))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),o=Math.sin(t),r=1-i,s=e.x,a=e.y,l=e.z,c=r*s,u=r*a;return this.set(c*s+i,c*a-o*l,c*l+o*a,0,c*a+o*l,u*a+i,u*l-o*s,0,c*l-o*a,u*l+o*s,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,o,r,s){return this.set(1,i,r,0,e,1,s,0,t,o,1,0,0,0,0,1),this}compose(e,t,i){const o=this.elements,r=t._x,s=t._y,a=t._z,l=t._w,c=r+r,u=s+s,d=a+a,f=r*c,h=r*u,_=r*d,g=s*u,m=s*d,p=a*d,y=l*c,b=l*u,v=l*d,R=i.x,w=i.y,T=i.z;return o[0]=(1-(g+p))*R,o[1]=(h+v)*R,o[2]=(_-b)*R,o[3]=0,o[4]=(h-v)*w,o[5]=(1-(f+p))*w,o[6]=(m+y)*w,o[7]=0,o[8]=(_+b)*T,o[9]=(m-y)*T,o[10]=(1-(f+g))*T,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,i){const o=this.elements;let r=wo.set(o[0],o[1],o[2]).length();const s=wo.set(o[4],o[5],o[6]).length(),a=wo.set(o[8],o[9],o[10]).length();this.determinant()<0&&(r=-r),e.x=o[12],e.y=o[13],e.z=o[14],Gn.copy(this);const c=1/r,u=1/s,d=1/a;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,t.setFromRotationMatrix(Gn),i.x=r,i.y=s,i.z=a,this}makePerspective(e,t,i,o,r,s,a=oi,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(i-o),f=(t+e)/(t-e),h=(i+o)/(i-o);let _,g;if(l)_=r/(s-r),g=s*r/(s-r);else if(a===oi)_=-(s+r)/(s-r),g=-2*s*r/(s-r);else if(a===ws)_=-s/(s-r),g=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,o,r,s,a=oi,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-o),f=-(t+e)/(t-e),h=-(i+o)/(i-o);let _,g;if(l)_=1/(s-r),g=s/(s-r);else if(a===oi)_=-2/(s-r),g=-(s+r)/(s-r);else if(a===ws)_=-1/(s-r),g=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<16;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const wo=new D,Gn=new It,pp=new D(0,0,0),mp=new D(1,1,1),Pi=new D,Yr=new D,wn=new D,Zl=new It,jl=new Jo;class Cn{constructor(e=0,t=0,i=0,o=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,o=this._order){return this._x=e,this._y=t,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const o=e.elements,r=o[0],s=o[4],a=o[8],l=o[1],c=o[5],u=o[9],d=o[2],f=o[6],h=o[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-ot(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Zl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jl.setFromEuler(this),this.setFromQuaternion(jl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";class Zc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let gp=0;const Jl=new D,To=new Jo,mi=new It,$r=new D,cr=new D,_p=new D,xp=new Jo,Ql=new D(1,0,0),eu=new D(0,1,0),tu=new D(0,0,1),nu={type:"added"},vp={type:"removed"},Ao={type:"childadded",child:null},la={type:"childremoved",child:null};class Qt extends Zo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=jo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qt.DEFAULT_UP.clone();const e=new D,t=new Cn,i=new Jo,o=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new It},normalMatrix:{value:new Ke}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=Qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return To.setFromAxisAngle(e,t),this.quaternion.multiply(To),this}rotateOnWorldAxis(e,t){return To.setFromAxisAngle(e,t),this.quaternion.premultiply(To),this}rotateX(e){return this.rotateOnAxis(Ql,e)}rotateY(e){return this.rotateOnAxis(eu,e)}rotateZ(e){return this.rotateOnAxis(tu,e)}translateOnAxis(e,t){return Jl.copy(e).applyQuaternion(this.quaternion),this.position.add(Jl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ql,e)}translateY(e){return this.translateOnAxis(eu,e)}translateZ(e){return this.translateOnAxis(tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$r.copy(e):$r.set(e,t,i);const o=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(cr,$r,this.up):mi.lookAt($r,cr,this.up),this.quaternion.setFromRotationMatrix(mi),o&&(mi.extractRotation(o.matrixWorld),To.setFromRotationMatrix(mi),this.quaternion.premultiply(To.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nu),Ao.child=e,this.dispatchEvent(Ao),Ao.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vp),la.child=e,this.dispatchEvent(la),la.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nu),Ao.child=e,this.dispatchEvent(Ao),Ao.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,o=this.children.length;i<o;i++){const s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const o=this.children;for(let r=0,s=o.length;r<s;r++)o[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,e,_p),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,xp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let r=0,s=o.length;r<s;r++)o[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(a=>({...a})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));o.material=a}else o.material=r(e.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];o.animations.push(r(e.animations,l))}}if(t){const a=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),d=s(e.shapes),f=s(e.skeletons),h=s(e.animations),_=s(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),_.length>0&&(i.nodes=_)}return i.object=o,i;function s(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const o=e.children[i];this.add(o.clone())}return this}}Qt.DEFAULT_UP=new D(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vn=new D,gi=new D,ua=new D,_i=new D,Ro=new D,Co=new D,iu=new D,da=new D,ha=new D,fa=new D,pa=new zt,ma=new zt,ga=new zt;class Xn{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,o){o.subVectors(i,t),Vn.subVectors(e,t),o.cross(Vn);const r=o.lengthSq();return r>0?o.multiplyScalar(1/Math.sqrt(r)):o.set(0,0,0)}static getBarycoord(e,t,i,o,r){Vn.subVectors(o,t),gi.subVectors(i,t),ua.subVectors(e,t);const s=Vn.dot(Vn),a=Vn.dot(gi),l=Vn.dot(ua),c=gi.dot(gi),u=gi.dot(ua),d=s*c-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,h=(c*l-a*u)*f,_=(s*u-a*l)*f;return r.set(1-h-_,_,h)}static containsPoint(e,t,i,o){return this.getBarycoord(e,t,i,o,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,i,o,r,s,a,l){return this.getBarycoord(e,t,i,o,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(s,_i.y),l.addScaledVector(a,_i.z),l)}static getInterpolatedAttribute(e,t,i,o,r,s){return pa.setScalar(0),ma.setScalar(0),ga.setScalar(0),pa.fromBufferAttribute(e,t),ma.fromBufferAttribute(e,i),ga.fromBufferAttribute(e,o),s.setScalar(0),s.addScaledVector(pa,r.x),s.addScaledVector(ma,r.y),s.addScaledVector(ga,r.z),s}static isFrontFacing(e,t,i,o){return Vn.subVectors(i,t),gi.subVectors(e,t),Vn.cross(gi).dot(o)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,o){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,i,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Vn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,o,r){return Xn.getInterpolation(e,this.a,this.b,this.c,t,i,o,r)}containsPoint(e){return Xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,o=this.b,r=this.c;let s,a;Ro.subVectors(o,i),Co.subVectors(r,i),da.subVectors(e,i);const l=Ro.dot(da),c=Co.dot(da);if(l<=0&&c<=0)return t.copy(i);ha.subVectors(e,o);const u=Ro.dot(ha),d=Co.dot(ha);if(u>=0&&d<=u)return t.copy(o);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return s=l/(l-u),t.copy(i).addScaledVector(Ro,s);fa.subVectors(e,r);const h=Ro.dot(fa),_=Co.dot(fa);if(_>=0&&h<=_)return t.copy(r);const g=h*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(i).addScaledVector(Co,a);const m=u*_-h*d;if(m<=0&&d-u>=0&&h-_>=0)return iu.subVectors(r,o),a=(d-u)/(d-u+(h-_)),t.copy(o).addScaledVector(iu,a);const p=1/(m+g+f);return s=g*p,a=f*p,t.copy(i).addScaledVector(Ro,s).addScaledVector(Co,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function _a(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,o=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,o),this}setHSL(e,t,i,o=ut.workingColorSpace){if(e=$c(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,s=2*i-r;this.r=_a(s,r,e+1/3),this.g=_a(s,r,e),this.b=_a(s,r,e-1/3)}return ut.colorSpaceToWorking(this,o),this}setStyle(e,t=Mn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const s=o[1],a=o[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=o[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){const i=Fd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Ho(e.r),this.g=Ho(e.g),this.b=Ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return ut.workingToColorSpace(cn.copy(this),e),Math.round(ot(cn.r*255,0,255))*65536+Math.round(ot(cn.g*255,0,255))*256+Math.round(ot(cn.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(cn.copy(this),t);const i=cn.r,o=cn.g,r=cn.b,s=Math.max(i,o,r),a=Math.min(i,o,r);let l,c;const u=(a+s)/2;if(a===s)l=0,c=0;else{const d=s-a;switch(c=u<=.5?d/(s+a):d/(2-s-a),s){case i:l=(o-r)/d+(o<r?6:0);break;case o:l=(r-i)/d+2;break;case r:l=(i-o)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Mn){ut.workingToColorSpace(cn.copy(this),e);const t=cn.r,i=cn.g,o=cn.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(e,t,i){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(Kr);const i=Mr(Di.h,Kr.h,t),o=Mr(Di.s,Kr.s,t),r=Mr(Di.l,Kr.l,t);return this.setHSL(i,o,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,o=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*o,this.g=r[1]*t+r[4]*i+r[7]*o,this.b=r[2]*t+r[5]*i+r[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new Qe;Qe.NAMES=Fd;let Mp=0;class Qo extends Zo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=jo(),this.name="",this.type="Material",this.blending=ko,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=Wa,this.blendEquation=co,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mo,this.stencilZFail=Mo,this.stencilZPass=Mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ko&&(i.blending=this.blending),this.side!==Wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Va&&(i.blendSrc=this.blendSrc),this.blendDst!==Wa&&(i.blendDst=this.blendDst),this.blendEquation!==co&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Wo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Mo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Mo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(r){const s=[];for(const a in r){const l=r[a];delete l.metadata,s.push(l)}return s}if(t){const r=o(e.textures),s=o(e.images);r.length>0&&(i.textures=r),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const o=t.length;i=new Array(o);for(let r=0;r!==o;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ut extends Qo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ht=new D,Zr=new nt;let yp=0;class Zn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Vl,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let o=0,r=this.itemSize;o<r;o++)this.array[e+o]=t.array[i+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Zr.fromBufferAttribute(this,t),Zr.applyMatrix3(e),this.setXY(t,Zr.x,Zr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=No(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=No(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=No(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=No(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=No(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,o){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),o=dn(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this}setXYZW(e,t,i,o,r){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),o=dn(o,this.array),r=dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vl&&(e.usage=this.usage),e}}class Od extends Zn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class zd extends Zn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class mt extends Zn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Sp=0;const In=new It,xa=new Qt,Po=new D,Tn=new Fr,lr=new Fr,Kt=new D;class tn extends Zo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=jo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ud(e)?zd:Od)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,i){return In.makeTranslation(e,t,i),this.applyMatrix4(In),this}scale(e,t,i){return In.makeScale(e,t,i),this.applyMatrix4(In),this}lookAt(e){return xa.lookAt(e),xa.updateMatrix(),this.applyMatrix4(xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Po).negate(),this.translate(Po.x,Po.y,Po.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let o=0,r=e.length;o<r;o++){const s=e[o];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new mt(i,3))}else{const i=Math.min(e.length,t.count);for(let o=0;o<i;o++){const r=e[o];t.setXYZ(o,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,o=t.length;i<o;i++){const r=t[i];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){const a=t[r];lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(Tn.min,lr.min),Tn.expandByPoint(Kt),Kt.addVectors(Tn.max,lr.max),Tn.expandByPoint(Kt)):(Tn.expandByPoint(lr.min),Tn.expandByPoint(lr.max))}Tn.getCenter(i);let o=0;for(let r=0,s=e.count;r<s;r++)Kt.fromBufferAttribute(e,r),o=Math.max(o,i.distanceToSquared(Kt));if(t)for(let r=0,s=t.length;r<s;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Kt.fromBufferAttribute(a,c),l&&(Po.fromBufferAttribute(e,c),Kt.add(Po)),o=Math.max(o,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,o=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zn(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new D,l[I]=new D;const c=new D,u=new D,d=new D,f=new nt,h=new nt,_=new nt,g=new D,m=new D;function p(I,S,M){c.fromBufferAttribute(i,I),u.fromBufferAttribute(i,S),d.fromBufferAttribute(i,M),f.fromBufferAttribute(r,I),h.fromBufferAttribute(r,S),_.fromBufferAttribute(r,M),u.sub(c),d.sub(c),h.sub(f),_.sub(f);const L=1/(h.x*_.y-_.x*h.y);isFinite(L)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-h.y).multiplyScalar(L),m.copy(d).multiplyScalar(h.x).addScaledVector(u,-_.x).multiplyScalar(L),a[I].add(g),a[S].add(g),a[M].add(g),l[I].add(m),l[S].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,S=y.length;I<S;++I){const M=y[I],L=M.start,z=M.count;for(let G=L,X=L+z;G<X;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const b=new D,v=new D,R=new D,w=new D;function T(I){R.fromBufferAttribute(o,I),w.copy(R);const S=a[I];b.copy(S),b.sub(R.multiplyScalar(R.dot(S))).normalize(),v.crossVectors(w,S);const L=v.dot(l[I])<0?-1:1;s.setXYZW(I,b.x,b.y,b.z,L)}for(let I=0,S=y.length;I<S;++I){const M=y[I],L=M.start,z=M.count;for(let G=L,X=L+z;G<X;G+=3)T(e.getX(G+0)),T(e.getX(G+1)),T(e.getX(G+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Zn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);const o=new D,r=new D,s=new D,a=new D,l=new D,c=new D,u=new D,d=new D;if(e)for(let f=0,h=e.count;f<h;f+=3){const _=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);o.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,m),u.subVectors(s,r),d.subVectors(o,r),u.cross(d),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)o.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),u.subVectors(s,r),d.subVectors(o,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u);let h=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?h=l[g]*a.data.stride+a.offset:h=l[g]*u;for(let p=0;p<u;p++)f[_++]=c[h++]}return new Zn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new tn,i=this.index.array,o=this.attributes;for(const a in o){const l=o[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){const f=c[u],h=e(f,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let a=0,l=s.length;a<l;a++){const c=s[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const o={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(o[l]=u,r=!0)}r&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const o=e.attributes;for(const c in o){const u=o[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,u=s.length;c<u;c++){const d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ou=new It,to=new Bs,jr=new zs,ru=new D,Jr=new D,Qr=new D,es=new D,va=new D,ts=new D,su=new D,ns=new D;class ee extends Qt{constructor(e=new tn,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=o.length;r<s;r++){const a=o[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,o=i.attributes.position,r=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(o,e);const a=this.morphTargetInfluences;if(r&&a){ts.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],d=r[l];u!==0&&(va.fromBufferAttribute(d,e),s?ts.addScaledVector(va,u):ts.addScaledVector(va.sub(t),u))}t.add(ts)}return t}raycast(e,t){const i=this.geometry,o=this.material,r=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jr.copy(i.boundingSphere),jr.applyMatrix4(r),to.copy(e.ray).recast(e.near),!(jr.containsPoint(to.origin)===!1&&(to.intersectSphere(jr,ru)===null||to.origin.distanceToSquared(ru)>(e.far-e.near)**2))&&(ou.copy(r).invert(),to.copy(e.ray).applyMatrix4(ou),!(i.boundingBox!==null&&to.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,to)))}_computeIntersections(e,t,i){let o;const r=this.geometry,s=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(s))for(let _=0,g=f.length;_<g;_++){const m=f[_],p=s[m.materialIndex],y=Math.max(m.start,h.start),b=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let v=y,R=b;v<R;v+=3){const w=a.getX(v),T=a.getX(v+1),I=a.getX(v+2);o=is(this,p,e,i,c,u,d,w,T,I),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const _=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let m=_,p=g;m<p;m+=3){const y=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);o=is(this,s,e,i,c,u,d,y,b,v),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(s))for(let _=0,g=f.length;_<g;_++){const m=f[_],p=s[m.materialIndex],y=Math.max(m.start,h.start),b=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let v=y,R=b;v<R;v+=3){const w=v,T=v+1,I=v+2;o=is(this,p,e,i,c,u,d,w,T,I),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const _=Math.max(0,h.start),g=Math.min(l.count,h.start+h.count);for(let m=_,p=g;m<p;m+=3){const y=m,b=m+1,v=m+2;o=is(this,s,e,i,c,u,d,y,b,v),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}}}function Ep(n,e,t,i,o,r,s,a){let l;if(e.side===Sn?l=i.intersectTriangle(s,r,o,!0,a):l=i.intersectTriangle(o,r,s,e.side===Wi,a),l===null)return null;ns.copy(a),ns.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ns);return c<t.near||c>t.far?null:{distance:c,point:ns.clone(),object:n}}function is(n,e,t,i,o,r,s,a,l,c){n.getVertexPosition(a,Jr),n.getVertexPosition(l,Qr),n.getVertexPosition(c,es);const u=Ep(n,e,t,i,Jr,Qr,es,su);if(u){const d=new D;Xn.getBarycoord(su,Jr,Qr,es,d),o&&(u.uv=Xn.getInterpolatedAttribute(o,a,l,c,d,new nt)),r&&(u.uv1=Xn.getInterpolatedAttribute(r,a,l,c,d,new nt)),s&&(u.normal=Xn.getInterpolatedAttribute(s,a,l,c,d,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new D,materialIndex:0};Xn.getNormal(Jr,Qr,es,f.normal),u.face=f,u.barycoord=d}return u}class rt extends tn{constructor(e=1,t=1,i=1,o=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:o,heightSegments:r,depthSegments:s};const a=this;o=Math.floor(o),r=Math.floor(r),s=Math.floor(s);const l=[],c=[],u=[],d=[];let f=0,h=0;_("z","y","x",-1,-1,i,t,e,s,r,0),_("z","y","x",1,-1,i,t,-e,s,r,1),_("x","z","y",1,1,e,i,t,o,s,2),_("x","z","y",1,-1,e,i,-t,o,s,3),_("x","y","z",1,-1,e,t,i,o,r,4),_("x","y","z",-1,-1,e,t,-i,o,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(d,2));function _(g,m,p,y,b,v,R,w,T,I,S){const M=v/T,L=R/I,z=v/2,G=R/2,X=w/2,Z=T+1,q=I+1;let se=0,W=0;const F=new D;for(let oe=0;oe<q;oe++){const me=oe*L-G;for(let Xe=0;Xe<Z;Xe++){const ht=Xe*M-z;F[g]=ht*y,F[m]=me*b,F[p]=X,c.push(F.x,F.y,F.z),F[g]=0,F[m]=0,F[p]=w>0?1:-1,u.push(F.x,F.y,F.z),d.push(Xe/T),d.push(1-oe/I),se+=1}}for(let oe=0;oe<I;oe++)for(let me=0;me<T;me++){const Xe=f+me+Z*oe,ht=f+me+Z*(oe+1),wt=f+(me+1)+Z*(oe+1),ft=f+(me+1)+Z*oe;l.push(Xe,ht,ft),l.push(ht,wt,ft),W+=6}a.addGroup(h,W,S),h+=W,f+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function $o(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const o=n[t][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=o.clone():Array.isArray(o)?e[t][i]=o.slice():e[t][i]=o}}return e}function hn(n){const e={};for(let t=0;t<n.length;t++){const i=$o(n[t]);for(const o in i)e[o]=i[o]}return e}function bp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Bd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const wp={clone:$o,merge:hn};var Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xi extends Qo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=Ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$o(e.uniforms),this.uniformsGroups=bp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const s=this.uniforms[o].value;s&&s.isTexture?t.uniforms[o]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[o]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[o]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[o]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[o]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[o]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[o]={type:"m4",value:s.toArray()}:t.uniforms[o]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class kd extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Li=new D,au=new nt,cu=new nt;class Nn extends kd{constructor(e=50,t=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,au,cu),t.subVectors(cu,au)}setViewOffset(e,t,i,o,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(vr*.5*this.fov)/this.zoom,i=2*t,o=this.aspect*i,r=-.5*o;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;r+=s.offsetX*o/l,t-=s.offsetY*i/c,o*=s.width/l,i*=s.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+o,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Do=-90,Lo=1;class Rp extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Nn(Do,Lo,e,t);o.layers=this.layers,this.add(o);const r=new Nn(Do,Lo,e,t);r.layers=this.layers,this.add(r);const s=new Nn(Do,Lo,e,t);s.layers=this.layers,this.add(s);const a=new Nn(Do,Lo,e,t);a.layers=this.layers,this.add(a);const l=new Nn(Do,Lo,e,t);l.layers=this.layers,this.add(l);const c=new Nn(Do,Lo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,o,r,s,a,l]=t;for(const c of t)this.remove(c);if(e===oi)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ws)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,s,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,o),e.render(t,r),e.setRenderTarget(i,1,o),e.render(t,s),e.setRenderTarget(i,2,o),e.render(t,a),e.setRenderTarget(i,3,o),e.render(t,l),e.setRenderTarget(i,4,o),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,o),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Hd extends mn{constructor(e=[],t=Xo,i,o,r,s,a,l,c,u){super(e,t,i,o,r,s,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Cp extends mo{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},o=[i,i,i,i,i,i];this.texture=new Hd(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new rt(5,5,5),r=new Xi({name:"CubemapFromEquirect",uniforms:$o(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:Bi});r.uniforms.tEquirect.value=t;const s=new ee(o,r),a=t.minFilter;return t.minFilter===fo&&(t.minFilter=ii),new Rp(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,o=!0){const r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,o);e.setRenderTarget(r)}}class he extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Pp={type:"move"};class Ma{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let o=null,r=null,s=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,i),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,_=.005;c.inputState.pinching&&f>h+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(o=t.getPose(e.targetRaySpace,i),o===null&&r!==null&&(o=r),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pp)))}return a!==null&&(a.visible=o!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new he;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class jc{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Qe(e),this.near=t,this.far=i}clone(){return new jc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Dp extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ya=new D,Lp=new D,Ip=new Ke;class ro{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,o){return this.normal.set(e,t,i),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const o=ya.subVectors(i,t).cross(Lp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ya),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/o;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ip.getNormalMatrix(e),o=this.coplanarPoint(ya).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const no=new zs,Up=new nt(.5,.5),os=new D;class Jc{constructor(e=new ro,t=new ro,i=new ro,o=new ro,r=new ro,s=new ro){this.planes=[e,t,i,o,r,s]}set(e,t,i,o,r,s){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(o),a[4].copy(r),a[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=oi,i=!1){const o=this.planes,r=e.elements,s=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],f=r[6],h=r[7],_=r[8],g=r[9],m=r[10],p=r[11],y=r[12],b=r[13],v=r[14],R=r[15];if(o[0].setComponents(c-s,h-u,p-_,R-y).normalize(),o[1].setComponents(c+s,h+u,p+_,R+y).normalize(),o[2].setComponents(c+a,h+d,p+g,R+b).normalize(),o[3].setComponents(c-a,h-d,p-g,R-b).normalize(),i)o[4].setComponents(l,f,m,v).normalize(),o[5].setComponents(c-l,h-f,p-m,R-v).normalize();else if(o[4].setComponents(c-l,h-f,p-m,R-v).normalize(),t===oi)o[5].setComponents(c+l,h+f,p+m,R+v).normalize();else if(t===ws)o[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),no.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),no.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(no)}intersectsSprite(e){no.center.set(0,0,0);const t=Up.distanceTo(e.center);return no.radius=.7071067811865476+t,no.applyMatrix4(e.matrixWorld),this.intersectsSphere(no)}intersectsSphere(e){const t=this.planes,i=e.center,o=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const o=t[i];if(os.x=o.normal.x>0?e.max.x:e.min.x,os.y=o.normal.y>0?e.max.y:e.min.y,os.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(os)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Qc extends Qo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const As=new D,Rs=new D,lu=new It,ur=new Bs,rs=new zs,Sa=new D,uu=new D;class Gd extends Qt{constructor(e=new tn,t=new Qc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let o=1,r=t.count;o<r;o++)As.fromBufferAttribute(t,o-1),Rs.fromBufferAttribute(t,o),i[o]=i[o-1],i[o]+=As.distanceTo(Rs);e.setAttribute("lineDistance",new mt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,o=this.matrixWorld,r=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rs.copy(i.boundingSphere),rs.applyMatrix4(o),rs.radius+=r,e.ray.intersectsSphere(rs)===!1)return;lu.copy(o).invert(),ur.copy(e.ray).applyMatrix4(lu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const h=Math.max(0,s.start),_=Math.min(u.count,s.start+s.count);for(let g=h,m=_-1;g<m;g+=c){const p=u.getX(g),y=u.getX(g+1),b=ss(this,e,ur,l,p,y,g);b&&t.push(b)}if(this.isLineLoop){const g=u.getX(_-1),m=u.getX(h),p=ss(this,e,ur,l,g,m,_-1);p&&t.push(p)}}else{const h=Math.max(0,s.start),_=Math.min(f.count,s.start+s.count);for(let g=h,m=_-1;g<m;g+=c){const p=ss(this,e,ur,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=ss(this,e,ur,l,_-1,h,_-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=o.length;r<s;r++){const a=o[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ss(n,e,t,i,o,r,s){const a=n.geometry.attributes.position;if(As.fromBufferAttribute(a,o),Rs.fromBufferAttribute(a,r),t.distanceSqToSegment(As,Rs,Sa,uu)>i)return;Sa.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Sa);if(!(c<e.near||c>e.far))return{distance:c,point:uu.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const du=new D,hu=new D;class Np extends Gd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let o=0,r=t.count;o<r;o+=2)du.fromBufferAttribute(t,o),hu.fromBufferAttribute(t,o+1),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+du.distanceTo(hu);e.setAttribute("lineDistance",new mt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Fp extends mn{constructor(e,t,i,o,r,s,a,l,c){super(e,t,i,o,r,s,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vd extends mn{constructor(e,t,i=po,o,r,s,a=Kn,l=Kn,c,u=wr,d=1){if(u!==wr&&u!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,o,r,s,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Wd extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class el extends tn{constructor(e=1,t=1,i=4,o=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:o,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),o=Math.max(3,Math.floor(o)),r=Math.max(1,Math.floor(r));const s=[],a=[],l=[],c=[],u=t/2,d=Math.PI/2*e,f=t,h=2*d+f,_=i*2+r,g=o+1,m=new D,p=new D;for(let y=0;y<=_;y++){let b=0,v=0,R=0,w=0;if(y<=i){const S=y/i,M=S*Math.PI/2;v=-u-e*Math.cos(M),R=e*Math.sin(M),w=-e*Math.cos(M),b=S*d}else if(y<=i+r){const S=(y-i)/r;v=-u+S*t,R=e,w=0,b=d+S*f}else{const S=(y-i-r)/i,M=S*Math.PI/2;v=u+e*Math.sin(M),R=e*Math.cos(M),w=e*Math.sin(M),b=d+f+S*d}const T=Math.max(0,Math.min(1,b/h));let I=0;y===0?I=.5/o:y===_&&(I=-.5/o);for(let S=0;S<=o;S++){const M=S/o,L=M*Math.PI*2,z=Math.sin(L),G=Math.cos(L);p.x=-R*G,p.y=v,p.z=R*z,a.push(p.x,p.y,p.z),m.set(-R*G,w,R*z),m.normalize(),l.push(m.x,m.y,m.z),c.push(M+I,T)}if(y>0){const S=(y-1)*g;for(let M=0;M<o;M++){const L=S+M,z=S+M+1,G=y*g+M,X=y*g+M+1;s.push(L,z,G),s.push(z,X,G)}}}this.setIndex(s),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new el(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ks extends tn{constructor(e=1,t=32,i=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:o},t=Math.max(3,t);const r=[],s=[],a=[],l=[],c=new D,u=new nt;s.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const h=i+d/t*o;c.x=e*Math.cos(h),c.y=e*Math.sin(h),s.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(s[f]/e+1)/2,u.y=(s[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ks(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class bt extends tn{constructor(e=1,t=1,i=1,o=32,r=1,s=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:o,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:l};const c=this;o=Math.floor(o),r=Math.floor(r);const u=[],d=[],f=[],h=[];let _=0;const g=[],m=i/2;let p=0;y(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(h,2));function y(){const v=new D,R=new D;let w=0;const T=(t-e)/i;for(let I=0;I<=r;I++){const S=[],M=I/r,L=M*(t-e)+e;for(let z=0;z<=o;z++){const G=z/o,X=G*l+a,Z=Math.sin(X),q=Math.cos(X);R.x=L*Z,R.y=-M*i+m,R.z=L*q,d.push(R.x,R.y,R.z),v.set(Z,T,q).normalize(),f.push(v.x,v.y,v.z),h.push(G,1-M),S.push(_++)}g.push(S)}for(let I=0;I<o;I++)for(let S=0;S<r;S++){const M=g[S][I],L=g[S+1][I],z=g[S+1][I+1],G=g[S][I+1];(e>0||S!==0)&&(u.push(M,L,G),w+=3),(t>0||S!==r-1)&&(u.push(L,z,G),w+=3)}c.addGroup(p,w,0),p+=w}function b(v){const R=_,w=new nt,T=new D;let I=0;const S=v===!0?e:t,M=v===!0?1:-1;for(let z=1;z<=o;z++)d.push(0,m*M,0),f.push(0,M,0),h.push(.5,.5),_++;const L=_;for(let z=0;z<=o;z++){const X=z/o*l+a,Z=Math.cos(X),q=Math.sin(X);T.x=S*q,T.y=m*M,T.z=S*Z,d.push(T.x,T.y,T.z),f.push(0,M,0),w.x=Z*.5+.5,w.y=q*.5*M+.5,h.push(w.x,w.y),_++}for(let z=0;z<o;z++){const G=R+z,X=L+z;v===!0?u.push(X,X+1,G):u.push(X+1,X,G),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Hs extends bt{constructor(e=1,t=1,i=32,o=1,r=!1,s=0,a=Math.PI*2){super(0,e,t,i,o,r,s,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:s,thetaLength:a}}static fromJSON(e){return new Hs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class tl extends tn{constructor(e=[],t=[],i=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:o};const r=[],s=[];a(o),c(i),u(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(s,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const b=new D,v=new D,R=new D;for(let w=0;w<t.length;w+=3)h(t[w+0],b),h(t[w+1],v),h(t[w+2],R),l(b,v,R,y)}function l(y,b,v,R){const w=R+1,T=[];for(let I=0;I<=w;I++){T[I]=[];const S=y.clone().lerp(v,I/w),M=b.clone().lerp(v,I/w),L=w-I;for(let z=0;z<=L;z++)z===0&&I===w?T[I][z]=S:T[I][z]=S.clone().lerp(M,z/L)}for(let I=0;I<w;I++)for(let S=0;S<2*(w-I)-1;S++){const M=Math.floor(S/2);S%2===0?(f(T[I][M+1]),f(T[I+1][M]),f(T[I][M])):(f(T[I][M+1]),f(T[I+1][M+1]),f(T[I+1][M]))}}function c(y){const b=new D;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(y),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function u(){const y=new D;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];const v=m(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;s.push(v,1-R)}_(),d()}function d(){for(let y=0;y<s.length;y+=6){const b=s[y+0],v=s[y+2],R=s[y+4],w=Math.max(b,v,R),T=Math.min(b,v,R);w>.9&&T<.1&&(b<.2&&(s[y+0]+=1),v<.2&&(s[y+2]+=1),R<.2&&(s[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function h(y,b){const v=y*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function _(){const y=new D,b=new D,v=new D,R=new D,w=new nt,T=new nt,I=new nt;for(let S=0,M=0;S<r.length;S+=9,M+=6){y.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),w.set(s[M+0],s[M+1]),T.set(s[M+2],s[M+3]),I.set(s[M+4],s[M+5]),R.copy(y).add(b).add(v).divideScalar(3);const L=m(R);g(w,M+0,y,L),g(T,M+2,b,L),g(I,M+4,v,L)}}function g(y,b,v,R){R<0&&y.x===1&&(s[b]=y.x-1),v.x===0&&v.z===0&&(s[b]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tl(e.vertices,e.indices,e.radius,e.details)}}class nl extends tl{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,o,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new nl(e.radius,e.detail)}}class qi extends tn{constructor(e=1,t=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:o};const r=e/2,s=t/2,a=Math.floor(i),l=Math.floor(o),c=a+1,u=l+1,d=e/a,f=t/l,h=[],_=[],g=[],m=[];for(let p=0;p<u;p++){const y=p*f-s;for(let b=0;b<c;b++){const v=b*d-r;_.push(v,-y,0),g.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const b=y+c*p,v=y+c*(p+1),R=y+1+c*(p+1),w=y+1+c*p;h.push(b,v,w),h.push(v,R,w)}this.setIndex(h),this.setAttribute("position",new mt(_,3)),this.setAttribute("normal",new mt(g,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qi(e.width,e.height,e.widthSegments,e.heightSegments)}}class il extends tn{constructor(e=.5,t=1,i=32,o=1,r=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:o,thetaStart:r,thetaLength:s},i=Math.max(3,i),o=Math.max(1,o);const a=[],l=[],c=[],u=[];let d=e;const f=(t-e)/o,h=new D,_=new nt;for(let g=0;g<=o;g++){for(let m=0;m<=i;m++){const p=r+m/i*s;h.x=d*Math.cos(p),h.y=d*Math.sin(p),l.push(h.x,h.y,h.z),c.push(0,0,1),_.x=(h.x/t+1)/2,_.y=(h.y/t+1)/2,u.push(_.x,_.y)}d+=f}for(let g=0;g<o;g++){const m=g*(i+1);for(let p=0;p<i;p++){const y=p+m,b=y,v=y+i+1,R=y+i+2,w=y+1;a.push(b,v,w),a.push(v,R,w)}}this.setIndex(a),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new il(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Xt extends tn{constructor(e=1,t=32,i=16,o=0,r=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:o,phiLength:r,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(s+a,Math.PI);let c=0;const u=[],d=new D,f=new D,h=[],_=[],g=[],m=[];for(let p=0;p<=i;p++){const y=[],b=p/i;let v=0;p===0&&s===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){const w=R/t;d.x=-e*Math.cos(o+w*r)*Math.sin(s+b*a),d.y=e*Math.cos(s+b*a),d.z=e*Math.sin(o+w*r)*Math.sin(s+b*a),_.push(d.x,d.y,d.z),f.copy(d).normalize(),g.push(f.x,f.y,f.z),m.push(w+v,1-b),y.push(c++)}u.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){const b=u[p][y+1],v=u[p][y],R=u[p+1][y],w=u[p+1][y+1];(p!==0||s>0)&&h.push(b,v,w),(p!==i-1||l<Math.PI)&&h.push(v,R,w)}this.setIndex(h),this.setAttribute("position",new mt(_,3)),this.setAttribute("normal",new mt(g,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class li extends tn{constructor(e=1,t=.4,i=12,o=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:o,arc:r},i=Math.floor(i),o=Math.floor(o);const s=[],a=[],l=[],c=[],u=new D,d=new D,f=new D;for(let h=0;h<=i;h++)for(let _=0;_<=o;_++){const g=_/o*r,m=h/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(g),d.y=(e+t*Math.cos(m))*Math.sin(g),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),f.subVectors(d,u).normalize(),l.push(f.x,f.y,f.z),c.push(_/o),c.push(h/i)}for(let h=1;h<=i;h++)for(let _=1;_<=o;_++){const g=(o+1)*h+_-1,m=(o+1)*(h-1)+_-1,p=(o+1)*(h-1)+_,y=(o+1)*h+_;s.push(g,m,y),s.push(m,p,y)}this.setIndex(s),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Le extends Qo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ld,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Op extends Qo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class zp extends Qo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Xd extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Bp extends Xd{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ea=new It,fu=new D,pu=new D;class kp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jc,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;fu.setFromMatrixPosition(e.matrixWorld),t.position.copy(fu),pu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pu),t.updateMatrixWorld(),Ea.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ea,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ea)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class qd extends kd{constructor(e=-1,t=1,i=1,o=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=o,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,o,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let r=i-e,s=i+e,a=o+t,l=o-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,s=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,s,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Hp extends kp{constructor(){super(new qd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gp extends Xd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Hp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Vp extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Wp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const mu=new It;class Yd{constructor(e,t,i=0,o=1/0){this.ray=new Bs(e,t),this.near=i,this.far=o,this.camera=null,this.layers=new Zc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mu),this}intersectObject(e,t=!0,i=[]){return Pc(e,this,i,t),i.sort(gu),i}intersectObjects(e,t=!0,i=[]){for(let o=0,r=e.length;o<r;o++)Pc(e[o],this,i,t);return i.sort(gu),i}}function gu(n,e){return n.distance-e.distance}function Pc(n,e,t,i){let o=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(o=!1),o===!0&&i===!0){const r=n.children;for(let s=0,a=r.length;s<a;s++)Pc(r[s],e,t,!0)}}function _u(n,e,t,i){const o=Xp(i);switch(t){case Rd:return n*e;case Pd:return n*e/o.components*o.byteLength;case Xc:return n*e/o.components*o.byteLength;case Dd:return n*e*2/o.components*o.byteLength;case qc:return n*e*2/o.components*o.byteLength;case Cd:return n*e*3/o.components*o.byteLength;case Yn:return n*e*4/o.components*o.byteLength;case Yc:return n*e*4/o.components*o.byteLength;case fs:case ps:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ms:case gs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ic:case rc:return Math.max(n,16)*Math.max(e,8)/4;case nc:case oc:return Math.max(n,8)*Math.max(e,8)/2;case sc:case ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case dc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case fc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case pc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _c:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case yc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ec:case bc:case wc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Tc:case Ac:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Rc:case Cc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xp(n){switch(n){case ci:case bd:return{byteLength:1,components:1};case Er:case wd:case Nr:return{byteLength:2,components:1};case Vc:case Wc:return{byteLength:2,components:4};case po:case Gc:case vi:return{byteLength:4,components:1};case Td:case Ad:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hc);function $d(){let n=null,e=!1,t=null,i=null;function o(r,s){t(r,s),i=n.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(o),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function qp(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((h,_)=>h.start-_.start);let f=0;for(let h=1;h<d.length;h++){const _=d[f],g=d[h];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let h=0,_=d.length;h<_;h++){const g=d[h];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function s(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:o,remove:r,update:s}}var Yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$p=`#ifdef USE_ALPHAHASH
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
#endif`,Kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qp=`#ifdef USE_AOMAP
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
#endif`,e0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t0=`#ifdef USE_BATCHING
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
#endif`,n0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s0=`#ifdef USE_IRIDESCENCE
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
#endif`,a0=`#ifdef USE_BUMPMAP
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,g0=`#define PI 3.141592653589793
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
} // validated`,_0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,x0=`vec3 transformedNormal = objectNormal;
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
#endif`,v0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E0="gl_FragColor = linearToOutputTexel( gl_FragColor );",b0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U0=`#ifdef USE_GRADIENTMAP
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
}`,N0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z0=`uniform bool receiveShadow;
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
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,k0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W0=`PhysicalMaterial material;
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
#endif`,X0=`struct PhysicalMaterial {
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
}`,q0=`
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nm=`#if defined( USE_POINTS_UV )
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
#endif`,im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`#ifdef USE_MORPHTARGETS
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
#endif`,lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mm=`#ifdef USE_NORMALMAP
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
#endif`,gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dm=`float getShadowMask() {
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
}`,Lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,km=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ym=`uniform sampler2D t2D;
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`#include <common>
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
}`,Qm=`#if DEPTH_PACKING == 3200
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
}`,eg=`#define DISTANCE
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
}`,tg=`#define DISTANCE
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`uniform float scale;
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
}`,rg=`uniform vec3 diffuse;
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
}`,sg=`#include <common>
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
}`,ag=`uniform vec3 diffuse;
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
}`,cg=`#define LAMBERT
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
}`,lg=`#define LAMBERT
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
}`,ug=`#define MATCAP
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
}`,dg=`#define MATCAP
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
}`,hg=`#define NORMAL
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
}`,fg=`#define NORMAL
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
}`,pg=`#define PHONG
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
}`,mg=`#define PHONG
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
}`,gg=`#define STANDARD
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
}`,_g=`#define STANDARD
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
}`,xg=`#define TOON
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
}`,vg=`#define TOON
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
}`,Mg=`uniform float size;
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
}`,yg=`uniform vec3 diffuse;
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
}`,Sg=`#include <common>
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
}`,Eg=`uniform vec3 color;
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
}`,bg=`uniform float rotation;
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
}`,wg=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Yp,alphahash_pars_fragment:$p,alphamap_fragment:Kp,alphamap_pars_fragment:Zp,alphatest_fragment:jp,alphatest_pars_fragment:Jp,aomap_fragment:Qp,aomap_pars_fragment:e0,batching_pars_vertex:t0,batching_vertex:n0,begin_vertex:i0,beginnormal_vertex:o0,bsdfs:r0,iridescence_fragment:s0,bumpmap_pars_fragment:a0,clipping_planes_fragment:c0,clipping_planes_pars_fragment:l0,clipping_planes_pars_vertex:u0,clipping_planes_vertex:d0,color_fragment:h0,color_pars_fragment:f0,color_pars_vertex:p0,color_vertex:m0,common:g0,cube_uv_reflection_fragment:_0,defaultnormal_vertex:x0,displacementmap_pars_vertex:v0,displacementmap_vertex:M0,emissivemap_fragment:y0,emissivemap_pars_fragment:S0,colorspace_fragment:E0,colorspace_pars_fragment:b0,envmap_fragment:w0,envmap_common_pars_fragment:T0,envmap_pars_fragment:A0,envmap_pars_vertex:R0,envmap_physical_pars_fragment:B0,envmap_vertex:C0,fog_vertex:P0,fog_pars_vertex:D0,fog_fragment:L0,fog_pars_fragment:I0,gradientmap_pars_fragment:U0,lightmap_pars_fragment:N0,lights_lambert_fragment:F0,lights_lambert_pars_fragment:O0,lights_pars_begin:z0,lights_toon_fragment:k0,lights_toon_pars_fragment:H0,lights_phong_fragment:G0,lights_phong_pars_fragment:V0,lights_physical_fragment:W0,lights_physical_pars_fragment:X0,lights_fragment_begin:q0,lights_fragment_maps:Y0,lights_fragment_end:$0,logdepthbuf_fragment:K0,logdepthbuf_pars_fragment:Z0,logdepthbuf_pars_vertex:j0,logdepthbuf_vertex:J0,map_fragment:Q0,map_pars_fragment:em,map_particle_fragment:tm,map_particle_pars_fragment:nm,metalnessmap_fragment:im,metalnessmap_pars_fragment:om,morphinstance_vertex:rm,morphcolor_vertex:sm,morphnormal_vertex:am,morphtarget_pars_vertex:cm,morphtarget_vertex:lm,normal_fragment_begin:um,normal_fragment_maps:dm,normal_pars_fragment:hm,normal_pars_vertex:fm,normal_vertex:pm,normalmap_pars_fragment:mm,clearcoat_normal_fragment_begin:gm,clearcoat_normal_fragment_maps:_m,clearcoat_pars_fragment:xm,iridescence_pars_fragment:vm,opaque_fragment:Mm,packing:ym,premultiplied_alpha_fragment:Sm,project_vertex:Em,dithering_fragment:bm,dithering_pars_fragment:wm,roughnessmap_fragment:Tm,roughnessmap_pars_fragment:Am,shadowmap_pars_fragment:Rm,shadowmap_pars_vertex:Cm,shadowmap_vertex:Pm,shadowmask_pars_fragment:Dm,skinbase_vertex:Lm,skinning_pars_vertex:Im,skinning_vertex:Um,skinnormal_vertex:Nm,specularmap_fragment:Fm,specularmap_pars_fragment:Om,tonemapping_fragment:zm,tonemapping_pars_fragment:Bm,transmission_fragment:km,transmission_pars_fragment:Hm,uv_pars_fragment:Gm,uv_pars_vertex:Vm,uv_vertex:Wm,worldpos_vertex:Xm,background_vert:qm,background_frag:Ym,backgroundCube_vert:$m,backgroundCube_frag:Km,cube_vert:Zm,cube_frag:jm,depth_vert:Jm,depth_frag:Qm,distanceRGBA_vert:eg,distanceRGBA_frag:tg,equirect_vert:ng,equirect_frag:ig,linedashed_vert:og,linedashed_frag:rg,meshbasic_vert:sg,meshbasic_frag:ag,meshlambert_vert:cg,meshlambert_frag:lg,meshmatcap_vert:ug,meshmatcap_frag:dg,meshnormal_vert:hg,meshnormal_frag:fg,meshphong_vert:pg,meshphong_frag:mg,meshphysical_vert:gg,meshphysical_frag:_g,meshtoon_vert:xg,meshtoon_frag:vg,points_vert:Mg,points_frag:yg,shadow_vert:Sg,shadow_frag:Eg,sprite_vert:bg,sprite_frag:wg},ge={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},ti={basic:{uniforms:hn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:hn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Qe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:hn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:hn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:hn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Qe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:hn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:hn([ge.points,ge.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:hn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:hn([ge.common,ge.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:hn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:hn([ge.sprite,ge.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:hn([ge.common,ge.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:hn([ge.lights,ge.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};ti.physical={uniforms:hn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const as={r:0,b:0,g:0},io=new Cn,Tg=new It;function Ag(n,e,t,i,o,r,s){const a=new Qe(0);let l=r===!0?0:1,c,u,d=null,f=0,h=null;function _(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function g(b){let v=!1;const R=_(b);R===null?p(a,l):R&&R.isColor&&(p(R,1),v=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,v){const R=_(v);R&&(R.isCubeTexture||R.mapping===Os)?(u===void 0&&(u=new ee(new rt(1,1,1),new Xi({name:"BackgroundCubeMaterial",uniforms:$o(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(u)),io.copy(v.backgroundRotation),io.x*=-1,io.y*=-1,io.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(io.y*=-1,io.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(io)),u.material.toneMapped=ut.getTransfer(R.colorSpace)!==_t,(d!==R||f!==R.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,d=R,f=R.version,h=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new ee(new qi(2,2),new Xi({name:"BackgroundMaterial",uniforms:$o(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ut.getTransfer(R.colorSpace)!==_t,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||f!==R.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=R,f=R.version,h=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,v){b.getRGB(as,Bd(n)),i.buffers.color.setClear(as.r,as.g,as.b,v,s)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:g,addToRenderList:m,dispose:y}}function Rg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},o=f(null);let r=o,s=!1;function a(M,L,z,G,X){let Z=!1;const q=d(G,z,L);r!==q&&(r=q,c(r.object)),Z=h(M,G,z,X),Z&&_(M,G,z,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(Z||s)&&(s=!1,v(M,L,z,G),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function d(M,L,z){const G=z.wireframe===!0;let X=i[M.id];X===void 0&&(X={},i[M.id]=X);let Z=X[L.id];Z===void 0&&(Z={},X[L.id]=Z);let q=Z[G];return q===void 0&&(q=f(l()),Z[G]=q),q}function f(M){const L=[],z=[],G=[];for(let X=0;X<t;X++)L[X]=0,z[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:G,object:M,attributes:{},index:null}}function h(M,L,z,G){const X=r.attributes,Z=L.attributes;let q=0;const se=z.getAttributes();for(const W in se)if(se[W].location>=0){const oe=X[W];let me=Z[W];if(me===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),oe===void 0||oe.attribute!==me||me&&oe.data!==me.data)return!0;q++}return r.attributesNum!==q||r.index!==G}function _(M,L,z,G){const X={},Z=L.attributes;let q=0;const se=z.getAttributes();for(const W in se)if(se[W].location>=0){let oe=Z[W];oe===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor));const me={};me.attribute=oe,oe&&oe.data&&(me.data=oe.data),X[W]=me,q++}r.attributes=X,r.attributesNum=q,r.index=G}function g(){const M=r.newAttributes;for(let L=0,z=M.length;L<z;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){const z=r.newAttributes,G=r.enabledAttributes,X=r.attributeDivisors;z[M]=1,G[M]===0&&(n.enableVertexAttribArray(M),G[M]=1),X[M]!==L&&(n.vertexAttribDivisor(M,L),X[M]=L)}function y(){const M=r.newAttributes,L=r.enabledAttributes;for(let z=0,G=L.length;z<G;z++)L[z]!==M[z]&&(n.disableVertexAttribArray(z),L[z]=0)}function b(M,L,z,G,X,Z,q){q===!0?n.vertexAttribIPointer(M,L,z,X,Z):n.vertexAttribPointer(M,L,z,G,X,Z)}function v(M,L,z,G){g();const X=G.attributes,Z=z.getAttributes(),q=L.defaultAttributeValues;for(const se in Z){const W=Z[se];if(W.location>=0){let F=X[se];if(F===void 0&&(se==="instanceMatrix"&&M.instanceMatrix&&(F=M.instanceMatrix),se==="instanceColor"&&M.instanceColor&&(F=M.instanceColor)),F!==void 0){const oe=F.normalized,me=F.itemSize,Xe=e.get(F);if(Xe===void 0)continue;const ht=Xe.buffer,wt=Xe.type,ft=Xe.bytesPerElement,J=wt===n.INT||wt===n.UNSIGNED_INT||F.gpuType===Gc;if(F.isInterleavedBufferAttribute){const ie=F.data,be=ie.stride,Ve=F.offset;if(ie.isInstancedInterleavedBuffer){for(let Ue=0;Ue<W.locationSize;Ue++)p(W.location+Ue,ie.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ue=0;Ue<W.locationSize;Ue++)m(W.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let Ue=0;Ue<W.locationSize;Ue++)b(W.location+Ue,me/W.locationSize,wt,oe,be*ft,(Ve+me/W.locationSize*Ue)*ft,J)}else{if(F.isInstancedBufferAttribute){for(let ie=0;ie<W.locationSize;ie++)p(W.location+ie,F.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ie=0;ie<W.locationSize;ie++)m(W.location+ie);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let ie=0;ie<W.locationSize;ie++)b(W.location+ie,me/W.locationSize,wt,oe,me*ft,me/W.locationSize*ie*ft,J)}}else if(q!==void 0){const oe=q[se];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(W.location,oe);break;case 3:n.vertexAttrib3fv(W.location,oe);break;case 4:n.vertexAttrib4fv(W.location,oe);break;default:n.vertexAttrib1fv(W.location,oe)}}}}y()}function R(){I();for(const M in i){const L=i[M];for(const z in L){const G=L[z];for(const X in G)u(G[X].object),delete G[X];delete L[z]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;const L=i[M.id];for(const z in L){const G=L[z];for(const X in G)u(G[X].object),delete G[X];delete L[z]}delete i[M.id]}function T(M){for(const L in i){const z=i[L];if(z[M.id]===void 0)continue;const G=z[M.id];for(const X in G)u(G[X].object),delete G[X];delete z[M.id]}}function I(){S(),s=!0,r!==o&&(r=o,c(r.object))}function S(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function Cg(n,e,t){let i;function o(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function s(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let h=0;for(let _=0;_<d;_++)h+=u[_];t.update(h,i,1)}function l(c,u,d,f){if(d===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let _=0;_<c.length;_++)s(c[_],u[_],f[_]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g]*f[g];t.update(_,i,1)}}this.setMode=o,this.render=r,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Pg(n,e,t,i){let o;function r(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");o=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function s(T){return!(T!==Yn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const I=T===Nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ci&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==vi&&!I)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=_>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:R,maxSamples:w}}function Dg(n){const e=this;let t=null,i=0,o=!1,r=!1;const s=new ro,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||i!==0||o;return o=f,i=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){const _=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!o||_===null||_.length===0||r&&!m)r?u(null):c();else{const y=r?0:i,b=y*4;let v=p.clippingState||null;l.value=v,v=u(_,f,b,h);for(let R=0;R!==b;++R)v[R]=t[R];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,h,_){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const p=h+g*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=h;b!==g;++b,v+=4)s.copy(d[b]).applyMatrix4(y,a),s.normal.toArray(m,v),m[v+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Lg(n){let e=new WeakMap;function t(s,a){return a===Ja?s.mapping=Xo:a===Qa&&(s.mapping=qo),s}function i(s){if(s&&s.isTexture){const a=s.mapping;if(a===Ja||a===Qa)if(e.has(s)){const l=e.get(s).texture;return t(l,s.mapping)}else{const l=s.image;if(l&&l.height>0){const c=new Cp(l.height);return c.fromEquirectangularTexture(n,s),e.set(s,c),s.addEventListener("dispose",o),t(c.texture,s.mapping)}else return null}}return s}function o(s){const a=s.target;a.removeEventListener("dispose",o);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Oo=4,xu=[.125,.215,.35,.446,.526,.582],lo=20,ba=new qd,vu=new Qe;let wa=null,Ta=0,Aa=0,Ra=!1;const so=(1+Math.sqrt(5))/2,Io=1/so,Mu=[new D(-so,Io,0),new D(so,Io,0),new D(-Io,0,so),new D(Io,0,so),new D(0,so,-Io),new D(0,so,Io),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Ig=new D;class yu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,o=100,r={}){const{size:s=256,position:a=Ig}=r;wa=this._renderer.getRenderTarget(),Ta=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,o,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wa,Ta,Aa),this._renderer.xr.enabled=Ra,e.scissorTest=!1,cs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xo||e.mapping===qo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wa=this._renderer.getRenderTarget(),Ta=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:Nr,format:Yn,colorSpace:Yo,depthBuffer:!1},o=Su(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Su(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ug(r)),this._blurMaterial=Ng(r,e,t)}return o}_compileMaterial(e){const t=new ee(this._lodPlanes[0],e);this._renderer.compile(t,ba)}_sceneToCubeUV(e,t,i,o,r){const l=new Nn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,h=d.toneMapping;d.getClearColor(vu),d.toneMapping=ki,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(o),d.clearDepth(),d.setRenderTarget(null));const g=new Ut({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),m=new ee(new rt,g);let p=!1;const y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,p=!0):(g.color.copy(vu),p=!0);for(let b=0;b<6;b++){const v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));const R=this._cubeSize;cs(o,v*R,b>2?R:0,R,R),d.setRenderTarget(o),p&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=h,d.autoClear=f,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,o=e.mapping===Xo||e.mapping===qo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eu());const r=o?this._cubemapMaterial:this._equirectMaterial,s=new ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;cs(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,ba)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let r=1;r<o;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mu[(o-r-1)%Mu.length];this._blur(e,r-1,r,s,a)}t.autoClear=i}_blur(e,t,i,o,r){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,o,"latitudinal",r),this._halfBlur(s,e,i,i,o,"longitudinal",r)}_halfBlur(e,t,i,o,r,s,a){const l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new ee(this._lodPlanes[o],c),f=c.uniforms,h=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*lo-1),g=r/_,m=isFinite(r)?1+Math.floor(u*g):lo;m>lo&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${lo}`);const p=[];let y=0;for(let T=0;T<lo;++T){const I=T/g,S=Math.exp(-I*I/2);p.push(S),T===0?y+=S:T<m&&(y+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=s==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=_,f.mipInt.value=b-i;const v=this._sizeLods[o],R=3*v*(o>b-Oo?o-b+Oo:0),w=4*(this._cubeSize-v);cs(t,R,w,3*v,2*v),l.setRenderTarget(t),l.render(d,ba)}}function Ug(n){const e=[],t=[],i=[];let o=n;const r=n-Oo+1+xu.length;for(let s=0;s<r;s++){const a=Math.pow(2,o);t.push(a);let l=1/a;s>n-Oo?l=xu[s-n+Oo-1]:s===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,_=6,g=3,m=2,p=1,y=new Float32Array(g*_*h),b=new Float32Array(m*_*h),v=new Float32Array(p*_*h);for(let w=0;w<h;w++){const T=w%3*2/3-1,I=w>2?0:-1,S=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];y.set(S,g*_*w),b.set(f,m*_*w);const M=[w,w,w,w,w,w];v.set(M,p*_*w)}const R=new tn;R.setAttribute("position",new Zn(y,g)),R.setAttribute("uv",new Zn(b,m)),R.setAttribute("faceIndex",new Zn(v,p)),e.push(R),o>Oo&&o--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Su(n,e,t){const i=new mo(n,e,t);return i.texture.mapping=Os,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function cs(n,e,t,i,o){n.viewport.set(e,t,i,o),n.scissor.set(e,t,i,o)}function Ng(n,e,t){const i=new Float32Array(lo),o=new D(0,1,0);return new Xi({name:"SphericalGaussianBlur",defines:{n:lo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:ol(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Eu(){return new Xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ol(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function bu(){return new Xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function ol(){return`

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
	`}function Fg(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ja||l===Qa,u=l===Xo||l===qo;if(c||u){let d=e.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new yu(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const h=a.image;return c&&h&&h.height>0||u&&h&&o(h)?(t===null&&(t=new yu(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function o(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function Og(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let o;switch(i){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(i)}return e[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&Rr("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function zg(n,e,t,i){const o={},r=new WeakMap;function s(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",s),delete o[f.id];const h=r.get(f);h&&(e.remove(h),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return o[f.id]===!0||(f.addEventListener("dispose",s),o[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const h in f)e.update(f[h],n.ARRAY_BUFFER)}function c(d){const f=[],h=d.index,_=d.attributes.position;let g=0;if(h!==null){const y=h.array;g=h.version;for(let b=0,v=y.length;b<v;b+=3){const R=y[b+0],w=y[b+1],T=y[b+2];f.push(R,w,w,T,T,R)}}else if(_!==void 0){const y=_.array;g=_.version;for(let b=0,v=y.length/3-1;b<v;b+=3){const R=b+0,w=b+1,T=b+2;f.push(R,w,w,T,T,R)}}else return;const m=new(Ud(f)?zd:Od)(f,1);m.version=g;const p=r.get(d);p&&e.remove(p),r.set(d,m)}function u(d){const f=r.get(d);if(f){const h=d.index;h!==null&&f.version<h.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function Bg(n,e,t){let i;function o(f){i=f}let r,s;function a(f){r=f.type,s=f.bytesPerElement}function l(f,h){n.drawElements(i,h,r,f*s),t.update(h,i,1)}function c(f,h,_){_!==0&&(n.drawElementsInstanced(i,h,r,f*s,_),t.update(h,i,_))}function u(f,h,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,_);let m=0;for(let p=0;p<_;p++)m+=h[p];t.update(m,i,1)}function d(f,h,_,g){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/s,h[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,r,f,0,g,0,_);let p=0;for(let y=0;y<_;y++)p+=h[y]*g[y];t.update(p,i,1)}}this.setMode=o,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function kg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,s,a){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:i}}function Hg(n,e,t){const i=new WeakMap,o=new zt;function r(s,a,l){const c=s.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==d){let S=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const h=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let b=0;h===!0&&(b=1),_===!0&&(b=2),g===!0&&(b=3);let v=a.attributes.position.count*b,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const w=new Float32Array(v*R*4*d),T=new Nd(w,v,R,d);T.type=vi,T.needsUpdate=!0;const I=b*4;for(let M=0;M<d;M++){const L=m[M],z=p[M],G=y[M],X=v*R*4*M;for(let Z=0;Z<L.count;Z++){const q=Z*I;h===!0&&(o.fromBufferAttribute(L,Z),w[X+q+0]=o.x,w[X+q+1]=o.y,w[X+q+2]=o.z,w[X+q+3]=0),_===!0&&(o.fromBufferAttribute(z,Z),w[X+q+4]=o.x,w[X+q+5]=o.y,w[X+q+6]=o.z,w[X+q+7]=0),g===!0&&(o.fromBufferAttribute(G,Z),w[X+q+8]=o.x,w[X+q+9]=o.y,w[X+q+10]=o.z,w[X+q+11]=G.itemSize===4?o.w:1)}}f={count:d,texture:T,size:new nt(v,R)},i.set(a,f),a.addEventListener("dispose",S)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let h=0;for(let g=0;g<c.length;g++)h+=c[g];const _=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Gg(n,e,t,i){let o=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(o.get(d)!==c&&(e.update(d),o.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),o.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),o.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;o.get(f)!==c&&(f.update(),o.set(f,c))}return d}function s(){o=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:s}}const Kd=new mn,wu=new Vd(1,1),Zd=new Nd,jd=new hp,Jd=new Hd,Tu=[],Au=[],Ru=new Float32Array(16),Cu=new Float32Array(9),Pu=new Float32Array(4);function er(n,e,t){const i=n[0];if(i<=0||i>0)return n;const o=e*t;let r=Tu[o];if(r===void 0&&(r=new Float32Array(o),Tu[o]=r),e!==0){i.toArray(r,0);for(let s=1,a=0;s!==e;++s)a+=t,n[s].toArray(r,a)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Gs(n,e){let t=Au[e];t===void 0&&(t=new Int32Array(e),Au[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Vg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Wg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function Xg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function qg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function Yg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Pu.set(i),n.uniformMatrix2fv(this.addr,!1,Pu),Yt(t,i)}}function $g(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Cu.set(i),n.uniformMatrix3fv(this.addr,!1,Cu),Yt(t,i)}}function Kg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Ru.set(i),n.uniformMatrix4fv(this.addr,!1,Ru),Yt(t,i)}}function Zg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function jg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function Jg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function Qg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function e_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function t_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function n_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function i_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function o_(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o);let r;this.type===n.SAMPLER_2D_SHADOW?(wu.compareFunction=Id,r=wu):r=Kd,t.setTexture2D(e||r,o)}function r_(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(e||jd,o)}function s_(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(e||Jd,o)}function a_(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(e||Zd,o)}function c_(n){switch(n){case 5126:return Vg;case 35664:return Wg;case 35665:return Xg;case 35666:return qg;case 35674:return Yg;case 35675:return $g;case 35676:return Kg;case 5124:case 35670:return Zg;case 35667:case 35671:return jg;case 35668:case 35672:return Jg;case 35669:case 35673:return Qg;case 5125:return e_;case 36294:return t_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return a_}}function l_(n,e){n.uniform1fv(this.addr,e)}function u_(n,e){const t=er(e,this.size,2);n.uniform2fv(this.addr,t)}function d_(n,e){const t=er(e,this.size,3);n.uniform3fv(this.addr,t)}function h_(n,e){const t=er(e,this.size,4);n.uniform4fv(this.addr,t)}function f_(n,e){const t=er(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function p_(n,e){const t=er(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function m_(n,e){const t=er(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function g_(n,e){n.uniform1iv(this.addr,e)}function __(n,e){n.uniform2iv(this.addr,e)}function x_(n,e){n.uniform3iv(this.addr,e)}function v_(n,e){n.uniform4iv(this.addr,e)}function M_(n,e){n.uniform1uiv(this.addr,e)}function y_(n,e){n.uniform2uiv(this.addr,e)}function S_(n,e){n.uniform3uiv(this.addr,e)}function E_(n,e){n.uniform4uiv(this.addr,e)}function b_(n,e,t){const i=this.cache,o=e.length,r=Gs(t,o);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let s=0;s!==o;++s)t.setTexture2D(e[s]||Kd,r[s])}function w_(n,e,t){const i=this.cache,o=e.length,r=Gs(t,o);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let s=0;s!==o;++s)t.setTexture3D(e[s]||jd,r[s])}function T_(n,e,t){const i=this.cache,o=e.length,r=Gs(t,o);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let s=0;s!==o;++s)t.setTextureCube(e[s]||Jd,r[s])}function A_(n,e,t){const i=this.cache,o=e.length,r=Gs(t,o);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let s=0;s!==o;++s)t.setTexture2DArray(e[s]||Zd,r[s])}function R_(n){switch(n){case 5126:return l_;case 35664:return u_;case 35665:return d_;case 35666:return h_;case 35674:return f_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return __;case 35668:case 35672:return x_;case 35669:case 35673:return v_;case 5125:return M_;case 36294:return y_;case 36295:return S_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return A_}}class C_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=c_(t.type)}}class P_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R_(t.type)}}class D_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const o=this.seq;for(let r=0,s=o.length;r!==s;++r){const a=o[r];a.setValue(e,t[a.id],i)}}}const Ca=/(\w+)(\])?(\[|\.)?/g;function Du(n,e){n.seq.push(e),n.map[e.id]=e}function L_(n,e,t){const i=n.name,o=i.length;for(Ca.lastIndex=0;;){const r=Ca.exec(i),s=Ca.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&s+2===o){Du(t,c===void 0?new C_(a,n,e):new P_(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new D_(a),Du(t,d)),t=d}}}class _s{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const r=e.getActiveUniform(t,o),s=e.getUniformLocation(t,r.name);L_(r,s,this)}}setValue(e,t,i,o){const r=this.map[t];r!==void 0&&r.setValue(e,i,o)}setOptional(e,t,i){const o=t[i];o!==void 0&&this.setValue(e,i,o)}static upload(e,t,i,o){for(let r=0,s=t.length;r!==s;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,o)}}static seqWithValue(e,t){const i=[];for(let o=0,r=e.length;o!==r;++o){const s=e[o];s.id in t&&i.push(s)}return i}}function Lu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const I_=37297;let U_=0;function N_(n,e){const t=n.split(`
`),i=[],o=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=o;s<r;s++){const a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}const Iu=new Ke;function F_(n){ut._getMatrix(Iu,ut.workingColorSpace,n);const e=`mat3( ${Iu.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case bs:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Uu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+N_(n.getShaderSource(e),a)}else return r}function O_(n,e){const t=F_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function z_(n,e){let t;switch(e){case wf:t="Linear";break;case Tf:t="Reinhard";break;case Af:t="Cineon";break;case Rf:t="ACESFilmic";break;case Pf:t="AgX";break;case Df:t="Neutral";break;case Cf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ls=new D;function B_(){ut.getLuminanceCoefficients(ls);const n=ls.x.toFixed(4),e=ls.y.toFixed(4),t=ls.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function H_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function G_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const r=n.getActiveAttrib(e,o),s=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[s]={type:r.type,location:n.getAttribLocation(e,s),locationSize:a}}return t}function mr(n){return n!==""}function Nu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const V_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dc(n){return n.replace(V_,X_)}const W_=new Map;function X_(n,e){let t=je[e];if(t===void 0){const i=W_.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Dc(t)}const q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(n){return n.replace(q_,Y_)}function Y_(n,e,t,i){let o="";for(let r=parseInt(e);r<parseInt(t);r++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return o}function zu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function $_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Md?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===yd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xi&&(e="SHADOWMAP_TYPE_VSM"),e}function K_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Xo:case qo:e="ENVMAP_TYPE_CUBE";break;case Os:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Z_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===qo&&(e="ENVMAP_MODE_REFRACTION"),e}function j_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sd:e="ENVMAP_BLENDING_MULTIPLY";break;case Ef:e="ENVMAP_BLENDING_MIX";break;case bf:e="ENVMAP_BLENDING_ADD";break}return e}function J_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Q_(n,e,t,i){const o=n.getContext(),r=t.defines;let s=t.vertexShader,a=t.fragmentShader;const l=$_(t),c=K_(t),u=Z_(t),d=j_(t),f=J_(t),h=k_(t),_=H_(r),g=o.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(mr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(mr).join(`
`),p.length>0&&(p+=`
`)):(m=[zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),p=[zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?je.tonemapping_pars_fragment:"",t.toneMapping!==ki?z_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,O_("linearToOutputTexel",t.outputColorSpace),B_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mr).join(`
`)),s=Dc(s),s=Nu(s,t),s=Fu(s,t),a=Dc(a),a=Nu(a,t),a=Fu(a,t),s=Ou(s),a=Ou(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=y+m+s,v=y+p+a,R=Lu(o,o.VERTEX_SHADER,b),w=Lu(o,o.FRAGMENT_SHADER,v);o.attachShader(g,R),o.attachShader(g,w),t.index0AttributeName!==void 0?o.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(g,0,"position"),o.linkProgram(g);function T(L){if(n.debug.checkShaderErrors){const z=o.getProgramInfoLog(g)||"",G=o.getShaderInfoLog(R)||"",X=o.getShaderInfoLog(w)||"",Z=z.trim(),q=G.trim(),se=X.trim();let W=!0,F=!0;if(o.getProgramParameter(g,o.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,g,R,w);else{const oe=Uu(o,R,"vertex"),me=Uu(o,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(g,o.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Z+`
`+oe+`
`+me)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(q===""||se==="")&&(F=!1);F&&(L.diagnostics={runnable:W,programLog:Z,vertexShader:{log:q,prefix:m},fragmentShader:{log:se,prefix:p}})}o.deleteShader(R),o.deleteShader(w),I=new _s(o,g),S=G_(o,g)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=o.getProgramParameter(g,I_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=w,this}let ex=0;class tx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,o=this._getShaderStage(t),r=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(o)===!1&&(s.add(o),o.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new nx(e),t.set(e,i)),i}}class nx{constructor(e){this.id=ex++,this.code=e,this.usedTimes=0}}function ix(n,e,t,i,o,r,s){const a=new Zc,l=new tx,c=new Set,u=[],d=o.logarithmicDepthBuffer,f=o.vertexTextures;let h=o.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,L,z,G){const X=z.fog,Z=G.geometry,q=S.isMeshStandardMaterial?z.environment:null,se=(S.isMeshStandardMaterial?t:e).get(S.envMap||q),W=se&&se.mapping===Os?se.image.height:null,F=_[S.type];S.precision!==null&&(h=o.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));const oe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,me=oe!==void 0?oe.length:0;let Xe=0;Z.morphAttributes.position!==void 0&&(Xe=1),Z.morphAttributes.normal!==void 0&&(Xe=2),Z.morphAttributes.color!==void 0&&(Xe=3);let ht,wt,ft,J;if(F){const pt=ti[F];ht=pt.vertexShader,wt=pt.fragmentShader}else ht=S.vertexShader,wt=S.fragmentShader,l.update(S),ft=l.getVertexShaderID(S),J=l.getFragmentShaderID(S);const ie=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),Ve=G.isInstancedMesh===!0,Ue=G.isBatchedMesh===!0,at=!!S.map,sn=!!S.matcap,C=!!se,Tt=!!S.aoMap,Ye=!!S.lightMap,Be=!!S.bumpMap,Ae=!!S.normalMap,At=!!S.displacementMap,Re=!!S.emissiveMap,Ze=!!S.metalnessMap,$t=!!S.roughnessMap,kt=S.anisotropy>0,A=S.clearcoat>0,x=S.dispersion>0,k=S.iridescence>0,K=S.sheen>0,te=S.transmission>0,Y=kt&&!!S.anisotropyMap,Ie=A&&!!S.clearcoatMap,de=A&&!!S.clearcoatNormalMap,Ce=A&&!!S.clearcoatRoughnessMap,Pe=k&&!!S.iridescenceMap,ce=k&&!!S.iridescenceThicknessMap,Me=K&&!!S.sheenColorMap,ze=K&&!!S.sheenRoughnessMap,De=!!S.specularMap,xe=!!S.specularColorMap,$e=!!S.specularIntensityMap,U=te&&!!S.transmissionMap,le=te&&!!S.thicknessMap,pe=!!S.gradientMap,Ee=!!S.alphaMap,re=S.alphaTest>0,Q=!!S.alphaHash,Te=!!S.extensions;let qe=ki;S.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(qe=n.toneMapping);const yt={shaderID:F,shaderType:S.type,shaderName:S.name,vertexShader:ht,fragmentShader:wt,defines:S.defines,customVertexShaderID:ft,customFragmentShaderID:J,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:Ue,batchingColor:Ue&&G._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&G.instanceColor!==null,instancingMorph:Ve&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Yo,alphaToCoverage:!!S.alphaToCoverage,map:at,matcap:sn,envMap:C,envMapMode:C&&se.mapping,envMapCubeUVHeight:W,aoMap:Tt,lightMap:Ye,bumpMap:Be,normalMap:Ae,displacementMap:f&&At,emissiveMap:Re,normalMapObjectSpace:Ae&&S.normalMapType===Nf,normalMapTangentSpace:Ae&&S.normalMapType===Ld,metalnessMap:Ze,roughnessMap:$t,anisotropy:kt,anisotropyMap:Y,clearcoat:A,clearcoatMap:Ie,clearcoatNormalMap:de,clearcoatRoughnessMap:Ce,dispersion:x,iridescence:k,iridescenceMap:Pe,iridescenceThicknessMap:ce,sheen:K,sheenColorMap:Me,sheenRoughnessMap:ze,specularMap:De,specularColorMap:xe,specularIntensityMap:$e,transmission:te,transmissionMap:U,thicknessMap:le,gradientMap:pe,opaque:S.transparent===!1&&S.blending===ko&&S.alphaToCoverage===!1,alphaMap:Ee,alphaTest:re,alphaHash:Q,combine:S.combine,mapUv:at&&g(S.map.channel),aoMapUv:Tt&&g(S.aoMap.channel),lightMapUv:Ye&&g(S.lightMap.channel),bumpMapUv:Be&&g(S.bumpMap.channel),normalMapUv:Ae&&g(S.normalMap.channel),displacementMapUv:At&&g(S.displacementMap.channel),emissiveMapUv:Re&&g(S.emissiveMap.channel),metalnessMapUv:Ze&&g(S.metalnessMap.channel),roughnessMapUv:$t&&g(S.roughnessMap.channel),anisotropyMapUv:Y&&g(S.anisotropyMap.channel),clearcoatMapUv:Ie&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:de&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:ze&&g(S.sheenRoughnessMap.channel),specularMapUv:De&&g(S.specularMap.channel),specularColorMapUv:xe&&g(S.specularColorMap.channel),specularIntensityMapUv:$e&&g(S.specularIntensityMap.channel),transmissionMapUv:U&&g(S.transmissionMap.channel),thicknessMapUv:le&&g(S.thicknessMap.channel),alphaMapUv:Ee&&g(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ae||kt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Z.attributes.uv&&(at||Ee),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:be,skinning:G.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Xe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:at&&S.map.isVideoTexture===!0&&ut.getTransfer(S.map.colorSpace)===_t,decodeVideoTextureEmissive:Re&&S.emissiveMap.isVideoTexture===!0&&ut.getTransfer(S.emissiveMap.colorSpace)===_t,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ln,flipSided:S.side===Sn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Te&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&S.extensions.multiDraw===!0||Ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return yt.vertexUv1s=c.has(1),yt.vertexUv2s=c.has(2),yt.vertexUv3s=c.has(3),c.clear(),yt}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)M.push(L),M.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(y(M,S),b(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function b(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const M=_[S.type];let L;if(M){const z=ti[M];L=wp.clone(z.uniforms)}else L=S.uniforms;return L}function R(S,M){let L;for(let z=0,G=u.length;z<G;z++){const X=u[z];if(X.cacheKey===M){L=X,++L.usedTimes;break}}return L===void 0&&(L=new Q_(n,M,S,r),u.push(L)),L}function w(S){if(--S.usedTimes===0){const M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function T(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:w,releaseShaderCache:T,programs:u,dispose:I}}function ox(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function i(s){n.delete(s)}function o(s,a,l){n.get(s)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:o,dispose:r}}function rx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Bu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ku(){const n=[];let e=0;const t=[],i=[],o=[];function r(){e=0,t.length=0,i.length=0,o.length=0}function s(d,f,h,_,g,m){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:h,groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},n[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=h,p.groupOrder=_,p.renderOrder=d.renderOrder,p.z=g,p.group=m),e++,p}function a(d,f,h,_,g,m){const p=s(d,f,h,_,g,m);h.transmission>0?i.push(p):h.transparent===!0?o.push(p):t.push(p)}function l(d,f,h,_,g,m){const p=s(d,f,h,_,g,m);h.transmission>0?i.unshift(p):h.transparent===!0?o.unshift(p):t.unshift(p)}function c(d,f){t.length>1&&t.sort(d||rx),i.length>1&&i.sort(f||Bu),o.length>1&&o.sort(f||Bu)}function u(){for(let d=e,f=n.length;d<f;d++){const h=n[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:o,init:r,push:a,unshift:l,finish:u,sort:c}}function sx(){let n=new WeakMap;function e(i,o){const r=n.get(i);let s;return r===void 0?(s=new ku,n.set(i,[s])):o>=r.length?(s=new ku,r.push(s)):s=r[o],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function ax(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Qe};break;case"SpotLight":t={position:new D,direction:new D,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function cx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let lx=0;function ux(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function dx(n){const e=new ax,t=cx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const o=new D,r=new It,s=new It;function a(c){let u=0,d=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let h=0,_=0,g=0,m=0,p=0,y=0,b=0,v=0,R=0,w=0,T=0;c.sort(ux);for(let S=0,M=c.length;S<M;S++){const L=c[S],z=L.color,G=L.intensity,X=L.distance,Z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=z.r*G,d+=z.g*G,f+=z.b*G;else if(L.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(L.sh.coefficients[q],G);T++}else if(L.isDirectionalLight){const q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const se=L.shadow,W=t.get(L);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,i.directionalShadow[h]=W,i.directionalShadowMap[h]=Z,i.directionalShadowMatrix[h]=L.shadow.matrix,y++}i.directional[h]=q,h++}else if(L.isSpotLight){const q=e.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(z).multiplyScalar(G),q.distance=X,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[g]=q;const se=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,se.updateMatrices(L),L.castShadow&&w++),i.spotLightMatrix[g]=se.matrix,L.castShadow){const W=t.get(L);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,i.spotShadow[g]=W,i.spotShadowMap[g]=Z,v++}g++}else if(L.isRectAreaLight){const q=e.get(L);q.color.copy(z).multiplyScalar(G),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=q,m++}else if(L.isPointLight){const q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const se=L.shadow,W=t.get(L);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,W.shadowCameraNear=se.camera.near,W.shadowCameraFar=se.camera.far,i.pointShadow[_]=W,i.pointShadowMap[_]=Z,i.pointShadowMatrix[_]=L.shadow.matrix,b++}i.point[_]=q,_++}else if(L.isHemisphereLight){const q=e.get(L);q.skyColor.copy(L.color).multiplyScalar(G),q.groundColor.copy(L.groundColor).multiplyScalar(G),i.hemi[p]=q,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const I=i.hash;(I.directionalLength!==h||I.pointLength!==_||I.spotLength!==g||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==b||I.numSpotShadows!==v||I.numSpotMaps!==R||I.numLightProbes!==T)&&(i.directional.length=h,i.spot.length=g,i.rectArea.length=m,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+R-w,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,I.directionalLength=h,I.pointLength=_,I.spotLength=g,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=b,I.numSpotShadows=v,I.numSpotMaps=R,I.numLightProbes=T,i.version=lx++)}function l(c,u){let d=0,f=0,h=0,_=0,g=0;const m=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const b=c[p];if(b.isDirectionalLight){const v=i.directional[d];v.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(m),d++}else if(b.isSpotLight){const v=i.spot[h];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(m),h++}else if(b.isRectAreaLight){const v=i.rectArea[_];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),s.identity(),r.copy(b.matrixWorld),r.premultiply(m),s.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),_++}else if(b.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const v=i.hemi[g];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function Hu(n){const e=new dx(n),t=[],i=[];function o(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function s(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:s}}function hx(n){let e=new WeakMap;function t(o,r=0){const s=e.get(o);let a;return s===void 0?(a=new Hu(n),e.set(o,[a])):r>=s.length?(a=new Hu(n),s.push(a)):a=s[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,px=`uniform sampler2D shadow_pass;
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
}`;function mx(n,e,t){let i=new Jc;const o=new nt,r=new nt,s=new zt,a=new Op({depthPacking:Uf}),l=new zp,c={},u=t.maxTextureSize,d={[Wi]:Sn,[Sn]:Wi,[ln]:ln},f=new Xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:fx,fragmentShader:px}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const _=new tn;_.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new ee(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Md;let p=this.type;this.render=function(w,T,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Bi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const G=p!==xi&&this.type===xi,X=p===xi&&this.type!==xi;for(let Z=0,q=w.length;Z<q;Z++){const se=w[Z],W=se.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;o.copy(W.mapSize);const F=W.getFrameExtents();if(o.multiply(F),r.copy(W.mapSize),(o.x>u||o.y>u)&&(o.x>u&&(r.x=Math.floor(u/F.x),o.x=r.x*F.x,W.mapSize.x=r.x),o.y>u&&(r.y=Math.floor(u/F.y),o.y=r.y*F.y,W.mapSize.y=r.y)),W.map===null||G===!0||X===!0){const me=this.type!==xi?{minFilter:Kn,magFilter:Kn}:{};W.map!==null&&W.map.dispose(),W.map=new mo(o.x,o.y,me),W.map.texture.name=se.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const oe=W.getViewportCount();for(let me=0;me<oe;me++){const Xe=W.getViewport(me);s.set(r.x*Xe.x,r.y*Xe.y,r.x*Xe.z,r.y*Xe.w),z.viewport(s),W.updateMatrices(se,me),i=W.getFrustum(),v(T,I,W.camera,se,this.type)}W.isPointLightShadow!==!0&&this.type===xi&&y(W,I),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,M,L)};function y(w,T){const I=e.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new mo(o.x,o.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,I,f,g,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,I,h,g,null)}function b(w,T,I,S){let M=null;const L=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)M=L;else if(M=I.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const z=M.uuid,G=T.uuid;let X=c[z];X===void 0&&(X={},c[z]=X);let Z=X[G];Z===void 0&&(Z=M.clone(),X[G]=Z,T.addEventListener("dispose",R)),M=Z}if(M.visible=T.visible,M.wireframe=T.wireframe,S===xi?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:d[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=n.properties.get(M);z.light=I}return M}function v(w,T,I,S,M){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===xi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);const G=e.update(w),X=w.material;if(Array.isArray(X)){const Z=G.groups;for(let q=0,se=Z.length;q<se;q++){const W=Z[q],F=X[W.materialIndex];if(F&&F.visible){const oe=b(w,F,S,M);w.onBeforeShadow(n,w,T,I,G,oe,W),n.renderBufferDirect(I,null,G,oe,w,W),w.onAfterShadow(n,w,T,I,G,oe,W)}}}else if(X.visible){const Z=b(w,X,S,M);w.onBeforeShadow(n,w,T,I,G,Z,null),n.renderBufferDirect(I,null,G,Z,w,null),w.onAfterShadow(n,w,T,I,G,Z,null)}}const z=w.children;for(let G=0,X=z.length;G<X;G++)v(z[G],T,I,S,M)}function R(w){w.target.removeEventListener("dispose",R);for(const I in c){const S=c[I],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const gx={[Xa]:qa,[Ya]:Za,[$a]:ja,[Wo]:Ka,[qa]:Xa,[Za]:Ya,[ja]:$a,[Ka]:Wo};function _x(n,e){function t(){let U=!1;const le=new zt;let pe=null;const Ee=new zt(0,0,0,0);return{setMask:function(re){pe!==re&&!U&&(n.colorMask(re,re,re,re),pe=re)},setLocked:function(re){U=re},setClear:function(re,Q,Te,qe,yt){yt===!0&&(re*=qe,Q*=qe,Te*=qe),le.set(re,Q,Te,qe),Ee.equals(le)===!1&&(n.clearColor(re,Q,Te,qe),Ee.copy(le))},reset:function(){U=!1,pe=null,Ee.set(-1,0,0,0)}}}function i(){let U=!1,le=!1,pe=null,Ee=null,re=null;return{setReversed:function(Q){if(le!==Q){const Te=e.get("EXT_clip_control");Q?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),le=Q;const qe=re;re=null,this.setClear(qe)}},getReversed:function(){return le},setTest:function(Q){Q?ie(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function(Q){pe!==Q&&!U&&(n.depthMask(Q),pe=Q)},setFunc:function(Q){if(le&&(Q=gx[Q]),Ee!==Q){switch(Q){case Xa:n.depthFunc(n.NEVER);break;case qa:n.depthFunc(n.ALWAYS);break;case Ya:n.depthFunc(n.LESS);break;case Wo:n.depthFunc(n.LEQUAL);break;case $a:n.depthFunc(n.EQUAL);break;case Ka:n.depthFunc(n.GEQUAL);break;case Za:n.depthFunc(n.GREATER);break;case ja:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=Q}},setLocked:function(Q){U=Q},setClear:function(Q){re!==Q&&(le&&(Q=1-Q),n.clearDepth(Q),re=Q)},reset:function(){U=!1,pe=null,Ee=null,re=null,le=!1}}}function o(){let U=!1,le=null,pe=null,Ee=null,re=null,Q=null,Te=null,qe=null,yt=null;return{setTest:function(pt){U||(pt?ie(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function(pt){le!==pt&&!U&&(n.stencilMask(pt),le=pt)},setFunc:function(pt,hi,ei){(pe!==pt||Ee!==hi||re!==ei)&&(n.stencilFunc(pt,hi,ei),pe=pt,Ee=hi,re=ei)},setOp:function(pt,hi,ei){(Q!==pt||Te!==hi||qe!==ei)&&(n.stencilOp(pt,hi,ei),Q=pt,Te=hi,qe=ei)},setLocked:function(pt){U=pt},setClear:function(pt){yt!==pt&&(n.clearStencil(pt),yt=pt)},reset:function(){U=!1,le=null,pe=null,Ee=null,re=null,Q=null,Te=null,qe=null,yt=null}}}const r=new t,s=new i,a=new o,l=new WeakMap,c=new WeakMap;let u={},d={},f=new WeakMap,h=[],_=null,g=!1,m=null,p=null,y=null,b=null,v=null,R=null,w=null,T=new Qe(0,0,0),I=0,S=!1,M=null,L=null,z=null,G=null,X=null;const Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,se=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=se>=1):W.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=se>=2);let F=null,oe={};const me=n.getParameter(n.SCISSOR_BOX),Xe=n.getParameter(n.VIEWPORT),ht=new zt().fromArray(me),wt=new zt().fromArray(Xe);function ft(U,le,pe,Ee){const re=new Uint8Array(4),Q=n.createTexture();n.bindTexture(U,Q),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<pe;Te++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(le+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return Q}const J={};J[n.TEXTURE_2D]=ft(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=ft(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=ft(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=ft(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),ie(n.DEPTH_TEST),s.setFunc(Wo),Be(!1),Ae(zl),ie(n.CULL_FACE),Tt(Bi);function ie(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function be(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Ve(U,le){return d[U]!==le?(n.bindFramebuffer(U,le),d[U]=le,U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=le),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=le),!0):!1}function Ue(U,le){let pe=h,Ee=!1;if(U){pe=f.get(le),pe===void 0&&(pe=[],f.set(le,pe));const re=U.textures;if(pe.length!==re.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Te=re.length;Q<Te;Q++)pe[Q]=n.COLOR_ATTACHMENT0+Q;pe.length=re.length,Ee=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(pe)}function at(U){return _!==U?(n.useProgram(U),_=U,!0):!1}const sn={[co]:n.FUNC_ADD,[sf]:n.FUNC_SUBTRACT,[af]:n.FUNC_REVERSE_SUBTRACT};sn[cf]=n.MIN,sn[lf]=n.MAX;const C={[uf]:n.ZERO,[df]:n.ONE,[hf]:n.SRC_COLOR,[Va]:n.SRC_ALPHA,[xf]:n.SRC_ALPHA_SATURATE,[gf]:n.DST_COLOR,[pf]:n.DST_ALPHA,[ff]:n.ONE_MINUS_SRC_COLOR,[Wa]:n.ONE_MINUS_SRC_ALPHA,[_f]:n.ONE_MINUS_DST_COLOR,[mf]:n.ONE_MINUS_DST_ALPHA,[vf]:n.CONSTANT_COLOR,[Mf]:n.ONE_MINUS_CONSTANT_COLOR,[yf]:n.CONSTANT_ALPHA,[Sf]:n.ONE_MINUS_CONSTANT_ALPHA};function Tt(U,le,pe,Ee,re,Q,Te,qe,yt,pt){if(U===Bi){g===!0&&(be(n.BLEND),g=!1);return}if(g===!1&&(ie(n.BLEND),g=!0),U!==rf){if(U!==m||pt!==S){if((p!==co||v!==co)&&(n.blendEquation(n.FUNC_ADD),p=co,v=co),pt)switch(U){case ko:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bl:n.blendFunc(n.ONE,n.ONE);break;case kl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ko:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,b=null,R=null,w=null,T.set(0,0,0),I=0,m=U,S=pt}return}re=re||le,Q=Q||pe,Te=Te||Ee,(le!==p||re!==v)&&(n.blendEquationSeparate(sn[le],sn[re]),p=le,v=re),(pe!==y||Ee!==b||Q!==R||Te!==w)&&(n.blendFuncSeparate(C[pe],C[Ee],C[Q],C[Te]),y=pe,b=Ee,R=Q,w=Te),(qe.equals(T)===!1||yt!==I)&&(n.blendColor(qe.r,qe.g,qe.b,yt),T.copy(qe),I=yt),m=U,S=!1}function Ye(U,le){U.side===ln?be(n.CULL_FACE):ie(n.CULL_FACE);let pe=U.side===Sn;le&&(pe=!pe),Be(pe),U.blending===ko&&U.transparent===!1?Tt(Bi):Tt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),r.setMask(U.colorWrite);const Ee=U.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Re(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function Be(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function Ae(U){U!==nf?(ie(n.CULL_FACE),U!==L&&(U===zl?n.cullFace(n.BACK):U===of?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),L=U}function At(U){U!==z&&(q&&n.lineWidth(U),z=U)}function Re(U,le,pe){U?(ie(n.POLYGON_OFFSET_FILL),(G!==le||X!==pe)&&(n.polygonOffset(le,pe),G=le,X=pe)):be(n.POLYGON_OFFSET_FILL)}function Ze(U){U?ie(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function $t(U){U===void 0&&(U=n.TEXTURE0+Z-1),F!==U&&(n.activeTexture(U),F=U)}function kt(U,le,pe){pe===void 0&&(F===null?pe=n.TEXTURE0+Z-1:pe=F);let Ee=oe[pe];Ee===void 0&&(Ee={type:void 0,texture:void 0},oe[pe]=Ee),(Ee.type!==U||Ee.texture!==le)&&(F!==pe&&(n.activeTexture(pe),F=pe),n.bindTexture(U,le||J[U]),Ee.type=U,Ee.texture=le)}function A(){const U=oe[F];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(U){ht.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ht.copy(U))}function ze(U){wt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),wt.copy(U))}function De(U,le){let pe=c.get(le);pe===void 0&&(pe=new WeakMap,c.set(le,pe));let Ee=pe.get(U);Ee===void 0&&(Ee=n.getUniformBlockIndex(le,U.name),pe.set(U,Ee))}function xe(U,le){const Ee=c.get(le).get(U);l.get(le)!==Ee&&(n.uniformBlockBinding(le,Ee,U.__bindingPointIndex),l.set(le,Ee))}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},F=null,oe={},d={},f=new WeakMap,h=[],_=null,g=!1,m=null,p=null,y=null,b=null,v=null,R=null,w=null,T=new Qe(0,0,0),I=0,S=!1,M=null,L=null,z=null,G=null,X=null,ht.set(0,0,n.canvas.width,n.canvas.height),wt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:ie,disable:be,bindFramebuffer:Ve,drawBuffers:Ue,useProgram:at,setBlending:Tt,setMaterial:Ye,setFlipSided:Be,setCullFace:Ae,setLineWidth:At,setPolygonOffset:Re,setScissorTest:Ze,activeTexture:$t,bindTexture:kt,unbindTexture:A,compressedTexImage2D:x,compressedTexImage3D:k,texImage2D:Pe,texImage3D:ce,updateUBOMapping:De,uniformBlockBinding:xe,texStorage2D:de,texStorage3D:Ce,texSubImage2D:K,texSubImage3D:te,compressedTexSubImage2D:Y,compressedTexSubImage3D:Ie,scissor:Me,viewport:ze,reset:$e}}function xx(n,e,t,i,o,r,s){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,u=new WeakMap;let d;const f=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,x){return h?new OffscreenCanvas(A,x):Ts("canvas")}function g(A,x,k){let K=1;const te=kt(A);if((te.width>k||te.height>k)&&(K=k/Math.max(te.width,te.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Y=Math.floor(K*te.width),Ie=Math.floor(K*te.height);d===void 0&&(d=_(Y,Ie));const de=x?_(Y,Ie):d;return de.width=Y,de.height=Ie,de.getContext("2d").drawImage(A,0,0,Y,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Y+"x"+Ie+")."),de}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(A,x,k,K,te=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=x;if(x===n.RED&&(k===n.FLOAT&&(Y=n.R32F),k===n.HALF_FLOAT&&(Y=n.R16F),k===n.UNSIGNED_BYTE&&(Y=n.R8)),x===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.R8UI),k===n.UNSIGNED_SHORT&&(Y=n.R16UI),k===n.UNSIGNED_INT&&(Y=n.R32UI),k===n.BYTE&&(Y=n.R8I),k===n.SHORT&&(Y=n.R16I),k===n.INT&&(Y=n.R32I)),x===n.RG&&(k===n.FLOAT&&(Y=n.RG32F),k===n.HALF_FLOAT&&(Y=n.RG16F),k===n.UNSIGNED_BYTE&&(Y=n.RG8)),x===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RG8UI),k===n.UNSIGNED_SHORT&&(Y=n.RG16UI),k===n.UNSIGNED_INT&&(Y=n.RG32UI),k===n.BYTE&&(Y=n.RG8I),k===n.SHORT&&(Y=n.RG16I),k===n.INT&&(Y=n.RG32I)),x===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),k===n.UNSIGNED_INT&&(Y=n.RGB32UI),k===n.BYTE&&(Y=n.RGB8I),k===n.SHORT&&(Y=n.RGB16I),k===n.INT&&(Y=n.RGB32I)),x===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),k===n.UNSIGNED_INT&&(Y=n.RGBA32UI),k===n.BYTE&&(Y=n.RGBA8I),k===n.SHORT&&(Y=n.RGBA16I),k===n.INT&&(Y=n.RGBA32I)),x===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),x===n.RGBA){const Ie=te?bs:ut.getTransfer(K);k===n.FLOAT&&(Y=n.RGBA32F),k===n.HALF_FLOAT&&(Y=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Y=Ie===_t?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(A,x){let k;return A?x===null||x===po||x===br?k=n.DEPTH24_STENCIL8:x===vi?k=n.DEPTH32F_STENCIL8:x===Er&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===po||x===br?k=n.DEPTH_COMPONENT24:x===vi?k=n.DEPTH_COMPONENT32F:x===Er&&(k=n.DEPTH_COMPONENT16),k}function R(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Kn&&A.minFilter!==ii?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function w(A){const x=A.target;x.removeEventListener("dispose",w),I(x),x.isVideoTexture&&u.delete(x)}function T(A){const x=A.target;x.removeEventListener("dispose",T),M(x)}function I(A){const x=i.get(A);if(x.__webglInit===void 0)return;const k=A.source,K=f.get(k);if(K){const te=K[x.__cacheKey];te.usedTimes--,te.usedTimes===0&&S(A),Object.keys(K).length===0&&f.delete(k)}i.remove(A)}function S(A){const x=i.get(A);n.deleteTexture(x.__webglTexture);const k=A.source,K=f.get(k);delete K[x.__cacheKey],s.memory.textures--}function M(A){const x=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let te=0;te<x.__webglFramebuffer[K].length;te++)n.deleteFramebuffer(x.__webglFramebuffer[K][te]);else n.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)n.deleteFramebuffer(x.__webglFramebuffer[K]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const k=A.textures;for(let K=0,te=k.length;K<te;K++){const Y=i.get(k[K]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),s.memory.textures--),i.remove(k[K])}i.remove(A)}let L=0;function z(){L=0}function G(){const A=L;return A>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+o.maxTextures),L+=1,A}function X(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function Z(A,x){const k=i.get(A);if(A.isVideoTexture&&Ze(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(k,A,x);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+x)}function q(A,x){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){J(k,A,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+x)}function se(A,x){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){J(k,A,x);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+x)}function W(A,x){const k=i.get(A);if(A.version>0&&k.__version!==A.version){ie(k,A,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+x)}const F={[ec]:n.REPEAT,[ho]:n.CLAMP_TO_EDGE,[tc]:n.MIRRORED_REPEAT},oe={[Kn]:n.NEAREST,[Lf]:n.NEAREST_MIPMAP_NEAREST,[Hr]:n.NEAREST_MIPMAP_LINEAR,[ii]:n.LINEAR,[Qs]:n.LINEAR_MIPMAP_NEAREST,[fo]:n.LINEAR_MIPMAP_LINEAR},me={[Ff]:n.NEVER,[Gf]:n.ALWAYS,[Of]:n.LESS,[Id]:n.LEQUAL,[zf]:n.EQUAL,[Hf]:n.GEQUAL,[Bf]:n.GREATER,[kf]:n.NOTEQUAL};function Xe(A,x){if(x.type===vi&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===ii||x.magFilter===Qs||x.magFilter===Hr||x.magFilter===fo||x.minFilter===ii||x.minFilter===Qs||x.minFilter===Hr||x.minFilter===fo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,F[x.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,F[x.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,F[x.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,oe[x.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,oe[x.minFilter]),x.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,me[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Kn||x.minFilter!==Hr&&x.minFilter!==fo||x.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,o.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ht(A,x){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",w));const K=x.source;let te=f.get(K);te===void 0&&(te={},f.set(K,te));const Y=X(x);if(Y!==A.__cacheKey){te[Y]===void 0&&(te[Y]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,k=!0),te[Y].usedTimes++;const Ie=te[A.__cacheKey];Ie!==void 0&&(te[A.__cacheKey].usedTimes--,Ie.usedTimes===0&&S(x)),A.__cacheKey=Y,A.__webglTexture=te[Y].texture}return k}function wt(A,x,k){return Math.floor(Math.floor(A/k)/x)}function ft(A,x,k,K){const Y=A.updateRanges;if(Y.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,k,K,x.data);else{Y.sort((ce,Me)=>ce.start-Me.start);let Ie=0;for(let ce=1;ce<Y.length;ce++){const Me=Y[Ie],ze=Y[ce],De=Me.start+Me.count,xe=wt(ze.start,x.width,4),$e=wt(Me.start,x.width,4);ze.start<=De+1&&xe===$e&&wt(ze.start+ze.count-1,x.width,4)===xe?Me.count=Math.max(Me.count,ze.start+ze.count-Me.start):(++Ie,Y[Ie]=ze)}Y.length=Ie+1;const de=n.getParameter(n.UNPACK_ROW_LENGTH),Ce=n.getParameter(n.UNPACK_SKIP_PIXELS),Pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let ce=0,Me=Y.length;ce<Me;ce++){const ze=Y[ce],De=Math.floor(ze.start/4),xe=Math.ceil(ze.count/4),$e=De%x.width,U=Math.floor(De/x.width),le=xe,pe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$e),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,$e,U,le,pe,k,K,x.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,de),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function J(A,x,k){let K=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(K=n.TEXTURE_3D);const te=ht(A,x),Y=x.source;t.bindTexture(K,A.__webglTexture,n.TEXTURE0+k);const Ie=i.get(Y);if(Y.version!==Ie.__version||te===!0){t.activeTexture(n.TEXTURE0+k);const de=ut.getPrimaries(ut.workingColorSpace),Ce=x.colorSpace===Fi?null:ut.getPrimaries(x.colorSpace),Pe=x.colorSpace===Fi||de===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ce=g(x.image,!1,o.maxTextureSize);ce=$t(x,ce);const Me=r.convert(x.format,x.colorSpace),ze=r.convert(x.type);let De=b(x.internalFormat,Me,ze,x.colorSpace,x.isVideoTexture);Xe(K,x);let xe;const $e=x.mipmaps,U=x.isVideoTexture!==!0,le=Ie.__version===void 0||te===!0,pe=Y.dataReady,Ee=R(x,ce);if(x.isDepthTexture)De=v(x.format===Tr,x.type),le&&(U?t.texStorage2D(n.TEXTURE_2D,1,De,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,De,ce.width,ce.height,0,Me,ze,null));else if(x.isDataTexture)if($e.length>0){U&&le&&t.texStorage2D(n.TEXTURE_2D,Ee,De,$e[0].width,$e[0].height);for(let re=0,Q=$e.length;re<Q;re++)xe=$e[re],U?pe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,xe.width,xe.height,Me,ze,xe.data):t.texImage2D(n.TEXTURE_2D,re,De,xe.width,xe.height,0,Me,ze,xe.data);x.generateMipmaps=!1}else U?(le&&t.texStorage2D(n.TEXTURE_2D,Ee,De,ce.width,ce.height),pe&&ft(x,ce,Me,ze)):t.texImage2D(n.TEXTURE_2D,0,De,ce.width,ce.height,0,Me,ze,ce.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){U&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,De,$e[0].width,$e[0].height,ce.depth);for(let re=0,Q=$e.length;re<Q;re++)if(xe=$e[re],x.format!==Yn)if(Me!==null)if(U){if(pe)if(x.layerUpdates.size>0){const Te=_u(xe.width,xe.height,x.format,x.type);for(const qe of x.layerUpdates){const yt=xe.data.subarray(qe*Te/xe.data.BYTES_PER_ELEMENT,(qe+1)*Te/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,qe,xe.width,xe.height,1,Me,yt)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,xe.width,xe.height,ce.depth,Me,xe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,De,xe.width,xe.height,ce.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,xe.width,xe.height,ce.depth,Me,ze,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,De,xe.width,xe.height,ce.depth,0,Me,ze,xe.data)}else{U&&le&&t.texStorage2D(n.TEXTURE_2D,Ee,De,$e[0].width,$e[0].height);for(let re=0,Q=$e.length;re<Q;re++)xe=$e[re],x.format!==Yn?Me!==null?U?pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,xe.width,xe.height,Me,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,re,De,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?pe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,xe.width,xe.height,Me,ze,xe.data):t.texImage2D(n.TEXTURE_2D,re,De,xe.width,xe.height,0,Me,ze,xe.data)}else if(x.isDataArrayTexture)if(U){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,De,ce.width,ce.height,ce.depth),pe)if(x.layerUpdates.size>0){const re=_u(ce.width,ce.height,x.format,x.type);for(const Q of x.layerUpdates){const Te=ce.data.subarray(Q*re/ce.data.BYTES_PER_ELEMENT,(Q+1)*re/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,ce.width,ce.height,1,Me,ze,Te)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Me,ze,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,ce.width,ce.height,ce.depth,0,Me,ze,ce.data);else if(x.isData3DTexture)U?(le&&t.texStorage3D(n.TEXTURE_3D,Ee,De,ce.width,ce.height,ce.depth),pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Me,ze,ce.data)):t.texImage3D(n.TEXTURE_3D,0,De,ce.width,ce.height,ce.depth,0,Me,ze,ce.data);else if(x.isFramebufferTexture){if(le)if(U)t.texStorage2D(n.TEXTURE_2D,Ee,De,ce.width,ce.height);else{let re=ce.width,Q=ce.height;for(let Te=0;Te<Ee;Te++)t.texImage2D(n.TEXTURE_2D,Te,De,re,Q,0,Me,ze,null),re>>=1,Q>>=1}}else if($e.length>0){if(U&&le){const re=kt($e[0]);t.texStorage2D(n.TEXTURE_2D,Ee,De,re.width,re.height)}for(let re=0,Q=$e.length;re<Q;re++)xe=$e[re],U?pe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Me,ze,xe):t.texImage2D(n.TEXTURE_2D,re,De,Me,ze,xe);x.generateMipmaps=!1}else if(U){if(le){const re=kt(ce);t.texStorage2D(n.TEXTURE_2D,Ee,De,re.width,re.height)}pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,ze,ce)}else t.texImage2D(n.TEXTURE_2D,0,De,Me,ze,ce);m(x)&&p(K),Ie.__version=Y.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function ie(A,x,k){if(x.image.length!==6)return;const K=ht(A,x),te=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);const Y=i.get(te);if(te.version!==Y.__version||K===!0){t.activeTexture(n.TEXTURE0+k);const Ie=ut.getPrimaries(ut.workingColorSpace),de=x.colorSpace===Fi?null:ut.getPrimaries(x.colorSpace),Ce=x.colorSpace===Fi||Ie===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const Pe=x.isCompressedTexture||x.image[0].isCompressedTexture,ce=x.image[0]&&x.image[0].isDataTexture,Me=[];for(let Q=0;Q<6;Q++)!Pe&&!ce?Me[Q]=g(x.image[Q],!0,o.maxCubemapSize):Me[Q]=ce?x.image[Q].image:x.image[Q],Me[Q]=$t(x,Me[Q]);const ze=Me[0],De=r.convert(x.format,x.colorSpace),xe=r.convert(x.type),$e=b(x.internalFormat,De,xe,x.colorSpace),U=x.isVideoTexture!==!0,le=Y.__version===void 0||K===!0,pe=te.dataReady;let Ee=R(x,ze);Xe(n.TEXTURE_CUBE_MAP,x);let re;if(Pe){U&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,$e,ze.width,ze.height);for(let Q=0;Q<6;Q++){re=Me[Q].mipmaps;for(let Te=0;Te<re.length;Te++){const qe=re[Te];x.format!==Yn?De!==null?U?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te,0,0,qe.width,qe.height,De,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te,$e,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te,0,0,qe.width,qe.height,De,xe,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te,$e,qe.width,qe.height,0,De,xe,qe.data)}}}else{if(re=x.mipmaps,U&&le){re.length>0&&Ee++;const Q=kt(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,$e,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ce){U?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Me[Q].width,Me[Q].height,De,xe,Me[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$e,Me[Q].width,Me[Q].height,0,De,xe,Me[Q].data);for(let Te=0;Te<re.length;Te++){const yt=re[Te].image[Q].image;U?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te+1,0,0,yt.width,yt.height,De,xe,yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te+1,$e,yt.width,yt.height,0,De,xe,yt.data)}}else{U?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,De,xe,Me[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$e,De,xe,Me[Q]);for(let Te=0;Te<re.length;Te++){const qe=re[Te];U?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te+1,0,0,De,xe,qe.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te+1,$e,De,xe,qe.image[Q])}}}m(x)&&p(n.TEXTURE_CUBE_MAP),Y.__version=te.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function be(A,x,k,K,te,Y){const Ie=r.convert(k.format,k.colorSpace),de=r.convert(k.type),Ce=b(k.internalFormat,Ie,de,k.colorSpace),Pe=i.get(x),ce=i.get(k);if(ce.__renderTarget=x,!Pe.__hasExternalTextures){const Me=Math.max(1,x.width>>Y),ze=Math.max(1,x.height>>Y);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,Y,Ce,Me,ze,x.depth,0,Ie,de,null):t.texImage2D(te,Y,Ce,Me,ze,0,Ie,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),Re(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,te,ce.__webglTexture,0,At(x)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,te,ce.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(A,x,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),x.depthBuffer){const K=x.depthTexture,te=K&&K.isDepthTexture?K.type:null,Y=v(x.stencilBuffer,te),Ie=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=At(x);Re(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,Y,x.width,x.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,Y,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Y,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,A)}else{const K=x.textures;for(let te=0;te<K.length;te++){const Y=K[te],Ie=r.convert(Y.format,Y.colorSpace),de=r.convert(Y.type),Ce=b(Y.internalFormat,Ie,de,Y.colorSpace),Pe=At(x);k&&Re(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Ce,x.width,x.height):Re(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,Ce,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ue(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(x.depthTexture);K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Z(x.depthTexture,0);const te=K.__webglTexture,Y=At(x);if(x.depthTexture.format===wr)Re(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(x.depthTexture.format===Tr)Re(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function at(A){const x=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const K=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),K){const te=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,K.removeEventListener("dispose",te)};K.addEventListener("dispose",te),x.__depthDisposeCallback=te}x.__boundDepthTexture=K}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const K=A.texture.mipmaps;K&&K.length>0?Ue(x.__webglFramebuffer[0],A):Ue(x.__webglFramebuffer,A)}else if(k){x.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[K]),x.__webglDepthbuffer[K]===void 0)x.__webglDepthbuffer[K]=n.createRenderbuffer(),Ve(x.__webglDepthbuffer[K],A,!1);else{const te=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,Y)}}else{const K=A.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Ve(x.__webglDepthbuffer,A,!1);else{const te=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,Y)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function sn(A,x,k){const K=i.get(A);x!==void 0&&be(K.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&at(A)}function C(A){const x=A.texture,k=i.get(A),K=i.get(x);A.addEventListener("dispose",T);const te=A.textures,Y=A.isWebGLCubeRenderTarget===!0,Ie=te.length>1;if(Ie||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=x.version,s.memory.textures++),Y){k.__webglFramebuffer=[];for(let de=0;de<6;de++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[de]=[];for(let Ce=0;Ce<x.mipmaps.length;Ce++)k.__webglFramebuffer[de][Ce]=n.createFramebuffer()}else k.__webglFramebuffer[de]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let de=0;de<x.mipmaps.length;de++)k.__webglFramebuffer[de]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let de=0,Ce=te.length;de<Ce;de++){const Pe=i.get(te[de]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),s.memory.textures++)}if(A.samples>0&&Re(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let de=0;de<te.length;de++){const Ce=te[de];k.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[de]);const Pe=r.convert(Ce.format,Ce.colorSpace),ce=r.convert(Ce.type),Me=b(Ce.internalFormat,Pe,ce,Ce.colorSpace,A.isXRRenderTarget===!0),ze=At(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,Me,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,k.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Ve(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,x);for(let de=0;de<6;de++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ce=0;Ce<x.mipmaps.length;Ce++)be(k.__webglFramebuffer[de][Ce],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ce);else be(k.__webglFramebuffer[de],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(x)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let de=0,Ce=te.length;de<Ce;de++){const Pe=te[de],ce=i.get(Pe);let Me=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Me=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,ce.__webglTexture),Xe(Me,Pe),be(k.__webglFramebuffer,A,Pe,n.COLOR_ATTACHMENT0+de,Me,0),m(Pe)&&p(Me)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(de=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,K.__webglTexture),Xe(de,x),x.mipmaps&&x.mipmaps.length>0)for(let Ce=0;Ce<x.mipmaps.length;Ce++)be(k.__webglFramebuffer[Ce],A,x,n.COLOR_ATTACHMENT0,de,Ce);else be(k.__webglFramebuffer,A,x,n.COLOR_ATTACHMENT0,de,0);m(x)&&p(de),t.unbindTexture()}A.depthBuffer&&at(A)}function Tt(A){const x=A.textures;for(let k=0,K=x.length;k<K;k++){const te=x[k];if(m(te)){const Y=y(A),Ie=i.get(te).__webglTexture;t.bindTexture(Y,Ie),p(Y),t.unbindTexture()}}}const Ye=[],Be=[];function Ae(A){if(A.samples>0){if(Re(A)===!1){const x=A.textures,k=A.width,K=A.height;let te=n.COLOR_BUFFER_BIT;const Y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(A),de=x.length>1;if(de)for(let Pe=0;Pe<x.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);const Ce=A.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Pe=0;Pe<x.length;Pe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Pe]);const ce=i.get(x[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,k,K,0,0,k,K,te,n.NEAREST),l===!0&&(Ye.length=0,Be.length=0,Ye.push(n.COLOR_ATTACHMENT0+Pe),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ye.push(Y),Be.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Be)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let Pe=0;Pe<x.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Pe]);const ce=i.get(x[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const x=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function At(A){return Math.min(o.maxSamples,A.samples)}function Re(A){const x=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ze(A){const x=s.render.frame;u.get(A)!==x&&(u.set(A,x),A.update())}function $t(A,x){const k=A.colorSpace,K=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Yo&&k!==Fi&&(ut.getTransfer(k)===_t?(K!==Yn||te!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function kt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=z,this.setTexture2D=Z,this.setTexture2DArray=q,this.setTexture3D=se,this.setTextureCube=W,this.rebindTextures=sn,this.setupRenderTarget=C,this.updateRenderTargetMipmap=Tt,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Re}function vx(n,e){function t(i,o=Fi){let r;const s=ut.getTransfer(o);if(i===ci)return n.UNSIGNED_BYTE;if(i===Vc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Td)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ad)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bd)return n.BYTE;if(i===wd)return n.SHORT;if(i===Er)return n.UNSIGNED_SHORT;if(i===Gc)return n.INT;if(i===po)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===Nr)return n.HALF_FLOAT;if(i===Rd)return n.ALPHA;if(i===Cd)return n.RGB;if(i===Yn)return n.RGBA;if(i===wr)return n.DEPTH_COMPONENT;if(i===Tr)return n.DEPTH_STENCIL;if(i===Pd)return n.RED;if(i===Xc)return n.RED_INTEGER;if(i===Dd)return n.RG;if(i===qc)return n.RG_INTEGER;if(i===Yc)return n.RGBA_INTEGER;if(i===fs||i===ps||i===ms||i===gs)if(s===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ms)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ps)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ms)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nc||i===ic||i===oc||i===rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sc||i===ac||i===cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sc||i===ac)return s===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===cc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===lc||i===uc||i===dc||i===hc||i===fc||i===pc||i===mc||i===gc||i===_c||i===xc||i===vc||i===Mc||i===yc||i===Sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_c)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ec||i===bc||i===wc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ec)return s===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tc||i===Ac||i===Rc||i===Cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yx=`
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

}`;class Sx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Wd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Xi({vertexShader:Mx,fragmentShader:yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ee(new qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ex extends Zo{constructor(e,t){super();const i=this;let o=null,r=1,s=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,_=null;const g=typeof XRWebGLBinding<"u",m=new Sx,p={},y=t.getContextAttributes();let b=null,v=null;const R=[],w=[],T=new nt;let I=null;const S=new Nn;S.viewport=new zt;const M=new Nn;M.viewport=new zt;const L=[S,M],z=new Vp;let G=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ie=R[J];return ie===void 0&&(ie=new Ma,R[J]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(J){let ie=R[J];return ie===void 0&&(ie=new Ma,R[J]=ie),ie.getGripSpace()},this.getHand=function(J){let ie=R[J];return ie===void 0&&(ie=new Ma,R[J]=ie),ie.getHandSpace()};function Z(J){const ie=w.indexOf(J.inputSource);if(ie===-1)return;const be=R[ie];be!==void 0&&(be.update(J.inputSource,J.frame,c||s),be.dispatchEvent({type:J.type,data:J.inputSource}))}function q(){o.removeEventListener("select",Z),o.removeEventListener("selectstart",Z),o.removeEventListener("selectend",Z),o.removeEventListener("squeeze",Z),o.removeEventListener("squeezestart",Z),o.removeEventListener("squeezeend",Z),o.removeEventListener("end",q),o.removeEventListener("inputsourceschange",se);for(let J=0;J<R.length;J++){const ie=w[J];ie!==null&&(w[J]=null,R[J].disconnect(ie))}G=null,X=null,m.reset();for(const J in p)delete p[J];e.setRenderTarget(b),h=null,f=null,d=null,o=null,v=null,ft.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(o,t)),d},this.getFrame=function(){return _},this.getSession=function(){return o},this.setSession=async function(J){if(o=J,o!==null){if(b=e.getRenderTarget(),o.addEventListener("select",Z),o.addEventListener("selectstart",Z),o.addEventListener("selectend",Z),o.addEventListener("squeeze",Z),o.addEventListener("squeezestart",Z),o.addEventListener("squeezeend",Z),o.addEventListener("end",q),o.addEventListener("inputsourceschange",se),y.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ve=null,Ue=null;y.depth&&(Ue=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=y.stencil?Tr:wr,Ve=y.stencil?br:po);const at={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(at),o.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new mo(f.textureWidth,f.textureHeight,{format:Yn,type:ci,depthTexture:new Vd(f.textureWidth,f.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const be={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(o,t,be),o.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new mo(h.framebufferWidth,h.framebufferHeight,{format:Yn,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await o.requestReferenceSpace(a),ft.setContext(o),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(J){for(let ie=0;ie<J.removed.length;ie++){const be=J.removed[ie],Ve=w.indexOf(be);Ve>=0&&(w[Ve]=null,R[Ve].disconnect(be))}for(let ie=0;ie<J.added.length;ie++){const be=J.added[ie];let Ve=w.indexOf(be);if(Ve===-1){for(let at=0;at<R.length;at++)if(at>=w.length){w.push(be),Ve=at;break}else if(w[at]===null){w[at]=be,Ve=at;break}if(Ve===-1)break}const Ue=R[Ve];Ue&&Ue.connect(be)}}const W=new D,F=new D;function oe(J,ie,be){W.setFromMatrixPosition(ie.matrixWorld),F.setFromMatrixPosition(be.matrixWorld);const Ve=W.distanceTo(F),Ue=ie.projectionMatrix.elements,at=be.projectionMatrix.elements,sn=Ue[14]/(Ue[10]-1),C=Ue[14]/(Ue[10]+1),Tt=(Ue[9]+1)/Ue[5],Ye=(Ue[9]-1)/Ue[5],Be=(Ue[8]-1)/Ue[0],Ae=(at[8]+1)/at[0],At=sn*Be,Re=sn*Ae,Ze=Ve/(-Be+Ae),$t=Ze*-Be;if(ie.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX($t),J.translateZ(Ze),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ue[10]===-1)J.projectionMatrix.copy(ie.projectionMatrix),J.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const kt=sn+Ze,A=C+Ze,x=At-$t,k=Re+(Ve-$t),K=Tt*C/A*kt,te=Ye*C/A*kt;J.projectionMatrix.makePerspective(x,k,K,te,kt,A),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function me(J,ie){ie===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ie.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(o===null)return;let ie=J.near,be=J.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(be=m.depthFar)),z.near=M.near=S.near=ie,z.far=M.far=S.far=be,(G!==z.near||X!==z.far)&&(o.updateRenderState({depthNear:z.near,depthFar:z.far}),G=z.near,X=z.far),z.layers.mask=J.layers.mask|6,S.layers.mask=z.layers.mask&3,M.layers.mask=z.layers.mask&5;const Ve=J.parent,Ue=z.cameras;me(z,Ve);for(let at=0;at<Ue.length;at++)me(Ue[at],Ve);Ue.length===2?oe(z,S,M):z.projectionMatrix.copy(S.projectionMatrix),Xe(J,z,Ve)};function Xe(J,ie,be){be===null?J.matrix.copy(ie.matrixWorld):(J.matrix.copy(be.matrixWorld),J.matrix.invert(),J.matrix.multiply(ie.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ie.projectionMatrix),J.projectionMatrixInverse.copy(ie.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ar*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(J){return p[J]};let ht=null;function wt(J,ie){if(u=ie.getViewerPose(c||s),_=ie,u!==null){const be=u.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let Ve=!1;be.length!==z.cameras.length&&(z.cameras.length=0,Ve=!0);for(let C=0;C<be.length;C++){const Tt=be[C];let Ye=null;if(h!==null)Ye=h.getViewport(Tt);else{const Ae=d.getViewSubImage(f,Tt);Ye=Ae.viewport,C===0&&(e.setRenderTargetTextures(v,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(v))}let Be=L[C];Be===void 0&&(Be=new Nn,Be.layers.enable(C),Be.viewport=new zt,L[C]=Be),Be.matrix.fromArray(Tt.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Tt.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),C===0&&(z.matrix.copy(Be.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ve===!0&&z.cameras.push(Be)}const Ue=o.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&g){d=i.getBinding();const C=d.getDepthInformation(be[0]);C&&C.isValid&&C.texture&&m.init(C,o.renderState)}if(Ue&&Ue.includes("camera-access")&&g){e.state.unbindTexture(),d=i.getBinding();for(let C=0;C<be.length;C++){const Tt=be[C].camera;if(Tt){let Ye=p[Tt];Ye||(Ye=new Wd,p[Tt]=Ye);const Be=d.getCameraImage(Tt);Ye.sourceTexture=Be}}}}for(let be=0;be<R.length;be++){const Ve=w[be],Ue=R[be];Ve!==null&&Ue!==void 0&&Ue.update(Ve,ie,c||s)}ht&&ht(J,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),_=null}const ft=new $d;ft.setAnimationLoop(wt),this.setAnimationLoop=function(J){ht=J},this.dispose=function(){}}}const oo=new Cn,bx=new It;function wx(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Bd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function o(m,p,y,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&h(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(s(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),b=y.envMap,v=y.envMapRotation;b&&(m.envMap.value=b,oo.copy(v),oo.x*=-1,oo.y*=-1,oo.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(oo.y*=-1,oo.z*=-1),m.envMapRotation.value.setFromMatrix4(bx.makeRotationFromEuler(oo)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function s(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function Tx(n,e,t,i){let o={},r={},s=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){const v=b.program;i.uniformBlockBinding(y,v)}function c(y,b){let v=o[y.id];v===void 0&&(_(y),v=u(y),o[y.id]=v,y.addEventListener("dispose",m));const R=b.program;i.updateUBOMapping(y,R);const w=e.render.frame;r[y.id]!==w&&(f(y),r[y.id]=w)}function u(y){const b=d();y.__bindingPointIndex=b;const v=n.createBuffer(),R=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,R,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,v),v}function d(){for(let y=0;y<a;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const b=o[y.id],v=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,T=v.length;w<T;w++){const I=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,M=I.length;S<M;S++){const L=I[S];if(h(L,w,S,R)===!0){const z=L.__offset,G=Array.isArray(L.value)?L.value:[L.value];let X=0;for(let Z=0;Z<G.length;Z++){const q=G[Z],se=g(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,z+X,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,X),X+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,b,v,R){const w=y.value,T=b+"_"+v;if(R[T]===void 0)return typeof w=="number"||typeof w=="boolean"?R[T]=w:R[T]=w.clone(),!0;{const I=R[T];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return R[T]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function _(y){const b=y.uniforms;let v=0;const R=16;for(let T=0,I=b.length;T<I;T++){const S=Array.isArray(b[T])?b[T]:[b[T]];for(let M=0,L=S.length;M<L;M++){const z=S[M],G=Array.isArray(z.value)?z.value:[z.value];for(let X=0,Z=G.length;X<Z;X++){const q=G[X],se=g(q),W=v%R,F=W%se.boundary,oe=W+F;v+=F,oe!==0&&R-oe<se.storage&&(v+=R-oe),z.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=se.storage}}}const w=v%R;return w>0&&(v+=R-w),y.__size=v,y.__cache={},this}function g(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){const b=y.target;b.removeEventListener("dispose",m);const v=s.indexOf(b.__bindingPointIndex);s.splice(v,1),n.deleteBuffer(o[b.id]),delete o[b.id],delete r[b.id]}function p(){for(const y in o)n.deleteBuffer(o[y]);s=[],o={},r={}}return{bind:l,update:c,dispose:p}}class Ax{constructor(e={}){const{canvas:t=rp(),context:i=null,depth:o=!0,stencil:r=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=s;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let R=!1;this._outputColorSpace=Mn;let w=0,T=0,I=null,S=-1,M=null;const L=new zt,z=new zt;let G=null;const X=new Qe(0);let Z=0,q=t.width,se=t.height,W=1,F=null,oe=null;const me=new zt(0,0,q,se),Xe=new zt(0,0,q,se);let ht=!1;const wt=new Jc;let ft=!1,J=!1;const ie=new It,be=new D,Ve=new zt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function sn(){return I===null?W:1}let C=i;function Tt(E,O){return t.getContext(E,O)}try{const E={alpha:!0,depth:o,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Hc}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",re,!1),C===null){const O="webgl2";if(C=Tt(O,E),C===null)throw Tt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ye,Be,Ae,At,Re,Ze,$t,kt,A,x,k,K,te,Y,Ie,de,Ce,Pe,ce,Me,ze,De,xe,$e;function U(){Ye=new Og(C),Ye.init(),De=new vx(C,Ye),Be=new Pg(C,Ye,e,De),Ae=new _x(C,Ye),Be.reversedDepthBuffer&&f&&Ae.buffers.depth.setReversed(!0),At=new kg(C),Re=new ox,Ze=new xx(C,Ye,Ae,Re,Be,De,At),$t=new Lg(v),kt=new Fg(v),A=new qp(C),xe=new Rg(C,A),x=new zg(C,A,At,xe),k=new Gg(C,x,A,At),ce=new Hg(C,Be,Ze),de=new Dg(Re),K=new ix(v,$t,kt,Ye,Be,xe,de),te=new wx(v,Re),Y=new sx,Ie=new hx(Ye),Pe=new Ag(v,$t,kt,Ae,k,h,l),Ce=new mx(v,k,Be),$e=new Tx(C,At,Be,Ae),Me=new Cg(C,Ye,At),ze=new Bg(C,Ye,At),At.programs=K.programs,v.capabilities=Be,v.extensions=Ye,v.properties=Re,v.renderLists=Y,v.shadowMap=Ce,v.state=Ae,v.info=At}U();const le=new Ex(v,C);this.xr=le,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const E=Ye.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ye.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(q,se,!1))},this.getSize=function(E){return E.set(q,se)},this.setSize=function(E,O,H=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=E,se=O,t.width=Math.floor(E*W),t.height=Math.floor(O*W),H===!0&&(t.style.width=E+"px",t.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(q*W,se*W).floor()},this.setDrawingBufferSize=function(E,O,H){q=E,se=O,W=H,t.width=Math.floor(E*H),t.height=Math.floor(O*H),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(me)},this.setViewport=function(E,O,H,V){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,O,H,V),Ae.viewport(L.copy(me).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(Xe)},this.setScissor=function(E,O,H,V){E.isVector4?Xe.set(E.x,E.y,E.z,E.w):Xe.set(E,O,H,V),Ae.scissor(z.copy(Xe).multiplyScalar(W).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(E){Ae.setScissorTest(ht=E)},this.setOpaqueSort=function(E){F=E},this.setTransparentSort=function(E){oe=E},this.getClearColor=function(E){return E.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,H=!0){let V=0;if(E){let B=!1;if(I!==null){const ae=I.texture.format;B=ae===Yc||ae===qc||ae===Xc}if(B){const ae=I.texture.type,ve=ae===ci||ae===po||ae===Er||ae===br||ae===Vc||ae===Wc,we=Pe.getClearColor(),Se=Pe.getClearAlpha(),Oe=we.r,ke=we.g,Ne=we.b;ve?(_[0]=Oe,_[1]=ke,_[2]=Ne,_[3]=Se,C.clearBufferuiv(C.COLOR,0,_)):(g[0]=Oe,g[1]=ke,g[2]=Ne,g[3]=Se,C.clearBufferiv(C.COLOR,0,g))}else V|=C.COLOR_BUFFER_BIT}O&&(V|=C.DEPTH_BUFFER_BIT),H&&(V|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Pe.dispose(),Y.dispose(),Ie.dispose(),Re.dispose(),$t.dispose(),kt.dispose(),k.dispose(),xe.dispose(),$e.dispose(),K.dispose(),le.dispose(),le.removeEventListener("sessionstart",ei),le.removeEventListener("sessionend",Ll),ji.stop()};function pe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=At.autoReset,O=Ce.enabled,H=Ce.autoUpdate,V=Ce.needsUpdate,B=Ce.type;U(),At.autoReset=E,Ce.enabled=O,Ce.autoUpdate=H,Ce.needsUpdate=V,Ce.type=B}function re(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Q(E){const O=E.target;O.removeEventListener("dispose",Q),Te(O)}function Te(E){qe(E),Re.remove(E)}function qe(E){const O=Re.get(E).programs;O!==void 0&&(O.forEach(function(H){K.releaseProgram(H)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,H,V,B,ae){O===null&&(O=Ue);const ve=B.isMesh&&B.matrixWorld.determinant()<0,we=Zh(E,O,H,V,B);Ae.setMaterial(V,ve);let Se=H.index,Oe=1;if(V.wireframe===!0){if(Se=x.getWireframeAttribute(H),Se===void 0)return;Oe=2}const ke=H.drawRange,Ne=H.attributes.position;let it=ke.start*Oe,gt=(ke.start+ke.count)*Oe;ae!==null&&(it=Math.max(it,ae.start*Oe),gt=Math.min(gt,(ae.start+ae.count)*Oe)),Se!==null?(it=Math.max(it,0),gt=Math.min(gt,Se.count)):Ne!=null&&(it=Math.max(it,0),gt=Math.min(gt,Ne.count));const Ft=gt-it;if(Ft<0||Ft===1/0)return;xe.setup(B,V,we,H,Se);let Et,vt=Me;if(Se!==null&&(Et=A.get(Se),vt=ze,vt.setIndex(Et)),B.isMesh)V.wireframe===!0?(Ae.setLineWidth(V.wireframeLinewidth*sn()),vt.setMode(C.LINES)):vt.setMode(C.TRIANGLES);else if(B.isLine){let Fe=V.linewidth;Fe===void 0&&(Fe=1),Ae.setLineWidth(Fe*sn()),B.isLineSegments?vt.setMode(C.LINES):B.isLineLoop?vt.setMode(C.LINE_LOOP):vt.setMode(C.LINE_STRIP)}else B.isPoints?vt.setMode(C.POINTS):B.isSprite&&vt.setMode(C.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))vt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Fe=B._multiDrawStarts,Dt=B._multiDrawCounts,lt=B._multiDrawCount,En=Se?A.get(Se).bytesPerElement:1,vo=Re.get(V).currentProgram.getUniforms();for(let bn=0;bn<lt;bn++)vo.setValue(C,"_gl_DrawID",bn),vt.render(Fe[bn]/En,Dt[bn])}else if(B.isInstancedMesh)vt.renderInstances(it,Ft,B.count);else if(H.isInstancedBufferGeometry){const Fe=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Dt=Math.min(H.instanceCount,Fe);vt.renderInstances(it,Ft,Dt)}else vt.render(it,Ft)};function yt(E,O,H){E.transparent===!0&&E.side===ln&&E.forceSinglePass===!1?(E.side=Sn,E.needsUpdate=!0,kr(E,O,H),E.side=Wi,E.needsUpdate=!0,kr(E,O,H),E.side=ln):kr(E,O,H)}this.compile=function(E,O,H=null){H===null&&(H=E),p=Ie.get(H),p.init(O),b.push(p),H.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),E!==H&&E.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const V=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ae=B.material;if(ae)if(Array.isArray(ae))for(let ve=0;ve<ae.length;ve++){const we=ae[ve];yt(we,H,B),V.add(we)}else yt(ae,H,B),V.add(ae)}),p=b.pop(),V},this.compileAsync=function(E,O,H=null){const V=this.compile(E,O,H);return new Promise(B=>{function ae(){if(V.forEach(function(ve){Re.get(ve).currentProgram.isReady()&&V.delete(ve)}),V.size===0){B(E);return}setTimeout(ae,10)}Ye.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let pt=null;function hi(E){pt&&pt(E)}function ei(){ji.stop()}function Ll(){ji.start()}const ji=new $d;ji.setAnimationLoop(hi),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(E){pt=E,le.setAnimationLoop(E),E===null?ji.stop():ji.start()},le.addEventListener("sessionstart",ei),le.addEventListener("sessionend",Ll),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(O),O=le.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,O,I),p=Ie.get(E,b.length),p.init(O),b.push(p),ie.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),wt.setFromProjectionMatrix(ie,oi,O.reversedDepth),J=this.localClippingEnabled,ft=de.init(this.clippingPlanes,J),m=Y.get(E,y.length),m.init(),y.push(m),le.enabled===!0&&le.isPresenting===!0){const ae=v.xr.getDepthSensingMesh();ae!==null&&js(ae,O,-1/0,v.sortObjects)}js(E,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(F,oe),at=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,at&&Pe.addToRenderList(m,E),this.info.render.frame++,ft===!0&&de.beginShadows();const H=p.state.shadowsArray;Ce.render(H,E,O),ft===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){const ae=O.cameras;if(B.length>0)for(let ve=0,we=ae.length;ve<we;ve++){const Se=ae[ve];Ul(V,B,E,Se)}at&&Pe.render(E);for(let ve=0,we=ae.length;ve<we;ve++){const Se=ae[ve];Il(m,E,Se,Se.viewport)}}else B.length>0&&Ul(V,B,E,O),at&&Pe.render(E),Il(m,E,O);I!==null&&T===0&&(Ze.updateMultisampleRenderTarget(I),Ze.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(v,E,O),xe.resetDefaultState(),S=-1,M=null,b.pop(),b.length>0?(p=b[b.length-1],ft===!0&&de.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function js(E,O,H,V){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||wt.intersectsSprite(E)){V&&Ve.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ie);const ve=k.update(E),we=E.material;we.visible&&m.push(E,ve,we,H,Ve.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||wt.intersectsObject(E))){const ve=k.update(E),we=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ve.copy(E.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ve.copy(ve.boundingSphere.center)),Ve.applyMatrix4(E.matrixWorld).applyMatrix4(ie)),Array.isArray(we)){const Se=ve.groups;for(let Oe=0,ke=Se.length;Oe<ke;Oe++){const Ne=Se[Oe],it=we[Ne.materialIndex];it&&it.visible&&m.push(E,ve,it,H,Ve.z,Ne)}}else we.visible&&m.push(E,ve,we,H,Ve.z,null)}}const ae=E.children;for(let ve=0,we=ae.length;ve<we;ve++)js(ae[ve],O,H,V)}function Il(E,O,H,V){const B=E.opaque,ae=E.transmissive,ve=E.transparent;p.setupLightsView(H),ft===!0&&de.setGlobalState(v.clippingPlanes,H),V&&Ae.viewport(L.copy(V)),B.length>0&&Br(B,O,H),ae.length>0&&Br(ae,O,H),ve.length>0&&Br(ve,O,H),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Ul(E,O,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new mo(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?Nr:ci,minFilter:fo,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));const ae=p.state.transmissionRenderTarget[V.id],ve=V.viewport||L;ae.setSize(ve.z*v.transmissionResolutionScale,ve.w*v.transmissionResolutionScale);const we=v.getRenderTarget(),Se=v.getActiveCubeFace(),Oe=v.getActiveMipmapLevel();v.setRenderTarget(ae),v.getClearColor(X),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),at&&Pe.render(H);const ke=v.toneMapping;v.toneMapping=ki;const Ne=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),ft===!0&&de.setGlobalState(v.clippingPlanes,V),Br(E,H,V),Ze.updateMultisampleRenderTarget(ae),Ze.updateRenderTargetMipmap(ae),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let gt=0,Ft=O.length;gt<Ft;gt++){const Et=O[gt],vt=Et.object,Fe=Et.geometry,Dt=Et.material,lt=Et.group;if(Dt.side===ln&&vt.layers.test(V.layers)){const En=Dt.side;Dt.side=Sn,Dt.needsUpdate=!0,Nl(vt,H,V,Fe,Dt,lt),Dt.side=En,Dt.needsUpdate=!0,it=!0}}it===!0&&(Ze.updateMultisampleRenderTarget(ae),Ze.updateRenderTargetMipmap(ae))}v.setRenderTarget(we,Se,Oe),v.setClearColor(X,Z),Ne!==void 0&&(V.viewport=Ne),v.toneMapping=ke}function Br(E,O,H){const V=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ae=E.length;B<ae;B++){const ve=E[B],we=ve.object,Se=ve.geometry,Oe=ve.group;let ke=ve.material;ke.allowOverride===!0&&V!==null&&(ke=V),we.layers.test(H.layers)&&Nl(we,O,H,Se,ke,Oe)}}function Nl(E,O,H,V,B,ae){E.onBeforeRender(v,O,H,V,B,ae),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(v,O,H,V,E,ae),B.transparent===!0&&B.side===ln&&B.forceSinglePass===!1?(B.side=Sn,B.needsUpdate=!0,v.renderBufferDirect(H,O,V,B,E,ae),B.side=Wi,B.needsUpdate=!0,v.renderBufferDirect(H,O,V,B,E,ae),B.side=ln):v.renderBufferDirect(H,O,V,B,E,ae),E.onAfterRender(v,O,H,V,B,ae)}function kr(E,O,H){O.isScene!==!0&&(O=Ue);const V=Re.get(E),B=p.state.lights,ae=p.state.shadowsArray,ve=B.state.version,we=K.getParameters(E,B.state,ae,O,H),Se=K.getProgramCacheKey(we);let Oe=V.programs;V.environment=E.isMeshStandardMaterial?O.environment:null,V.fog=O.fog,V.envMap=(E.isMeshStandardMaterial?kt:$t).get(E.envMap||V.environment),V.envMapRotation=V.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Oe===void 0&&(E.addEventListener("dispose",Q),Oe=new Map,V.programs=Oe);let ke=Oe.get(Se);if(ke!==void 0){if(V.currentProgram===ke&&V.lightsStateVersion===ve)return Ol(E,we),ke}else we.uniforms=K.getUniforms(E),E.onBeforeCompile(we,v),ke=K.acquireProgram(we,Se),Oe.set(Se,ke),V.uniforms=we.uniforms;const Ne=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ne.clippingPlanes=de.uniform),Ol(E,we),V.needsLights=Jh(E),V.lightsStateVersion=ve,V.needsLights&&(Ne.ambientLightColor.value=B.state.ambient,Ne.lightProbe.value=B.state.probe,Ne.directionalLights.value=B.state.directional,Ne.directionalLightShadows.value=B.state.directionalShadow,Ne.spotLights.value=B.state.spot,Ne.spotLightShadows.value=B.state.spotShadow,Ne.rectAreaLights.value=B.state.rectArea,Ne.ltc_1.value=B.state.rectAreaLTC1,Ne.ltc_2.value=B.state.rectAreaLTC2,Ne.pointLights.value=B.state.point,Ne.pointLightShadows.value=B.state.pointShadow,Ne.hemisphereLights.value=B.state.hemi,Ne.directionalShadowMap.value=B.state.directionalShadowMap,Ne.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ne.spotShadowMap.value=B.state.spotShadowMap,Ne.spotLightMatrix.value=B.state.spotLightMatrix,Ne.spotLightMap.value=B.state.spotLightMap,Ne.pointShadowMap.value=B.state.pointShadowMap,Ne.pointShadowMatrix.value=B.state.pointShadowMatrix),V.currentProgram=ke,V.uniformsList=null,ke}function Fl(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=_s.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Ol(E,O){const H=Re.get(E);H.outputColorSpace=O.outputColorSpace,H.batching=O.batching,H.batchingColor=O.batchingColor,H.instancing=O.instancing,H.instancingColor=O.instancingColor,H.instancingMorph=O.instancingMorph,H.skinning=O.skinning,H.morphTargets=O.morphTargets,H.morphNormals=O.morphNormals,H.morphColors=O.morphColors,H.morphTargetsCount=O.morphTargetsCount,H.numClippingPlanes=O.numClippingPlanes,H.numIntersection=O.numClipIntersection,H.vertexAlphas=O.vertexAlphas,H.vertexTangents=O.vertexTangents,H.toneMapping=O.toneMapping}function Zh(E,O,H,V,B){O.isScene!==!0&&(O=Ue),Ze.resetTextureUnits();const ae=O.fog,ve=V.isMeshStandardMaterial?O.environment:null,we=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Yo,Se=(V.isMeshStandardMaterial?kt:$t).get(V.envMap||ve),Oe=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,ke=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ne=!!H.morphAttributes.position,it=!!H.morphAttributes.normal,gt=!!H.morphAttributes.color;let Ft=ki;V.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ft=v.toneMapping);const Et=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,vt=Et!==void 0?Et.length:0,Fe=Re.get(V),Dt=p.state.lights;if(ft===!0&&(J===!0||E!==M)){const un=E===M&&V.id===S;de.setState(V,E,un)}let lt=!1;V.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Dt.state.version||Fe.outputColorSpace!==we||B.isBatchedMesh&&Fe.batching===!1||!B.isBatchedMesh&&Fe.batching===!0||B.isBatchedMesh&&Fe.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Fe.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Fe.instancing===!1||!B.isInstancedMesh&&Fe.instancing===!0||B.isSkinnedMesh&&Fe.skinning===!1||!B.isSkinnedMesh&&Fe.skinning===!0||B.isInstancedMesh&&Fe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Fe.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Fe.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Fe.instancingMorph===!1&&B.morphTexture!==null||Fe.envMap!==Se||V.fog===!0&&Fe.fog!==ae||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==de.numPlanes||Fe.numIntersection!==de.numIntersection)||Fe.vertexAlphas!==Oe||Fe.vertexTangents!==ke||Fe.morphTargets!==Ne||Fe.morphNormals!==it||Fe.morphColors!==gt||Fe.toneMapping!==Ft||Fe.morphTargetsCount!==vt)&&(lt=!0):(lt=!0,Fe.__version=V.version);let En=Fe.currentProgram;lt===!0&&(En=kr(V,O,B));let vo=!1,bn=!1,rr=!1;const Lt=En.getUniforms(),Dn=Fe.uniforms;if(Ae.useProgram(En.program)&&(vo=!0,bn=!0,rr=!0),V.id!==S&&(S=V.id,bn=!0),vo||M!==E){Ae.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Lt.setValue(C,"projectionMatrix",E.projectionMatrix),Lt.setValue(C,"viewMatrix",E.matrixWorldInverse);const xn=Lt.map.cameraPosition;xn!==void 0&&xn.setValue(C,be.setFromMatrixPosition(E.matrixWorld)),Be.logarithmicDepthBuffer&&Lt.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Lt.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,bn=!0,rr=!0)}if(B.isSkinnedMesh){Lt.setOptional(C,B,"bindMatrix"),Lt.setOptional(C,B,"bindMatrixInverse");const un=B.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Lt.setValue(C,"boneTexture",un.boneTexture,Ze))}B.isBatchedMesh&&(Lt.setOptional(C,B,"batchingTexture"),Lt.setValue(C,"batchingTexture",B._matricesTexture,Ze),Lt.setOptional(C,B,"batchingIdTexture"),Lt.setValue(C,"batchingIdTexture",B._indirectTexture,Ze),Lt.setOptional(C,B,"batchingColorTexture"),B._colorsTexture!==null&&Lt.setValue(C,"batchingColorTexture",B._colorsTexture,Ze));const Ln=H.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&ce.update(B,H,En),(bn||Fe.receiveShadow!==B.receiveShadow)&&(Fe.receiveShadow=B.receiveShadow,Lt.setValue(C,"receiveShadow",B.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Dn.envMap.value=Se,Dn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&O.environment!==null&&(Dn.envMapIntensity.value=O.environmentIntensity),bn&&(Lt.setValue(C,"toneMappingExposure",v.toneMappingExposure),Fe.needsLights&&jh(Dn,rr),ae&&V.fog===!0&&te.refreshFogUniforms(Dn,ae),te.refreshMaterialUniforms(Dn,V,W,se,p.state.transmissionRenderTarget[E.id]),_s.upload(C,Fl(Fe),Dn,Ze)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(_s.upload(C,Fl(Fe),Dn,Ze),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Lt.setValue(C,"center",B.center),Lt.setValue(C,"modelViewMatrix",B.modelViewMatrix),Lt.setValue(C,"normalMatrix",B.normalMatrix),Lt.setValue(C,"modelMatrix",B.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const un=V.uniformsGroups;for(let xn=0,Js=un.length;xn<Js;xn++){const Ji=un[xn];$e.update(Ji,En),$e.bind(Ji,En)}}return En}function jh(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Jh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,O,H){const V=Re.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Re.get(E.texture).__webglTexture=O,Re.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){const H=Re.get(E);H.__webglFramebuffer=O,H.__useDefaultFramebuffer=O===void 0};const Qh=C.createFramebuffer();this.setRenderTarget=function(E,O=0,H=0){I=E,w=O,T=H;let V=!0,B=null,ae=!1,ve=!1;if(E){const Se=Re.get(E);if(Se.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(C.FRAMEBUFFER,null),V=!1;else if(Se.__webglFramebuffer===void 0)Ze.setupRenderTarget(E);else if(Se.__hasExternalTextures)Ze.rebindTextures(E,Re.get(E.texture).__webglTexture,Re.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ne=E.depthTexture;if(Se.__boundDepthTexture!==Ne){if(Ne!==null&&Re.has(Ne)&&(E.width!==Ne.image.width||E.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(E)}}const Oe=E.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(ve=!0);const ke=Re.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ke[O])?B=ke[O][H]:B=ke[O],ae=!0):E.samples>0&&Ze.useMultisampledRTT(E)===!1?B=Re.get(E).__webglMultisampledFramebuffer:Array.isArray(ke)?B=ke[H]:B=ke,L.copy(E.viewport),z.copy(E.scissor),G=E.scissorTest}else L.copy(me).multiplyScalar(W).floor(),z.copy(Xe).multiplyScalar(W).floor(),G=ht;if(H!==0&&(B=Qh),Ae.bindFramebuffer(C.FRAMEBUFFER,B)&&V&&Ae.drawBuffers(E,B),Ae.viewport(L),Ae.scissor(z),Ae.setScissorTest(G),ae){const Se=Re.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+O,Se.__webglTexture,H)}else if(ve){const Se=O;for(let Oe=0;Oe<E.textures.length;Oe++){const ke=Re.get(E.textures[Oe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Oe,ke.__webglTexture,H,Se)}}else if(E!==null&&H!==0){const Se=Re.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Se.__webglTexture,H)}S=-1},this.readRenderTargetPixels=function(E,O,H,V,B,ae,ve,we=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se){Ae.bindFramebuffer(C.FRAMEBUFFER,Se);try{const Oe=E.textures[we],ke=Oe.format,Ne=Oe.type;if(!Be.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-V&&H>=0&&H<=E.height-B&&(E.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+we),C.readPixels(O,H,V,B,De.convert(ke),De.convert(Ne),ae))}finally{const Oe=I!==null?Re.get(I).__webglFramebuffer:null;Ae.bindFramebuffer(C.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(E,O,H,V,B,ae,ve,we=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se)if(O>=0&&O<=E.width-V&&H>=0&&H<=E.height-B){Ae.bindFramebuffer(C.FRAMEBUFFER,Se);const Oe=E.textures[we],ke=Oe.format,Ne=Oe.type;if(!Be.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,it),C.bufferData(C.PIXEL_PACK_BUFFER,ae.byteLength,C.STREAM_READ),E.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+we),C.readPixels(O,H,V,B,De.convert(ke),De.convert(Ne),0);const gt=I!==null?Re.get(I).__webglFramebuffer:null;Ae.bindFramebuffer(C.FRAMEBUFFER,gt);const Ft=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await sp(C,Ft,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,it),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ae),C.deleteBuffer(it),C.deleteSync(Ft),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,H=0){const V=Math.pow(2,-H),B=Math.floor(E.image.width*V),ae=Math.floor(E.image.height*V),ve=O!==null?O.x:0,we=O!==null?O.y:0;Ze.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,H,0,0,ve,we,B,ae),Ae.unbindTexture()};const ef=C.createFramebuffer(),tf=C.createFramebuffer();this.copyTextureToTexture=function(E,O,H=null,V=null,B=0,ae=null){ae===null&&(B!==0?(Rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=B,B=0):ae=0);let ve,we,Se,Oe,ke,Ne,it,gt,Ft;const Et=E.isCompressedTexture?E.mipmaps[ae]:E.image;if(H!==null)ve=H.max.x-H.min.x,we=H.max.y-H.min.y,Se=H.isBox3?H.max.z-H.min.z:1,Oe=H.min.x,ke=H.min.y,Ne=H.isBox3?H.min.z:0;else{const Ln=Math.pow(2,-B);ve=Math.floor(Et.width*Ln),we=Math.floor(Et.height*Ln),E.isDataArrayTexture?Se=Et.depth:E.isData3DTexture?Se=Math.floor(Et.depth*Ln):Se=1,Oe=0,ke=0,Ne=0}V!==null?(it=V.x,gt=V.y,Ft=V.z):(it=0,gt=0,Ft=0);const vt=De.convert(O.format),Fe=De.convert(O.type);let Dt;O.isData3DTexture?(Ze.setTexture3D(O,0),Dt=C.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ze.setTexture2DArray(O,0),Dt=C.TEXTURE_2D_ARRAY):(Ze.setTexture2D(O,0),Dt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,O.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,O.unpackAlignment);const lt=C.getParameter(C.UNPACK_ROW_LENGTH),En=C.getParameter(C.UNPACK_IMAGE_HEIGHT),vo=C.getParameter(C.UNPACK_SKIP_PIXELS),bn=C.getParameter(C.UNPACK_SKIP_ROWS),rr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Et.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Et.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Oe),C.pixelStorei(C.UNPACK_SKIP_ROWS,ke),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ne);const Lt=E.isDataArrayTexture||E.isData3DTexture,Dn=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const Ln=Re.get(E),un=Re.get(O),xn=Re.get(Ln.__renderTarget),Js=Re.get(un.__renderTarget);Ae.bindFramebuffer(C.READ_FRAMEBUFFER,xn.__webglFramebuffer),Ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,Js.__webglFramebuffer);for(let Ji=0;Ji<Se;Ji++)Lt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Re.get(E).__webglTexture,B,Ne+Ji),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Re.get(O).__webglTexture,ae,Ft+Ji)),C.blitFramebuffer(Oe,ke,ve,we,it,gt,ve,we,C.DEPTH_BUFFER_BIT,C.NEAREST);Ae.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||Re.has(E)){const Ln=Re.get(E),un=Re.get(O);Ae.bindFramebuffer(C.READ_FRAMEBUFFER,ef),Ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,tf);for(let xn=0;xn<Se;xn++)Lt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ln.__webglTexture,B,Ne+xn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ln.__webglTexture,B),Dn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,un.__webglTexture,ae,Ft+xn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,un.__webglTexture,ae),B!==0?C.blitFramebuffer(Oe,ke,ve,we,it,gt,ve,we,C.COLOR_BUFFER_BIT,C.NEAREST):Dn?C.copyTexSubImage3D(Dt,ae,it,gt,Ft+xn,Oe,ke,ve,we):C.copyTexSubImage2D(Dt,ae,it,gt,Oe,ke,ve,we);Ae.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Dn?E.isDataTexture||E.isData3DTexture?C.texSubImage3D(Dt,ae,it,gt,Ft,ve,we,Se,vt,Fe,Et.data):O.isCompressedArrayTexture?C.compressedTexSubImage3D(Dt,ae,it,gt,Ft,ve,we,Se,vt,Et.data):C.texSubImage3D(Dt,ae,it,gt,Ft,ve,we,Se,vt,Fe,Et):E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ae,it,gt,ve,we,vt,Fe,Et.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ae,it,gt,Et.width,Et.height,vt,Et.data):C.texSubImage2D(C.TEXTURE_2D,ae,it,gt,ve,we,vt,Fe,Et);C.pixelStorei(C.UNPACK_ROW_LENGTH,lt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,En),C.pixelStorei(C.UNPACK_SKIP_PIXELS,vo),C.pixelStorei(C.UNPACK_SKIP_ROWS,bn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,rr),ae===0&&O.generateMipmaps&&C.generateMipmap(Dt),Ae.unbindTexture()},this.initRenderTarget=function(E){Re.get(E).__webglFramebuffer===void 0&&Ze.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ze.setTextureCube(E,0):E.isData3DTexture?Ze.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ze.setTexture2DArray(E,0):Ze.setTexture2D(E,0),Ae.unbindTexture()},this.resetState=function(){w=0,T=0,I=null,Ae.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}function Rx(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),o=new Set(Object.keys(n[0].morphAttributes)),r={},s={},a=n[0].morphTargetsRelative,l=new tn;let c=0;for(let u=0;u<n.length;++u){const d=n[u];let f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in d.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(d.attributes[h]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in d.morphAttributes){if(!o.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;s[h]===void 0&&(s[h]=[]),s[h].push(d.morphAttributes[h])}if(e){let h;if(t)h=d.index.count;else if(d.attributes.position!==void 0)h=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(t){let u=0;const d=[];for(let f=0;f<n.length;++f){const h=n[f].index;for(let _=0;_<h.count;++_)d.push(h.getX(_)+u);u+=n[f].attributes.position.count}l.setIndex(d)}for(const u in r){const d=Gu(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in s){const d=s[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){const h=[];for(let g=0;g<s[u].length;++g)h.push(s[u][g][f]);const _=Gu(h);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}return l}function Gu(n){let e,t,i,o=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=u.gpuType),o!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const s=new e(r),a=new Zn(s,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let f=0,h=u.count;f<h;f++)for(let _=0;_<t;_++){const g=u.getComponent(f,_);a.setComponent(f+d,_,g)}}else s.set(u.array,l);l+=u.count*t}return o!==void 0&&(a.gpuType=o),a}const dr=new D;function Un(n,e,t,i,o,r){const s=2*Math.PI*o/4,a=Math.max(r-2*o,0),l=Math.PI/4;dr.copy(e),dr[i]=0,dr.normalize();const c=.5*s/(s+a),u=1-dr.angleTo(n)/l;return Math.sign(dr[t])===1?u*c:a/(s+a)+c+c*(1-u)}class yn extends rt{constructor(e=1,t=1,i=1,o=2,r=.1){const s=o*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:o,radius:r},s===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new D,c=new D,u=new D(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,_=d.length/6,g=new D,m=.5/s;for(let p=0,y=0;p<d.length;p+=3,y+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=u.x*Math.sign(l.x)+c.x*r,d[p+1]=u.y*Math.sign(l.y)+c.y*r,d[p+2]=u.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/_)){case 0:g.set(1,0,0),h[y+0]=Un(g,c,"z","y",r,i),h[y+1]=1-Un(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),h[y+0]=1-Un(g,c,"z","y",r,i),h[y+1]=1-Un(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),h[y+0]=1-Un(g,c,"x","z",r,e),h[y+1]=Un(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),h[y+0]=1-Un(g,c,"x","z",r,e),h[y+1]=1-Un(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),h[y+0]=1-Un(g,c,"x","y",r,e),h[y+1]=1-Un(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),h[y+0]=Un(g,c,"x","y",r,e),h[y+1]=1-Un(g,c,"y","x",r,t);break}}static fromJSON(e){return new yn(e.width,e.height,e.depth,e.segments,e.radius)}}const Pa=new Map;function N(n){const e=n.join("-");return Pa.has(e)||Pa.set(e,new Le({color:n[0],metalness:n[1],roughness:n[2]})),Pa.get(e)}const dt=[2436149,.92,.3],ct=[1316893,.88,.34],We=[8226189,.85,.28],$n=[9067051,.12,.62],Hi=[5978652,.1,.68],rn=[2764339,.18,.72],Rt=[13211183,.95,.26],ri=[12597803,.4,.5],Vu=[7328767,.6,.15],Da=[15782579,.05,.85],La=new Map;function gn(n){return La.has(n)||La.set(n,new Ut({color:n})),La.get(n)}function j(n,e,t,i){const o=new ee(new rt(...e),t);return o.position.set(...i),n.add(o),o}function _e(n,e,t,i,o,r,s="z"){const a=new ee(new bt(e,t,i,12),o);return s==="z"?a.rotation.x=Math.PI/2:s==="x"&&(a.rotation.z=Math.PI/2),a.position.set(...r),n.add(a),a}function tr(n,e,t,i,o=1){const r=new ee(new Xt(e,10,8),t);return r.position.set(...i),r.scale.z=o,n.add(r),r}function jn(n,e,t){const i=new ee(new Xt(.008,6,5),gn(e));return i.position.set(...t),n.add(i),i}function bi(n,e,t){n.userData[e]=t,n.userData[`${e}Home`]=t.position.clone()}function go(n,e){const t=new ee(new Xt(.085,8,6),new Ut({color:16765803,transparent:!0,opacity:.95}));t.position.set(0,0,e),t.scale.set(1,1,1.9),t.visible=!1,n.add(t),n.userData.flash=t}function _o(n,e,t,i){const o=new ee(new rt(.02,.02,.02),gn(16769658));o.position.set(e,t,i),o.visible=!1,n.add(o),n.userData.eject=o}function Cx(n,e,t,i=8191851){const o=j(n,[.014,.024,.018],N(ct),[0,.085,e]);jn(o,i,[0,.013,0]),j(n,[.055,.018,.02],N(ct),[0,.082,t]),jn(n,16733525,[.014,.095,t+.006]),jn(n,16733525,[-.014,.095,t+.006])}function Vs(n,e,t=0,i=.03){const o=j(n,[.05,.19,.075],e,[t,-.115,i]);o.rotation.x=.22,j(n,[.052,.1,.02],N(Rt),[t,-.075,i+.038]).rotation.x=.22,j(n,[.052,.06,.015],N(Rt),[t,-.175,i-.03]).rotation.x=.22,j(n,[.038,.02,.09],N(ct),[t,-.215,i+.005]);for(const r of[-.05,-.02,.01,.04])j(n,[.056,.012,.01],N(ct),[t,-.13+r*.6,i+.005+r*.35]).rotation.x=.22;return j(n,[.014,.045,.016],N(We),[t,-.045,i-.055]),j(n,[.02,.065,.008],N(We),[t,-.05,i-.085]),j(n,[.02,.026,.03],N(We),[t,-.012,i-.075]),o}function Px(){const n=new he,e=new he;j(e,[.042,.055,.3],N(rn),[0,-.01,-.02]),j(e,[.036,.02,.34],N(ct),[0,.042,-.03]),Vs(n,N(rn)),_o(e,.03,.055,.05);const t=new he;j(t,[.05,.055,.36],N(dt),[0,.068,-.04]),_e(t,.016,.016,.05,N(ct),[0,.062,-.24]);const i=_e(t,.011,.011,.04,gn(657930),[0,.062,-.252]);i.rotation.x=0;for(let r=0;r<5;r+=1)j(t,[.056,.04,.006],N(ct),[0,.068,.1+r*.016]);Cx(t,-.2,.09),bi(e,"slide",t);const o=new he;j(o,[.034,.16,.06],N(We),[0,-.12,.045]),j(o,[.04,.016,.07],N(Rt),[0,-.205,.05]);for(const r of[.02,-.01,-.04])j(o,[.038,.012,.02],gn(2236962),[0,r,.045]);return bi(n,"magazine",o),n.add(e),go(n,-.29),n}function Dx(){const n=new he,e=new he;j(e,[.04,.055,.16],N(dt),[0,.05,-.02]),j(e,[.03,.03,.14],N(We),[0,.09,-.01]),_e(e,.018,.018,.34,N(We),[0,.075,-.26]),_e(e,.02,.02,.3,N(dt),[0,.098,-.24]),j(e,[.012,.026,.016],N(ct),[0,.128,-.4]),jn(e,16733525,[0,.143,-.4]),j(e,[.045,.014,.03],N(Rt),[0,.02,-.24]),_e(e,.008,.008,.12,N(We),[0,.028,-.22]),j(e,[.014,.05,.014],N(We),[0,0,0]),_o(e,.028,.06,.03);const t=new he,i=_e(t,.05,.05,.1,N(ct),[0,.05,-.12],"y");i.rotation.z=Math.PI/2;for(let r=0;r<6;r+=1){const s=r/6*Math.PI*2,a=_e(t,.016,.016,.104,gn(526344),[0,.05+Math.cos(s)*.03,-.12+Math.sin(s)*.03],"y");a.rotation.z=Math.PI/2;const l=j(t,[.104,.008,.012],N(Rt),[.052,.05+Math.cos(s+.5)*.03,-.12+Math.sin(s+.5)*.03]);l.rotation.x=-s}t.userData.spin=i,n.add(t),n.userData.drum=t;const o=j(e,[.012,.05,.02],N(We),[0,.105,.04]);return o.rotation.x=-.3,Vs(n,N(Hi),0,.05),n.add(e),go(n,-.46),n}function Wu(n=!1){const e=new he,t=n?-1:1;j(e,[.038,.05,.26],N(rn),[0,-.01,-.02]);const i=new he;j(i,[.046,.048,.3],N(dt),[0,.055,-.04]),_e(i,.014,.014,.05,N(ct),[0,.05,-.2]);for(let r=0;r<4;r+=1)j(i,[.052,.034,.005],N(ct),[0,.055,.08+r*.014]);j(i,[.012,.02,.014],N(ct),[0,.082,-.17]),jn(i,8191851,[0,.095,-.17]),j(i,[.05,.014,.016],N(ct),[0,.078,.08]),jn(i,16733525,[t*.012,.088,.086]),bi(e,"slide",i),Vs(e,N(rn)),_o(e,t*.026,.045,.04);const o=new he;return j(o,[.03,.13,.05],N(We),[0,-.1,.04]),j(o,[.036,.014,.06],N(Rt),[0,-.17,.042]),bi(e,"magazine",o),go(e,-.24),e}function Lx(){const n=new he,e=Wu(!1);e.position.set(.06,0,0);const t=Wu(!0);return t.position.set(-.06,-.01,-.02),t.rotation.y=.12,n.add(e,t),n.userData.slide=e.userData.slide,n.userData.slideHome=e.userData.slideHome.clone(),n.userData.magazine=t.userData.magazine,n.userData.magazineHome=t.userData.magazineHome.clone(),n.userData.eject=t.userData.eject,n.userData.flash=t.userData.flash,n}function Ix(){const n=new he,e=new he;j(e,[.05,.075,.42],N(dt),[0,.02,-.08]),j(e,[.054,.02,.2],N(ct),[0,.07,-.04]);for(const h of[-.028,.028])for(const _ of[-.22,-.08,.06])tr(e,.006,N(We),[h,.02,_]);const t=j(e,[.056,.012,.06],N(We),[0,.045,.04]);t.rotation.z=.15,j(e,[.012,.03,.03],N(We),[.028,.045,-.12]),bi(e,"bolt",(()=>{const h=new he;return j(h,[.058,.018,.1],N(We),[0,.075,-.02]),j(h,[.06,.012,.03],N(ct),[0,.075,.045]),h})()),n.add(e);const i=new he;j(i,[.045,.09,.3],N(Hi),[0,-.005,.32]),j(i,[.05,.1,.03],N(Rt),[0,-.005,.48]),j(i,[.048,.05,.1],N(Hi),[0,.035,.17]),n.add(i);const o=new he;j(o,[.05,.05,.2],N($n),[0,-.005,-.36]),j(o,[.052,.02,.2],N($n),[0,.045,-.36]),_e(o,.014,.014,.22,N(dt),[0,.075,-.36]),n.add(o),_e(n,.013,.013,.3,N(ct),[0,.05,-.62]);for(let h=0;h<4;h+=1)_e(n,.0135,.0135,.28,N(We),[.009*Math.cos(h*1.57),.05+.006*Math.sin(h*1.57),-.61]);const r=_e(n,.02,.016,.06,N(dt),[0,.05,-.78]);r.rotation.y=.12,j(n,[.05,.02,.012],N(dt),[0,.062,-.74]);const s=new he;j(s,[.014,.045,.012],N(dt),[0,.1,-.72]),j(s,[.045,.01,.012],N(dt),[0,.115,-.72]),jn(s,16733525,[0,.126,-.716]),j(s,[.014,.03,.012],N(dt),[0,.095,-.72]),n.add(s);const a=j(n,[.036,.014,.03],N(ct),[0,.09,.02]);a.rotation.z=.05;const l=new he,c=j(l,[.042,.09,.075],N(Rt),[0,-.08,-.1]);c.rotation.x=.12;const u=j(l,[.042,.09,.07],N(Rt),[0,-.155,-.125]);u.rotation.x=.34;const d=j(l,[.042,.07,.062],N(Rt),[0,-.215,-.165]);d.rotation.x=.58;for(let h=0;h<4;h+=1){const _=j(l,[.046,.012,.01],N(ct),[0,-.05-h*.045,-.095-h*.022]);_.rotation.x=.2+h*.12}j(l,[.048,.014,.07],N(We),[0,-.25,-.185]).rotation.x=.6,bi(n,"magazine",l);const f=j(n,[.042,.13,.06],N($n),[0,-.1,.1]);return f.rotation.x=.3,_o(n,.032,.05,-.02),go(n,-.84),n}function Ux(){const n=new he,e=new he;j(e,[.05,.08,.3],N(dt),[0,.015,-.02]),j(e,[.054,.024,.1],N(ct),[0,.06,.02]),j(e,[.03,.024,.14],N(We),[.032,.03,-.02]),n.add(e),_e(n,.024,.024,.62,N(ct),[0,.055,-.45]),_e(n,.017,.017,.5,N(We),[0,-.005,-.42]),_e(n,.02,.02,.05,N(dt),[0,.055,-.77]),_e(n,.009,.009,.03,gn(592137),[0,.055,-.78]),j(n,[.014,.028,.014],N(dt),[0,.09,-.74]),jn(n,8191851,[0,.107,-.74]);const t=new he;j(t,[.045,.085,.3],N($n),[0,-.01,.26]),j(t,[.05,.095,.025],N(ct),[0,-.01,.42]),j(t,[.048,.04,.14],N($n),[0,.03,.13]);for(const s of[-.01,.01])j(t,[.052,.006,.22],N(Hi),[0,-.01+s,.26]);n.add(t);const i=new he,o=_e(i,.034,.034,.2,N(Hi),[0,-.005,-.34],"y");o.rotation.z=Math.PI/2;for(let s=0;s<6;s+=1){const a=_e(i,.036,.036,.014,N($n),[0,-.005,-.42+s*.032],"y");a.rotation.z=Math.PI/2}j(i,[.06,.02,.04],N(Hi),[0,-.02,-.26]),bi(n,"slide",i);const r=new he;j(r,[.014,.02,.2],N(ct),[.033,.02,-.02]);for(let s=0;s<4;s+=1){const a=_e(r,.011,.011,.05,N(ri),[.035,.02,.05-s*.056],"z");a.rotation.x=Math.PI/2,_e(r,.0115,.0115,.014,N(Rt),[.035,.02,.076-s*.056])}return n.add(r),Vs(n,N($n),0,.09),_o(n,.032,.06,0),go(n,-.8),n}function Nx(){const n=new he,e=new he;j(e,[.045,.07,.4],N(rn),[0,.015,-.04]),j(e,[.05,.018,.28],N(ct),[0,.062,-.04]);for(const c of[-4,-2,0,2,4])j(e,[.014,.01,.024],N(ct),[0,.075,c*.03]);j(e,[.014,.05,.1],N(rn),[0,.05,.1]),bi(e,"bolt",(()=>{const c=new he;return tr(c,.016,N(We),[.042,.03,.06]),_e(c,.008,.008,.07,N(We),[.03,.03,.02],"x"),c})()),n.add(e),_e(n,.017,.019,.72,N(ct),[0,.045,-.58]);for(let c=0;c<4;c+=1){const u=c*1.57;_e(n,.018,.018,.6,N(dt),[.008*Math.cos(u),.045+.008*Math.sin(u),-.57])}_e(n,.022,.017,.07,N(dt),[0,.045,-.94]),_e(n,.008,.008,.03,gn(592137),[0,.045,-.955]),j(n,[.012,.024,.01],N(dt),[0,.078,-.9]),jn(n,8191851,[0,.093,-.9]);const t=new he;_e(t,.032,.032,.26,N(ct),[0,.13,-.1],"y"),_e(t,.045,.034,.08,N(dt),[0,.13,-.26],"y"),_e(t,.034,.042,.05,N(dt),[0,.13,.06],"y"),_e(t,.038,.038,.006,N(Vu),[0,.13,.088],"y"),_e(t,.04,.04,.005,N(Vu),[0,.13,-.298],"y"),_e(t,.018,.018,.09,N(ct),[0,.105,-.08],"y"),_e(t,.018,.018,.09,N(ct),[0,.105,-.2],"y"),_e(t,.02,.02,.03,N(We),[.034,.13,-.02],"x"),_e(t,.016,.016,.024,N(We),[0,.164,-.05],"y"),_e(t,.016,.016,.024,N(We),[0,.164,-.13],"y"),_e(t,.016,.016,.024,N(We),[.032,.155,-.09],"x"),n.add(t);const i=new he;j(i,[.042,.08,.34],N(rn),[0,-.01,.3]),j(i,[.048,.09,.025],N(ct),[0,-.01,.48]),j(i,[.03,.05,.12],N(rn),[0,.045,.2]),j(i,[.036,.026,.1],N(ct),[0,.062,.2]);for(const c of[-.02,0,.02])j(i,[.04,.006,.09],N(rn),[0,.072+c,.2]);n.add(i);const o=new he,r=j(o,[.012,.14,.012],N(ct),[-.03,-.03,-.85]);r.rotation.z=1.35;const s=j(o,[.012,.14,.012],N(ct),[.03,-.03,-.85]);s.rotation.z=-1.35,j(o,[.02,.02,.03],N(We),[0,.005,-.85]),n.add(o);const a=new he;j(a,[.035,.11,.07],N(ct),[0,-.07,-.05]),j(a,[.04,.012,.075],N(We),[0,-.13,-.05]);for(const c of[0,-.03,-.06])j(a,[.037,.01,.02],gn(1710618),[0,c-.02,-.05]);bi(n,"magazine",a);const l=j(n,[.038,.12,.055],N(rn),[0,-.09,.09]);return l.rotation.x=.28,_o(n,.03,.055,.02),go(n,-1),n}function Fx(){const n=new he,e=new he;j(e,[.14,.17,.5],N(rn),[0,.01,-.05]),j(e,[.15,.03,.3],N(dt),[0,.11,-.05]),j(e,[.16,.02,.22],N(dt),[0,-.09,-.05]);for(const a of[-.14,-.06,.02,.1])j(e,[.16,.014,.024],gn(16742195),[0,.055,a]),j(e,[.16,.014,.024],gn(16742195),[0,-.06,a]);n.add(e);const t=new he;_e(t,.035,.04,.1,N(We),[0,.01,-.32],"y");for(let a=0;a<6;a+=1){const l=a/6*Math.PI*2;_e(t,.017,.017,.5,N(ct),[.045*Math.cos(l),.01+.045*Math.sin(l),-.58],"y"),_e(t,.019,.019,.03,N(Rt),[.045*Math.cos(l),.01+.045*Math.sin(l),-.82],"y")}for(const a of[-.42,-.56,-.7]){const l=_e(t,.075,.075,.02,N(We),[0,.01,a],"y");for(let c=0;c<6;c+=1){const u=c/6*Math.PI*2;_e(t,.019,.019,.024,gn(657930),[.045*Math.cos(u),.01+.045*Math.sin(u),a],"y")}l.rotation.z=Math.PI/2}const i=_e(t,.085,.085,.025,N(Rt),[0,.01,-.84],"y");i.rotation.z=Math.PI/2,n.add(t),n.userData.barrels=t;for(let a=0;a<6;a+=1){const l=_e(n,.008,.008,.03,N(Rt),[.085,-.02-a*.038,-.14+a%2*.01],"z"),c=_e(n,.011,.011,.05,N(Rt),[.085,-.002-a*.038,-.11+a%2*.01],"z");l.visible=!0,c.visible=!0}j(n,[.016,.2,.02],N(We),[.1,-.13,-.11]);const o=j(n,[.05,.02,.16],N(dt),[0,.14,.08]);o.rotation.x=-.15;const r=j(n,[.05,.02,.16],N(dt),[0,.08,.24]);r.rotation.x=.5;const s=j(n,[.05,.14,.06],N(rn),[0,-.13,.12]);return s.rotation.x=.3,j(n,[.06,.03,.14],N(We),[0,-.04,.2]),j(n,[.05,.05,.05],N(We),[0,-.05,-.3]),_o(n,.09,.04,-.02),go(n,-.88),n}function Ox(){const n=new he,e=j(n,[.22,.24,.36],N(Da),[0,0,-.02]);e.rotation.x=-.1;for(const t of[-.1,-.02,.06])j(n,[.245,.045,.385],N(ri),[0,t,-.015]);j(n,[.2,.06,.1],N(Da),[0,.12,.1]).rotation.x=.3;for(const t of[-.06,0,.06])j(n,[.05,.05,.14],N(Da),[t,.14,.06]).rotation.x=.5;return j(n,[.19,.1,.28],N(ri),[0,-.14,.08]),n}function zx(){const n=new he;_e(n,.028,.032,.34,N(Hi),[0,-.14,.14],"z");for(const e of[.02,.09,.16,.23])_e(n,.036,.036,.028,N(rn),[0,-.14+e*.4,.22-e*.36],"z");return _e(n,.032,.05,.1,N($n),[0,.02,-.02],"z"),_e(n,.05,.075,.42,N($n),[0,.18,-.28],"z"),_e(n,.075,.08,.18,N($n),[0,.4,-.56],"z"),_e(n,.08,.06,.05,N($n),[0,.5,-.67],"z"),_e(n,.062,.062,.014,N(Rt),[0,.53,-.7],"z"),j(n,[.016,.05,.016],N(Rt),[0,.51,-.7]),n}function Bx(){const n=new he;_e(n,.03,.03,.5,N(We),[0,-.1,.16],"z"),_e(n,.034,.034,.06,N(We),[0,-.02,-.06],"z");const e=_e(n,.034,.034,.09,N(We),[0,.04,-.11],"x");e.rotation.z=.35,_e(n,.034,.034,.24,N(We),[0,.14,-.18],"z"),_e(n,.042,.042,.045,N(dt),[0,.23,-.28],"z"),_e(n,.038,.038,.045,N(We),[0,-.28,.3],"z");const t=_e(n,.03,.03,.05,N(ri),[.04,0,-.06],"x");t.rotation.z=1.1,tr(n,.026,N(ri),[.07,.03,-.06]);for(const i of[-.19,-.16])_e(n,.032,.032,.016,N(dt),[0,.14,-.2+i*.4],"z");return _e(n,.036,.036,.02,N(dt),[0,-.3,.31],"z"),n}function kx(){const n=new he;j(n,[.4,.035,.36],N(We),[0,.02,0]);for(const i of[-.1,0,.1])j(n,[.42,.01,.03],N(dt),[0,.045,i]);j(n,[.4,.3,.03],N(We),[0,.19,-.18]),j(n,[.36,.02,.035],N(dt),[0,.28,-.18]);for(const i of[-.17,.17])for(const o of[-.15,.15]){const r=j(n,[.03,.34,.03],N(dt),[i,-.15,o]);r.rotation.x=o>0?.08:-.08}const e=j(n,[.37,.02,.02],N(We),[0,-.3,0]);e.rotation.z=.18;const t=j(n,[.37,.02,.02],N(We),[0,-.3,0]);t.rotation.z=-.18;for(const i of[-.15,.15])j(n,[.34,.02,.02],N(We),[0,-.3,i]);j(n,[.02,.02,.4],N(We),[-.17,-.3,0]),j(n,[.02,.02,.4],N(We),[.17,-.3,0]);for(const i of[-.15,0,.15])tr(n,.02,N(ri),[i,.36,-.19]);return n}function Hx(){const n=new he;_e(n,.115,.13,.5,N(ri),[0,.02,-.02],"y"),_e(n,.13,.115,.06,N(ri),[0,-.23,-.02],"y"),_e(n,.06,.11,.05,N(ri),[0,.29,-.02],"y"),j(n,[.02,.02,.02],N(Rt),[0,.02,-.02]);const e=_e(n,.035,.035,.02,N(Rt),[.06,.33,-.02],"x");e.rotation.z=Math.PI/2;const t=j(n,[.012,.024,.006],gn(8191851),[.078,.33,-.02]);t.rotation.z=.6,_e(n,.012,.012,.07,N(We),[.04,.3,-.02],"x"),j(n,[.11,.016,.05],N(We),[0,.36,-.02]),j(n,[.05,.02,.06],N(dt),[0,.37,.045]);const i=_e(n,.007,.007,.08,N(Rt),[.03,.4,.02],"x");i.rotation.z=Math.PI/2,tr(n,.016,N(ri),[.08,.4,.02]);const o=_e(n,.011,.011,.28,N(rn),[.06,.22,.06],"z");o.rotation.x=-.7,o.rotation.y=.4,_e(n,.013,.013,.07,N(rn),[.09,.16,-.12],"z"),_e(n,.024,.016,.05,N(rn),[.09,.15,-.16],"z");for(const r of[-.1,.02,.14])_e(n,.132,.132,.05,gn(16117990),[0,r,-.02],"y");return n}function Gx(){const n=new he;_e(n,.026,.032,.56,N(Hi),[0,-.06,.14],"z"),_e(n,.033,.033,.05,N(Rt),[0,-.28,.3],"z"),_e(n,.033,.033,.05,N(Rt),[0,.16,0],"z");for(const t of[.04,.12,.2])_e(n,.034,.034,.024,N(rn),[0,-.24+t*.5,.26-t*.32],"z");const e=j(n,[.1,.12,.24],N(Rt),[0,.22,-.05]);return j(e,[.104,.03,.244],N(dt),[0,0,0]),j(e,[.13,.13,.05],N(dt),[0,0,-.11]),tr(e,.055,N(Rt),[0,0,.11]),j(e,[.12,.012,.02],gn(16773808),[0,.035,-.02]),j(e,[.12,.012,.02],gn(16773808),[0,-.035,-.02]),jn(e,16773808,[0,0,.12]),jn(e,16733525,[0,0,-.14]),n}const Ws=[{id:"pistol",name:"🔫 Pistola",type:"gun",category:"pistols",damage:15,mag:12,fireRate:260,range:60,auto:!1,price:0,createMesh:Px},{id:"revolver",name:"💥 Revólver Pesado",type:"gun",category:"pistols",damage:42,mag:6,fireRate:650,range:70,auto:!1,price:650,createMesh:Dx},{id:"duals",name:"🔱 Pistolas Duales",type:"gun",category:"pistols",damage:11,mag:24,fireRate:150,range:55,auto:!0,price:1400,createMesh:Lx},{id:"ak27",name:"🔥 AK-27",type:"gun",category:"rifles",damage:9,mag:30,fireRate:110,range:80,auto:!0,price:0,createMesh:Ix},{id:"shotgun",name:"💥 Escopeta de Corredera",type:"gun",category:"rifles",damage:11,pellets:6,spread:.09,mag:6,fireRate:950,range:28,auto:!1,price:2500,createMesh:Ux},{id:"sniper",name:"🎯 Rifle Francotirador",type:"gun",category:"rifles",damage:95,mag:5,fireRate:1500,range:130,auto:!1,price:6e3,createMesh:Nx},{id:"mg",name:"⚙️ Ametralladora Pesada",type:"gun",category:"rifles",damage:12,mag:100,fireRate:85,range:80,auto:!0,requiredKills:2e3,price:1e5,createMesh:Fx},{id:"fists",name:"Puños / Muñequeras",type:"melee",category:"melee",damage:8,reach:1.7,cooldown:440,price:0,createMesh:Ox},{id:"bat",name:"Bate de Béisbol",type:"melee",category:"melee",damage:19,reach:2.5,cooldown:720,price:140,createMesh:zx},{id:"pipe",name:"Tubería de Acero",type:"melee",category:"melee",damage:21,reach:2.3,cooldown:780,price:260,createMesh:Bx},{id:"chair",name:"Silla Metálica Plegable",type:"melee",category:"melee",damage:23,reach:2.35,cooldown:900,price:450,createMesh:kx},{id:"extinguisher",name:"Extintor",type:"melee",category:"melee",damage:25,reach:2.15,cooldown:950,price:750,createMesh:Hx},{id:"hammer",name:"Martillo de Campeón",type:"melee",category:"melee",damage:30,reach:2.2,cooldown:1050,price:15e3,createMesh:Gx}],Jt=Object.fromEntries(Ws.map(n=>[n.id,n]));function us(n,e){const t=new he,i=new ee(new rt(.72,.13,.08),new Le({color:n,metalness:.25,roughness:.5}));t.add(i);const o=new ee(new rt(.2,.2,.045),new Le({color:e,metalness:.72,roughness:.25}));return t.add(o),t}function Vx(){const n=new he,e=new ee(new bt(.11,.11,.16,14),new Le({color:15922423,roughness:.6}));e.rotation.z=Math.PI/2,n.add(e);const t=new ee(new li(.115,.02,8,16),new Le({color:14857888,roughness:.7}));return t.rotation.y=Math.PI/2,t.position.x=.02,n.add(t),n}function Wx(){const n=new he,e=new ee(new bt(.075,.075,.3,14),new Le({color:1628068,metalness:.6,roughness:.3}));n.add(e);const t=new ee(new bt(.078,.078,.12,14),new Le({color:16769611,roughness:.5}));n.add(t);const i=new ee(new li(.03,.012,6,10),new Le({color:14147043,metalness:.7,roughness:.3}));return i.rotation.x=Math.PI/2,i.position.y=.17,n.add(i),n}function Xx(){const n=new he,e=new ee(new rt(.3,.22,.14),new Le({color:15922423,roughness:.5}));n.add(e);const t=new Le({color:14826299,roughness:.4}),i=new ee(new rt(.06,.16,.02),t);i.position.z=.075,n.add(i);const o=new ee(new rt(.16,.06,.02),t);return o.position.z=.075,n.add(o),n}function qx(){const n=new he,e=new ee(new bt(.075,.075,.42,12),new Le({color:12859180,roughness:.55}));n.add(e);const t=new ee(new bt(.05,.05,.08,10),new Le({color:7171956,metalness:.6,roughness:.35}));t.position.y=.24,n.add(t);const i=new ee(new bt(.016,.016,.16,8),new Le({color:14205584,roughness:.9}));i.position.set(.03,.34,0),i.rotation.z=-.4,n.add(i);const o=new ee(new bt(.082,.082,.06,12),new Le({color:15325373,roughness:.6}));return o.position.y=-.05,n.add(o),n}function Yx(){const n=new he,e=new ee(new Xt(.085,14,12),new Le({color:4020794,roughness:.55}));e.scale.y=1.15,n.add(e);for(const r of[-.03,0,.03]){const s=new ee(new li(.082,.008,6,18),new Le({color:2900523,roughness:.6}));s.rotation.x=Math.PI/2,s.position.y=r,n.add(s)}const t=new ee(new rt(.03,.09,.02),new Le({color:10134187,metalness:.7,roughness:.35}));t.position.set(.02,.11,0),t.rotation.z=.3,n.add(t);const i=new ee(new li(.028,.007,6,12),new Le({color:13225684,metalness:.75,roughness:.3}));i.position.set(-.03,.13,0),n.add(i);const o=new ee(new bt(.016,.016,.07,8),new Le({color:7171956,metalness:.6,roughness:.35}));return o.position.y=.11,n.add(o),n}function $x(){const n=new he,e=new ee(new bt(.06,.075,.24,12),new Le({color:8364117,roughness:.25,metalness:.1,transparent:!0,opacity:.9}));n.add(e);const t=new ee(new bt(.055,.07,.15,12),new Le({color:14251819,roughness:.4}));t.position.y=-.03,n.add(t);const i=new ee(new bt(.028,.045,.1,10),new Le({color:8364117,roughness:.25,transparent:!0,opacity:.9}));i.position.y=.17,n.add(i);const o=new ee(new Xt(.045,8,6),new Le({color:14205584,roughness:.95}));o.position.y=.23,n.add(o);const r=new ee(new Hs(.025,.09,8),new Ut({color:16753981}));r.position.set(.01,.31,0),r.rotation.z=.2,n.add(r);for(const s of[-.06,.02]){const a=new ee(new bt(.062,.062,.02,12),new Le({color:12859180,roughness:.6}));a.position.y=s,n.add(a)}return n}function Kx(){const n=new he,e=new ee(new rt(.22,.1,.14),new Le({color:14209981,roughness:.7}));n.add(e);const t=new ee(new rt(.224,.034,.144),new Le({color:3817285,roughness:.6}));t.position.y=.01,n.add(t);const i=new ee(new rt(.05,.05,.05),new Le({color:2764339,metalness:.5,roughness:.4}));i.position.set(.08,.07,0),n.add(i);const o=new ee(new Xt(.012,8,6),new Ut({color:16723245}));o.position.set(.08,.1,0),n.add(o);const r=new ee(new bt(.004,.004,.1,6),new Le({color:10134187,metalness:.7,roughness:.35}));return r.position.set(-.08,.09,0),r.rotation.z=-.25,n.add(r),n}function Zx(){const n=new he,e=new ee(new rt(.36,.4,.12),new Le({color:3955263,roughness:.6}));n.add(e);const t=new ee(new rt(.22,.07,.13),new Le({color:2900528,roughness:.6}));t.position.y=.22,n.add(t);const i=new ee(new rt(.12,.12,.02),new Le({color:16765515,metalness:.5,roughness:.35}));return i.position.z=.07,n.add(i),n}const Yi=[{id:"rookie-belt",name:"Cinturón de Novato",type:"belt",damage:1,reach:0,cooldown:0,price:0,createMesh:()=>us(3422784,12107461)},{id:"street-belt",name:"Cinturón Callejero",type:"belt",damage:3,reach:.1,cooldown:-20,price:250,createMesh:()=>us(9194020,15777093)},{id:"cloud-belt",name:"Cinturón del Cielo",type:"belt",damage:6,reach:.2,cooldown:-35,price:600,createMesh:()=>us(3233706,6809343)},{id:"champion-belt",name:"Cinturón de Campeón",type:"belt",damage:10,reach:.25,cooldown:-55,price:1200,createMesh:()=>us(7414079,16765515)},{id:"bandage",name:"🩹 Vendas Rápidas",type:"tactic",slot:"heal",price:80,heal:.25,createMesh:Vx},{id:"energy",name:"⚡ Bebida Energética",type:"tactic",price:120,speedBoost:15,speedMultiplier:1.35,createMesh:Wx},{id:"medkit",name:"🏥 Botiquín",type:"tactic",slot:"heal",price:200,heal:.6,createMesh:Xx},{id:"grenade",name:"🧨 Granada de Mano",type:"tactic",slot:"explosive",price:180,fuse:2.5,blastRadius:5,blastDamage:55,createMesh:Yx},{id:"bomb",name:"💣 Dinamita con Mecha",type:"tactic",slot:"explosive",price:250,fuse:3,blastRadius:6,blastDamage:65,createMesh:qx},{id:"molotov",name:"🔥 Cóctel Molotov",type:"tactic",slot:"explosive",price:300,burnTime:5,burnRadius:3,burnDamage:14,createMesh:$x},{id:"c4",name:"📡 Carga C4 Remota",type:"tactic",slot:"explosive",price:450,blastRadius:6.5,blastDamage:85,createMesh:Kx},{id:"vest",name:"🛡️ Chaleco de Luchador",type:"tactic",price:400,shield:50,createMesh:Zx}],zn=Object.fromEntries(Yi.map(n=>[n.id,n]));let uo=null,Fn=!1,ds=null,ni=null,yr=1,Ui=null,Fo=1;function rl(n){return(!ni||ni.context!==n)&&(ni=n.createGain(),ni.gain.value=Fn?0:yr,ni.connect(n.destination)),ni}function jx(n){const e=rl(n);return(!Ui||Ui.context!==n)&&(Ui=n.createGain(),Ui.gain.value=Fn?0:Fo,Ui.connect(e)),Ui}function Jx(n){return Fo=Math.min(1,Math.max(0,Number(n))),Number.isNaN(Fo)&&(Fo=1),Ui&&(Ui.gain.value=Fn?0:Fo),Fo}function Xs(){if(typeof window>"u")return null;if(!uo){const n=window.AudioContext??window.webkitAudioContext;if(!n)return null;uo=new n}return uo.state==="suspended"&&uo.resume(),uo}function Qd(n){if(!ds){ds=n.createBuffer(1,n.sampleRate*.6,n.sampleRate);const e=ds.getChannelData(0);for(let t=0;t<e.length;t+=1)e[t]=Math.random()*2-1}return ds}function Wt({duration:n=.15,volume:e=.3,type:t="lowpass",freq:i=1200,freqEnd:o=null,delay:r=0,q:s=1}={}){const a=Xs();if(!a||Fn)return;const l=a.currentTime+r,c=a.createBufferSource();c.buffer=Qd(a),c.loop=!0;const u=a.createBiquadFilter();u.type=t,u.Q.value=s,u.frequency.setValueAtTime(i,l),o!==null&&u.frequency.exponentialRampToValueAtTime(Math.max(40,o),l+n);const d=a.createGain();d.gain.setValueAtTime(e,l),d.gain.exponentialRampToValueAtTime(8e-4,l+n),c.connect(u).connect(d).connect(rl(a)),c.start(l),c.stop(l+n+.02)}function xt({type:n="sine",freq:e=440,freqEnd:t=null,duration:i=.12,volume:o=.2,delay:r=0}={}){const s=Xs();if(!s||Fn)return;const a=s.currentTime+r,l=s.createOscillator();l.type=n,l.frequency.setValueAtTime(e,a),t!==null&&l.frequency.exponentialRampToValueAtTime(Math.max(30,t),a+i);const c=s.createGain();c.gain.setValueAtTime(o,a),c.gain.exponentialRampToValueAtTime(8e-4,a+i),l.connect(c).connect(rl(s)),l.start(a),l.stop(a+i+.02)}function Qx(){return Fn=!Fn,Fn||Xs(),ni&&uo&&(ni.gain.value=Fn?0:yr),Fn}function ev(n){const e=Number(n);return yr=Number.isFinite(e)?Math.min(1,Math.max(0,e)):1,ni&&uo&&(ni.gain.value=Fn?0:yr),yr}function tv(n){switch(n){case"pistol":Wt({duration:.12,volume:.4,freq:2600,freqEnd:500}),xt({type:"square",freq:210,freqEnd:70,duration:.1,volume:.22});break;case"revolver":Wt({duration:.2,volume:.5,freq:1900,freqEnd:320}),xt({type:"square",freq:150,freqEnd:55,duration:.16,volume:.3});break;case"duals":Wt({duration:.09,volume:.32,freq:2900,freqEnd:700}),xt({type:"square",freq:240,freqEnd:90,duration:.08,volume:.18});break;case"ak27":Wt({duration:.1,volume:.4,freq:2200,freqEnd:420}),xt({type:"sawtooth",freq:180,freqEnd:60,duration:.1,volume:.24});break;case"shotgun":Wt({duration:.32,volume:.55,freq:1500,freqEnd:160}),xt({type:"square",freq:110,freqEnd:40,duration:.26,volume:.36});break;case"sniper":Wt({duration:.4,volume:.5,freq:3400,freqEnd:220,q:2}),xt({type:"sawtooth",freq:130,freqEnd:45,duration:.32,volume:.3});break;case"mg":Wt({duration:.07,volume:.34,freq:2600,freqEnd:600}),xt({type:"square",freq:200,freqEnd:80,duration:.06,volume:.16});break;default:Wt({duration:.12,volume:.35,freq:2400,freqEnd:500})}}function nv(){xt({type:"square",freq:700,freqEnd:420,duration:.07,volume:.14}),Wt({duration:.06,volume:.12,freq:3400,delay:.42,q:4}),xt({type:"square",freq:520,freqEnd:300,duration:.06,volume:.14,delay:.85}),Wt({duration:.08,volume:.16,freq:4200,delay:1.12,q:5}),xt({type:"square",freq:880,freqEnd:620,duration:.05,volume:.18,delay:1.2})}function Xu(n){Wt({duration:.1,volume:.14,freq:900,freqEnd:2400,type:"highpass"}),n&&(Wt({duration:.12,volume:.3,freq:700,freqEnd:180}),xt({type:"triangle",freq:160,freqEnd:60,duration:.12,volume:.26}))}function iv(){xt({type:"triangle",freq:190,freqEnd:80,duration:.14,volume:.24}),Wt({duration:.09,volume:.16,freq:900,freqEnd:300})}function ov(){xt({type:"square",freq:1150,freqEnd:900,duration:.05,volume:.1})}function rv(){Wt({duration:.85,volume:.65,freq:900,freqEnd:60}),xt({type:"sine",freq:120,freqEnd:32,duration:.7,volume:.5}),Wt({duration:.3,volume:.3,freq:4200,freqEnd:900,delay:.02,q:.8})}function sl(){for(const[n,e,t]of[[1420,.32,0],[2130,.18,0],[3560,.09,0]])xt({type:"sine",freq:n,duration:1.6,volume:e,delay:t});xt({type:"sine",freq:1420,duration:1.4,volume:.14,delay:.45})}function Or(){xt({type:"square",freq:640,duration:.08,volume:.14}),xt({type:"square",freq:960,duration:.12,volume:.14,delay:.09})}function sv(n="mag"){const e={mag:{freq:760,end:440,burst:3600,volume:.16},holster:{freq:520,end:340,burst:2400,volume:.1},draw:{freq:640,end:420,burst:3e3,volume:.13}},t=e[n]??e.mag;xt({type:"square",freq:t.freq,freqEnd:t.end,duration:.06,volume:t.volume}),Wt({duration:.05,volume:t.volume*.7,freq:t.burst,q:4})}function av(){Wt({duration:.45,volume:.3,freq:950,freqEnd:280,q:1.2}),xt({type:"triangle",freq:140,freqEnd:70,duration:.3,volume:.14})}function cv(){Wt({duration:.18,volume:.24,freq:700,freqEnd:2600,type:"highpass"}),xt({type:"sine",freq:320,freqEnd:720,duration:.14,volume:.12})}let qu=null;function eh(){const n=Xs();if(!n||Fn||qu)return;const e=n.createOscillator();e.type="sawtooth",e.frequency.value=31;const t=n.createOscillator();t.type="triangle",t.frequency.value=62;const i=n.createGain();i.gain.value=.5;const o=n.createOscillator();o.type="sine",o.frequency.value=11.5;const r=n.createGain();r.gain.value=.42,o.connect(r).connect(i.gain);const s=n.createBufferSource();s.buffer=Qd(n),s.loop=!0;const a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=420;const l=n.createGain();l.gain.value=.12;const c=n.createGain();c.gain.setValueAtTime(1e-4,n.currentTime),c.gain.exponentialRampToValueAtTime(.15,n.currentTime+1.2),e.connect(i).connect(c),t.connect(i),s.connect(a).connect(l).connect(c),c.connect(jx(n)),e.start(),t.start(),o.start(),s.start(),qu={thump:e,sub:t,chop:o,airSrc:s,master:c}}function lv(){xt({type:"sine",freq:64,freqEnd:38,duration:.16,volume:.5}),xt({type:"sine",freq:56,freqEnd:34,duration:.2,volume:.42,delay:.28}),xt({type:"sine",freq:60,freqEnd:36,duration:.16,volume:.38,delay:.85}),xt({type:"sine",freq:52,freqEnd:32,duration:.2,volume:.3,delay:1.12})}function uv(){xt({type:"sine",freq:175,freqEnd:65,duration:.3,volume:.32}),Wt({duration:.07,volume:.16,freq:950,freqEnd:280})}function dv(){xt({type:"sine",freq:1250,freqEnd:1750,duration:.09,volume:.15}),xt({type:"sine",freq:1750,freqEnd:1250,duration:.09,volume:.11,delay:.1})}const hv=[{id:"common",name:"Común",color:"#9aa5b1"},{id:"rare",name:"Rara",color:"#4da3ff"},{id:"epic",name:"Épica",color:"#b06cff"},{id:"mythic",name:"Mítica",color:"#ff8a3d"},{id:"legendary",name:"Legendaria",color:"#ffd24b"}],al=Object.fromEntries(hv.map(n=>[n.id,n])),fv=3e3,pv=4,cl=1+pv,th=[{id:"dash",name:"💨 Embestida de Luchador",rarity:"common",price:0,cooldown:8e3},{id:"guard",name:"🛡️ Guardia Inquebrantable",rarity:"common",price:1e3,cooldown:14e3},{id:"smoke",name:"💨 Bomba de Humo Ninja",rarity:"common",price:1e3,cooldown:14e3},{id:"grapple",name:"🧲 Gancho de Cuerda",rarity:"rare",price:1500,cooldown:1e4},{id:"quake",name:"⚡ Onda Sísmica",rarity:"rare",price:1500,cooldown:12e3},{id:"frost",name:"❄️ Aura Congelante",rarity:"rare",price:2e3,cooldown:16e3},{id:"vampire",name:"🩸 Vampiro del Ring",rarity:"epic",price:3e3,cooldown:18e3},{id:"paralyze",name:"⚡ Relámpago Paralizante",rarity:"epic",price:3500,cooldown:15e3},{id:"decoy",name:"🪞 Clon Señuelo",rarity:"epic",price:4e3,cooldown:16e3},{id:"rocket",name:"🚀 Salto Cohete",rarity:"mythic",price:6e3,cooldown:14e3},{id:"fury",name:"🔥 Furia de Campeón",rarity:"mythic",price:7500,cooldown:2e4},{id:"ghost",name:"👻 Paso Fantasma",rarity:"mythic",price:9e3,cooldown:18e3},{id:"explosive",name:"🔫 Munición Explosiva",rarity:"legendary",price:15e3,cooldown:22e3},{id:"vortex",name:"🧲 Vórtice de Atracción",rarity:"legendary",price:2e4,cooldown:18e3},{id:"godmode",name:"👑 Modo Dios del Ring",rarity:"legendary",price:35e3,cooldown:3e4}],ll=Object.fromEntries(th.map(n=>[n.id,n]));function qs(n){return fv+(Math.max(1,Math.min(cl,n))-1)*1e3}function mv(n,e){return e>=cl?null:n.price===0?Math.round(500*Math.pow(2.5,e-1)):Math.round(n.price*Math.pow(2.5,e-1))}const Vt={x:.34,y:-.3,z:-.18},Lc=.6;function Yu(n,e,t){return new D(...n).multiplyScalar(e).applyEuler(new Cn(t[0],t[1],t[2]))}const $u={grenade:{grip:[0,-.08,.02],rot:[.12,0,0]},bomb:{grip:[0,-.08,.02],rot:[.12,0,0]},molotov:{grip:[0,-.04,.02],rot:[.2,0,0]},c4:{grip:[0,-.02,.02],rot:[.35,0,0]},medkit:{grip:[0,-.02,.02],rot:[.35,0,0]},bandage:{grip:[0,-.03,.02],rot:[.12,0,0]}},gv=new D(0,0,-1),Ia={x:-.34-.08,y:Vt.y-.1,z:Vt.z},_v=new Jo().setFromAxisAngle(new D(0,0,1),-.55);function xv(n){const e=n.weapon;if(!e||!n.twoHanded||!n.weaponBase)return null;const t=n.foregripLocal?n.foregripLocal.clone().applyEuler(e.rotation).add(e.position):new D(n.leftHandHome.x,n.leftHandHome.y,n.leftHandHome.z);return n.rightArm.updateWorldMatrix(!0,!1),n.rig.worldToLocal(n.rightArm.localToWorld(t))}function vv(n,e){const t=new D(Ia.x,Ia.y,Ia.z),i=e.clone().sub(t),o=Math.max(.3,i.length());n.leftArm.position.copy(t),n.leftArm.quaternion.setFromUnitVectors(gv,i.normalize()),n.leftArm.quaternion.multiply(_v);const r=n.leftArm.userData.forearm;r&&(r.scale.z=Gt.clamp(o/Lc,1,3));const s=n.leftArm.userData.fist;s&&(s.position.z=-o)}function Wn(n,e){return new ee(n,e)}function Ua(n,e){if(typeof n=="number"&&Number.isFinite(n))return new Qe(n);if(typeof n=="string"){const t=n.trim().replace("#","");if(/^[0-9a-f]{6}$/i.test(t)||/^[0-9a-f]{3}$/i.test(t))return new Qe(`#${t}`)}return new Qe(e)}function Ku(n,e=!1){const t=new he,i=new Le({color:15186073,roughness:.72}),o=new Le({color:n,roughness:.78}),r=new Le({color:2377082,roughness:.7}),s=new Le({color:15186073,roughness:.68}),a=new Le({color:15920608,roughness:.9}),l=new Le({color:12597803,roughness:.6}),c=new Le({color:3108804,roughness:.6}),u=e?-1:1,d=new he,f=Wn(new yn(.2,.2,.3,3,.07),o);f.rotation.x=Math.PI/2,f.position.z=-.16,d.add(f);const h=Wn(new yn(.22,.19,.12,3,.06),o);h.rotation.x=Math.PI/2,h.position.z=-.02,d.add(h);const _=Wn(new yn(.21,.21,.055,3,.05),r);_.rotation.x=Math.PI/2,_.position.z=-.34,d.add(_);const g=Wn(new yn(.16,.16,.2,3,.055),i);g.rotation.x=Math.PI/2,g.position.z=-.44,d.add(g);const m=Wn(new bt(.075,.075,.07,14),a);m.rotation.x=Math.PI/2,m.position.z=-.53,d.add(m);const p=Wn(new bt(.077,.077,.016,14),l);p.rotation.x=Math.PI/2,p.position.z=-.508,d.add(p);const y=Wn(new bt(.077,.077,.016,14),c);y.rotation.x=Math.PI/2,y.position.z=-.552,d.add(y),t.add(d);const b=new he;b.position.set(0,0,-.6);const v=Wn(new yn(.17,.15,.19,3,.055),s);b.add(v);for(let I=0;I<4;I+=1){const S=Wn(new Xt(.022,10,8),s);S.position.set((-.046+I*.03)*(e?-1:1),.05,-.06),b.add(S)}const R=new he;R.position.set(u*.078,.004,-.03);const w=Wn(new el(.028,.05,6,10),s);w.rotation.x=Math.PI/2,w.rotation.z=u*.55,R.add(w);const T=Wn(new Xt(.028,10,8),s);return T.position.set(u*.02,0,-.054),R.add(T),b.add(R),t.add(b),t.userData.forearm=d,t.userData.fist=b,t.userData.thumb=R,t.userData.mirror=e,t.userData.materials={skin:i,cloth:o,clothDark:r,glove:s},t}function Ot(n,e,t){const i=Gt.clamp((t-n)/(e-n),0,1);return i*i*(3-2*i)}function hr(n,e){const t=n.userData.fist;t&&t.scale.setScalar(1-e*.08);const i=n.userData.thumb;i&&(i.rotation.x=-e*.3)}function Mv(n,e=null){const t=new he,i=Ku(3235228,!0),o=Ku(3235228,!1);i.position.set(-.34,Vt.y,Vt.z),o.position.set(Vt.x,Vt.y,Vt.z),t.add(i,o),n.add(t);const r=s=>{const a=Ua(s?.skinColor??s?.skin,15186073),l=Ua(s?.sleeveColor??s?.shirtColor??s?.sleeve,3235228),c=s?.gloveColor!=null?Ua(s.gloveColor,15186073):a.clone(),u=l.clone().multiplyScalar(.62),d=Gt.clamp(Number(s?.armScale)||1,.8,1.3);for(const f of[i,o]){const h=f.userData.materials;if(!h)continue;h.skin.color.copy(a),h.cloth.color.copy(l),h.clothDark.color.copy(u),h.glove.color.copy(c);const _=f.userData.forearm;_&&(_.scale.x=d,_.scale.y=d);const g=f.userData.fist;g&&(g.scale.x=d,g.scale.y=d)}};return e&&r(e),{rig:t,leftArm:i,rightArm:o,setPalette:r,action:"idle",actionStarted:0,combo:0,weapon:null,weaponBase:null,ads:0,bob:0,move:0,crouch:0,air:0,dashLean:0,swayX:0,swayY:0,twoHanded:!1,presetName:"item",hideLeftPreset:!1,dualParts:null,leftAnchorRot:null,reloadHand:0,leftHandHome:{x:-.34,y:Vt.y,z:Vt.z},lastShot:0,shotCount:0,spin:0,lastNow:performance.now(),setWeapon(s,a="item"){const l={gun1h:{scale:1.81,grip:[0,-.07,.05],rot:[.04,.08,.05],twoHanded:!1},gun2h:{scale:1.6,grip:[0,-.08,.12],foregrip:[0,-.01,-.36],rot:[.04,.08,.05],leftRot:[.14,-.55,-.28],twoHanded:!0},duals:{scale:1.81,grip:[.06,-.07,.045],foregrip:[-.06,-.07,.045],rot:[.04,.05,.05],twoHanded:!0},melee:{scale:1.19,grip:[0,-.06,.18],rot:[.42,-.2,.12],twoHanded:!1},melee2h:{scale:1.19,grip:[0,-.11,.1],foregrip:[0,-.13,.3],rot:[.35,-.3,.1],twoHanded:!0},chair:{scale:1,grip:[.17,.02,.06],foregrip:[-.17,.02,.06],rot:[.12,-.22,.04],twoHanded:!0},item:{scale:1.63,grip:[0,-.08,.02],rot:[.12,0,0],twoHanded:!1}},u={...l[a]??l.item};if(s&&s.userData.barrels&&(u.grip=[0,.08,.24],u.foregrip=[0,.14,.08]),this.weapon&&o.remove(this.weapon),this.weapon=s,this.presetName=a,this.twoHanded=!!u.twoHanded&&!!s,this.dualParts=null,this.hideLeftPreset=!!s&&(a==="gun1h"||a==="melee"||a==="item"),s&&s.userData.itemId&&$u[s.userData.itemId]){const d=$u[s.userData.itemId];u.grip=d.grip,u.rot=d.rot}if(this.leftAnchorRot=u.leftRot?new Cn(...u.leftRot):new Cn(.12,-.5,.15),s){s.scale.setScalar(u.scale);const d=Yu(u.grip,u.scale,u.rot),f=[Vt.x-d.x,Vt.y-d.y,Vt.z-Lc-d.z];if(s.position.set(...f),s.rotation.set(...u.rot),this.weaponBase={pos:f,rot:u.rot.slice()},u.foregrip){const h=Yu(u.foregrip,u.scale,u.rot);this.leftHandHome={x:f[0]+h.x,y:f[1]+h.y,z:f[2]+h.z},this.foregripLocal=new D(...u.foregrip).multiplyScalar(u.scale)}else this.leftHandHome={x:-.34,y:Vt.y,z:Vt.z},this.foregripLocal=null;o.add(s),a==="duals"&&(this.dualParts=s.children.map(h=>({slide:h.userData.slide??null,slideHome:h.userData.slideHome??null,magazine:h.userData.magazine??null,magazineHome:h.userData.magazineHome??null})))}},play(s,a=performance.now()){s==="attack"&&(this.combo+=1),s==="reload"&&(this.reloadHand=(this.reloadHand??0)+1),s==="shoot"&&(this.lastShot=a,this.shotCount+=1),this.action=s,this.actionStarted=a},update(s=performance.now()){const a=Math.min(.05,Math.max(.001,(s-this.lastNow)/1e3));this.lastNow=s;const l=1e3/40;for(this.stepClock===void 0&&(this.stepClock=s-l,this.stepAccum=l),this.stepAccum=Math.min(this.stepAccum+a*1e3,l*3);this.stepAccum>=l;)this.stepAccum-=l,this.stepClock+=l;const c=this.stepClock,u=Math.max(0,(c-this.actionStarted)/1e3),f=Math.max(0,1-u/({block:.16,shoot:.16,equip:.35,attack:.3,land:.28,throw:.5,heal:1.05,detonate:.4,inspect:.4,celebrate:.35}[this.action]??.3)),h=this.action==="shoot"&&f>0?Math.sin(Math.min(1,u/.12)*Math.PI):0,_=Math.min(1,a*40);this.smoothFade=(this.smoothFade??0)+(f-(this.smoothFade??0))*_,this.smoothKick=(this.smoothKick??0)+(h-(this.smoothKick??0))*_;const g=this.smoothFade,m=this.smoothKick;this.leftArm.rotation.set(0,0,0),this.rightArm.rotation.set(0,0,0),this.leftArm.position.set(-.34,Vt.y,Vt.z),this.rightArm.position.set(Vt.x,Vt.y,Vt.z);for(const F of[this.leftArm,this.rightArm])F.userData.fist&&(F.userData.fist.rotation.z=0,F.userData.fist.position.z=-Lc),F.userData.forearm&&F.userData.forearm.scale.set(1,1,1);let p=0,y=0,b=0,v=1,R=0,w=0;const T=this.ads??0,I=Math.min(this.move??0,1.6),S=this.crouch??0,M=Math.min(1,I)*(1-.4*S),L=I>1.2?105:S>.5?220:165;this.cadence=(this.cadence??165)+(L-(this.cadence??165))*_;const z=c/this.cadence;this.action==="reload"&&(p=(Ot(0,.35,u)-Ot(1.15,1.4,u))*.55,y=Ot(.35,.7,u)*(1-Ot(.75,1.05,u)),w=Ot(1.05,1.2,u)*(1-Ot(1.25,1.38,u)),b=w,v=1-Ot(.35,.55,u)+Ot(.9,1.1,u),R=Ot(.3,.5,u)*(1-Ot(.8,1,u))),this.leftArm.visible=!this.hideLeftPreset||this.action==="reload"&&R>.02||this.action==="heal";const G=this.action==="reload"&&this.dualParts?(this.reloadHand%2===0?-1:1)*.22*(p/.55):0;if(this.weapon&&this.weaponBase){const F=this.weaponBase,oe=m*.007,me=this.action==="reload"&&y>.3&&y<.95?Math.sin(c/24)*.006:0;this.weapon.position.x=F.pos[0]+(.02-F.pos[0])*T-this.swayX*4e-4,this.weapon.position.y=F.pos[1]+(.09-F.pos[1])*T+Math.sin(c/620)*.004,this.weapon.position.z=F.pos[2]+oe+Math.sin(z+Math.PI)*.025*M+me,this.weapon.rotation.x=F.rot[0]+p-m*.012+this.swayY*8e-4,this.weapon.rotation.y=F.rot[1]*(1-T)+this.swayX*8e-4,this.weapon.rotation.z=F.rot[2]+.3*(this.action==="reload"?p/.55:0)*.5+G,this.weapon.visible=!(this.action==="throw"&&u>=.22)}if(this.action==="attack"&&g>0){const F=this.combo%2===0,oe=Math.sin(Math.min(1,u/.3)*Math.PI)*g;if(this.twoHanded&&this.weapon){const me=oe;this.rightArm.position.z-=me*.5,this.rightArm.position.y+=me*.12,this.rightArm.rotation.x=-.85*me,this.rightArm.rotation.z=-1.15*me;const Xe=this.leftArm.position;this.leftArm.position.set(Xe.x,Xe.y+me*.1,Xe.z-me*.42),this.leftArm.rotation.set(-.75*me,0,.85*me),hr(this.rightArm,.9),hr(this.leftArm,.9)}else this.rightArm.position.z-=oe*.44,this.rightArm.rotation.y=(F?-.9:.2)*oe,this.rightArm.rotation.x=-.32*oe,this.rightArm.rotation.z=(F?-1.1:.4)*oe,this.leftArm.rotation.x=-.5*oe,this.leftArm.position.z-=.14*oe}else if(this.action==="block"&&g>0)this.leftArm.position.set(-.2,-.18,-.62),this.rightArm.position.set(.2,-.18,-.62),this.leftArm.rotation.x=-.45,this.rightArm.rotation.x=-.45;else if(this.action==="shoot"&&g>0)this.rightArm.position.z+=.011*m,this.rightArm.rotation.x-=.032*m,this.leftArm.position.z+=.006*m,this.leftArm.rotation.x-=.017*m;else if(this.action==="equip"&&g>0){const F=Math.max(0,1-u/.32);this.rightArm.position.y-=.3*F,this.rightArm.rotation.x+=.95*F,this.leftArm.rotation.x+=.35*F}else if(this.action==="land"&&g>0){const F=Math.sin(Math.min(1,u/.28)*Math.PI)*g;this.rightArm.position.y-=.16*F,this.leftArm.position.y-=.16*F,this.rightArm.rotation.x+=.5*F,this.leftArm.rotation.x+=.5*F}else if(this.action==="reload"){const F=p/.55;this.rightArm.position.y-=.06*F,this.rightArm.rotation.z=.32*F,this.rightArm.rotation.x=.18*F;const oe=this.leftArm.position;this.leftArm.position.set(oe.x-.06*R,oe.y-.3*R-.12*(1-Ot(1.05,1.25,u))*Ot(1,1.1,u),oe.z-.1*R),this.leftArm.rotation.set(-.9*R+.5*w,0,0),u>1.38&&(this.action="idle")}else if(this.action==="throw"&&g>0){const F=Ot(0,.22,u)*(1-Ot(.22,.34,u)),oe=Ot(.24,.42,u);this.rightArm.position.z+=F*.28-oe*.6,this.rightArm.position.y+=F*.16-oe*.06,this.rightArm.rotation.x=.55*F-.75*oe,this.rightArm.rotation.z=-.35*F}else if(this.action==="detonate"&&g>0){const F=Math.sin(Math.min(1,u/.32)*Math.PI);this.rightArm.position.z-=.16*F,this.rightArm.position.y-=.04*F,this.rightArm.rotation.x=-.5*F}else if(this.action==="heal"&&g>0){const F=Ot(0,.3,u)*(1-Ot(.78,1.02,u));this.rightArm.position.set(.3-.18*F,-.3+.1*F,-.18-.3*F),this.leftArm.position.set(-.34+.18*F,-.3+.08*F,-.18-.32*F),this.rightArm.rotation.x=-.5*F,this.leftArm.rotation.x=-.55*F,this.leftArm.rotation.z=.3*F}else if(this.action==="emote"){const F=Math.sin(u*13),oe=1-Ot(1.55,1.8,u);this.rightArm.position.y+=.16*oe,this.rightArm.position.z+=.06*oe,this.rightArm.rotation.z=(-1.15+F*.5)*oe,this.leftArm.rotation.z=.4*oe,this.weapon&&(this.weapon.rotation.x+=.55*oe),u>1.8&&(this.action="idle")}else if(this.action==="inspect"){const F=Ot(.08,.4,u)*(1-Ot(1.7,2.05,u));this.weapon&&this.weaponBase&&(this.weapon.rotation.y=this.weaponBase.rot[1]+.95*F,this.weapon.rotation.z=this.weaponBase.rot[2]-.55*F,this.weapon.rotation.x=this.weaponBase.rot[0]+.3*F,this.weapon.position.x=this.weaponBase.pos[0]-.14*F,this.weapon.position.z=this.weaponBase.pos[2]+.12*F),this.rightArm.rotation.z=-.45*F,this.leftArm.rotation.z=.35*F,u>2.1&&(this.action="idle")}else if(this.action==="celebrate"){const F=Ot(0,.25,u)*(1-Ot(1.1,1.45,u)),oe=Math.sin(u*14)*.07*F;this.rightArm.position.y+=.32*F+oe,this.rightArm.position.z+=.1*F,this.rightArm.rotation.z=-.95*F,this.rightArm.rotation.x=-.4*F,this.leftArm.position.y+=.1*F,this.leftArm.rotation.z=-.35*F,u>1.5&&(this.action="idle")}else this.action!=="idle"&&(this.action="idle");const X=!["block","reload","attack","throw","heal","detonate","inspect","celebrate"].includes(this.action);if(this.weapon&&!this.twoHanded&&X&&(this.leftArm.position.set(-.42,-.6,-.28),this.leftArm.rotation.set(.4,.15,-.1),hr(this.leftArm,.5)),!this.weapon&&this.action==="idle"&&(this.rightArm.position.set(.3,-.58,-.2),this.leftArm.position.set(-.3,-.58,-.2),this.rightArm.rotation.x=.9,this.leftArm.rotation.x=.9,this.rightArm.rotation.z=-.15,this.leftArm.rotation.z=.15),(this.dashLean??0)!==0){const F=this.dashLean;this.rig.rotation.z+=-F*.09,this.rightArm.rotation.z-=.3*F,this.leftArm.rotation.z-=.3*F,this.rightArm.position.x+=.05*F,this.dashLean=Math.abs(F)<.01?0:F*Math.max(0,1-a*5)}const Z=this.air??0;Z>.01&&(this.leftArm.position.y+=.12*Z,this.rightArm.position.y+=.08*Z,this.leftArm.rotation.x-=.55*Z,this.rightArm.rotation.x-=.35*Z),S>.01&&(this.rig.position.y=-.16*S,this.rightArm.position.y-=.05*S,this.leftArm.position.y-=.05*S);const q=T*(1-y*.9);if(q>.001&&(this.rightArm.position.x+=(.1-this.rightArm.position.x)*q,this.rightArm.position.y+=.12*q,this.rightArm.position.z+=.08*q),M>.01){const F=Math.sin(z)*.05*M;this.leftArm.position.z+=F,this.rightArm.position.z-=F,this.leftArm.position.y+=Math.abs(Math.cos(z))*.02*M,this.rightArm.position.y+=Math.abs(Math.sin(z))*.02*M,this.leftArm.position.x+=Math.sin(z)*.045*M}this.leftArm.position.y+=Math.sin(c/900)*.006,this.rightArm.position.y+=Math.sin(c/900+.8)*.006;const se=this.bob??0;if(this.rig.rotation.z=se>0?Math.sin(c/190)*.012*se:0,se>0&&(this.leftArm.position.y+=Math.sin(c/95)*.03*se,this.rightArm.position.y+=Math.sin(c/95+1.7)*.03*se),this.rig.rotation.x=-this.swayY*.0016,this.rig.rotation.y=-this.swayX*.0016,X&&v>=1){const F=xv(this);F&&vv(this,F)}this.action!=="attack"&&(hr(this.rightArm,this.weapon?.78:.42),hr(this.leftArm,this.twoHanded&&this.action!=="block"?.78:.3));const W=this.weapon;if(W){const F=W.userData;if(this.dualParts){const oe=this.action==="reload"?this.reloadHand%2===0?1:0:-1;this.dualParts.forEach((me,Xe)=>{const ht=Xe===oe;me.magazine&&me.magazineHome&&(me.magazine.position.y=me.magazineHome.y-(ht?y*.5:0),me.magazine.position.z=me.magazineHome.z+(ht?y*.12:0),me.magazine.visible=!ht||y<.92),me.slide&&me.slideHome&&(me.slide.position.z=me.slideHome.z+(ht?b*.06:Xe===0?m*.05:0))})}else F.magazine&&F.magazineHome&&(F.magazine.position.y=F.magazineHome.y-y*.5,F.magazine.position.z=F.magazineHome.z+y*.12,F.magazine.visible=y<.92),F.slide&&F.slideHome&&(F.slide.position.z=F.slideHome.z+Math.max(m*.05,b*.06));if(F.bolt&&F.boltHome&&(F.bolt.position.z=F.boltHome.z+b*.07),F.drum&&(F.drum.rotation.z=this.shotCount*1.05+b*1.2),F.barrels){const oe=s-this.lastShot<200?14:2;this.spin+=(oe-this.spin)*Math.min(1,a*6),F.barrels.rotation.z+=this.spin*a}F.flash&&this.action!=="shoot"&&(F.flash.visible=s-this.lastShot<60)}}}}function yv({camera:n,playerRoot:e,head:t,canvas:i}){n.position.set(0,1.62,0),e.add(n),t&&(t.visible=!1);const o=Mv(n),r=76;let s=0,a=0,l=!1,c=0,u=0,d=!1,f=0,h=0,_=0,g=0,m=1;const p=v=>{l&&(s-=v.movementX*.0022*m,a=Gt.clamp(a-v.movementY*.002*m,-1.35,1.35),f+=v.movementX,h+=v.movementY,n.rotation.set(a,s,0,"YXZ"))},y=()=>{l=document.pointerLockElement===i},b=()=>{!("ontouchstart"in window)&&document.pointerLockElement!==i&&i.requestPointerLock()};return i.addEventListener("click",b),document.addEventListener("mousemove",p),document.addEventListener("pointerlockchange",y),{camera:n,rig:o,get yaw(){return s},set yaw(v){s=v,n.rotation.set(a,s,0,"YXZ")},lookBy(v,R){s-=v*.004*m,a=Gt.clamp(a-R*.004*m,-1.35,1.35),f+=v*2.5,h+=R*2.5,n.rotation.set(a,s,0,"YXZ")},get sensitivity(){return m},set sensitivity(v){m=Math.min(3,Math.max(.2,Number(v)||1))},setAim(v){c=v?1:0},setScope(v){d=!!v},getSway(){return{x:_,y:g}},updateView(v,R){u+=(c-u)*Math.min(1,v*10);const w=d?1:0,T=r-u*24-w*26+(R?5:0);Math.abs(n.fov-T)>.03&&(n.fov+=(T-n.fov)*Math.min(1,v*9),n.updateProjectionMatrix()),_+=(f-_)*Math.min(1,v*14),g+=(h-g)*Math.min(1,v*14),f*=Math.max(0,1-v*8),h*=Math.max(0,1-v*8)},dispose(){i.removeEventListener("click",b),document.removeEventListener("mousemove",p),document.removeEventListener("pointerlockchange",y),document.pointerLockElement===i&&document.exitPointerLock()}}}const Sv=650,Ev=2200,Zu=9,bv=220,wv=2500,ju=13;function Tv(n,e,{grounded:t,sprinting:i}){return!t||!i||e<n.slideReadyAt||e<n.slideUntil?!1:(n.slideUntil=e+Sv,n.slideReadyAt=e+Ev,!0)}function Av(n,e){return e<n.dashReadyAt||e<n.dashUntil?!1:(n.dashUntil=e+bv,n.dashReadyAt=e+wv,!0)}const Rv="lucha-libre",Cv="lucha-libre:",tt={id:`local-${Math.random().toString(36).slice(2,9)}`,name:"Luchador",guest:!0,outfit:null,skinColor:15186073,shirtColor:3235228,creator:!1},zo=new Set,Cs=new Set,Pv=[],qn=new Map;let Na={},Ju=!1,xs=null,Ic=null;const Uc=new Set,Fa=new Set;function en(){return typeof window<"u"&&window.Legion&&window.Legion.SDK||null}function Dv(){try{return typeof document>"u"?!1:document.querySelector('script[src*="bloxity"], script[src*="legion"]')?!0:Object.prototype.hasOwnProperty.call(window,"Legion")}catch{return!1}}function Lv(n=4e3){const e=en();return e||!Dv()?Promise.resolve(e):new Promise(t=>{const i=Date.now(),o=setInterval(()=>{const r=en();(r||Date.now()-i>=n)&&(clearInterval(o),t(r))},100)})}function $i(n){return Cv+n}function Bt(n,e){for(const t of e)if(typeof n?.[t]=="function")return n[t].bind(n);return null}function fr(n){if(typeof n=="number"&&Number.isFinite(n))return n;if(typeof n=="string"){const e=n.trim().replace("#","");if(/^[0-9a-f]{6}$/i.test(e))return Number.parseInt(e,16);if(/^[0-9a-f]{3}$/i.test(e))return Number.parseInt(e.split("").map(t=>t+t).join(""),16)}return null}function Nc(n){if(!n||typeof n!="object")return null;const e=n.avatar&&typeof n.avatar=="object"?n.avatar:n,t=Number(e.armScale??e.armSize??e.avatarScale??e.scale);return{skinColor:fr(e.skinColor??e.skin??e.skinTone??e.bodyColor),shirtColor:fr(e.shirtColor??e.shirt??e.sleeveColor??e.torsoColor??e.topColor),sleeveColor:fr(e.sleeveColor??e.sleeve),gloveColor:fr(e.gloveColor??e.gloves??e.glove),pantsColor:fr(e.pantsColor??e.pants??e.legColor??e.legsColor),armScale:Number.isFinite(t)&&t>0?Math.min(1.3,Math.max(.8,t)):null}}function Qu(n){if(!n||typeof n!="object"||!n.id)return null;const e=Nc(n)??{},t={id:n.id,name:n.name??n.displayName??n.username??"Luchador",outfit:n.outfit??n.outfitKey??null,skinColor:e.skinColor,shirtColor:e.shirtColor};return e.sleeveColor!=null&&(t.sleeveColor=e.sleeveColor),e.gloveColor!=null&&(t.gloveColor=e.gloveColor),e.pantsColor!=null&&(t.pantsColor=e.pantsColor),e.armScale!=null&&(t.armScale=e.armScale),qn.set(n.id,{...qn.get(n.id)||{},...t}),t}function gr(n){try{n?.game?.setRoomPlayers?.(Array.from(qn.values()))}catch{}}async function nh(){const n=await Lv();if(n){if(!Ju)try{await n.init?.({gameSlug:Rv}),Ju=!0}catch{}try{xs=n.env??(typeof n.getEnv=="function"?await n.getEnv():null)??null}catch{xs=n.env??null}try{await n.game?.loadingStart?.()}catch{}let e=null;try{e=await n.auth?.getUser?.()}catch{}if(!e)try{e=await n.auth?.getGuest?.()}catch{}e&&typeof e=="object"&&(tt.id=e.id??e.playerId??tt.id,tt.name=e.name??e.displayName??e.username??tt.name,tt.guest=!!(e.guest??e.isGuest??!1),tt.creator=!!(e.isCreator??e.creator??e.role==="creator"));try{const l=await n.avatar?.getOutfitKey?.();l&&(tt.outfit=l,await n.character?.dress?.(l))}catch{}let t=null;try{t=await n.avatar?.getOutfit?.()}catch{}const i={...Nc(e),...Nc(t)};for(const l of["skinColor","shirtColor","sleeveColor","gloveColor","pantsColor","armScale"])i[l]!==null&&i[l]!==void 0&&(tt[l]=i[l]);try{const l=Bt(n.api,["loadData","getData","load","get"]),c=l?await l("profile"):null;c&&typeof c=="object"&&localStorage.getItem($i("profile"))===null&&localStorage.setItem($i("profile"),JSON.stringify(c))}catch{}try{n.chat?.onMessage?.(l=>{Pv.push({...typeof l=="object"?l:{text:String(l)},at:Date.now()})}),n.chat?.attachBubble?.(tt.id)}catch{}try{tt.env=xs}catch{}qn.set(tt.id,{id:tt.id,name:tt.name,outfit:tt.outfit,skinColor:tt.skinColor,shirtColor:tt.shirtColor}),gr(n);const o=n.game??n,r=Bt(o,["onPlayerJoin","onPlayerJoined"]),s=Bt(o,["onPlayerLeave","onPlayerLeft"]),a=Bt(o,["onPlayersChanged","onRoomPlayers","onRoomUpdate"]);if(r)try{r(l=>{if(Qu(l))for(const c of zo)c(l);gr(n)})}catch{}if(s)try{s(l=>{const c=typeof l=="object"?l?.id:l;if(c&&qn.delete(c))for(const u of Cs)u(l);gr(n)})}catch{}if(a)try{a(l=>{if(!Array.isArray(l))return;const c=new Set([tt.id]);for(const u of l){const d=!qn.has(u?.id);if(Qu(u)&&d&&u.id!==tt.id)for(const f of zo)f(u);c.add(u.id)}for(const u of[...qn.keys()])if(!c.has(u)&&qn.delete(u))for(const d of Cs)d({id:u});gr(n)})}catch{}try{await n.game?.loadingEnd?.(),n.game?.gameplayStart?.()}catch{}for(const l of zo)l();return tt}for(const e of zo)e();return tt}function ih(){return tt}function ul(n){return zo.add(n),()=>zo.delete(n)}function dl(n){return Cs.add(n),()=>Cs.delete(n)}function oh(n){if(n&&typeof n=="object"&&n.id){const e=qn.get(n.id)||{};qn.set(n.id,{...e,...n,outfit:e.outfit??tt.outfit,skinColor:e.skinColor??tt.skinColor,shirtColor:e.shirtColor??tt.shirtColor})}return Na={...Na,...n},gr(en()),Na}function hl(){return Array.from(qn.values())}function rh(n,e){localStorage.setItem($i(n),JSON.stringify(e));const t=Bt(en()?.api,["saveData","setData","save","put"]);if(t)try{Promise.resolve(t(n,e)).catch(()=>{})}catch{}}function sh(n,e=null){const t=localStorage.getItem($i(n));return t===null?e:JSON.parse(t)}function fl(){return tt.creator||!1}function ah(n=0){const e=Bt(en()?.api,["submitScore","sendScore","reportScore"]);if(e)try{Promise.resolve(e("kills",n)).catch(()=>{})}catch{}try{const t=JSON.parse(localStorage.getItem($i("leaderboard"))||"[]");t.push({id:tt.id,name:tt.name,kills:n,at:Date.now()}),t.sort((i,o)=>o.kills-i.kills),localStorage.setItem($i("leaderboard"),JSON.stringify(t.slice(0,50)))}catch{}return n}function ch(n={}){const e=Bt(en()?.api,["reportDeath","reportEvent"]);if(e)try{Promise.resolve(e("death",n)).catch(()=>{})}catch{}try{const t=JSON.parse(localStorage.getItem($i("deaths"))||"[]");t.push({at:Date.now(),id:tt.id,...n}),localStorage.setItem($i("deaths"),JSON.stringify(t.slice(-50)))}catch{}return!0}function lh(){try{en()?.game?.gameplayStart?.()}catch{}}function uh(){try{en()?.game?.gameplayStop?.()}catch{}}function Iv(){return xs}function dh(){const n=en(),e=Bt(n?.ui,["openMenu"])??Bt(n,["openMenu"]);if(e)try{return e(),Fc(!0),!0}catch{}const t=Bt(n?.portal,["showMenu"]);if(t)try{return t(!0),Fc(!0),!0}catch{}return!1}function hh(){const n=en(),e=Bt(n?.portal,["reportEscape","escape","onEscape"])??Bt(n,["reportEscape"]);if(e)try{Promise.resolve(e()).catch(()=>{})}catch{}return!0}function fh(n=!0){const e=en(),t=Bt(e?.portal,["showMenu"])??Bt(e?.ui,["showMenu"]);if(t)try{return t(!!n),Fc(!!n),!0}catch{}return dh()}function Uv(){return tt.outfit??null}function ph(){return{skinColor:tt.skinColor??null,shirtColor:tt.shirtColor??null,sleeveColor:tt.sleeveColor??null,gloveColor:tt.gloveColor??null,pantsColor:tt.pantsColor??null,armScale:tt.armScale??null,outfit:tt.outfit??null}}function Fc(n){try{Ic?.({open:n})}catch{}}function mh(n){Ic=n;const e=en(),t=e?.ui??e,i=Bt(t,["onMenuToggle","onMenuChange","onMenu"]);if(i)try{i(r=>n?.(typeof r=="object"?r:{open:!!r}))}catch{}const o=Bt(t,["onMenuClose"]);if(o)try{o(()=>n?.({open:!1}))}catch{}return()=>{Ic=null}}function gh(n){Uc.add(n);const e=en(),t=e?.character??e?.ui??e,i=Bt(t,["onReset","onCharacterReset","onResetCharacter"]);if(i)try{i(()=>Nv())}catch{}return()=>Uc.delete(n)}function Nv(){for(const n of[...Uc])try{n()}catch{}}function _h(n){Fa.add(n);const e=en(),t=e?.emotes??e?.character??e,i=Bt(t,["onEmote","onEmoteTriggered","onEmoteSelect"]);if(i)try{i(o=>{for(const r of[...Fa])try{r(o)}catch{}})}catch{}return()=>Fa.delete(n)}function Cr(n){const e=Bt(en()?.character,["dress"]);if(e&&n)try{Promise.resolve(e(n)).catch(()=>{})}catch{}return n??tt.outfit}function Oc(){const n=en()?.settings;if(!n)return{};if(typeof n.get=="function")try{return n.get()??{}}catch{return{}}return typeof n=="object"?n:{}}function xh(n){const e=en(),t=e?.settings??e,i=Bt(t,["onChange","onUpdate","onSettingsChange","subscribe"]);if(i)try{i(o=>n?.(o??Oc()))}catch{}try{n?.(Oc())}catch{}return()=>{}}function pl(n={}){const e=en(),t=e?.stats;for(const[r,s]of Object.entries(n)){if(s==null)continue;const a=t?Bt(t,["report","increment","set","track"]):null;if(a)try{Promise.resolve(a(r,s)).catch(()=>{})}catch{}}const i=e?.leaderboard,o=i?Bt(i,["submit","report","setScore","update","post"]):null;if(o)try{Promise.resolve(o(n)).catch(()=>{})}catch{}return n}typeof window<"u"&&(window.Boxity={init:nh,getPlayer:ih,onPlayerJoin:ul,onPlayerLeave:dl,sendPlayerState:oh,getRoomPlayers:hl,saveData:rh,loadData:sh,isCreator:fl,submitScore:ah,reportDeath:ch,gameplayStart:lh,gameplayStop:uh,getPlatformEnv:Iv,openMenu:dh,onMenu:mh,onReset:gh,onEmote:_h,dressOutfit:Cr,getSettings:Oc,onSettings:xh,reportStats:pl,reportEscape:hh,showMenu:fh,getOutfit:Uv,getAppearance:ph});const Oi=document.createElement("div");Oi.id="death-overlay";document.body.appendChild(Oi);const _n=document.querySelector("#world"),An=new Ax({canvas:_n,antialias:!0});An.setPixelRatio(Math.min(window.devicePixelRatio,2));An.shadowMap.enabled=!0;An.shadowMap.type=yd;An.outputColorSpace=Mn;const Je=new Dp;Je.background=new Qe(10213887);Je.fog=new jc(10213887,90,260);const Zt=new Nn(76,1,.1,500);Je.add(new Bp(14217983,6967612,2.15));const Ys=new Gp(16774105,3.2);Ys.position.set(-35,75,35);Ys.castShadow=!0;Ys.shadow.mapSize.set(2048,2048);Je.add(Ys);const Bn=(n,e=.82)=>new Le({color:n,roughness:e}),Ge=(n,e,t,i,o={})=>{const r=new ee(new rt(...e),Bn(t));return r.position.set(...i),r.castShadow=o.castShadow??!0,r.receiveShadow=o.receiveShadow??!0,n.add(r),r},vh=(n,e,t,i)=>{const o=new ee(new qi(...e),Bn(t));return o.rotation.x=-Math.PI/2,o.position.y=i,o.receiveShadow=!0,n.add(o),o},et=new he,Pt=new he;Je.add(et,Pt);vh(et,[18,18],4871520,65);Ge(et,[18,1.1,18],3752526,[0,64.35,0]);const Zi=Bn(3042776);Ge(et,[18,3.2,.5],3752526,[0,66.6,-8.9]);Ge(et,[.5,3.2,17.8],3752526,[-8.9,66.6,0]);Ge(et,[.5,3.2,6.3],3752526,[8.9,66.6,-5.75]);Ge(et,[.5,3.2,6.3],3752526,[8.9,66.6,5.75]);Ge(et,[18,.35,18],3752526,[0,68.35,0]);Ge(et,[13.5,1.05,.14],10475759,[0,67.15,-8.6]);Ge(et,[.14,1.05,12.5],10475759,[-8.6,67.15,0]);Ge(et,[.14,1.05,4.2],10475759,[8.6,67.15,-6.3]);Ge(et,[.14,1.05,4.2],10475759,[8.6,67.15,6.3]);Ge(et,[.6,4,.35],Zi,[8.9,66.9,-2.7]);Ge(et,[.6,4,.35],Zi,[8.9,66.9,2.7]);Ge(et,[.35,.35,5.4],16734017,[8.9,68.1,0]);Ge(et,[.24,.5,17.4],Zi,[-9.1,67.5,0]);Ge(et,[.24,.5,6],Zi,[9.1,67.5,-5.7]);Ge(et,[.24,.5,6],Zi,[9.1,67.5,5.7]);Ge(et,[6,2.3,2.4],3752526,[0,66.35,10.1]);Ge(et,[4.4,1.15,.3],10475759,[0,66.95,11.25]);Ge(et,[1.1,1.1,12.2],3752526,[0,66.9,-15.1]);Ge(et,[.3,2.7,1.5],Zi,[0,68.1,-20.7]);Ge(et,[.2,.45,3.6],3752526,[0,69.1,-20.3]);for(const n of[-3.7,3.7])Ge(et,[.32,.32,13.5],5660265,[n,63.5,.4]),Ge(et,[.16,1.3,.16],5660265,[n,64.2,3.4]),Ge(et,[.16,1.3,.16],5660265,[n,64.2,-2.6]);Ge(et,[.55,1.1,.55],2304047,[0,69.05,0]);const $s=new he;for(let n=0;n<4;n+=1){const e=new ee(new rt(.5,.08,11.2),Bn(1909030)),t=n*Math.PI/2;e.position.set(Math.sin(t)*5.4,0,Math.cos(t)*5.4),e.rotation.y=t,e.castShadow=!0,$s.add(e)}$s.position.set(0,69.65,0);et.add($s);const Ks=new he;for(const n of[-1,1]){const e=new ee(new rt(.08,2.3,.28),Bn(1909030));e.position.y=n*1.05,Ks.add(e)}Ks.position.set(.62,67.7,-20.7);et.add(Ks);function Fv(n){const e=new he;Ge(e,[3.4,2.6,7.5],3752526,[0,2.6,0]),Ge(e,[2.6,1.5,2.1],10475759,[0,3.35,4.1]),Ge(e,[.8,.8,6.5],3752526,[0,3,-6.2]),Ge(e,[.25,2.2,1.2],n,[0,4.3,-9]),Ge(e,[.2,.45,3.4],3752526,[0,5,-8.6]),Ge(e,[.4,.9,.4],2304047,[0,4.35,0]),Ge(e,[4.2,.5,.9],n,[0,3.3,.2]);for(const o of[-1.3,1.3])Ge(e,[.18,.18,6.2],5660265,[o,.95,.2]),Ge(e,[.14,1.2,.14],5660265,[o,1.55,2.1]),Ge(e,[.14,1.2,.14],5660265,[o,1.55,-1.7]);const t=new he;for(let o=0;o<4;o+=1){const r=new ee(new rt(.36,.06,8.2),Bn(1909030)),s=o*Math.PI/2;r.position.set(Math.sin(s)*4,0,Math.cos(s)*4),r.rotation.y=s,t.add(r)}t.position.y=4.95,e.add(t);const i=new he;for(const o of[-1,1]){const r=new ee(new rt(.07,1.9,.24),Bn(1909030));r.position.y=o*.9,i.add(r)}return i.position.set(.55,4.2,-9),e.add(i),{group:e,main:t,tail:i}}const ui=Fv(3042776);ui.group.position.set(27,60.5,-6);ui.group.rotation.y=.55;ui.group.visible=!1;Je.add(ui.group);function Ov(n,e,t,i=1){const o=new he,r=Bn(16055551);for(const[s,a,l,c]of[[0,0,0,2.8],[2.4,.2,.2,2.2],[-2.2,.1,.1,2.1],[.8,1.1,0,2.2]]){const u=new ee(new Xt(c,14,11),r);u.position.set(s,a,l),o.add(u)}o.position.set(n,e,t),o.scale.setScalar(i),et.add(o)}for(let n=0;n<17;n+=1){const e=n*Math.PI*2/17;Ov(Math.cos(e)*47,49+n%3*3,Math.sin(e)*47,1.7)}Ge(et,[.32,.32,.32],4474961,[-7,65.16,5]);const ml=new ee(new bt(.4,.46,1.85,16),Bn(9517624));ml.position.set(-7,66.15,5);ml.castShadow=!0;et.add(ml);const Mh=new ee(new Xt(.4,16,10),Bn(9517624));Mh.position.set(-7,67.05,5);et.add(Mh);Ge(et,[1,.12,.12],7830403,[-7,67.17,5]);const gl=[{shop:"guns",x:-6,z:-6.5,accent:"#7ec8ff",title:"🏪 ARMERÍA"},{shop:"supplies",x:0,z:-6.5,accent:"#7dffbd",title:"🎒 BOTIQUINES Y BOMBAS"},{shop:"abilities",x:6,z:-6.5,accent:"#d19bff",title:"⚡ TIENDA DE HABILIDADES"},{shop:"ammo",x:6,z:6.5,accent:"#ffd875",title:"🏪 TIENDA DE MUNICIÓN"}];function zv(n,e){const t=document.createElement("canvas");t.width=512,t.height=160;const i=t.getContext("2d");i.fillStyle="#101827",i.fillRect(0,0,512,160),i.strokeStyle=e,i.lineWidth=10,i.strokeRect(8,8,496,144),i.textAlign="center";let o=46;for(i.font=`bold ${o}px Inter, sans-serif`;i.measureText(n).width>470&&o>22;)o-=4,i.font=`bold ${o}px Inter, sans-serif`;i.fillStyle=e,i.fillText(n,256,72),i.fillStyle="#ffd875",i.font="bold 34px Inter, sans-serif",i.fillText("[E] Abrir tienda",256,126);const r=new Fp(t);return r.colorSpace=Mn,r}for(const n of gl){const e=new he;Ge(e,[2.9,1,1.9],6122322,[0,.5,0]),Ge(e,[2.9,1,1.9],6714714,[0,1.5,0]),Ge(e,[2.7,.9,1.7],5595979,[0,2.45,0]);for(const[i,o]of[[-1.2,-.7],[1.2,-.7],[-1.2,.7],[1.2,.7]])Ge(e,[.16,.16,.16],3094056,[i,2.98,o]);const t=new ee(new qi(3.1,1),new Ut({map:zv(n.title,n.accent),side:ln}));t.position.set(0,3.55,.1),t.rotation.x=-.22,e.add(t),e.position.set(n.x,65,n.z),et.add(e)}for(const[n,e,t,i]of[[0,-8.85,18,.24],[0,8.85,18,.24],[-8.85,0,.24,18],[8.85,0,.24,18]])Ge(et,[t,.22,i],14150133,[n,66.05,e]),Ge(et,[t,.18,i],12573162,[n,65.55,e]),Ge(et,[t,.85,i],15923452,[n,65.85,e]);const Oa=new Map;function _l(n,e={}){const t=`${n}|${e.transparent?1:0}|${e.opacity??1}|${e.roughness??.82}|${e.metalness??.15}`;return Oa.has(t)||Oa.set(t,new Le({color:n,roughness:e.roughness??.82,metalness:e.metalness??.15,transparent:!!e.transparent,opacity:e.opacity??1})),Oa.get(t)}function fe(n,e,t,i,o={}){const r=new ee(new rt(...e),_l(t,o));return r.position.set(...i),r.castShadow=o.castShadow??!1,r.receiveShadow=o.receiveShadow??!0,n.add(r),r}function On(n,e,t,i,o,r,s={}){const a=new ee(new bt(e,t,i,s.segments??10),_l(o,s));return a.position.set(...r),a.castShadow=s.castShadow??!1,a.receiveShadow=!0,n.add(a),a}function Ii(n,e,t,i,o={}){const r=new ee(new Xt(e,o.segments??9,Math.max(6,(o.segments??9)-2)),_l(t,o));return r.position.set(...i),r.castShadow=o.castShadow??!1,r.receiveShadow=!0,n.add(r),r}vh(Pt,[200,200],6928482,0);Ge(Pt,[20,.14,20],15323798,[0,.07,0]);for(const[n,e]of[[-13,0],[13,0],[0,-13],[0,13]])Ge(Pt,[5,.1,5],13877401,[n,.08,e]);const Ct=new he;Ct.position.set(0,0,-25);fe(Ct,[11.6,.5,11.6],8014372,[0,.25,0],{castShadow:!0});fe(Ct,[11,.12,11],15128509,[0,.56,0],{castShadow:!0});fe(Ct,[2.6,.03,2.6],12729147,[0,.63,0]);fe(Ct,[1.5,.03,1.5],3027768,[0,.64,0]);for(const[n,e,t,i]of[[0,5.42,11,.36],[0,-5.42,11,.36],[5.42,0,.36,11],[-5.42,0,.36,11]])fe(Ct,[t,.56,i],11750214,[n,.28,e],{castShadow:!0});const xl=[[-5.2,-5.2],[5.2,-5.2],[-5.2,5.2],[5.2,5.2]];for(const[n,e]of xl){fe(Ct,[.34,2.6,.34],13189955,[n,1.86,e],{castShadow:!0}),fe(Ct,[.46,.16,.46],9383727,[n,3.2,e]);for(const t of[1.06,1.66,2.26])fe(Ct,[.42,.3,.42],2572687,[n,t,e])}for(const n of[1.05,1.65,2.25]){for(const e of[-5.2,5.2])fe(Ct,[10.4,.075,.075],15325373,[0,n,e]);for(const e of[-5.2,5.2])fe(Ct,[.075,.075,10.4],15325373,[e,n,0])}for(const[n,e]of xl)fe(Ct,[.1,.1,.26],14147043,[n,1.66,e+.26]),fe(Ct,[.26,.1,.1],14147043,[n+.26,1.66,e]);fe(Ct,[.1,1,.1],7304057,[6.3,.5,6.26]);fe(Ct,[.1,1,.1],7304057,[7.3,.5,6.26]);for(let n=0;n<4;n+=1)fe(Ct,[.9,.06,.12],10133928,[6.8,.15+n*.15,6.5-n*.16]);fe(Ct,[.14,1.1,.14],3948616,[-5.2,3.7,-5.2]);fe(Ct,[.5,.34,.5],16765515,[-5.2,4.4,-5.2]);fe(Ct,[.2,.1,.2],3027768,[-5.2,4.62,-5.2]);for(const n of[-8.6,8.6])fe(Ct,[.18,4.6,.18],4869975,[n,2.3,5.2],{castShadow:!0}),fe(Ct,[1.5,.09,.09],4869975,[n+(n<0?.7:-.7),4.5,5.2]),fe(Ct,[.56,.3,.42],2830132,[n+(n<0?1.35:-1.35),4.4,5.2]),fe(Ct,[.4,.2,.06],16774084,[n+(n<0?1.35:-1.35),4.4,5.44]);Pt.add(Ct);const jt=new he;jt.position.set(0,0,12);fe(jt,[3.2,.35,3.2],10133928,[0,.17,0],{castShadow:!0});On(jt,1.25,1.35,.5,12107461,[0,.55,0],{segments:14});On(jt,1.1,1.1,.12,4831462,[0,.78,0],{transparent:!0,opacity:.7,roughness:.2,segments:14});On(jt,.16,.2,1.1,12107461,[0,1.2,0],{segments:10});On(jt,.62,.68,.22,12107461,[0,1.8,0],{segments:14});On(jt,.5,.5,.1,4831462,[0,1.94,0],{transparent:!0,opacity:.7,roughness:.2,segments:14});for(let n=0;n<3;n+=1){const e=On(jt,.035,.035,.5,10213887,[Math.cos(n*2.1)*.18,2.2,Math.sin(n*2.1)*.18],{segments:6});e.rotation.x=Math.cos(n*2.1)*.25,e.rotation.z=Math.sin(n*2.1)*.25}for(let n=0;n<8;n+=1)fe(jt,[1.5,.07,1.05],n%2?11054515:10133928,[Math.sin(n*1.7)*2.6,.04,3.4+n*1.35]);for(const[n,e,t]of[[-2.6,-1.4,1.7],[2.6,-1.4,1.7],[-2.6,1.6,1.7],[2.6,1.6,1.7],[0,2.6,2.2],[0,-2.6,2.2]])fe(jt,[t,.66,.5],4160836,[n,.33,e],{castShadow:!0});for(const n of[-4.6,4.6])fe(jt,[.09,.44,.55],2830132,[n-.6,.22,0]),fe(jt,[.09,.44,.55],2830132,[n+.6,.22,0]),fe(jt,[1.7,.06,.16],10251069,[n,.45,-.14]),fe(jt,[1.7,.06,.16],10251069,[n,.45,.02]),fe(jt,[1.7,.06,.16],10251069,[n,.45,.18]),fe(jt,[1.7,.16,.06],10251069,[n,.72,-.24]),fe(jt,[1.7,.16,.06],10251069,[n,.92,-.24]);Pt.add(jt);for(const[n,e,t]of[[-10,16,1],[10,19,1.15],[-14,-2,.95]]){const i=new he;i.position.set(n,0,e),i.scale.setScalar(t),fe(i,[.3,.22,.5],6045736,[-.18,.08,.1]),fe(i,[.5,.22,.3],6045736,[.16,.08,-.12]),On(i,.24,.34,1.5,7031343,[0,.95,0],{segments:8,castShadow:!0}),On(i,.18,.26,1.3,7031343,[.07,2.2,.05],{segments:8,castShadow:!0}),Ii(i,.16,6045736,[-.2,1.5,.14],{segments:8});const o=fe(i,[1.5,.14,.14],7031343,[.5,2.9,.1]);o.rotation.z=-.5;const r=fe(i,[.14,.14,1.2],7031343,[-.35,2.7,-.1]);r.rotation.x=.45;const s=fe(i,[.9,.12,.12],7031343,[.9,3.3,.15]);s.rotation.z=-.8,Ii(i,1.15,4165450,[.1,3.7,0],{segments:10,castShadow:!0}),Ii(i,.85,5088090,[-.75,3.3,.2],{segments:9}),Ii(i,.8,3504705,[.75,3.25,-.15],{segments:9}),Ii(i,.5,5088090,[.15,4.4,.1],{segments:8}),Ii(i,.09,15227226,[-.5,3.1,.45],{segments:6}),Ii(i,.09,15905076,[.85,3.5,.4],{segments:6}),Pt.add(i)}for(const[n,e]of[[-8,8],[8,8],[-8,-8],[8,-8]]){const t=new he;t.position.set(n,0,e),On(t,.3,.4,.5,3948616,[0,.25,0],{segments:10}),On(t,.09,.13,2.6,2830132,[0,1.75,0],{segments:10,castShadow:!0}),fe(t,[.44,.07,.16],2830132,[.22,2.95,0]),fe(t,[.4,.4,.4],1909030,[0,3.25,0]);for(const[r,s]of[[.14,0],[-.14,0],[0,.14],[0,-.14]])fe(t,[.2,.3,.02],16771496,[r,3.25,s],{transparent:!0,opacity:.85,roughness:.3});const i=On(t,.02,.3,.24,1909030,[0,3.56,0],{segments:4});i.rotation.y=Math.PI/4;const o=Ii(t,.07,16774084,[0,3.22,0],{segments:8});o.material=new Ut({color:16771496}),Pt.add(t)}const vl=[],ed=[16747110,16042594,6924776,12684e3,7653524,15896495],yh={transparent:!0,opacity:.6,roughness:.15,metalness:.4};function Uo(n,e,t,i,o){const r=new he;fe(r,[.95,.95,.1],15984335,[0,0,0]),fe(r,[.72,.72,.06],10216179,[0,0,.05],yh),fe(r,[1.14,.1,.16],13616043,[0,-.56,.06]),o&&(fe(r,[.28,.82,.05],7420448,[-.66,0,.05]),fe(r,[.28,.82,.05],7420448,[.66,0,.05])),r.position.set(e,2.45,t),r.rotation.y=i,n.add(r)}for(let n=0;n<16;n+=1){const e=n*Math.PI*2/16,t=Math.cos(e)*42,i=Math.sin(e)*42,o=n%3===0?9:7,r=n%3===0?8:7,s=3.5+n%3*.25,a=new he,l=s+.55;fe(a,[o+.35,.5,r+.35],9407364,[0,.25,0],{castShadow:!0}),fe(a,[o,s,r],ed[n%ed.length],[0,s/2+.5,0],{castShadow:!0});for(const f of[-1,1])for(const h of[-1,1])fe(a,[.3,s,.3],15984335,[f*(o/2-.15),s/2+.5,h*(r/2-.15)],{castShadow:!0});const c=r/2+.03;if(fe(a,[1.56,2.34,.14],7160867,[0,1.5,c],{castShadow:!0}),fe(a,[.68,2.12,.1],9067051,[-.37,1.45,c+.05]),fe(a,[.68,2.12,.1],9067051,[.37,1.45,c+.05]),fe(a,[.06,.22,.06],16765515,[-.13,1.4,c+.13]),fe(a,[.06,.22,.06],16765515,[.13,1.4,c+.13]),fe(a,[2.1,.16,1.1],11575434,[0,.58,c+.55],{castShadow:!0}),Uo(a,-o*.31,r/2+.06,0,!0),Uo(a,o*.31,r/2+.06,0,!0),Uo(a,o/2+.06,r*.2,-Math.PI/2,!1),Uo(a,o/2+.06,-r*.2,-Math.PI/2,!1),Uo(a,-o/2-.06,r*.2,Math.PI/2,!1),Uo(a,0,-r/2-.06,Math.PI,!1),n%3===0){fe(a,[1.7,.1,.9],9069112,[o*.31,1.85,r/2+.45],{castShadow:!0});for(let f=0;f<3;f+=1)fe(a,[.05,.4,.05],3948616,[o*.31-.7+f*.7,2.1,r/2+.86])}fe(a,[o+.5,.14,r+.5],10248010,[0,l-.07,0],{castShadow:!0});for(const[f,h,_,g]of[[0,(r+.5)/2-.09,o+.5,.18],[0,-((r+.5)/2-.09),o+.5,.18],[(o+.5)/2-.09,0,.18,r+.5],[-((o+.5)/2-.09),0,.18,r+.5]])fe(a,[_,.34,g],8733767,[f,l+.14,h]);fe(a,[.66,1.15,.66],10571839,[o*.24,l+.5,-r*.18],{castShadow:!0}),fe(a,[.8,.14,.8],7224110,[o*.24,l+1.1,-r*.18]),fe(a,[.16,.16,.5],8211002,[o*.24,l+.72,-r*.18-.4]);const u=4,d=r/2+.05;for(let f=0;f<5;f+=1){const h=l*(5-f)/5,_=d+(f+.5)*u/5;fe(a,[2.1,h,u/5+.04],11963232,[0,h/2,_],{castShadow:f===0})}for(const f of[-1,1])fe(a,[.08,.08,u],6042668,[f*1,l*.5+.45,d+u/2]);fe(a,[.1,.5,.1],3948616,[-o*.31,2.75,r/2+.62]),fe(a,[.6,.42,.05],3027768,[-o*.31,2.52,r/2+.66]),a.position.set(t,0,i),a.rotation.y=-e,Pt.add(a),vl.push({x:t,z:i,angle:e,width:o,depth:r,roofHeight:l,stairLength:u})}const za=Ws.filter(n=>n.type==="melee"&&n.id!=="fists");for(let n=0;n<za.length;n+=1){const e=n*Math.PI*2/za.length,t=za[n],i=t.createMesh();i.scale.setScalar(.85),i.position.set(Math.cos(e)*15,.65,Math.sin(e)*15-5),i.rotation.y=e,i.userData.weaponId=t.id,Pt.add(i);const o=new ee(new bt(.42,.42,.08,20),Bn(16766814));o.position.set(i.position.x,.05,i.position.z),Pt.add(o)}const Ml=[];function di(n,e){let t=0;for(const i of vl){const o=n-i.x,r=e-i.z,s=Math.cos(i.angle),a=Math.sin(i.angle),l=o*s+r*a,c=-o*a+r*s;Math.abs(l)<=i.width/2&&Math.abs(c)<=i.depth/2&&(t=Math.max(t,i.roofHeight));const u=i.depth/2+.05,d=u+i.stairLength;if(Math.abs(l)<1.15&&c>=u&&c<=d){const f=(c-u)/i.stairLength;t=Math.max(t,i.roofHeight*(1-f))}}Math.abs(n)<5.8&&e<=-19.2&&e>=-30.8&&(t=Math.max(t,.6)),Math.abs(n)>6.2&&Math.abs(n)<7.4&&e<-17.6&&e>=-19.2&&(t=Math.max(t,.6*Math.min(1,(-17.6-e)/1.6)));for(const i of Ml)Math.abs(n-i.x)<=i.hx&&Math.abs(e-i.z)<=i.hz&&(t=Math.max(t,i.h));return t}const nn=.45,Pn=[],nr=[];for(const n of gl)Pn.push({minX:n.x-1.5,maxX:n.x+1.5,minZ:n.z-1,maxZ:n.z+1,bottom:65,top:68.1});Pn.push({minX:-1.7,maxX:1.7,minZ:10.3,maxZ:13.7,bottom:0,top:.9});for(const n of[-4.6,4.6])Pn.push({minX:n-.95,maxX:n+.95,minZ:11.55,maxZ:12.45,bottom:0,top:1});for(const[n,e]of[[-10,16],[10,19],[-14,-2]])nr.push({x:n,z:e,r:.45,bottom:0,top:6});for(const[n,e]of[[-8,8],[8,8],[-8,-8],[8,-8]])nr.push({x:n,z:e,r:.3,bottom:0,top:3.7});for(const[n,e]of xl)nr.push({x:n,z:e-25,r:.42,bottom:0,top:3.3});for(const n of[-8.6,8.6])nr.push({x:n,z:-19.8,r:.32,bottom:0,top:4.7});nr.push({x:-7,z:5,r:.6,bottom:65,top:67.2});const Bv=3816770;function ir(n,e,t,i){fe(Pt,[t,.06,i],Bv,[n,.03,e])}function kn(n,e,t,i){fe(Pt,[t,.1,i],11581117,[n,.05,e])}function yl(n,e,t){for(let i=n;i<=e;i+=3.4)fe(Pt,[1.7,.02,.2],15913547,[i,.07,t])}function Sl(n,e,t){for(let i=n;i<=e;i+=3.4)fe(Pt,[.2,.02,1.7],15913547,[t,.07,i])}ir(19.9,-25,28.2,6);ir(-19.9,-25,28.2,6);ir(0,24,68,6);ir(-34,-.5,6,55);ir(34,-.5,6,55);ir(0,-14.6,6,9.6);yl(7.4,33,-25);yl(-33,-7.4,-25);yl(-32,32,24);Sl(-26,25,-34);Sl(-26,25,34);Sl(-18,-11.5,0);kn(19.9,-28.7,28.2,1.3);kn(19.9,-21.3,28.2,1.3);kn(-19.9,-28.7,28.2,1.3);kn(-19.9,-21.3,28.2,1.3);kn(0,20.7,68,1.3);kn(0,27.3,68,1.3);kn(-36.6,-.5,1.3,55);kn(-30.3,-.5,1.3,55);kn(36.6,-.5,1.3,55);kn(30.3,-.5,1.3,55);kn(-3.7,-14.6,1.3,9.6);kn(3.7,-14.6,1.3,9.6);for(const[n,e,t,i]of[[0,-47.5,97,1],[0,47.5,97,1],[-47.5,0,1,97],[47.5,0,1,97]])fe(Pt,[t,3,i],9407364,[n,1.5,e],{castShadow:!0}),fe(Pt,[t+.2,.25,i+.2],7224110,[n,3.12,e]),Pn.push({minX:n-t/2,maxX:n+t/2,minZ:e-i/2,maxZ:e+i/2,bottom:0,top:3});function Sh(n,e,t,i,o,r){fe(Pt,[t,o,i],r,[n,o/2,e],{castShadow:!0}),fe(Pt,[t+.2,.14,i+.2],7224110,[n,o+.07,e]),Pn.push({minX:n-t/2,maxX:n+t/2,minZ:e-i/2,maxZ:e+i/2,bottom:0,top:o}),Ml.push({x:n,z:e,hx:t/2,hz:i/2,h:o})}for(const[n,e,t,i,o,r]of[[13,-25,5,.7,2.4,10248010],[-13,-25,5,.7,2.4,10248010],[22,-21.5,6,.7,1.35,11054515],[-22,-28.5,6,.7,1.35,11054515],[12,21.5,6,.7,1.35,11054515],[-12,26.5,6,.7,1.35,11054515],[30.9,-12,.7,5,2.4,10248010],[-30.9,10,.7,5,2.4,10248010],[16,8,4,.7,1.35,11054515],[-16,8,4,.7,1.35,11054515]])Sh(n,e,t,i,o,r);for(const[n,e]of[[8,-21.5],[-8,-28.5],[18,26.5],[-18,21.5],[31.5,16],[-31.5,-16],[-2.9,-17]])Sh(n,e,2.4,.55,.95,13225684);function zr(n,e,t,i=!1){const o=new he;fe(o,[4.2,.72,1.8],t,[0,.66,0],{castShadow:!0}),fe(o,[2.2,.6,1.62],10216179,[-.1,1.28,0],yh),fe(o,[2.3,.5,1.7],t,[-.1,1.66,0],{castShadow:!0});for(const[a,l]of[[1.35,.82],[-1.35,.82],[1.35,-.82],[-1.35,-.82]]){const c=On(o,.33,.33,.24,1909030,[a,.33,l],{segments:10});c.rotation.x=Math.PI/2}fe(o,[.1,.16,.42],16774084,[2.12,.72,.55]),fe(o,[.1,.16,.42],16774084,[2.12,.72,-.55]),fe(o,[.1,.14,.42],12729147,[-2.12,.72,.55]),fe(o,[.1,.14,.42],12729147,[-2.12,.72,-.55]),o.position.set(n,0,e),i&&(o.rotation.y=Math.PI/2),Pt.add(o);const r=i?1.05:2.2,s=i?2.2:1.05;Pn.push({minX:n-r,maxX:n+r,minZ:e-s,maxZ:e+s,bottom:0,top:1.4}),Ml.push({x:n,z:e,hx:r,hz:s,h:1.4})}zr(24,-26.9,12729147);zr(-24,-23.1,3042776);zr(28,25.8,15315516);zr(-28,22.2,5088090);zr(2.2,-12.4,3042776,!0);function kv(n){n.updateWorldMatrix(!0,!0);const e=new Map,t=[];n.traverse(i=>{i.isMesh&&!i.userData.weaponId&&t.push(i)});for(const i of t){const o=i.geometry.clone().applyMatrix4(i.matrixWorld),r=i.material.uuid;e.has(r)||e.set(r,{material:i.material,geometries:[],casts:!1});const s=e.get(r);s.geometries.push(o),s.casts=s.casts||i.castShadow}for(const i of t)i.removeFromParent(),i.geometry.dispose();for(const{material:i,geometries:o,casts:r}of e.values()){const s=o.length>1?Rx(o):o[0];if(!s)continue;const a=new ee(s,i);a.castShadow=r,a.receiveShadow=!0,n.add(a);for(const l of o)l!==s&&l.dispose()}}kv(Pt);function Ps(n){const e=n.y+1.7;for(const t of Pn){if(n.y>=t.top-.55||e<=t.bottom)continue;const i=Math.max(t.minX,Math.min(n.x,t.maxX)),o=Math.max(t.minZ,Math.min(n.z,t.maxZ)),r=n.x-i,s=n.z-o,a=r*r+s*s;if(!(a>=nn*nn))if(a>1e-6){const l=Math.sqrt(a);n.x=i+r/l*nn,n.z=o+s/l*nn}else{const l=n.x-t.minX,c=t.maxX-n.x,u=n.z-t.minZ,d=t.maxZ-n.z,f=Math.min(l,c,u,d);f===l?n.x=t.minX-nn:f===c?n.x=t.maxX+nn:f===u?n.z=t.minZ-nn:n.z=t.maxZ+nn}}for(const t of nr){if(n.y>=t.top-.55||e<=t.bottom)continue;const i=n.x-t.x,o=n.z-t.z,r=i*i+o*o,s=t.r+nn;if(r>=s*s||r<=1e-6)continue;const a=Math.sqrt(r);n.x=t.x+i/a*s,n.z=t.z+o/a*s}for(const t of vl){if(n.y>=t.roofHeight-.55)continue;const i=n.x-t.x,o=n.z-t.z,r=Math.cos(t.angle),s=Math.sin(t.angle),a=i*r+o*s,l=-i*s+o*r,c=t.width/2,u=t.depth/2,d=Math.max(-c,Math.min(a,c)),f=Math.max(-u,Math.min(l,u)),h=a-d,_=l-f,g=h*h+_*_;if(g>=nn*nn)continue;let m=a,p=l;if(g>1e-6){const y=Math.sqrt(g);m=d+h/y*nn,p=f+_/y*nn}else{const y=c+nn-Math.abs(a),b=u+nn-Math.abs(l);y<b?m=(a<0?-1:1)*(c+nn):p=(l<0?-1:1)*(u+nn)}n.x=t.x+m*r-p*s,n.z=t.z+m*s+p*r}}function td(n,e,t={}){return{shirt:n??3503301,skin:e??14989722,sleeve:t.sleeve??null,glove:t.glove??null,pants:t.pants??3160912,armScale:Gt.clamp(Number(t.armScale)||1,.8,1.3)}}function Zs(n=3503301,e=14989722,t={}){const i=td(n,e,t),o=new he,r=new Le({color:i.shirt,roughness:.78}),s=new Le({color:i.skin,roughness:.72}),a=new Le({color:i.pants,roughness:.82}),l=new ee(new yn(.64,1.28,.36,3,.09),r);l.position.y=1.03,l.castShadow=!0,o.add(l);const c=new ee(new yn(.46,.46,.46,3,.1),s);c.position.y=1.8,c.castShadow=!0,o.add(c);const u=new Le({color:1843496,roughness:.4});for(const _ of[-1,1]){const g=new ee(new yn(.07,.09,.02,2,.01),u);g.position.set(_*.11,.04,-.23),c.add(g)}const d=i.armScale;for(const _ of[-1,1]){const g=new he,m=new ee(new yn(.2*d,1,.2*d,3,.07),r);m.position.y=-.5,g.add(m);const p=new ee(new yn(.21*d,.08,.21*d,3,.04),r.clone());p.material.color.multiplyScalar(.62),p.position.y=-1.02,g.add(p);const y=i.glove!=null?new Le({color:i.glove,roughness:.68}):s,b=new ee(new yn(.18*d,.24,.18*d,3,.055),y);b.position.y=-1.18,g.add(b);const v=new ee(new bt(.085*d,.085*d,.08,12),new Le({color:15920608,roughness:.9}));v.position.y=-1.04,g.add(v),g.position.set(_*.43,1.58,0),o.add(g)}const f=[];for(const _ of[-1,1]){const g=new ee(new yn(.22,.72,.24,3,.07),a);g.position.set(_*.17,.36,0),o.add(g),f.push(g)}return{root:o,head:c,body:l,legs:f,setAppearance:_=>{const g=td(_?.shirt??i.shirt,_?.skin??i.skin,{sleeve:_?.sleeve??i.sleeve,glove:_?.glove??i.glove,pants:_?.pants??i.pants,armScale:_?.armScale??i.armScale});r.color.set(g.shirt),s.color.set(g.skin),a.color.set(g.pants);for(const m of o.children)if(m.isGroup&&m.children.length>=3){const p=m.children[1],y=m.children[2];p?.material!==r&&p?.material?.color&&p.material.color.set(g.shirt).multiplyScalar(.62),y?.material!==s&&y?.material?.color&&g.glove!=null&&y.material.color.set(g.glove)}},spec:i}}function Hv(){const n=new he,e=new ee(new qi(1.1,.16),new Ut({color:2106412,transparent:!0,opacity:.85,side:ln,depthWrite:!1}));n.add(e);const t=new ee(new qi(1.02,.1),new Ut({color:4906624,side:ln,depthWrite:!1}));return t.position.z=.012,t.renderOrder=1,n.add(t),{group:n,fill:t}}const yi=await nh()??ih(),He=sh("profile",{}),Sr={pistol:{mag:12,reserve:36},revolver:{mag:6,reserve:24},duals:{mag:24,reserve:72},ak27:{mag:30,reserve:90},shotgun:{mag:6,reserve:24},sniper:{mag:5,reserve:20},mg:{mag:100,reserve:200}},vs=["bandage","medkit"],Gv=["grenade","bomb","molotov","c4"],nd=Array.isArray(He.ownedWeapons)?He.ownedWeapons:[],P={gameMode:He.gameMode==="teams"?"teams":"ffa",health:Number(He.health)||100,maxHealth:Number(He.maxHealth)||100,money:Number(He.money)||0,kills:Number(He.kills)||0,rebirths:Number(He.rebirths)||0,strength:Number(He.strength)||0,weaponId:Jt[He.weaponId]?He.weaponId:"fists",ownedWeapons:Array.isArray(He.ownedWeapons)?[...new Set(["fists","pistol","ak27",...He.ownedWeapons])]:["fists","pistol","ak27"],ownedItems:Array.isArray(He.ownedItems)?[...new Set(["rookie-belt",...He.ownedItems])]:["rookie-belt"],itemId:He.itemId||"rookie-belt",supplies:{bandage:Math.max(0,Number(He.supplies?.bandage??0))||0,energy:Math.max(0,Number(He.supplies?.energy??0))||0,medkit:Math.max(0,Number(He.supplies?.medkit??1))||0,grenade:Math.max(0,Number(He.supplies?.grenade??0))||0,bomb:Math.max(0,Number(He.supplies?.bomb??1))||0,molotov:Math.max(0,Number(He.supplies?.molotov??0))||0,c4:Math.max(0,Number(He.supplies?.c4??0))||0,vest:Math.max(0,Number(He.supplies?.vest??0))||0},shield:Math.max(0,Number(He.shield??0))||0,abilities:He.abilities&&typeof He.abilities=="object"?{...He.abilities}:{},equippedAbility:ll[He.equippedAbility]?He.equippedAbility:null,specialty:["ammo","medic","shield","scout"].includes(He.specialty)?He.specialty:"scout",pistolId:Jt[He.pistolId]?.category==="pistols"&&nd.includes(He.pistolId)?He.pistolId:"pistol",rifleId:Jt[He.rifleId]?.category==="rifles"&&nd.includes(He.rifleId)?He.rifleId:"ak27",utilityId:vs.includes(He.utilityId)?He.utilityId:"medkit",explosiveId:zn[He.explosiveId]?.slot==="explosive"?He.explosiveId:"bomb",slot:["melee","gun1","gun2","explosive","heal"].includes(He.slot)?He.slot:"gun1",ammo:Object.fromEntries(Object.entries(Sr).map(([n,e])=>[n,{mag:Math.min(e.mag,Math.max(0,Number(He.ammo?.[n]?.mag??e.mag)))||0,reserve:Math.max(0,Number(He.ammo?.[n]?.reserve??e.reserve))||0}]))};P.maxHealth=Math.max(100,P.maxHealth);P.health=Math.min(P.maxHealth,P.health);const Pr=Zs(yi.shirtColor??3503301,yi.skinColor??14989722);Je.add(Pr.root);const ye=yv({camera:Zt,playerRoot:Pr.root,head:Pr.head,canvas:_n});function Eh(n={}){return{shirt:n.shirtColor??yi.shirtColor??3503301,skin:n.skinColor??yi.skinColor??14989722,sleeve:n.sleeveColor??null,glove:n.gloveColor??null,pants:n.pantsColor??3160912,armScale:n.armScale??1}}function Vv(){const n=ph?.()??{},e=Eh(n);yi.skinColor=e.skin,yi.shirtColor=e.shirt,Pr.setAppearance(e),ye.rig.setPalette(e),n.outfit?Cr(n.outfit):Cr(yi.outfit??null)}Vv();const $=Pr.root;$.position.set(0,65,8);const si=new he,Wv=new ee(new Xt(1.7,18,10,0,Math.PI*2,0,Math.PI/2),new Le({color:16736109,roughness:.85,side:ln}));si.add(Wv);const bh=[];for(let n=0;n<6;n+=1){const e=n*Math.PI/3;bh.push(new D(Math.cos(e)*1.6,.1,Math.sin(e)*1.6),new D(0,-2.2,0))}si.add(new Np(new tn().setFromPoints(bh),new Qc({color:2830132})));si.position.y=3.6;si.visible=!1;$.add(si);const wi=new ee(new li(.95,.06,10,32),new Ut({color:16777215,transparent:!0,opacity:.85}));wi.rotation.x=-Math.PI/2;wi.position.y=.18;wi.visible=!1;$.add(wi);const St=[];let Mt="sky",fn=0,on=!1,id=!1,od=0,rd=0,sd=0,ad=0,El=!1,ao=!1,Bo=null,cd=0,bl=!1,zi=65,Ni=!1,pn=null,Ba=0,wh=0,pr="pistols",wl=0,Si=1,Jn=!1,or=!1,Ds=!1,Th=0,Qn=new Map,xo=!1,Ah=0,Gi=!1,zc=0,ai=!1,_r=0;const Xv=24e4,ne={room:document.querySelector("#room-count"),status:document.querySelector("#room-status"),health:document.querySelector("#health"),damage:document.querySelector("#damage"),money:document.querySelector("#money"),kills:document.querySelector("#kills"),medkits:document.querySelector("#medkits"),bombs:document.querySelector("#bombs"),shield:document.querySelector("#shield"),ability:document.querySelector("#ability"),rebirths:document.querySelector("#rebirths"),rebirth:document.querySelector("#rebirth"),zone:document.querySelector("#zone"),weapon:document.querySelector("#weapon-label"),ammo:document.querySelector("#ammo"),shopModal:document.querySelector("#shop-modal"),shopTitle:document.querySelector("#shop-title"),shopTabs:document.querySelector("#shop-tabs"),shopItems:document.querySelector("#shop-items"),shopClose:document.querySelector("#shop-close"),training:document.querySelector("#training"),portal:document.querySelector("#portal"),toast:document.querySelector("#toast"),dev:document.querySelector("#dev-simulate"),hotbarSlots:Array.from(document.querySelectorAll(".hotbar-slot")),mute:document.querySelector("#mute"),crosshair:document.querySelector("#crosshair"),damageIndicator:document.querySelector("#damage-indicator"),damageVignette:document.querySelector("#damage-vignette"),roundClock:document.querySelector("#round-clock"),teamScore:document.querySelector("#team-score"),modePanel:document.querySelector("#mode-panel"),modeFfa:document.querySelector("#mode-ffa"),modeTeams:document.querySelector("#mode-teams"),podium:document.querySelector("#podium"),podiumList:document.querySelector("#podium-list"),podiumNext:document.querySelector("#podium-next"),minimap:document.querySelector("#minimap"),specHint:document.querySelector("#spec-hint")},qv={fists:"Puños",bat:"Bate",pipe:"Tubería",chair:"Silla",extinguisher:"Extintor",hammer:"Martillo",pistol:"Pistola",revolver:"Revólver",duals:"Duales",ak27:"AK-27",shotgun:"Escopeta",sniper:"Francotirador",mg:"Ametralladora",grenade:"Granada",bomb:"Dinamita",molotov:"Molotov",c4:"C4",bandage:"Vendas",medkit:"Botiquín"};for(const n of ne.hotbarSlots)n.addEventListener("click",()=>Is(n.dataset.slot)),n.addEventListener("touchstart",e=>{e.preventDefault(),Is(n.dataset.slot)},{passive:!1});ne.mute&&ne.mute.addEventListener("click",()=>{ne.mute.textContent=Qx()?"🔇":"🔊"});ne.modeFfa&&ne.modeFfa.addEventListener("click",()=>Ph("ffa"));ne.modeTeams&&ne.modeTeams.addEventListener("click",()=>Ph("teams"));ne.podiumNext&&ne.podiumNext.addEventListener("click",Dh);ne.modeFfa&&ne.modeFfa.classList.toggle("active",P.gameMode==="ffa");ne.modeTeams&&ne.modeTeams.classList.toggle("active",P.gameMode==="teams");function ld(n){const e=P.ammo[n];return e?`${e.mag}/${e.reserve}`:""}function Yv(){const n={melee:{id:P.weaponId,count:""},gun1:{id:P.pistolId,count:ld(P.pistolId)},gun2:{id:P.rifleId,count:ld(P.rifleId)},explosive:{id:P.explosiveId,count:`x${P.supplies[P.explosiveId]??0}`},heal:{id:P.utilityId,count:`x${P.supplies[P.utilityId]??0}`}};for(const e of ne.hotbarSlots){const t=n[e.dataset.slot];if(!t)continue;const i=e.querySelector(".slot-name"),o=e.querySelector(".slot-count");i&&(i.textContent=qv[t.id]??i.textContent),o&&(o.textContent=t.count),e.classList.toggle("active",P.slot===e.dataset.slot)}}function ue(n){ne.toast.textContent=n,ne.toast.classList.add("visible"),clearTimeout(ad),ad=setTimeout(()=>ne.toast.classList.remove("visible"),1800)}const Ls={ammo:{icon:"🎖️",name:"Munición",cooldown:26e3,hint:"[H] Caja de Munición · recarga a tu equipo (18s)"},medic:{icon:"🏥",name:"Curador",cooldown:3e4,hint:"[H] Botiquín de Área · +12 HP/s (15s)"},shield:{icon:"🛡️",name:"Apoyo",cooldown:34e3,hint:"[H] Escudo Portátil · cobertura sólida (22s)"},scout:{icon:"📡",name:"Explorador",cooldown:0,hint:"Pasiva · marca enemigos a la vista (+$25)"}},ud={F1:"ammo",F2:"medic",F3:"shield",F4:"scout"},Rh=Array.from(document.querySelectorAll(".spec-card"));let Ms=0,dd=0,hd=0;const Vi=[],ka=new Yd;function $v(){return P.gameMode!=="teams"?[]:St.filter(n=>n.alive&&n.team==="red")}function Bc(n){!Ls[n]||P.specialty===n||(P.specialty=n,Nt(),sv("draw"),st())}function Kv(){const n=performance.now();if(ai||pn||xo)return;if(Mt!=="town"||!Jn&&!or){ue("📡 Las especialidades se usan en combate (pueblo).");return}if(P.specialty==="scout"){ue("📡 El Explorador es pasivo: marca enemigos a la vista.");return}if(n<Ms){ue(`⏳ Especialidad lista en ${Math.ceil((Ms-n)/1e3)}s`);return}Ms=n+Ls[P.specialty].cooldown;const e=di($.position.x,$.position.z);P.specialty==="ammo"?Zv(n,e):P.specialty==="medic"?jv(n,e):Jv(n),uv(),st()}function Zv(n,e){const t=new he,i=new ee(new rt(.92,.56,.62),new Le({color:4156213,roughness:.7,metalness:.15}));i.position.y=.29,i.castShadow=!0,t.add(i);const o=new ee(new rt(.98,.09,.68),new Le({color:2903847,roughness:.6}));o.position.y=.6,t.add(o);const r=new ee(new rt(.96,.58,.16),new Le({color:14266954,metalness:.5,roughness:.4}));r.position.y=.29,t.add(r),t.position.set($.position.x,e,$.position.z),Je.add(t),Vi.push({kind:"ammo",group:t,until:n+18e3,tickAt:n,paid:new Set}),ue("🎖️ Caja de Munición desplegada (18s)")}function jv(n,e){const t=new he,i=new ee(new li(2.6,.1,10,42),new Le({color:3526778,emissive:1866311,emissiveIntensity:.7,transparent:!0,opacity:.7}));i.rotation.x=-Math.PI/2,i.position.y=.12,t.add(i);const o=new ee(new rt(.56,.36,.42),new Le({color:15265522,roughness:.5}));o.position.y=.18,t.add(o);const r=new ee(new rt(.3,.37,.44),new Le({color:3056732,roughness:.5}));r.position.y=.18,t.add(r),t.position.set($.position.x,e,$.position.z),Je.add(t),Vi.push({kind:"medic",group:t,aura:i,until:n+15e3,tickAt:n,paid:new Set}),ue("🏥 Botiquín de Área desplegado (15s)")}function Jv(n){const e=new he,t=new ee(new rt(2.7,1.35,.18),new Le({color:4872816,roughness:.55,metalness:.6}));t.position.y=.68,t.castShadow=!0,e.add(t);const i=new ee(new rt(2.82,.12,.28),new Le({color:3029578,metalness:.7,roughness:.35}));i.position.y=1.32,e.add(i);const o=i.clone();o.position.y=.06,e.add(o);for(const f of[-1.28,1.28]){const h=new ee(new rt(.14,.12,.7),new Le({color:2568253,metalness:.6,roughness:.5}));h.position.set(f,.06,.12),e.add(h)}const r=ye.yaw,s=new D(-Math.sin(r),0,-Math.cos(r)),a=$.position.clone().addScaledVector(s,1.9),l=di(a.x,a.z);e.position.set(a.x,l,a.z),e.rotation.y=r,Je.add(e);const c=Math.abs(Math.cos(r))*1.42+Math.abs(Math.sin(r))*.2,u=Math.abs(Math.sin(r))*1.42+Math.abs(Math.cos(r))*.2,d={minX:a.x-c,maxX:a.x+c,minZ:a.z-u,maxZ:a.z+u,bottom:l,top:l+1.35};Pn.push(d),Vi.push({kind:"shield",group:e,until:n+22e3,collider:d}),ue("🛡️ Escudo Portátil desplegado (22s)")}function Qv(n,e){for(let t=Vi.length-1;t>=0;t-=1){const i=Vi[t];if(e>=i.until){if(i.kind==="shield"){const r=Pn.indexOf(i.collider);r>=0&&Pn.splice(r,1)}Je.remove(i.group),Vi.splice(t,1);continue}if(i.kind==="medic"&&i.aura&&(i.aura.rotation.z+=n*1.2),e<i.tickAt)continue;i.tickAt=e+1e3;const o=[{isPlayer:!0,pos:$.position},...$v().map(r=>({isPlayer:!1,pos:r.root.position,bot:r}))];for(const r of o)if(!(Math.hypot(r.pos.x-i.group.position.x,r.pos.z-i.group.position.z)>(i.kind==="medic"?3.4:4.4)))if(i.kind==="ammo")if(r.isPlayer){if(i.paid.has("player"))continue;i.paid.add("player");for(const a of Object.keys(Sr)){const l=P.ammo[a];l.mag=Math.max(l.mag,Sr[a].mag),l.reserve+=Sr[a].mag}ue("🎖️ Cargadores y reserva rellenados")}else r.bot.magLeft=Jt[r.bot.weaponId]?.mag??r.bot.magLeft,i.paid.has(r.bot.id)||(i.paid.add(r.bot.id),P.money+=40,ue("🎖️ Aliado abastecido +$40"),st());else i.kind==="medic"&&(r.isPlayer?P.health<P.maxHealth&&(P.health=Math.min(P.maxHealth,P.health+12)):(r.bot.health=Math.min(r.bot.maxHealth??100,r.bot.health+12),i.paid.has(r.bot.id)||(i.paid.add(r.bot.id),P.money+=40,ue("🏥 Aliado curado +$40"),st())))}}function eM(n){if(n.markMesh)return n.markMesh;const e=new ee(new nl(.28),new Ut({color:16723775,transparent:!0,opacity:.92,depthTest:!1}));return e.renderOrder=999,e.position.y=2.85,n.root.add(e),n.markMesh=e,e}function tM(n){if(P.specialty!=="scout"||Mt!=="town"||!Jn&&!or||ai||n<dd)return;dd=n+600;const e=new D($.position.x,$.position.y+1.6,$.position.z),t=new D(-Math.sin(ye.yaw),0,-Math.cos(ye.yaw));for(const i of St){if(!i.alive||i.isPlayer||P.gameMode==="teams"&&i.team==="red"||(i.markedUntil??0)>n)continue;const o=i.root.position.x-e.x,r=i.root.position.z-e.z,s=Math.hypot(o,r);if(s>65||s<2||t.dot(new D(o/s,0,r/s))<.42)continue;const a=new D(o,i.root.position.y+1.4-e.y,r).normalize();ka.set(e,a),ka.far=Math.max(1,s-.6),!ka.intersectObject(Pt,!0).length&&(i.markedUntil=n+6e3,eM(i).visible=!0,P.money+=25,dv(),ue("📡 Enemigo marcado +$25"),st())}}function nM(n){for(const e of St){if(!e.markMesh)continue;const t=e.alive&&(e.markedUntil??0)>n;e.markMesh.visible=t,t&&(e.markMesh.rotation.y+=.035,e.markMesh.position.y=2.85+Math.sin(n/220)*.07)}}function iM(n){const e=ne.minimap?.getContext("2d");if(!e||Mt!=="town"||n-hd<120)return;hd=n;const t=150,i=t/2,o=(i-8)/55;e.clearRect(0,0,t,t),e.save(),e.beginPath(),e.arc(i,i,i-2,0,Math.PI*2),e.clip(),e.fillStyle="rgba(13, 21, 38, 0.82)",e.fillRect(0,0,t,t);const r=$.position.x,s=$.position.z,a=ye.yaw,l=Math.cos(a),c=Math.sin(a),u=(h,_)=>{const g=h-r,m=_-s;return[i+(g*l-m*c)*o,i+(g*c+m*l)*o]},[d,f]=u(0,-25);e.fillStyle="#fbbf24",e.fillRect(d-4,f-4,8,8),e.strokeStyle="#fbbf2466",e.strokeRect(d-6,f-6,12,12);for(const h of St){if(!h.alive||h.isPlayer)continue;const[_,g]=u(h.root.position.x,h.root.position.z);if(Math.hypot(_-i,g-i)>i-5)continue;if(P.gameMode==="teams"&&h.team==="red"){e.fillStyle="#4ade80",e.beginPath(),e.arc(_,g,3.2,0,Math.PI*2),e.fill();continue}const m=(h.markedUntil??0)>n,p=(h.lastShotAt??0)>n-1200;!m&&!p||(e.fillStyle=m?"#ff2f3f":"#fb923c",e.beginPath(),e.arc(_,g,m?3.8:3,0,Math.PI*2),e.fill(),m&&(e.strokeStyle="#ff2f3f88",e.beginPath(),e.arc(_,g,6.2,0,Math.PI*2),e.stroke()))}e.fillStyle="#f5f7fa",e.beginPath(),e.moveTo(i,i-6),e.lineTo(i-4.2,i+5),e.lineTo(i+4.2,i+5),e.closePath(),e.fill(),e.restore()}function oM(){for(const n of Vi){if(n.kind==="shield"){const e=Pn.indexOf(n.collider);e>=0&&Pn.splice(e,1)}Je.remove(n.group)}Vi.length=0,Ms=0;for(const n of St)n.markedUntil=0,n.markMesh&&(n.markMesh.visible=!1)}for(const n of Rh)n.addEventListener("click",()=>Bc(n.dataset.spec)),n.addEventListener("touchstart",e=>{e.preventDefault(),Bc(n.dataset.spec)},{passive:!1});function Ch(){const n=Jt[P.weaponId],e=Yi.find(t=>t.id===P.itemId)??Yi[0];return Math.round((n.damage+P.strength+(e.damage??0))*(1+P.rebirths*.2))}function rM(){return Jt[P.weaponId]??Jt.fists}function Ph(n){P.gameMode=n,Nt(),ne.modeFfa&&ne.modeFfa.classList.toggle("active",n==="ffa"),ne.modeTeams&&ne.modeTeams.classList.toggle("active",n==="teams"),ui&&(ui.group.visible=n==="teams"),Zi.color.setHex(n==="teams"?12729147:3042776),ue(n==="teams"?"🔴🔵 Modo Equipos: rojo vs azul, sin fuego amigo.":"⚔️ Modo Todos contra Todos seleccionado.")}function Tl(){Ds=!0,xo=!1,oM(),ne.podium&&(ne.podium.hidden=!0),Th=performance.now()+Xv,Qn=new Map([["player",0]]),St.forEach((n,e)=>{n.team=P.gameMode==="teams"?e%2===0?"blue":"red":null,ui&&(ui.group.visible=P.gameMode==="teams"),Zi.color.setHex(P.gameMode==="teams"?12729147:3042776),n.displayColor=P.gameMode==="teams"?n.team==="red"?12729147:3042776:n.baseColor??12144465,n.body&&n.body.material.color.setHex(n.displayColor),Qn.set(n.id,0)}),ne.teamScore&&(ne.teamScore.hidden=P.gameMode!=="teams"),ue(P.gameMode==="teams"?"🔴🔵 ¡Ronda de Equipos: 4:00 minutos!":"⚔️ ¡Ronda Todos contra Todos: 4:00 minutos!")}function sM(){let n=0,e=0;for(const[t,i]of Qn)t==="player"||St.find(r=>r.id===t)?.team==="red"?n+=i:e+=i;ne.teamScore&&(ne.teamScore.textContent=`🔴 ${n} vs ${e} 🔵`)}function aM(n){Ds=!1;const e=[{id:"player",name:"¡Tú!",team:"red",kills:Qn.get("player")??0}];for(const o of St)e.push({id:o.id,name:o.team==="red"?"Luchador Rojo":o.team==="blue"?"Luchador Azul":"Rival",team:o.team??null,kills:Qn.get(o.id)??0});e.sort((o,r)=>r.kills-o.kills);const t=[1e3,500,250],i=["🥇 1°","🥈 2°","🥉 3°"];if(ne.podiumList){ne.podiumList.replaceChildren();for(let o=0;o<3;o+=1){const r=e[o];if(!r)break;const s=document.createElement("div");s.className="podium-row";const a=r.id==="player"?` · +$${t[o]}`:"";s.textContent=`${i[o]} ${r.name} · ⚔️ ${r.kills} kills${a}`,ne.podiumList.append(s),r.id==="player"&&(P.money+=t[o])}if(P.gameMode==="teams"){const o=e.filter(l=>l.team==="red").reduce((l,c)=>l+c.kills,0),r=e.filter(l=>l.team==="blue").reduce((l,c)=>l+c.kills,0),s=o>=r?"red":"blue",a=document.createElement("div");a.className="podium-row team",a.textContent=s==="red"?`🔴 Equipo Rojo gana ${o} vs ${r} · +$400`:`🔵 Equipo Azul gana ${r} vs ${o}`,ne.podiumList.append(a),s==="red"&&(P.money+=400)}}Nt(),st(),sl(),xo=!0,Ah=n+9e3,ne.podium&&(ne.podium.hidden=!1)}function Dh(){xo=!1,ne.podium&&(ne.podium.hidden=!0),Tl()}function cM(n){if(!Jn&&!or){Ds=!1,ne.roundClock&&(ne.roundClock.hidden=!0),ne.teamScore&&(ne.teamScore.hidden=!0);return}if(xo){n>=Ah&&Dh();return}if(!Ds){Tl();return}const e=Math.max(0,Th-n);if(ne.roundClock){ne.roundClock.hidden=!1;const t=Math.ceil(e/1e3),i=Math.floor(t/60),o=String(t%60).padStart(2,"0");ne.roundClock.textContent=`⏱ ${i}:${o}`}P.gameMode==="teams"&&sM(),e<=0&&aM(n)}function lM(){let n=null,e=14;for(const t of St){if(!t.alive)continue;const i=Math.hypot(t.root.position.x-$.position.x,t.root.position.z-$.position.z);i<e&&(e=i,n=t)}n&&Qn.set(n.id,(Qn.get(n.id)??0)+1)}function Lh(){if(ai)return;const n=keys.has("ShiftLeft")||keys.has("ShiftRight"),e=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].some(t=>keys.has(t))||["forward","back","left","right"].some(t=>touchKeys.has(t));if(n&&e){zc=performance.now();return}Gi=!Gi,ue(Gi?"🩺 Agachado: más sigiloso y preciso.":"🪚 De pie.")}function Nt(){rh("profile",P)}function uM(n){pn=n,ne.shopTitle.textContent=n==="guns"?"🏪 Armería":n==="abilities"?"⚡ Tienda de Habilidades":n==="ammo"?"🏪 Tienda de Munición":"🎒 Botiquines y Bombas",Ei(),ne.shopModal.hidden=!1,document.pointerLockElement&&document.exitPointerLock()}function Al(){pn=null,ne.shopModal.hidden=!0}function vn(n,e,t){if(P.money<t){ue("No tienes suficiente dinero.");return}P.money-=t,P.ammo[n].reserve+=e,Or(),Nt(),st(),Ei(),ue(`Munición +${e} (reserva: ${P.ammo[n].reserve}).`)}function dM(n,e,t){if(t){ue(`🔒 Necesitas ${n.requiredKills.toLocaleString("es-ES")} kills para la ${n.name}.`);return}if(!e){if(P.money<n.price){ue("No tienes suficiente dinero.");return}P.money-=n.price,P.ownedWeapons.push(n.id);const i=Sr[n.id];i&&(P.ammo[n.id]={mag:i.mag,reserve:i.reserve}),Or()}n.type==="gun"?n.category==="pistols"?(P.pistolId=n.id,P.slot="gun1"):(P.rifleId=n.id,P.slot="gun2"):(P.weaponId=n.id,P.slot="melee"),Nt(),Go(),st(),Ei(),ue(`${n.name} equipado.`)}function hM(n){if(n.price&&P.money<n.price){ue("No tienes suficiente dinero.");return}n.price&&(P.money-=n.price),P.abilities[n.id]=1,Or(),P.equippedAbility=n.id,abilityState.readyAt=0,Nt(),st(),Ei(),ue(`${n.name} comprada y equipada en [F] (3.0s).`)}function fM(n){P.equippedAbility=n.id,Nt(),st(),Ei(),ue(`${n.name} equipada en [F].`)}function pM(n,e,t){if(P.money<t){ue("No tienes suficiente dinero.");return}P.money-=t,P.abilities[n.id]=e+1,Or(),Nt(),st(),Ei(),ue(`${n.name} mejorada a Nv${e+1} (${(qs(e+1)/1e3).toFixed(1)}s).`)}function Ei(){if(ne.shopItems.replaceChildren(),!pn)return;const n=(e,t,i,o)=>{const r=document.createElement("div");r.className="catalog-item",o&&Object.assign(r.style,o);const s=document.createElement("span");s.textContent=e;const a=document.createElement("button");return a.textContent=t,a.addEventListener("click",i),r.append(s,a),ne.shopItems.append(r),r};if(pn==="guns"){ne.shopTabs.replaceChildren();for(const e of WEAPON_TABS){const t=document.createElement("button");t.textContent=e.label,t.className="shop-tab",pr===e.id&&t.classList.add("active"),t.addEventListener("click",()=>{pr=e.id,Ei()}),ne.shopTabs.append(t)}for(const e of Ws.filter(t=>t.category===pr)){const t=P.ownedWeapons.includes(e.id),i=e.category==="pistols"?P.pistolId===e.id:e.category==="rifles"?P.rifleId===e.id:P.weaponId===e.id,o=!!e.requiredKills&&P.kills<e.requiredKills,r=e.requiredKills?`⚔️ ${e.requiredKills.toLocaleString("es-ES")} Kills + $${e.price.toLocaleString("es-ES")}`:e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis";n(`${e.name} · ${r}${o?" · 🔒":""}`,i?"Equipado":t?"Equipar":"Comprar",()=>dM(e,t,o))}if(pr==="melee")for(const e of Yi.filter(t=>t.type==="belt")){const t=P.ownedItems.includes(e.id),i=P.itemId===e.id;n(`${e.name} · ${e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis"}`,i?"Equipado":t?"Equipar":"Comprar",()=>{if(!t){if(P.money<e.price){ue("No tienes suficiente dinero.");return}P.money-=e.price,P.ownedItems.push(e.id)}P.itemId=e.id,Nt(),st(),Ei(),ue(`${e.name} equipado.`)})}else pr==="pistols"?(n("🔩 Munición de Pistola (+36) · $60","Comprar",()=>vn("pistol",36,60)),n("🔩 Munición de Revólver (+24) · $100","Comprar",()=>vn("revolver",24,100)),n("🔩 Munición de Pistolas Duales (+72) · $130","Comprar",()=>vn("duals",72,130))):(n("🔩 Munición de AK-27 (+90) · $120","Comprar",()=>vn("ak27",90,120)),n("🔩 Munición de Escopeta (+24) · $150","Comprar",()=>vn("shotgun",24,150)),n("🔩 Munición de Francotirador (+20) · $200","Comprar",()=>vn("sniper",20,200)),n("🔩 Munición de Ametralladora (+200) · $300","Comprar",()=>vn("mg",200,300)))}else if(pn==="abilities")for(const e of th){const t=P.abilities[e.id]??0,i=al[e.rarity],o=P.equippedAbility===e.id,r=e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis",s=n(t?`${e.name} · ${i.name} · Nv${t} · ${(qs(t)/1e3).toFixed(1)}s`:`${e.name} · ${i.name} · ${r} · ${e.cooldown/1e3}s CD`,t===0?"Comprar":o?"Equipada [F]":"Equipar",()=>t===0?hM(e):fM(e),{borderColor:i.color}),a=document.createElement("span");if(a.className="ability-actions",t>=1)if(t<cl){const l=mv(e,t),c=document.createElement("button");c.textContent=`⬆️ Mejorar (+1s) · $${l.toLocaleString("es-ES")}`,c.addEventListener("click",()=>pM(e,t,l)),a.append(c)}else{const l=document.createElement("span");l.textContent="⬆️ MÁX 7s",l.className="ability-max",a.append(l)}s.append(a)}else if(pn==="ammo")n("🔩 Caja de Balas de Pistola (+48) · $80","Comprar",()=>vn("pistol",48,80)),n("🔩 Munición de Revólver (+24) · $100","Comprar",()=>vn("revolver",24,100)),n("🔩 Munición de Pistolas Duales (+72) · $130","Comprar",()=>vn("duals",72,130)),n("🔩 Munición de AK-27 (+90) · $120","Comprar",()=>vn("ak27",90,120)),n("🔩 Cartuchos de Escopeta (+24) · $150","Comprar",()=>vn("shotgun",24,150)),n("🔩 Balas de Francotirador (+20) · $200","Comprar",()=>vn("sniper",20,200)),n("🔩 Munición de Ametralladora (+200) · $300","Comprar",()=>vn("mg",200,300));else for(const e of Yi.filter(t=>t.type==="tactic")){const t=e.id==="energy"||e.id==="vest",i=t?"":` · x${P.supplies[e.id]??0}`;n(`${e.name}${i} · $${e.price}`,t?"Comprar y usar":"Comprar +1",()=>{if(P.money<e.price){ue("No tienes suficiente dinero.");return}P.money-=e.price,t?e.id==="vest"?(P.shield=Math.min(100,P.shield+e.shield),ue(`${e.name}: escudo ${P.shield}.`)):(wl=performance.now()+e.speedBoost*1e3,ue(`⚡ Energía: +35% de velocidad por ${e.speedBoost}s.`)):(P.supplies[e.id]=(P.supplies[e.id]??0)+1,Or(),ue(`${e.name} comprado (llevas ${P.supplies[e.id]}).`)),Nt(),st(),Ei()})}}function Ko(){return P.slot==="gun1"?Jt[P.pistolId]??null:P.slot==="gun2"?Jt[P.rifleId]??null:null}function Is(n){if(SLOTS.includes(n)){if(P.slot===n){if(n==="heal"){const e=vs[(vs.indexOf(P.utilityId)+1)%vs.length];P.utilityId=e,Nt(),Go(),ye.rig.play("equip",performance.now()),st(),ue(`Curación: ${zn[e].name}`)}if(n==="explosive"){if(Vo){Hh(performance.now());return}const e=Gv.filter(o=>(P.supplies[o]??0)>0);if(!e.length){ue("No tienes explosivos: cómpralos en la tienda.");return}const t=e.indexOf(P.explosiveId),i=e[(t+1)%e.length]??e[0];P.explosiveId=i,Nt(),Go(),ye.rig.play("equip",performance.now()),st(),ue(`Explosivo: ${zn[i].name}`)}return}P.slot=n,Nt(),Go(),ye.rig.play("equip",performance.now()),st()}}function Go(){const n=Ko();if(n){const e=n.id==="duals"?"duals":n.category==="pistols"?"gun1h":"gun2h";ye.rig.setWeapon(n.createMesh(),e)}else if(P.slot==="melee"){const e=P.weaponId,t=e==="bat"||e==="hammer"?"melee2h":e==="chair"?"chair":"melee";ye.rig.setWeapon(e==="fists"?null:Jt[e].createMesh(),t)}else if(P.slot==="explosive"){const e=zn[P.explosiveId].createMesh();e.userData.itemId=P.explosiveId,ye.rig.setWeapon(e,"item")}else if(P.slot==="heal"){const e=zn[P.utilityId].createMesh();e.userData.itemId=P.utilityId,ye.rig.setWeapon(e,"item")}else ye.rig.setWeapon(null,"melee")}function st(){const n=`${Si}/16`;ne.room.textContent=n,ne.status.textContent=Jn?"🔥 ¡Combate Todos contra Todos abierto en el pueblo!":`⏳ Esperando jugadores: ${Si}/3 mínimo para iniciar la pelea en el pueblo`,ne.health.textContent=`${Math.ceil(P.health)} / ${P.maxHealth}`,ne.damage.textContent=Ch(),ne.money.textContent=`$${P.money}`,ne.kills.textContent=P.kills,ne.medkits.textContent=P.supplies[P.utilityId]??0,ne.bombs.textContent=P.supplies[P.explosiveId]??0,ne.shield.textContent=P.shield??0,ne.rebirths.textContent=P.rebirths,ne.zone.textContent=Mt==="sky"?"🚁 Helicóptero de Despliegue":"Pueblo-Ciudad · y = 0";const e=Ko(),t=e?P.ammo[e.id]:null;ne.ammo.textContent=t?`${t.mag} / ${t.reserve}`:"—";let i;e?i=`${e.name} · ${t.mag}/${t.reserve}`:P.slot==="melee"?i=`${Jt[P.weaponId].name} · ${Yi.find(o=>o.id===P.itemId)?.name??""}`:P.slot==="heal"?i=`${zn[P.utilityId].name} · click para usar`:P.slot==="explosive"?i=`${zn[P.explosiveId].name} · click para usar`:i="Puños · guardia de lucha",ne.weapon.textContent=i,ne.training.hidden=Mt!=="sky",document.body.classList.toggle("in-combat",Mt==="town");for(const o of Rh)o.classList.toggle("active",o.dataset.spec===P.specialty);ne.specHint&&(ne.specHint.textContent=Mt==="sky"?`${Ls[P.specialty].icon} ${Ls[P.specialty].hint}`:""),ne.modePanel&&(ne.modePanel.hidden=Mt!=="sky"||Jn),ne.portal.hidden=!0,ne.rebirth.disabled=P.money<1500,Yv(),Bh()}const fd=["bat","chair","pistol","ak27"];function pd(n,e,t=!1){const i=[12144465,9197757,3249806][n%3],o=Zs(i);o.root.position.set(e.x,e.y,e.z);const r=Hv();r.group.position.y=2.35,o.root.add(r.group);const s=Jt[fd[n%fd.length]],a=s.createMesh();a.scale.setScalar(2.4),a.position.set(.42,1.12,-.22),a.rotation.set(.2,Math.PI,.12),o.root.add(a),Je.add(o.root);const l=performance.now();St.push({id:t?`practice-bot-${n}`:`dev-bot-${n}`,root:o.root,head:o.head,body:o.body,legs:o.legs,weaponMesh:a,baseColor:i,displayColor:i,health:100,maxHealth:100,damage:Math.round(s.damage*(s.pellets??1)*(t?.22:.32)),yaw:0,nextAttack:0,nextShot:0,weaponId:s.id,ranged:s.type==="gun",respawnAt:0,alive:!0,isBot:!0,practice:t,bar:r,phase:Math.random()*10,strafePhase:Math.random()*Math.PI*2,healsLeft:1,lastHitAt:0,swapUntil:0,reloadUntil:0,burstLeft:0,state:null,stateUntil:0,coverSpot:null,coverUntil:0,grenadeAt:l+7e3+Math.random()*6e3,band:-1,magLeft:s.mag,visK:1,detourUntil:0,detourX:0,detourZ:0})}const md=[["bat","chair","pipe"],["shotgun","bat","extinguisher"],["ak27","pistol","revolver","duals"],["sniper","mg","ak27"]];function mM(n,e){const t=md[e]??md[2];return t[Math.floor(n.phase*13+e)%t.length]}function gM(n,e,t){const i=Jt[e];if(!i||n.weaponId===i.id)return;n.weaponId=i.id,n.ranged=i.type==="gun",n.damage=Math.round(i.damage*(i.pellets??1)*(n.practice?.22:.32)),n.magLeft=i.mag,n.burstLeft=0,n.weaponMesh&&n.root.remove(n.weaponMesh);const o=i.createMesh();o.scale.setScalar(2.4),o.position.set(.42,1.12,-.22),o.rotation.set(.2,Math.PI,.12),n.root.add(o),n.weaponMesh=o,n.state="swap",n.stateUntil=t+650,n.swapUntil=n.stateUntil}function Ih(){if(!Jn){Jn=!0,sl();for(let n=St.length-1;n>=0;n-=1)St[n].practice||(Je.remove(St[n].root),St.splice(n,1));Si>=3&&fl()&&(pd(0,{x:4,y:0,z:-6}),pd(1,{x:-5,y:0,z:-8})),ue("¡Combate abierto! Usa el portal para saltar al pueblo."),st()}}function _M(n){Mt=n,Ni=!1,si.visible=!1,$.position.set(0,65,6),fn=0,on=!0,zi=65,P.health=P.maxHealth,eh(),ue("De vuelta en el helicóptero de despliegue."),st()}function xM(){Mt="town",Tl(),Ni=!1,si.visible=!1,$.position.set(0,40,0),fn=-2,on=!1,zi=40,st(),ue("🪂 ¡Salto al vacío sobre el pueblo! Mantén E para abrir el paracaídas.")}function vM(n=1/0){let e=null,t=n;for(const i of St){if(!i.alive||P.gameMode==="teams"&&i.team==="red")continue;const o=Math.hypot(i.root.position.x-$.position.x,i.root.position.z-$.position.z),r=new D(i.root.position.x-$.position.x,0,i.root.position.z-$.position.z).normalize(),s=new D(-Math.sin(ye.yaw),0,-Math.cos(ye.yaw));o<t&&(s.dot(r)>.1||o<1.25)&&(e=i,t=o)}return e?{opponent:e,distance:t}:null}function MM(){const n=performance.now(),e=rM(),t=Yi.find(r=>r.id===P.itemId)??Yi[0];if(n<od)return;od=n+Math.max(230,e.cooldown+(t.cooldown??0)),ye.rig.play("attack",n),Xu(!1);const i=vM(e.reach+t.reach);if(!i||Mt!=="town")return;Xu(!0),Ns(i.opponent.root.position.clone().setY(i.opponent.root.position.y+1.1),12729147,8,2.4);let o=Ch();Rn("fury")&&(o=Math.round(o*1.5)),Rn("godmode")&&(o*=2),Ki(i.opponent,o,n)?(ue("¡Victoria! +$100"),st()):(Rn("vampire")&&Cl(Math.round(o*.5)),ue(`Golpe: ${o} de daño`))}function yM(){const n=Ko();if(n){Uh(n);return}if(P.slot==="explosive"){kh(P.explosiveId);return}if(P.slot==="heal"){Fh(P.utilityId);return}MM()}function Us(n,e){const t=new Gd(new tn().setFromPoints([n,e]),new Qc({color:16769658,transparent:!0,opacity:.9}));Je.add(t),tracers.push({line:t,expires:performance.now()+90})}const SM=new Le({color:14263361,metalness:.9,roughness:.3});function EM(n,e){const t=new ee(new bt(.018,.018,.055,8),SM);t.position.copy(n),t.rotation.z=Math.PI/2,Je.add(t);const i=new D().crossVectors(e,new D(0,1,0)).normalize();visualEffects.push({mesh:t,expires:performance.now()+1400,growScale:1,sharedMaterial:!0,velocity:i.multiplyScalar(1.8+Math.random()*1.2).addScaledVector(e,.5).add(new D(0,1.7,0)),spin:new D(Math.random()*14,Math.random()*14,Math.random()*14)})}function Uh(n){const e=performance.now();if(e<Ba||reloading)return;const t=P.ammo[n.id];if(t.mag<=0){Ba=e+320,ue(`${n.name} sin balas: pulsa R o compra munición.`);return}Ba=e+n.fireRate,t.mag-=1,t.mag<=0&&t.reserve>0&&Rl(),ye.rig.play("shoot",e),tv(n.id);const i=new Yd;i.far=n.range;const o=Zt.getWorldPosition(new D),r=Zt.getWorldDirection(new D),s=ye.rig.weapon?.userData.flash,a=s?s.getWorldPosition(new D):o;s&&(s.visible=!0,activeFlashes.push({mesh:s,until:e+60}));const l=ye.rig.weapon?.userData.eject;EM(l?l.getWorldPosition(new D):a.clone(),r);const c=n.pellets??1,u=new Map;for(let d=0;d<c;d+=1){const f=r.clone(),h=n.spread*(ao?.45:1);h&&d>0&&(f.x+=(Math.random()-.5)*h*2,f.y+=(Math.random()-.5)*h*2,f.z+=(Math.random()-.5)*h*2,f.normalize());const _=new Bs(o,f);let g=null,m=n.range;for(const b of St){if(!b.alive||P.gameMode==="teams"&&b.team==="red")continue;const v=b.root.position.clone();if(v.y+=1.1,_.distanceToPoint(v)>.62)continue;const R=v.sub(o).dot(f);R>0&&R<m&&(g=b,m=R)}const p=o.clone().addScaledVector(f,m);if(!g&&Mt==="town"){i.set(o,f);const b=i.intersectObject(Pt,!0).find(v=>!v.object.userData.weaponId);b&&b.distance<m&&(m=b.distance,p.copy(b.point),Ns(b.point,16765515,6,3.2))}if(Us(a,p),!g)continue;let y=n.damage*(1+P.rebirths*.2);n.id==="shotgun"&&(y*=m<=8?1:Math.max(.35,1-(m-8)*.0325)),n.id==="sniper"&&(y*=m>=50?1.4:m<=15?.7:1),y=Math.round(y),Rn("fury")&&(y=Math.round(y*1.5)),Rn("godmode")&&(y*=2),u.set(g,(u.get(g)??0)+y)}for(const[d,f]of u){const h=Ki(d,f,e);if(Ns(d.root.position.clone().setY(d.root.position.y+1.1),12729147,8,2.6),ov(),Rn("vampire")&&Cl(Math.round(f*.5)),h?ue("¡Baja! +$100"):c===1&&ue(`Impacto: ${f} de daño`),Rn("explosive")){const _=new ee(new Xt(.8,14,10),new Ut({color:16753981,transparent:!0,opacity:.8}));_.position.copy(d.root.position),_.position.y+=1.1,ys(_,380,2.6);for(const g of St)!g.alive||g===d||Math.hypot(g.root.position.x-d.root.position.x,g.root.position.z-d.root.position.z)<=3&&Ki(g,25,e)}}st()}function Rl(){const n=Ko();if(!n||reloading)return;const e=P.ammo[n.id];e.mag>=n.mag||e.reserve<=0||(reloading=!0,wh=performance.now()+1400,ye.rig.play("reload",performance.now()),nv(),ue("🔄 Recargando..."))}function kc(){P.health=P.maxHealth,Nt(),_M("sky")}function Cl(n){P.health=Math.min(P.maxHealth,P.health+n)}function Dr(n,e=null){if(!ai){if(iv(),wM(),TM(e),Rn("godmode")){st();return}if(Rn("guard")&&(n*=.2),P.shield>0){const t=Math.min(P.shield,n);P.shield-=t,n-=t}P.health=Math.max(0,P.health-n),P.health<=0&&(ch({zone:Mt,kills:P.kills}),lM(),ai=!0,_r=performance.now(),lv(),Oi.classList.add("active"),ye.rig.rig&&(ye.rig.rig.visible=!1),ue("💀 ¡Noqueado! Soltando el arma...")),st()}}function Nh(n,e,t=!0){n.alive=!1,n.root.visible=!1,n.respawnAt=e+5e3,t&&(Qn.set("player",(Qn.get("player")??0)+1),ye.rig.play("celebrate",e),P.kills+=1,P.money+=100,ah(P.kills),pl({kills:P.kills,money:P.money}),Nt())}function Ki(n,e,t,i=null){return!n||!n.alive||(n.health-=e,n.lastHitAt=t,n.health>0)?!1:(i&&Qn.set(i.id,(Qn.get(i.id)??0)+1),Nh(n,t,!i),!0)}function Fh(n){const e=zn[n];if(e){if((P.supplies[n]??0)<=0){ue(`No tienes ${e.name}. Cómpralo en la tienda de ítems.`);return}if(e.heal&&P.health>=P.maxHealth){ue("Ya tienes la salud completa.");return}P.supplies[n]-=1,Nt(),ye.rig.play("heal"),e.shield?(P.shield=Math.min(100,P.shield+e.shield),ue(`${e.name}: escudo ${P.shield}.`)):e.speedBoost?(wl=performance.now()+e.speedBoost*1e3,ue(`⚡ Energía: +35% de velocidad por ${e.speedBoost}s.`)):e.heal&&(Cl(Math.round(P.maxHealth*e.heal)),ue(`${e.name} usado: ${Math.ceil(P.health)} / ${P.maxHealth} HP.`)),st()}}function Rn(n,e=performance.now()){return abilityState.activeId===n&&e<abilityState.endsAt}function ys(n,e,t=1){Je.add(n),visualEffects.push({mesh:n,expires:performance.now()+e,growScale:t})}const Ha=new Map;function bM(n,e=1){const t=`${n}|${e}`;return Ha.has(t)||Ha.set(t,new Ut({color:n,transparent:e<1,opacity:e})),Ha.get(t)}function Ns(n,e,t,i){for(let o=0;o<t;o+=1){const r=new ee(new rt(.06,.06,.06),bM(e));r.position.copy(n);const s=Math.random()*Math.PI*2;visualEffects.push({mesh:r,expires:performance.now()+380+Math.random()*280,velocity:new D(Math.cos(s)*i*Math.random(),1.6+Math.random()*2.6,Math.sin(s)*i*Math.random()),spin:new D(Math.random()*9,Math.random()*9,Math.random()*9),sharedMaterial:!0}),Je.add(r)}}function Oh(n,e,t){rv();const i=new ee(new il(.6,1,28),new Ut({color:16769704,transparent:!0,opacity:.75,side:ln,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.set(n,e+.15,t),visualEffects.push({mesh:i,expires:performance.now()+480,growScale:7,fade:1.8}),Je.add(i);for(let o=0;o<7;o+=1){const r=Math.random()*Math.PI*2,s=new ee(new Xt(.32+Math.random()*.3,8,6),new Ut({color:5330524,transparent:!0,opacity:.55}));s.position.set(n+Math.cos(r)*.7,e+.6+Math.random()*.8,t+Math.sin(r)*.7),visualEffects.push({mesh:s,expires:performance.now()+900+Math.random()*500,growScale:2.2,velocity:new D(Math.cos(r)*1.6,1.4+Math.random()*1.2,Math.sin(r)*1.6),gravity:.6,fade:.7}),Je.add(s)}Ns(new D(n,e+1,t),16753981,14,5)}function wM(){ne.damageVignette&&(ne.damageVignette.classList.add("active"),clearTimeout(ne.damageVignette._hideTimer),ne.damageVignette._hideTimer=setTimeout(()=>ne.damageVignette.classList.remove("active"),320))}function TM(n){if(!ne.damageIndicator||!n)return;const e=n.x-$.position.x,t=n.z-$.position.z,i=-Math.sin(ye.yaw),o=-Math.cos(ye.yaw),r=i*e+o*t,s=i*t-o*e;ne.damageIndicator.style.transform=`rotate(${Math.atan2(s,r)}rad)`,ne.damageIndicator.classList.add("visible"),clearTimeout(ne.damageIndicator._hideTimer),ne.damageIndicator._hideTimer=setTimeout(()=>ne.damageIndicator.classList.remove("visible"),650)}function AM(){return new D(-Math.sin(ye.yaw),0,-Math.cos(ye.yaw))}function Ga(n,e,t){n.health-=e,n.health<=0&&(Nh(n,t),ue("¡Baja! +$100"))}function zh(){const n=performance.now(),e=P.equippedAbility?ll[P.equippedAbility]:null;if(!e){ue("No tienes habilidad equipada: cómprala en ⚡ Tienda de Habilidades.");return}if(abilityState.activeId){ue("Tu habilidad ya está activa.");return}if(n<abilityState.readyAt){ue(`⏳ Habilidad lista en ${Math.ceil((abilityState.readyAt-n)/1e3)}s.`);return}if(!P.abilities[e.id]){ue("Primero compra la habilidad en la tienda.");return}abilityState.activeId=e.id,abilityState.data={},abilityState.endsAt=n+qs(P.abilities[e.id]),abilityState.readyAt=abilityState.endsAt+e.cooldown,wi.material.color.set(al[e.rarity].color),wi.visible=!0,RM(e,n),Nt(),st()}function RM(n,e){const t=abilityState.endsAt;switch(n.id){case"dash":{const i=AM().multiplyScalar(7);$.position.add(i),$.position.x=Gt.clamp($.position.x,-90,90),$.position.z=Gt.clamp($.position.z,-90,90),ue("💨 ¡Embestida!");for(const o of St)o.alive&&Math.hypot(o.root.position.x-$.position.x,o.root.position.z-$.position.z)<=2.4&&Ga(o,25,e);break}case"quake":{const i=new ee(new li(1,.14,10,32),new Ut({color:16761963,transparent:!0,opacity:.9}));i.rotation.x=-Math.PI/2,i.position.set($.position.x,.25,$.position.z),ys(i,600,8);for(const o of St){if(!o.alive)continue;const r=o.root.position.x-$.position.x,s=o.root.position.z-$.position.z,a=Math.hypot(r,s);a<=8&&(Ga(o,30,e),o.root.position.x+=r/(a||1)*4,o.root.position.z+=s/(a||1)*4)}ue("⚡ ¡Onda Sísmica!");break}case"smoke":{const i=new ee(new Xt(3.2,14,10),new Ut({color:10133928,transparent:!0,opacity:.55}));i.position.set($.position.x,1.4,$.position.z),ys(i,qs(P.abilities[n.id])+400),abilityState.data.smokePos={x:i.position.x,z:i.position.z},ue("💨 Bomba de Humo: los bots se confunden.");break}case"grapple":{const i=Zt.getWorldDirection(new D),o=$.position.clone().addScaledVector(i,24);o.x=Gt.clamp(o.x,-90,90),o.z=Gt.clamp(o.z,-90,90),o.y=Mt==="town"?Math.max(di(o.x,o.z),o.y-6):65,Us(Zt.getWorldPosition(new D),$.position.clone().setY($.position.y+1.4)),$.position.copy(o),ue("🧲 ¡Gancho de Cuerda!");break}case"paralyze":{const i=St.filter(o=>o.alive&&Math.hypot(o.root.position.x-$.position.x,o.root.position.z-$.position.z)<=15).sort((o,r)=>Math.hypot(o.root.position.x-$.position.x,o.root.position.z-$.position.z)-Math.hypot(r.root.position.x-$.position.x,r.root.position.z-$.position.z))[0];i&&(i.stunnedUntil=t,Ga(i,25,e),Us($.position.clone().setY($.position.y+1.5),i.root.position.clone().setY(i.root.position.y+1.2))),ue("⚡ Relámpago Paralizante.");break}case"decoy":{const i=Zs(8308991);i.root.position.copy($.position),i.root.position.y=di($.position.x,$.position.z),Je.add(i.root),abilityState.data.decoy=i.root,ue("🪞 Clon Señuelo activo.");break}case"rocket":{fn=16,on=!1,zi=Math.max(zi,$.position.y),ue("🚀 ¡Salto Cohete!");break}case"vortex":{const i=new ee(new li(2,.12,10,32),new Ut({color:10185727,transparent:!0,opacity:.9}));i.rotation.x=-Math.PI/2,i.position.set($.position.x,.35,$.position.z),ys(i,700,3);for(const o of St){if(!o.alive)continue;const r=$.position.x-o.root.position.x,s=$.position.z-o.root.position.z,a=Math.hypot(r,s);a<=15&&(o.root.position.x+=r/(a||1)*Math.max(0,a-3),o.root.position.z+=s/(a||1)*Math.max(0,a-3))}ue("🧲 ¡Vórtice de Atracción!");break}case"guard":ue("🛡️ Guardia Inquebrantable: daño recibido -80%.");break;case"frost":ue("❄️ Aura Congelante: los cercanos van lento.");break;case"vampire":ue("🩸 Vampiro del Ring: te curas al golpear.");break;case"fury":ue("🔥 Furia de Campeón: +50% de daño.");break;case"ghost":ue("👻 Paso Fantasma: los bots no te ven.");break;case"explosive":ue("🔫 Munición Explosiva: impactos con daño en área.");break;case"godmode":ue("👑 Modo Dios del Ring: invencible + doble daño.");break}}function CM(n){!abilityState.activeId||n<abilityState.endsAt||(abilityState.data.decoy&&Je.remove(abilityState.data.decoy),abilityState.activeId=null,abilityState.data={},wi.visible=!1,st())}function Bh(n=performance.now()){if(!ne.ability)return;const e=P.equippedAbility?ll[P.equippedAbility]:null;if(!e||!(P.abilities[e.id]>0)){ne.ability.textContent="⚡ [F] —",ne.ability.style.color="";return}const t=al[e.rarity];Rn(e.id,n)?(ne.ability.textContent=`${e.name} · ${((abilityState.endsAt-n)/1e3).toFixed(1)}s`,ne.ability.style.color=t.color):n<abilityState.readyAt?(ne.ability.textContent=`⏳ ${Math.ceil((abilityState.readyAt-n)/1e3)}s`,ne.ability.style.color="#94a3b8"):(ne.ability.textContent="⚡ [F] ✅",ne.ability.style.color=t.color)}let Vo=null;const Ss=[],Es=[];function kh(n){const e=zn[n];if(e){if(n==="c4"&&Vo){ye.rig.play("detonate"),Hh(performance.now());return}if((P.supplies[n]??0)<=0){ue(`No tienes ${e.name}. Cómpralo en la tienda de ítems.`);return}P.supplies[n]-=1,Nt(),st(),n==="bomb"?DM(e):PM(e)}}function PM(n){ye.rig.play("throw");const e=ye.yaw,t=$.position.x-Math.sin(e)*.9,i=$.position.z-Math.cos(e)*.9,o=Mt==="town"?di(t,i):65,r=n.createMesh();r.position.set(t,$.position.y+1.45,i),Je.add(r),bombs.push({mesh:r,itemId:n.id,velocity:new D(-Math.sin(e)*6.5,4.4,-Math.cos(e)*6.5),ground:o,fuseEnd:n.fuse?performance.now()+n.fuse*1e3:0,zoneMesh:null,flash:null}),n.id==="grenade"?ue("🧨 Granada lanzada: explota en 2.5s, ¡aléjate!"):n.id==="molotov"?ue("🔥 Molotov lanzado: fuego en el área, ¡no pises las llamas!"):ue("📡 C4 lanzada: detona con Q o [4].")}function DM(n){ye.rig.play("throw");const e=ye.yaw,t=$.position.x-Math.sin(e)*1.1,i=$.position.z-Math.cos(e)*1.1,o=Mt==="town"?di(t,i):65,r=n.createMesh();r.position.set(t,$.position.y+1.45,i),Je.add(r);const s=new ee(new ks(n.blastRadius,36),new Ut({color:16723245,transparent:!0,opacity:.3,side:ln,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.set(t,o+.04,i),Je.add(s),bombs.push({mesh:r,itemId:n.id,velocity:new D(-Math.sin(e)*5,3.4,-Math.cos(e)*5),ground:o,fuseEnd:performance.now()+n.fuse*1e3,zoneMesh:s,flash:null}),ue("💣 Dinamita encendida: ¡aléjate, el daño alcanza a todos!")}function Hh(n){if(!Vo)return;const e=Vo;Vo=null,Gh(e,n)}function LM(n,e,t,i,o){const r=new he;r.position.set(n,t+.05,e);const s=new ee(new ks(i.burnRadius,30),new Ut({color:16743213,transparent:!0,opacity:.35,side:ln,depthWrite:!1}));s.rotation.x=-Math.PI/2,r.add(s);for(let a=0;a<7;a+=1){const l=new ee(new Hs(.22+Math.random()*.14,.8+Math.random()*.7,8),new Ut({color:a%2?16753981:16733986,transparent:!0,opacity:.75})),c=Math.random()*Math.PI*2,u=Math.random()*i.burnRadius*.8;l.position.set(Math.cos(c)*u,.4,Math.sin(c)*u),r.add(l)}Je.add(r),Ss.push({mesh:r,until:o+i.burnTime*1e3,nextTick:0,config:i})}function IM(n,e){for(let t=Ss.length-1;t>=0;t-=1){const i=Ss[t];if(e>=i.until){Je.remove(i.mesh),i.mesh.traverse(r=>{r.geometry&&r.geometry.dispose(),r.material&&r.material.dispose()}),Ss.splice(t,1);continue}i.mesh.children[0].material.opacity=.26+.16*Math.abs(Math.sin(e/130));for(let r=1;r<i.mesh.children.length;r+=1)i.mesh.children[r].scale.y=.8+.35*Math.sin(e/90+r*1.7);if(e<i.nextTick)continue;i.nextTick=e+500;const o=i.mesh.position;Mt==="town"&&Math.hypot($.position.x-o.x,$.position.z-o.z)<=i.config.burnRadius&&Math.abs($.position.y-o.y)<2.2&&Dr(i.config.burnDamage,o);for(const r of St)r.alive&&(P.gameMode==="teams"&&r.team==="red"||Math.hypot(r.root.position.x-o.x,r.root.position.z-o.z)<=i.config.burnRadius&&Ki(r,i.config.burnDamage,e))}}function Gh(n,e){const t=zn[n.itemId]??zn.bomb,i=(n.zoneMesh??n.mesh).position,o=new ee(new Xt(1.1,20,14),new Ut({color:16757069,transparent:!0,opacity:.85}));o.position.set(i.x,i.y+.9,i.z),Je.add(o),n.flash=o,Oh(i.x,i.y,i.z),n.mesh.visible=!1,n.zoneMesh&&(n.zoneMesh.visible=!1);for(const s of St)!s.alive||P.gameMode==="teams"&&s.team==="red"||Math.hypot(s.root.position.x-i.x,s.root.position.z-i.z)>t.blastRadius||Ki(s,t.blastDamage,e);Math.hypot($.position.x-i.x,$.position.z-i.z)<=t.blastRadius&&Dr(t.blastDamage,i),Nt(),st(),ue(n.itemId==="c4"?"📡 ¡La C4 estalló!":"💥 ¡La explosión estalló!")}function UM(n,e){for(let t=bombs.length-1;t>=0;t-=1){const i=bombs[t];if(i.flash){i.flash.scale.addScalar(n*13),i.flash.material.opacity-=n*1.9,i.flash.material.opacity<=0&&(Je.remove(i.flash,i.mesh),i.zoneMesh&&Je.remove(i.zoneMesh),bombs.splice(t,1));continue}if(i.itemId==="c4"&&i.stuck){i.mesh.rotation.y+=n*2;continue}if(i.velocity.y-=18*n,i.mesh.position.addScaledVector(i.velocity,n),i.mesh.position.y<=i.ground+.14){if(i.mesh.position.y=i.ground+.14,i.velocity.set(0,0,0),i.itemId==="molotov"){LM(i.mesh.position.x,i.mesh.position.z,i.ground,zn.molotov,e),Je.remove(i.mesh),bombs.splice(t,1),ue("🔥 ¡El molotov prendió el suelo!");continue}if(i.itemId==="c4"){i.stuck=!0,Vo=i,ue("📡 C4 adherida: pulsa Q o [4] para detonarla.");continue}}else i.zoneMesh&&(i.zoneMesh.position.x=i.mesh.position.x,i.zoneMesh.position.z=i.mesh.position.z);if(i.mesh.rotation.y+=n*5,i.zoneMesh){const o=.5+.5*Math.sin(e/110);i.zoneMesh.material.opacity=.16+o*.3,i.zoneMesh.scale.setScalar(.9+o*.1)}i.fuseEnd&&e>=i.fuseEnd&&Gh(i,e)}}function Pl(){const n=performance.now();if(Mt==="sky"){for(const e of gl)if(Math.hypot($.position.x-e.x,$.position.z-e.z)<2.9){pn===e.shop?Al():uM(e.shop);return}}if(Mt==="sky"&&Math.hypot($.position.x+7,$.position.z-5)<2.2&&n-rd>1800){rd=n,P.strength+=1,P.maxHealth+=5,P.health=Math.min(P.maxHealth,P.health+15),Nt(),st(),ue(`Entrenamiento: Fuerza ${P.strength} · Salud máxima ${P.maxHealth}`);return}if(Mt==="sky"&&Math.hypot($.position.x-8.4,$.position.z)<3){Jn||or?xM():ue("⏳ La compuerta se abre cuando haya 3 luchadores.");return}if(Mt==="town"){const e=NM();if(e){const t=Ws.find(i=>i.id===e.userData.weaponId);t&&P.ownedWeapons.includes(t.id)?(P.weaponId=t.id,P.slot="melee",Nt(),Go(),st(),ue(`${t.name} recogido.`)):t&&ue(`Arma disponible en la armería: $${t.price}.`)}}}function NM(){let n=null,e=2.1;for(const t of Pt.children){if(!t.userData.weaponId)continue;const i=Math.hypot(t.position.x-$.position.x,t.position.z-$.position.z);i<e&&(n=t,e=i)}return n}function Ti(n,e){n==="attack"&&(bl=e,e&&yM()),n==="aim"&&(El=e),n==="reload"&&e&&Rl(),n==="jump"&&e&&on&&(Gi=!1,fn=7.5,on=!1),n==="interact"&&e&&Pl(),n==="parachute"&&(e?touchKeys.add("parachute"):touchKeys.delete("parachute")),n==="slide"&&(e?(touchKeys.add("slide"),Lh()):touchKeys.delete("slide")),n==="dash"&&(e?touchKeys.add("dash"):touchKeys.delete("dash")),n==="slot"&&e&&Is(SLOTS[(SLOTS.indexOf(P.slot)+1)%SLOTS.length]),n==="ability"&&e&&zh()}const gd={Digit1:"melee",Numpad1:"melee",Digit2:"gun1",Numpad2:"gun1",Digit3:"gun2",Numpad3:"gun2",Digit4:"explosive",Numpad4:"explosive",Digit5:"heal",Numpad5:"heal"};document.addEventListener("keydown",n=>{keys.add(n.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),n.code==="KeyE"&&!n.repeat&&Pl(),n.code==="KeyC"&&!n.repeat&&Lh(),n.code==="KeyT"&&!n.repeat&&!pn&&ye.rig.weapon&&ye.rig.play("inspect",performance.now()),n.code==="KeyG"&&!n.repeat&&!pn&&(ye.rig.play("celebrate",performance.now()),sl()),n.code==="KeyR"&&Rl(),n.code==="KeyQ"&&!n.repeat&&!pn&&Ti("attack",!0),n.code==="KeyF"&&!n.repeat&&zh(),n.code==="KeyH"&&!n.repeat&&Kv(),ud[n.code]&&(n.preventDefault(),Bc(ud[n.code])),n.code==="Escape"&&(pn?Al():hh()&&fh()&&document.pointerLockElement&&document.exitPointerLock()),gd[n.code]&&Is(gd[n.code]),n.code==="Space"&&!n.repeat&&(Gi=!1,Ti("jump",!0))});document.addEventListener("keyup",n=>{keys.delete(n.code),n.code==="KeyQ"&&Ti("attack",!1)});window.addEventListener("blur",()=>{keys.clear(),touchKeys.clear(),El=!1,bl=!1});let Vh=!1;function Wh(){return(navigator.maxTouchPoints??0)>0||"ontouchstart"in window}function Dl(){document.body.classList.toggle("touch-ui",Vh||Wh()&&window.innerWidth<=900)}window.addEventListener("touchstart",()=>{Wh()&&(Vh=!0,Dl())},{passive:!0,capture:!0});window.addEventListener("resize",Dl);Dl();_n.addEventListener("contextmenu",n=>n.preventDefault());_n.addEventListener("mousedown",()=>{if(window.focus(),!(pn||xo||ai)&&!(window.matchMedia?.("(pointer: coarse)")?.matches&&!document.pointerLockElement)&&document.pointerLockElement!==_n)try{_n.requestPointerLock()?.catch?.(()=>{})}catch{}});document.addEventListener("pointerdown",()=>window.focus(),{capture:!0});_n.addEventListener("mousedown",n=>{n.button===0&&Ti("attack",!0),n.button===2&&Ti("aim",!0)});window.addEventListener("mouseup",n=>{n.button===0&&Ti("attack",!1),n.button===2&&Ti("aim",!1)});const Lr=document.querySelector("#move-pad"),Xh=document.querySelector("#joy-knob");let Ir=null;function hs(n,e){e?touchKeys.add(n):touchKeys.delete(n)}function qh(n){const e=Lr.getBoundingClientRect(),t=e.left+e.width/2,i=e.top+e.height/2,o=n.clientX-t,r=n.clientY-i,s=e.width/2,a=Math.hypot(o,r),l=Math.min(a,s),c=a>0?o/a:0,u=a>0?r/a:0;Xh.style.transform=`translate(${c*l*.6}px, ${u*l*.6}px)`;const d=s*.22;hs("forward",u<-d),hs("back",u>d),hs("left",c<-d),hs("right",c>d)}Lr.addEventListener("pointerdown",n=>{n.preventDefault(),Ir=n.pointerId,Lr.setPointerCapture(Ir),qh(n)});Lr.addEventListener("pointermove",n=>{Ir===n.pointerId&&qh(n)});for(const n of["pointerup","pointercancel"])Lr.addEventListener(n,e=>{if(Ir===e.pointerId){Ir=null,Xh.style.transform="translate(0, 0)";for(const t of["forward","back","left","right"])touchKeys.delete(t)}});for(const n of document.querySelectorAll("[data-action]")){const e=n.dataset.action;n.addEventListener("pointerdown",t=>{t.preventDefault(),Ti(e,!0)});for(const t of["pointerup","pointercancel","pointerleave"])n.addEventListener(t,()=>Ti(e,!1))}for(const n of document.querySelectorAll("[data-supply]"))n.addEventListener("pointerdown",e=>{e.preventDefault(),n.dataset.supply==="medkit"?Fh(P.utilityId):kh(P.explosiveId)});let Fs=null;_n.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&(Fs=n.pointerId,Bo={x:n.clientX,y:n.clientY},_n.setPointerCapture(n.pointerId))});_n.addEventListener("pointermove",n=>{n.pointerId!==Fs||!Bo||(ye.lookBy(n.clientX-Bo.x,n.clientY-Bo.y),Bo={x:n.clientX,y:n.clientY})});_n.addEventListener("pointerup",n=>{n.pointerId===Fs&&(Fs=null,Bo=null)});ne.training.addEventListener("click",Pl);ne.shopClose.addEventListener("click",Al);ne.dev.hidden=!fl();ne.dev.addEventListener("click",()=>{Jn||(Si=3,st(),Ih())});ne.rebirth.addEventListener("click",()=>{if(P.money<1500){ue("Necesitas $1500 para renacer.");return}P.money-=1500,P.rebirths+=1,P.maxHealth+=25,P.health=P.maxHealth,pl({wins:P.rebirths,money:P.money}),Nt(),st(),ue("¡Renacimiento! Daño permanente +20% y salud máxima +25.")});ul(()=>{Si=Math.min(16,Si+1),Si>=3?Ih():st()});dl(()=>{Si=Math.max(1,Si-1),st()});mh(({open:n})=>{if(n)document.pointerLockElement&&document.exitPointerLock(),uh();else if(lh(),!("ontouchstart"in window)&&document.pointerLockElement!==_n)try{_n.requestPointerLock()?.catch?.(()=>{})}catch{}});gh(()=>{kc(),ue("🔄 Personaje reiniciado: de vuelta al Lobby.")});_h(n=>{ye.rig.play("emote",performance.now());const e=typeof n=="object"&&n?.playerId?(hl?.()??[]).find(t=>t.id===n.playerId):null;e?.outfit&&Cr(e.outfit)});const Ur=new Map;function _d(n,e){if(!n?.id||Ur.has(n.id)||n.id===yi.id)return;const t=Eh({skinColor:n.skinColor,shirtColor:n.shirtColor,sleeveColor:n.sleeveColor,gloveColor:n.gloveColor,pantsColor:n.pantsColor,armScale:n.armScale}),i=Zs(t.shirt,t.skin,t),o=e%12*(Math.PI/6);i.root.position.set(Math.sin(o)*4.5,65,8+Math.cos(o)*4.5),i.root.rotation.y=o+Math.PI,Je.add(i.root),Ur.set(n.id,i)}ul(n=>{const e=hl?.()??[],t=e.find(i=>i.id===n?.id);if(t?.outfit&&Cr(t.outfit),t)_d(t,Ur.size+1);else for(const[i,o]of e.entries())_d(o,i+1)});dl(n=>{const e=typeof n=="object"?n?.id:n,t=e?Ur.get(e):null;t&&(Je.remove(t.root),Ur.delete(e))});function FM(n={}){n.volume!==void 0&&ev(n.volume);const e=n.music??n.musicVolume;e!==void 0&&Jx(e);const t=String(n.quality??"").toLowerCase();t==="low"?(An.setPixelRatio(1),An.shadowMap.enabled=!1):t==="medium"?(An.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),An.shadowMap.enabled=!0):t==="high"&&(An.setPixelRatio(Math.min(window.devicePixelRatio,2)),An.shadowMap.enabled=!0),n.sensitivity!==void 0&&(ye.sensitivity=Number(n.sensitivity)||1)}xh(FM);function OM(){if(window.focus(),!(pn||xo||ai)&&!window.matchMedia?.("(pointer: coarse)")?.matches&&document.pointerLockElement!==_n)try{_n.requestPointerLock()?.catch?.(()=>{})}catch{}}window.focus();OM();function Yh(){const n=window.innerWidth,e=window.innerHeight;An.setSize(n,e,!1),Zt.aspect=n/e,Zt.updateProjectionMatrix()}window.addEventListener("resize",Yh);Yh();Go();st();const zM=new Wp,$h=[];for(const n of Pn){if(n.bottom!==0||n.top<1||n.top>2.6)continue;const e=(n.minX+n.maxX)/2,t=(n.minZ+n.maxZ)/2,i=(n.maxX-n.minX)/2+.85,o=(n.maxZ-n.minZ)/2+.85;$h.push({x:e+i,z:t},{x:e-i,z:t},{x:e,z:t+o},{x:e,z:t-o})}function xd(n,e,t=24){let i=null,o=1/0;for(const r of $h){const s=Math.hypot(r.x-n.x,r.z-n.z);if(s>t)continue;const a=Math.hypot(r.x-e.x,r.z-e.z);if(a<5.5)continue;const l=s-Math.min(a,28)*.55;l<o&&(o=l,i=r)}return i}function xr(n,e,t,i,o,r){const s=n.root.position;let a=e-s.x,l=t-s.z;const c=Math.hypot(a,l)||1,u=s.x,d=s.z;r<n.detourUntil?(a=n.detourX,l=n.detourZ):(a/=c,l/=c),s.x+=a*i*o,s.z+=l*i*o,s.x=Gt.clamp(s.x,-45,45),s.z=Gt.clamp(s.z,-45,45),Ps(s);const f=Math.hypot(s.x-u,s.z-d);if(i*o>.001&&f<i*o*.25&&r>=n.detourUntil){const h=n.strafePhase>Math.PI?1:-1,_=(e-s.x)/c,g=(t-s.z)/c;n.detourX=-g*h,n.detourZ=_*h,n.detourUntil=r+850}return s.y=di(s.x,s.z),c}function BM(n,e,t){const i=n.state==="cover"?.72:1;n.visK=(n.visK??1)+(i-(n.visK??1))*Math.min(1,t*7);const o=n.visK;n.body.scale.y=o,n.body.position.y=.35+.68*o+(n.state==="heal"?Math.abs(Math.sin(e/130))*.06:0),n.head.position.y=.55+1.25*o,n.bar.group.position.y=2.35-(1-o)*.55;for(const a of n.legs)a.visible=o>.92;const r=n.state==="reload"||n.state==="swap",s=n.state==="throw"?Math.max(0,1-(n.stateUntil-e)/700):0;if(n.weaponMesh){const a=r?.2+Math.sin(e/85)*.3:.2+s*.55;n.weaponMesh.rotation.x+=(a-n.weaponMesh.rotation.x)*Math.min(1,t*10);const l=1.12-(1-o)*.34-s*.12;n.weaponMesh.position.y+=(l-n.weaponMesh.position.y)*Math.min(1,t*10)}n.body.material.color.setHex(n.state==="heal"?4906624:n.displayColor??n.baseColor??12144465)}function kM(n,e){let t=null,i=1/0;if(!Rn("ghost",e)&&!(P.gameMode==="teams"&&n.team==="red")){const o=Math.hypot($.position.x-n.root.position.x,$.position.z-n.root.position.z);o<i&&(i=o,t={isPlayer:!0,x:$.position.x,y:$.position.y,z:$.position.z})}for(const o of St){if(o===n||!o.alive||P.gameMode==="teams"&&o.team===n.team)continue;const r=Math.hypot(o.root.position.x-n.root.position.x,o.root.position.z-n.root.position.z);r<i&&(i=r,t={isPlayer:!1,bot:o,x:o.root.position.x,y:o.root.position.y,z:o.root.position.z})}return t?.isPlayer&&abilityState.data.decoy&&(t={...t,x:abilityState.data.decoy.position.x,z:abilityState.data.decoy.position.z}),t}function vd(n,e,t,i,o){n.root.rotation.y=Math.atan2(e.x-n.root.position.x,e.z-n.root.position.z);const r=Jt[n.weaponId];if(n.ranged){const s=-(e.z-n.root.position.z),a=e.x-n.root.position.x,l=Math.hypot(s,a)||1,c=Math.sin(i/430+n.strafePhase);if(n.root.position.x=Gt.clamp(n.root.position.x+s/l*c*o*2.3,-45,45),n.root.position.z=Gt.clamp(n.root.position.z+a/l*c*o*2.3,-45,45),Ps(n.root.position),n.root.position.y=di(n.root.position.x,n.root.position.z),n.magLeft<=0){n.state="reload",n.stateUntil=i+1700,n.reloadUntil=n.stateUntil;return}if(n.burstLeft<=0){i>=n.nextShot&&(n.burstLeft=3+Math.floor(Math.random()*3),n.nextShot=i+550+Math.random()*450);return}i>=n.nextShot&&(n.burstLeft-=1,n.magLeft-=1,n.nextShot=i+Math.max(160,r?.fireRate??400),n.lastShotAt=i,Us(n.root.position.clone().setY(n.root.position.y+1.3),new D(e.x,(e.y??0)+1.2,e.z)),e.isPlayer?abilityState.data.decoy||Dr(n.damage,n.root.position):Ki(e.bot,n.damage,i,n))}else t>1.75?xr(n,e.x,e.z,2.4,o,i):i>=n.nextAttack&&(n.nextAttack=i+(r?.cooldown??900)+300,e.isPlayer?abilityState.data.decoy||Dr(n.damage,n.root.position):Ki(e.bot,n.damage,i,n))}function HM(n,e,t){const i=n.root.position.x,o=n.root.position.z,r=n.root.position.y+1.4,s=Math.hypot(e.x-i,e.z-o),a=new ee(new Xt(.16,10,8),Bn(4018752));a.position.set(i,r,o),Je.add(a),Es.push({mesh:a,startX:i,startY:r,startZ:o,endX:Gt.clamp(e.x+(Math.random()-.5)*2,-45,45),endZ:Gt.clamp(e.z+(Math.random()-.5)*2,-45,45),startedAt:t,flightMs:550+s*45,team:n.team,thrower:n})}function GM(n,e){for(let t=Es.length-1;t>=0;t-=1){const i=Es[t],o=Math.min(1,(e-i.startedAt)/i.flightMs);i.mesh.position.x=i.startX+(i.endX-i.startX)*o,i.mesh.position.z=i.startZ+(i.endZ-i.startZ)*o;const r=di(i.endX,i.endZ);if(i.mesh.position.y=i.startY+Math.sin(o*Math.PI)*(2.4+o*3)-o*Math.max(0,i.startY-r),i.mesh.rotation.x+=n*9,o<1)continue;Je.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),Es.splice(t,1),Oh(i.endX,r,i.endZ);const s=3.4,a=45;for(const c of St)!c.alive||c===i.thrower||P.gameMode==="teams"&&c.team===i.team||Math.hypot(c.root.position.x-i.endX,c.root.position.z-i.endZ)<=s&&Ki(c,a,e,i.thrower);!(P.gameMode==="teams"&&i.team==="red")&&Math.hypot($.position.x-i.endX,$.position.z-i.endZ)<=s&&Dr(a,new D(i.endX,r,i.endZ))}}function VM(n,e){if(Mt!=="town"||!Jn&&!or)return;const t=abilityState.data.smokePos;for(const i of St){i.bar.group.lookAt(Zt.position);const o=Math.max(0,Math.min(1,i.health/i.maxHealth));if(i.bar.fill.scale.x=Math.max(o,.001),i.bar.fill.position.x=-(1-o)*.53,!i.alive){e>=i.respawnAt&&(i.alive=!0,i.health=i.maxHealth,i.healsLeft=1,i.state=null,i.coverSpot=null,i.band=-1,i.lastHitAt=0,i.burstLeft=0,i.magLeft=Jt[i.weaponId]?.mag??12,i.root.visible=!0,i.root.position.set(Math.random()*18-9,0,-Math.random()*16-4));continue}if(BM(i,e,n),i.stunnedUntil>e||t&&Math.hypot(i.root.position.x-t.x,i.root.position.z-t.z)<8)continue;const r=kM(i,e);if(i.state==="heal"||i.state==="reload"||i.state==="swap"||i.state==="throw"){if(e<i.stateUntil){i.state==="reload"&&i.coverSpot&&Math.hypot(i.coverSpot.x-i.root.position.x,i.coverSpot.z-i.root.position.z)>1.4&&xr(i,i.coverSpot.x,i.coverSpot.z,3.4,n,e),r&&(i.root.rotation.y=Math.atan2(r.x-i.root.position.x,r.z-i.root.position.z));continue}i.state==="heal"&&(i.health=Math.min(i.maxHealth,i.health+40),i.healsLeft-=1),(i.state==="reload"||i.state==="swap")&&(i.magLeft=Jt[i.weaponId]?.mag??12),i.state=null,i.coverSpot=null}if(i.state==="cover"){if(e>=i.coverUntil)i.state=null,i.coverSpot=null;else if(i.coverSpot){if(Math.hypot(i.coverSpot.x-i.root.position.x,i.coverSpot.z-i.root.position.z)>1.5)xr(i,i.coverSpot.x,i.coverSpot.z,3.6,n,e);else if(r){const h=Math.hypot(r.x-i.root.position.x,r.z-i.root.position.z),_=Jt[i.weaponId]?.range??40;h<=_&&vd(i,r,h,e,n)}}continue}if(!r)continue;const s=Math.hypot(r.x-i.root.position.x,r.z-i.root.position.z);if(i.healsLeft>0&&i.health<i.maxHealth*.45){const f=xd(i.root.position,{x:r.x,z:r.z});if(f&&Math.hypot(f.x-i.root.position.x,f.z-i.root.position.z)>1.4){xr(i,f.x,f.z,3.6,n,e);continue}i.state="heal",i.stateUntil=e+2e3;continue}const a=s<3.2?0:s<9?1:s<30?2:3;if(a!==i.band&&e>=i.swapUntil){i.band=a,gM(i,mM(i,a),e);continue}const l=e-(i.lastHitAt??0)<2200,c=i.ranged&&i.magLeft<=0;if((l||c)&&e>=i.reloadUntil){const f=xd(i.root.position,{x:r.x,z:r.z});if(f){i.coverSpot=f,c?(i.state="reload",i.stateUntil=e+1900,i.reloadUntil=i.stateUntil):(i.state="cover",i.coverUntil=e+1500);continue}if(c){i.state="reload",i.stateUntil=e+1900,i.reloadUntil=i.stateUntil;continue}}if(e>=i.grenadeAt&&s<26&&s>6){i.grenadeAt=e+9e3+Math.random()*6e3,HM(i,r,e),i.state="throw",i.stateUntil=e+650;continue}const u=i.ranged?Math.min(20,(Jt[i.weaponId]?.range??40)*.45):1.65;let d=2.5;Rn("frost",e)&&s<=6&&(d*=.3),s>u?(xr(i,r.x,r.z,d,n,e),i.root.rotation.y=Math.atan2(r.x-i.root.position.x,r.z-i.root.position.z)):vd(i,r,s,e,n)}}function Kh(){requestAnimationFrame(Kh);const n=Math.min(zM.getDelta(),.05),e=performance.now();if(ai){if(!_r||e-_r>3e3){ai=!1,Zt.rotation.z=0,Oi.classList.remove("active"),Oi.style.opacity="0",ye.rig.rig&&(ye.rig.rig.visible=!0),kc();return}const w=Math.min(1,(e-_r)/1100),T=w*w*(3-2*w);Zt.rotation.z=T*.5,Zt.position.y=Math.max(.42,Zt.position.y-n*1.15),Oi.style.opacity=String(Math.min(1,w*1.35)),An.render(Je,Zt),e-_r>=1800&&(ai=!1,Zt.rotation.z=0,Oi.classList.remove("active"),Oi.style.opacity="0",ye.rig.rig&&(ye.rig.rig.visible=!0),kc());return}const t=keys.has("KeyW")||keys.has("ArrowUp")||touchKeys.has("forward"),i=keys.has("KeyS")||keys.has("ArrowDown")||touchKeys.has("back"),o=keys.has("KeyA")||keys.has("ArrowLeft")||touchKeys.has("left"),r=keys.has("KeyD")||keys.has("ArrowRight")||touchKeys.has("right"),s=Number(t)-Number(i),a=Number(r)-Number(o),l=Ko();ao=(El||keys.has("KeyE"))&&!!l&&Mt==="town"&&!pn;const c=(keys.has("ShiftLeft")||keys.has("ShiftRight"))&&(s!==0||a!==0)&&!ao,u=5.5*(c?1.45:1)*(e<wl?1.35:1)*(Rn("godmode",e)?1.25:1)*(Gi?.55:1),d=Math.round(Math.max(3,4+(Math.abs(s)+Math.abs(a))*2.5+(c?4:0)+(ye.rig.smoothKick??0)*9-(ao?3:0)));ne.crosshair&&ne.crosshair.style.setProperty("--gap",`${d}px`);const f=Math.hypot(s,a)||1,h=ye.yaw,_=(-Math.sin(h)*s+Math.cos(h)*a)/f,g=(-Math.cos(h)*s-Math.sin(h)*a)/f;e-zc<160&&Tv(mov,e,{grounded:on,sprinting:c})&&(mov.slideDir=_||g?{x:_,z:g}:{x:-Math.sin(h),z:-Math.cos(h)},av(),zc=0,ye.rig.dashLean=Math.sign(a||s*.2)||1);const m=e<mov.slideUntil;if(m?($.position.x+=mov.slideDir.x*Zu*n,$.position.z+=mov.slideDir.z*Zu*n):($.position.x+=_*u*n,$.position.z+=g*u*n),(keys.has("KeyV")||touchKeys.has("dash"))&&Av(mov,e)){const w=Math.hypot(s,a)||1;mov.dashDir=s||a?{x:(-Math.sin(h)*s+Math.cos(h)*a)/w,z:(-Math.cos(h)*s-Math.sin(h)*a)/w}:{x:-Math.sin(h),z:-Math.cos(h)},cv(),ye.rig.dashLean=Math.sign(a||1)}e<mov.dashUntil&&($.position.x+=mov.dashDir.x*ju*n,$.position.z+=mov.dashDir.z*ju*n);const p=m?.95:Gi?1.05:1.62;if(Math.abs(Zt.position.y-p)>.01&&(Zt.position.y+=(p-Zt.position.y)*Math.min(1,n*9)),Mt==="town"){$.position.x=Gt.clamp($.position.x,-90,90),$.position.z=Gt.clamp($.position.z,-90,90),Ps($.position);const w=di($.position.x,$.position.z);Ni=(keys.has("KeyE")||touchKeys.has("parachute"))&&!on&&fn<0&&$.position.y>w+.5,si.visible=Ni,Ni&&(si.rotation.z=Math.sin(e/260)*.07),$.position.y>w||fn>0?(Ni||(zi=Math.max(zi,$.position.y)),fn=Ni?-4.5:fn-18*n,$.position.y+=fn*n,on=!1,$.position.y<=w&&($.position.y=w,fn=0,on=!0,si.visible=!1,zi=w,Ni&&ue("🪂 Aterrizaje suave y seguro: 0 de daño."))):($.position.y=w,fn=0,on=!0,zi=w)}else{$.position.x=Gt.clamp($.position.x,-8.4,8.4),$.position.z=Gt.clamp($.position.z,-8.4,8.4),Ps($.position);const w=65;$.position.y>w||fn>0?(fn-=18*n,$.position.y+=fn*n,$.position.y<=w?($.position.y=w,fn=0,on=!0):on=!1):($.position.y=w,on=!0)}Mt==="sky"&&(Jn||or)&&Math.hypot($.position.x-8.4,$.position.z)<3&&e-sd>4500&&(sd=e,ue("🟡 [E] Saltar al Pueblo")),on&&!id&&ye.rig.play("land",e),id=on,ye.setAim(ao),ye.setScope(ao&&l?.id==="sniper");const y=ye.getSway();ye.rig.swayX=y.x,ye.rig.swayY=y.y,ye.updateView(n,c),ye.rig.ads+=((ao?1:0)-ye.rig.ads)*Math.min(1,n*10),ye.rig.bob=c?1:0;const b=Math.min(1,Math.hypot(s,a)),v=on&&b>0?c?1.6:1:0;ye.rig.move+=(v-ye.rig.move)*Math.min(1,n*9),ye.rig.crouch=(ye.rig.crouch??0)+((Gi?1:0)-(ye.rig.crouch??0))*Math.min(1,n*8),ye.rig.air=(ye.rig.air??0)+((on?0:1)-(ye.rig.air??0))*Math.min(1,n*6),ye.rig.update(e),Mt==="sky"&&eh(),$s.rotation.y+=n*26,Ks.rotation.x+=n*44,ui.main.rotation.y+=n*26,ui.tail.rotation.x+=n*44,VM(n,e),GM(n,e),UM(n,e),IM(n,e),cM(e),CM(e),Qv(n,e),tM(e),nM(e),iM(e),Bh(e),jumpRing.scale.setScalar(1+Math.sin(e/300)*.04),wi.visible&&(wi.rotation.z+=n*1.5);const R=Ko();if(bl&&R?.auto&&Uh(R),reloading&&e>=wh){reloading=!1,ye.rig.play("idle",e);const w=R;if(w?.type==="gun"){const T=P.ammo[w.id],I=Math.min(w.mag-T.mag,T.reserve);T.mag+=I,T.reserve-=I,Nt(),ue(`🔄 Recargada: ${T.mag} / reserva ${T.reserve}`)}}for(let w=activeFlashes.length-1;w>=0;w-=1){const T=activeFlashes[w];e>=T.until&&(T.mesh.visible=!1,activeFlashes.splice(w,1))}for(let w=tracers.length-1;w>=0;w-=1){const T=tracers[w];e>=T.expires?(Je.remove(T.line),T.line.geometry.dispose(),T.line.material.dispose(),tracers.splice(w,1)):T.line.material.opacity=Math.max(0,(T.expires-e)/90)*.9}for(let w=visualEffects.length-1;w>=0;w-=1){const T=visualEffects[w];e>=T.expires?(Je.remove(T.mesh),T.mesh.geometry.dispose(),T.sharedMaterial||T.mesh.material.dispose(),visualEffects.splice(w,1)):(T.growScale>1&&T.mesh.scale.addScalar((T.growScale-1)*n*4),T.fade&&(T.mesh.material.opacity=Math.max(0,T.mesh.material.opacity-n*T.fade)),T.velocity&&(T.velocity.y-=(T.gravity??9)*n,T.mesh.position.addScaledVector(T.velocity,n),T.mesh.rotation.x+=T.spin.x*n,T.mesh.rotation.y+=T.spin.y*n,T.mesh.rotation.z+=T.spin.z*n),T.mesh.material.transparent&&(T.mesh.material.opacity=Math.max(0,T.mesh.material.opacity-n*1.4)))}e-cd>100&&(oh({id:yi?.id,position:{x:$.position.x,y:$.position.y,z:$.position.z},health:P.health,zone:Mt}),cd=e),An.render(Je,Zt)}Kh();
