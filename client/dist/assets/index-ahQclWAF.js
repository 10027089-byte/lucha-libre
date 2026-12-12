(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Rl="180",Gf=0,Sc=1,Vf=2,$u=1,Wf=2,ii=3,Ei=0,cn=1,si=2,yi=0,Sr=1,Ec=2,wc=3,bc=4,Xf=5,Bi=100,qf=101,Yf=102,Kf=103,jf=104,Zf=200,$f=201,Jf=202,Qf=203,wo=204,bo=205,eh=206,th=207,nh=208,ih=209,rh=210,sh=211,ah=212,oh=213,lh=214,To=0,Ao=1,Ro=2,Tr=3,Co=4,Po=5,Lo=6,Do=7,Ju=0,ch=1,uh=2,Mi=0,dh=1,fh=2,hh=3,ph=4,mh=5,gh=6,_h=7,Qu=300,Ar=301,Rr=302,Io=303,Uo=304,Ea=306,No=1e3,ki=1001,Fo=1002,_n=1003,xh=1004,Es=1005,Gn=1006,Oa=1007,Hi=1008,qn=1009,ed=1010,td=1011,ss=1012,Cl=1013,Gi=1014,Vn=1015,_s=1016,Pl=1017,Ll=1018,as=1020,nd=35902,id=35899,rd=1021,sd=1022,Un=1023,os=1026,ls=1027,Dl=1028,Il=1029,ad=1030,Ul=1031,Nl=1033,ta=33776,na=33777,ia=33778,ra=33779,Oo=35840,Bo=35841,zo=35842,ko=35843,Ho=36196,Go=37492,Vo=37496,Wo=37808,Xo=37809,qo=37810,Yo=37811,Ko=37812,jo=37813,Zo=37814,$o=37815,Jo=37816,Qo=37817,el=37818,tl=37819,nl=37820,il=37821,rl=36492,sl=36494,al=36495,ol=36283,ll=36284,cl=36285,ul=36286,vh=3200,yh=3201,od=0,Mh=1,vi="",mn="srgb",Cr="srgb-linear",la="linear",xt="srgb",Zi=7680,Tc=519,Sh=512,Eh=513,wh=514,ld=515,bh=516,Th=517,Ah=518,Rh=519,dl=35044,Ac="300 es",Wn=2e3,ca=2001;class Fr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Rc=1234567;const ts=Math.PI/180,cs=180/Math.PI;function oi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function Fl(n,e){return(n%e+e)%e}function Ch(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Ph(n,e,t){return n!==e?(t-n)/(e-n):0}function ns(n,e,t){return(1-t)*n+t*e}function Lh(n,e,t,i){return ns(n,e,1-Math.exp(-t*i))}function Dh(n,e=1){return e-Math.abs(Fl(n,e*2)-e)}function Ih(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Uh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Nh(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Fh(n,e){return n+Math.random()*(e-n)}function Oh(n){return n*(.5-Math.random())}function Bh(n){n!==void 0&&(Rc=n);let e=Rc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zh(n){return n*ts}function kh(n){return n*cs}function Hh(n){return(n&n-1)===0&&n!==0}function Gh(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Vh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Wh(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+i)/2),f=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),p=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*f,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*f,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*f,o*l);break;case"XZX":n.set(o*f,c*g,c*p,o*l);break;case"YXY":n.set(c*p,o*f,c*g,o*l);break;case"ZYZ":n.set(c*g,c*p,o*f,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ln(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function dt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const At={DEG2RAD:ts,RAD2DEG:cs,generateUUID:oi,clamp:Je,euclideanModulo:Fl,mapLinear:Ch,inverseLerp:Ph,lerp:ns,damp:Lh,pingpong:Dh,smoothstep:Ih,smootherstep:Uh,randInt:Nh,randFloat:Fh,randFloatSpread:Oh,seededRandom:Bh,degToRad:zh,radToDeg:kh,isPowerOfTwo:Hh,ceilPowerOfTwo:Gh,floorPowerOfTwo:Vh,setQuaternionFromProperEuler:Wh,normalize:dt,denormalize:Ln};class Be{constructor(e=0,t=0){Be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Si{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],f=i[r+2],u=i[r+3];const d=s[a+0],p=s[a+1],g=s[a+2],_=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==d||l!==p||f!==g){let m=1-o;const h=c*d+l*p+f*g+u*_,E=h>=0?1:-1,T=1-h*h;if(T>Number.EPSILON){const A=Math.sqrt(T),w=Math.atan2(A,h*E);m=Math.sin(m*w)/A,o=Math.sin(o*w)/A}const M=o*E;if(c=c*m+d*M,l=l*m+p*M,f=f*m+g*M,u=u*m+_*M,m===1-o){const A=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=A,l*=A,f*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],c=i[r+1],l=i[r+2],f=i[r+3],u=s[a],d=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+f*u+c*p-l*d,e[t+1]=c*g+f*d+l*u-o*p,e[t+2]=l*g+f*p+o*d-c*u,e[t+3]=f*g-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),f=o(r/2),u=o(s/2),d=c(i/2),p=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=d*f*u+l*p*g,this._y=l*p*u-d*f*g,this._z=l*f*g+d*p*u,this._w=l*f*u-d*p*g;break;case"YXZ":this._x=d*f*u+l*p*g,this._y=l*p*u-d*f*g,this._z=l*f*g-d*p*u,this._w=l*f*u+d*p*g;break;case"ZXY":this._x=d*f*u-l*p*g,this._y=l*p*u+d*f*g,this._z=l*f*g+d*p*u,this._w=l*f*u-d*p*g;break;case"ZYX":this._x=d*f*u-l*p*g,this._y=l*p*u+d*f*g,this._z=l*f*g-d*p*u,this._w=l*f*u+d*p*g;break;case"YZX":this._x=d*f*u+l*p*g,this._y=l*p*u+d*f*g,this._z=l*f*g-d*p*u,this._w=l*f*u-d*p*g;break;case"XZY":this._x=d*f*u-l*p*g,this._y=l*p*u-d*f*g,this._z=l*f*g+d*p*u,this._w=l*f*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],f=t[6],u=t[10],d=i+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(f-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+f)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=i*f+a*o+r*l-s*c,this._y=r*f+a*c+s*o-i*l,this._z=s*f+a*l+i*c-r*o,this._w=a*f-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,o),u=Math.sin((1-t)*f)/l,d=Math.sin(t*f)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class b{constructor(e=0,t=0,i=0){b.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),f=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+c*l+a*u-o*f,this.y=i+c*f+o*l-s*u,this.z=r+c*u+s*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ba.copy(this).projectOnVector(e),this.sub(Ba)}reflect(e){return this.sub(Ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ba=new b,Cc=new Si;class We{constructor(e,t,i,r,s,a,o,c,l){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){const f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=c,f[6]=i,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],f=i[4],u=i[7],d=i[2],p=i[5],g=i[8],_=r[0],m=r[3],h=r[6],E=r[1],T=r[4],M=r[7],A=r[2],w=r[5],R=r[8];return s[0]=a*_+o*E+c*A,s[3]=a*m+o*T+c*w,s[6]=a*h+o*M+c*R,s[1]=l*_+f*E+u*A,s[4]=l*m+f*T+u*w,s[7]=l*h+f*M+u*R,s[2]=d*_+p*E+g*A,s[5]=d*m+p*T+g*w,s[8]=d*h+p*M+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-i*s*f+i*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],u=f*a-o*l,d=o*c-f*s,p=l*s-a*c,g=t*u+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(r*l-f*i)*_,e[2]=(o*i-r*a)*_,e[3]=d*_,e[4]=(f*t-r*c)*_,e[5]=(r*s-o*t)*_,e[6]=p*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(za.makeScale(e,t)),this}rotate(e){return this.premultiply(za.makeRotation(-e)),this}translate(e,t){return this.premultiply(za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const za=new We;function cd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function us(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xh(){const n=us("canvas");return n.style.display="block",n}const Pc={};function ds(n){n in Pc||(Pc[n]=!0,console.warn(n))}function qh(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Lc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yh(){const n={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===xt&&(r.r=li(r.r),r.g=li(r.g),r.b=li(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(r.r=Er(r.r),r.g=Er(r.g),r.b=Er(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===vi?la:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ds("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ds("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Cr]:{primaries:e,whitePoint:i,transfer:la,toXYZ:Lc,fromXYZ:Dc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:Lc,fromXYZ:Dc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),n}const ot=Yh();function li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let $i;class Kh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{$i===void 0&&($i=us("canvas")),$i.width=e.width,$i.height=e.height;const r=$i.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=$i}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=us("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=li(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(li(t[i]/255)*255):t[i]=li(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jh=0;class Ol{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ka(r[a].image)):s.push(ka(r[a]))}else s=ka(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function ka(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zh=0;const Ha=new b;class jt extends Fr{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,i=ki,r=ki,s=Gn,a=Hi,o=Un,c=qn,l=jt.DEFAULT_ANISOTROPY,f=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=oi(),this.name="",this.source=new Ol(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ha).x}get height(){return this.source.getSize(Ha).y}get depth(){return this.source.getSize(Ha).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case No:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case Fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case No:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case Fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Qu;jt.DEFAULT_ANISOTROPY=1;class vt{constructor(e=0,t=0,i=0,r=1){vt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],f=c[4],u=c[8],d=c[1],p=c[5],g=c[9],_=c[2],m=c[6],h=c[10];if(Math.abs(f-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(l+1)/2,M=(p+1)/2,A=(h+1)/2,w=(f+d)/4,R=(u+_)/4,P=(g+m)/4;return T>M&&T>A?T<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(T),r=w/i,s=R/i):M>A?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=P/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=R/s,r=P/s),this.set(i,r,s,t),this}let E=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-f)*(d-f));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-_)/E,this.z=(d-f)/E,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $h extends Fr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new jt(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ol(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vi extends $h{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ud extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jh extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bn{constructor(e=new b(1/0,1/0,1/0),t=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(s,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ws.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ws.copy(i.boundingBox)),ws.applyMatrix4(e.matrixWorld),this.union(ws)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),bs.subVectors(this.max,kr),Ji.subVectors(e.a,kr),Qi.subVectors(e.b,kr),er.subVectors(e.c,kr),di.subVectors(Qi,Ji),fi.subVectors(er,Qi),Ci.subVectors(Ji,er);let t=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Ci.z,Ci.y,di.z,0,-di.x,fi.z,0,-fi.x,Ci.z,0,-Ci.x,-di.y,di.x,0,-fi.y,fi.x,0,-Ci.y,Ci.x,0];return!Ga(t,Ji,Qi,er,bs)||(t=[1,0,0,0,1,0,0,0,1],!Ga(t,Ji,Qi,er,bs))?!1:(Ts.crossVectors(di,fi),t=[Ts.x,Ts.y,Ts.z],Ga(t,Ji,Qi,er,bs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const $n=[new b,new b,new b,new b,new b,new b,new b,new b],Rn=new b,ws=new Bn,Ji=new b,Qi=new b,er=new b,di=new b,fi=new b,Ci=new b,kr=new b,bs=new b,Ts=new b,Pi=new b;function Ga(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Pi.fromArray(n,s);const o=r.x*Math.abs(Pi.x)+r.y*Math.abs(Pi.y)+r.z*Math.abs(Pi.z),c=e.dot(Pi),l=t.dot(Pi),f=i.dot(Pi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}const Qh=new Bn,Hr=new b,Va=new b;class Or{constructor(e=new b,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Qh.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);const t=Hr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Hr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Va.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(Va)),this.expandByPoint(Hr.copy(e.center).sub(Va))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Jn=new b,Wa=new b,As=new b,hi=new b,Xa=new b,Rs=new b,qa=new b;class Bl{constructor(e=new b,t=new b(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Wa.copy(e).add(t).multiplyScalar(.5),As.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(Wa);const s=e.distanceTo(t)*.5,a=-this.direction.dot(As),o=hi.dot(this.direction),c=-hi.dot(As),l=hi.lengthSq(),f=Math.abs(1-a*a);let u,d,p,g;if(f>0)if(u=a*c-o,d=a*o-c,g=s*f,u>=0)if(d>=-g)if(d<=g){const _=1/f;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Wa).addScaledVector(As,d),p}intersectSphere(e,t){Jn.subVectors(e.center,this.origin);const i=Jn.dot(this.direction),r=Jn.dot(Jn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c;const l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),f>=0?(s=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,i,r,s){Xa.subVectors(t,e),Rs.subVectors(i,e),qa.crossVectors(Xa,Rs);let a=this.direction.dot(qa),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;hi.subVectors(this.origin,e);const c=o*this.direction.dot(Rs.crossVectors(hi,Rs));if(c<0)return null;const l=o*this.direction.dot(Xa.cross(hi));if(l<0||c+l>a)return null;const f=-o*hi.dot(qa);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(e,t,i,r,s,a,o,c,l,f,u,d,p,g,_,m){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,f,u,d,p,g,_,m)}set(e,t,i,r,s,a,o,c,l,f,u,d,p,g,_,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=f,h[10]=u,h[14]=d,h[3]=p,h[7]=g,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/tr.setFromMatrixColumn(e,0).length(),s=1/tr.setFromMatrixColumn(e,1).length(),a=1/tr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=a*f,p=a*u,g=o*f,_=o*u;t[0]=c*f,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*f,p=c*u,g=l*f,_=l*u;t[0]=d+_*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=p*o-g,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*f,p=c*u,g=l*f,_=l*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*f,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*f,p=a*u,g=o*f,_=o*u;t[0]=c*f,t[4]=g*l-p,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,p=a*l,g=o*c,_=o*l;t[0]=c*f,t[4]=_-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=p*u+g,t[10]=d-_*u}else if(e.order==="XZY"){const d=a*c,p=a*l,g=o*c,_=o*l;t[0]=c*f,t[4]=-u,t[8]=l*f,t[1]=d*u+_,t[5]=a*f,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*f,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ep,e,tp)}lookAt(e,t,i){const r=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),pi.crossVectors(i,hn),pi.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),pi.crossVectors(i,hn)),pi.normalize(),Cs.crossVectors(hn,pi),r[0]=pi.x,r[4]=Cs.x,r[8]=hn.x,r[1]=pi.y,r[5]=Cs.y,r[9]=hn.y,r[2]=pi.z,r[6]=Cs.z,r[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],f=i[1],u=i[5],d=i[9],p=i[13],g=i[2],_=i[6],m=i[10],h=i[14],E=i[3],T=i[7],M=i[11],A=i[15],w=r[0],R=r[4],P=r[8],v=r[12],y=r[1],L=r[5],O=r[9],H=r[13],X=r[2],K=r[6],N=r[10],W=r[14],B=r[3],oe=r[7],he=r[11],be=r[15];return s[0]=a*w+o*y+c*X+l*B,s[4]=a*R+o*L+c*K+l*oe,s[8]=a*P+o*O+c*N+l*he,s[12]=a*v+o*H+c*W+l*be,s[1]=f*w+u*y+d*X+p*B,s[5]=f*R+u*L+d*K+p*oe,s[9]=f*P+u*O+d*N+p*he,s[13]=f*v+u*H+d*W+p*be,s[2]=g*w+_*y+m*X+h*B,s[6]=g*R+_*L+m*K+h*oe,s[10]=g*P+_*O+m*N+h*he,s[14]=g*v+_*H+m*W+h*be,s[3]=E*w+T*y+M*X+A*B,s[7]=E*R+T*L+M*K+A*oe,s[11]=E*P+T*O+M*N+A*he,s[15]=E*v+T*H+M*W+A*be,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],u=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],h=e[15];return g*(+s*c*u-r*l*u-s*o*d+i*l*d+r*o*p-i*c*p)+_*(+t*c*p-t*l*d+s*a*d-r*a*p+r*l*f-s*c*f)+m*(+t*l*u-t*o*p-s*a*u+i*a*p+s*o*f-i*l*f)+h*(-r*o*f-t*c*u+t*o*d+r*a*u-i*a*d+i*c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],u=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],h=e[15],E=u*m*l-_*d*l+_*c*p-o*m*p-u*c*h+o*d*h,T=g*d*l-f*m*l-g*c*p+a*m*p+f*c*h-a*d*h,M=f*_*l-g*u*l+g*o*p-a*_*p-f*o*h+a*u*h,A=g*u*c-f*_*c-g*o*d+a*_*d+f*o*m-a*u*m,w=t*E+i*T+r*M+s*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/w;return e[0]=E*R,e[1]=(_*d*s-u*m*s-_*r*p+i*m*p+u*r*h-i*d*h)*R,e[2]=(o*m*s-_*c*s+_*r*l-i*m*l-o*r*h+i*c*h)*R,e[3]=(u*c*s-o*d*s-u*r*l+i*d*l+o*r*p-i*c*p)*R,e[4]=T*R,e[5]=(f*m*s-g*d*s+g*r*p-t*m*p-f*r*h+t*d*h)*R,e[6]=(g*c*s-a*m*s-g*r*l+t*m*l+a*r*h-t*c*h)*R,e[7]=(a*d*s-f*c*s+f*r*l-t*d*l-a*r*p+t*c*p)*R,e[8]=M*R,e[9]=(g*u*s-f*_*s-g*i*p+t*_*p+f*i*h-t*u*h)*R,e[10]=(a*_*s-g*o*s+g*i*l-t*_*l-a*i*h+t*o*h)*R,e[11]=(f*o*s-a*u*s-f*i*l+t*u*l+a*i*p-t*o*p)*R,e[12]=A*R,e[13]=(f*_*r-g*u*r+g*i*d-t*_*d-f*i*m+t*u*m)*R,e[14]=(g*o*r-a*_*r-g*i*c+t*_*c+a*i*m-t*o*m)*R,e[15]=(a*u*r-f*o*r+f*i*c-t*u*c-a*i*d+t*o*d)*R,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,f=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,f*o+i,f*c-r*a,0,l*c-r*o,f*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,f=a+a,u=o+o,d=s*l,p=s*f,g=s*u,_=a*f,m=a*u,h=o*u,E=c*l,T=c*f,M=c*u,A=i.x,w=i.y,R=i.z;return r[0]=(1-(_+h))*A,r[1]=(p+M)*A,r[2]=(g-T)*A,r[3]=0,r[4]=(p-M)*w,r[5]=(1-(d+h))*w,r[6]=(m+E)*w,r[7]=0,r[8]=(g+T)*R,r[9]=(m-E)*R,r[10]=(1-(d+_))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=tr.set(r[0],r[1],r[2]).length();const a=tr.set(r[4],r[5],r[6]).length(),o=tr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Cn.copy(this);const l=1/s,f=1/a,u=1/o;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=f,Cn.elements[5]*=f,Cn.elements[6]*=f,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Wn,c=!1){const l=this.elements,f=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let g,_;if(c)g=s/(a-s),_=a*s/(a-s);else if(o===Wn)g=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===ca)g=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Wn,c=!1){const l=this.elements,f=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,_;if(c)g=1/(a-s),_=a/(a-s);else if(o===Wn)g=-2/(a-s),_=-(a+s)/(a-s);else if(o===ca)g=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const tr=new b,Cn=new ht,ep=new b(0,0,0),tp=new b(1,1,1),pi=new b,Cs=new b,hn=new b,Ic=new ht,Uc=new Si;class ln{constructor(e=0,t=0,i=0,r=ln.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],f=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ic.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ic,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uc.setFromEuler(this),this.setFromQuaternion(Uc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ln.DEFAULT_ORDER="XYZ";class zl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let np=0;const Nc=new b,nr=new Si,Qn=new ht,Ps=new b,Gr=new b,ip=new b,rp=new Si,Fc=new b(1,0,0),Oc=new b(0,1,0),Bc=new b(0,0,1),zc={type:"added"},sp={type:"removed"},ir={type:"childadded",child:null},Ya={type:"childremoved",child:null};class Ct extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ct.DEFAULT_UP.clone();const e=new b,t=new ln,i=new Si,r=new b(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ht},normalMatrix:{value:new We}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=Ct.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.multiply(nr),this}rotateOnWorldAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.premultiply(nr),this}rotateX(e){return this.rotateOnAxis(Fc,e)}rotateY(e){return this.rotateOnAxis(Oc,e)}rotateZ(e){return this.rotateOnAxis(Bc,e)}translateOnAxis(e,t){return Nc.copy(e).applyQuaternion(this.quaternion),this.position.add(Nc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fc,e)}translateY(e){return this.translateOnAxis(Oc,e)}translateZ(e){return this.translateOnAxis(Bc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ps.copy(e):Ps.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Gr,Ps,this.up):Qn.lookAt(Ps,Gr,this.up),this.quaternion.setFromRotationMatrix(Qn),r&&(Qn.extractRotation(r.matrixWorld),nr.setFromRotationMatrix(Qn),this.quaternion.premultiply(nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zc),ir.child=e,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sp),Ya.child=e,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zc),ir.child=e,this.dispatchEvent(ir),ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,ip),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,rp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const c=[];for(const l in o){const f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Ct.DEFAULT_UP=new b(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pn=new b,ei=new b,Ka=new b,ti=new b,rr=new b,sr=new b,kc=new b,ja=new b,Za=new b,$a=new b,Ja=new vt,Qa=new vt,eo=new vt;class Tn{constructor(e=new b,t=new b,i=new b){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Pn.subVectors(e,t),r.cross(Pn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Pn.subVectors(r,t),ei.subVectors(i,t),Ka.subVectors(e,t);const a=Pn.dot(Pn),o=Pn.dot(ei),c=Pn.dot(Ka),l=ei.dot(ei),f=ei.dot(Ka),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,p=(l*c-o*f)*d,g=(a*f-o*c)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ti.x),c.addScaledVector(a,ti.y),c.addScaledVector(o,ti.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return Ja.setScalar(0),Qa.setScalar(0),eo.setScalar(0),Ja.fromBufferAttribute(e,t),Qa.fromBufferAttribute(e,i),eo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ja,s.x),a.addScaledVector(Qa,s.y),a.addScaledVector(eo,s.z),a}static isFrontFacing(e,t,i,r){return Pn.subVectors(i,t),ei.subVectors(e,t),Pn.cross(ei).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Pn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Tn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;rr.subVectors(r,i),sr.subVectors(s,i),ja.subVectors(e,i);const c=rr.dot(ja),l=sr.dot(ja);if(c<=0&&l<=0)return t.copy(i);Za.subVectors(e,r);const f=rr.dot(Za),u=sr.dot(Za);if(f>=0&&u<=f)return t.copy(r);const d=c*u-f*l;if(d<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(i).addScaledVector(rr,a);$a.subVectors(e,s);const p=rr.dot($a),g=sr.dot($a);if(g>=0&&p<=g)return t.copy(s);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(sr,o);const m=f*g-p*u;if(m<=0&&u-f>=0&&p-g>=0)return kc.subVectors(s,r),o=(u-f)/(u-f+(p-g)),t.copy(r).addScaledVector(kc,o);const h=1/(m+_+d);return a=_*h,o=d*h,t.copy(i).addScaledVector(rr,a).addScaledVector(sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function to(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class et{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=Fl(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=to(a,s,e+1/3),this.g=to(a,s,e),this.b=to(a,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=mn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){const i=dd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return ot.workingToColorSpace($t.copy(this),e),Math.round(Je($t.r*255,0,255))*65536+Math.round(Je($t.g*255,0,255))*256+Math.round(Je($t.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace($t.copy(this),t);const i=$t.r,r=$t.g,s=$t.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,l;const f=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=f<=.5?u/(a+o):u/(2-a-o),a){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=mn){ot.workingToColorSpace($t.copy(this),e);const t=$t.r,i=$t.g,r=$t.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Ls);const i=ns(mi.h,Ls.h,t),r=ns(mi.s,Ls.s,t),s=ns(mi.l,Ls.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new et;et.NAMES=dd;let ap=0;class Xi extends Fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=Sr,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wo,this.blendDst=bo,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Sr&&(i.blending=this.blending),this.side!==Ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wo&&(i.blendSrc=this.blendSrc),this.blendDst!==bo&&(i.blendDst=this.blendDst),this.blendEquation!==Bi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class kl extends Xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bt=new b,Ds=new Be;let op=0;class xn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:op++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=dl,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ds.fromBufferAttribute(this,t),Ds.applyMatrix3(e),this.setXY(t,Ds.x,Ds.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ln(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dl&&(e.usage=this.usage),e}}class fd extends xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class hd extends xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class It extends xn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let lp=0;const En=new ht,no=new Ct,ar=new b,pn=new Bn,Vr=new Bn,Yt=new b;class Qt extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cd(e)?hd:fd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new We().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,i){return En.makeTranslation(e,t,i),this.applyMatrix4(En),this}scale(e,t,i){return En.makeScale(e,t,i),this.applyMatrix4(En),this}lookAt(e){return no.lookAt(e),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new It(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Or);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(e){const i=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(pn.min,Vr.min),pn.expandByPoint(Yt),Yt.addVectors(pn.max,Vr.max),pn.expandByPoint(Yt)):(pn.expandByPoint(Vr.min),pn.expandByPoint(Vr.max))}pn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Yt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)Yt.fromBufferAttribute(o,l),c&&(ar.fromBufferAttribute(e,l),Yt.add(ar)),r=Math.max(r,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<i.count;P++)o[P]=new b,c[P]=new b;const l=new b,f=new b,u=new b,d=new Be,p=new Be,g=new Be,_=new b,m=new b;function h(P,v,y){l.fromBufferAttribute(i,P),f.fromBufferAttribute(i,v),u.fromBufferAttribute(i,y),d.fromBufferAttribute(s,P),p.fromBufferAttribute(s,v),g.fromBufferAttribute(s,y),f.sub(l),u.sub(l),p.sub(d),g.sub(d);const L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(_.copy(f).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(L),o[P].add(_),o[v].add(_),o[y].add(_),c[P].add(m),c[v].add(m),c[y].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,v=E.length;P<v;++P){const y=E[P],L=y.start,O=y.count;for(let H=L,X=L+O;H<X;H+=3)h(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const T=new b,M=new b,A=new b,w=new b;function R(P){A.fromBufferAttribute(r,P),w.copy(A);const v=o[P];T.copy(v),T.sub(A.multiplyScalar(A.dot(v))).normalize(),M.crossVectors(w,v);const L=M.dot(c[P])<0?-1:1;a.setXYZW(P,T.x,T.y,T.z,L)}for(let P=0,v=E.length;P<v;++P){const y=E[P],L=y.start,O=y.count;for(let H=L,X=L+O;H<X;H+=3)R(e.getX(H+0)),R(e.getX(H+1)),R(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new b,s=new b,a=new b,o=new b,c=new b,l=new b,f=new b,u=new b;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(f),c.add(f),l.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,c){const l=o.array,f=o.itemSize,u=o.normalized,d=new l.constructor(c.length*f);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*f;for(let h=0;h<f;h++)d[g++]=l[p++]}return new xn(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qt,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,i);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let f=0,u=l.length;f<u;f++){const d=l[f],p=e(d,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let u=0,d=l.length;u<d;u++){const p=l[u];f.push(p.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const f=r[l];this.setAttribute(l,f.clone(t))}const s=e.morphAttributes;for(const l in s){const f=[],u=s[l];for(let d=0,p=u.length;d<p;d++)f.push(u[d].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,f=a.length;l<f;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hc=new ht,Li=new Bl,Is=new Or,Gc=new b,Us=new b,Ns=new b,Fs=new b,io=new b,Os=new b,Vc=new b,Bs=new b;class ue extends Ct{constructor(e=new Qt,t=new kl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Os.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const f=o[c],u=s[c];f!==0&&(io.fromBufferAttribute(u,e),a?Os.addScaledVector(io,f):Os.addScaledVector(io.sub(t),f))}t.add(Os)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Is.copy(i.boundingSphere),Is.applyMatrix4(s),Li.copy(e.ray).recast(e.near),!(Is.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Is,Gc)===null||Li.origin.distanceToSquared(Gc)>(e.far-e.near)**2))&&(Hc.copy(s).invert(),Li.copy(e.ray).applyMatrix4(Hc),!(i.boundingBox!==null&&Li.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],h=a[m.materialIndex],E=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=E,A=T;M<A;M+=3){const w=o.getX(M),R=o.getX(M+1),P=o.getX(M+2);r=zs(this,h,e,i,l,f,u,w,R,P),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){const E=o.getX(m),T=o.getX(m+1),M=o.getX(m+2);r=zs(this,a,e,i,l,f,u,E,T,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],h=a[m.materialIndex],E=Math.max(m.start,p.start),T=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=E,A=T;M<A;M+=3){const w=M,R=M+1,P=M+2;r=zs(this,h,e,i,l,f,u,w,R,P),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){const E=m,T=m+1,M=m+2;r=zs(this,a,e,i,l,f,u,E,T,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function cp(n,e,t,i,r,s,a,o){let c;if(e.side===cn?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===Ei,o),c===null)return null;Bs.copy(o),Bs.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Bs);return l<t.near||l>t.far?null:{distance:l,point:Bs.clone(),object:n}}function zs(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,Us),n.getVertexPosition(c,Ns),n.getVertexPosition(l,Fs);const f=cp(n,e,t,i,Us,Ns,Fs,Vc);if(f){const u=new b;Tn.getBarycoord(Vc,Us,Ns,Fs,u),r&&(f.uv=Tn.getInterpolatedAttribute(r,o,c,l,u,new Be)),s&&(f.uv1=Tn.getInterpolatedAttribute(s,o,c,l,u,new Be)),a&&(f.normal=Tn.getInterpolatedAttribute(a,o,c,l,u,new b),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new b,materialIndex:0};Tn.getNormal(Us,Ns,Fs,d.normal),f.face=d,f.barycoord=u}return f}class tt extends Qt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],f=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(f,3)),this.setAttribute("uv",new It(u,2));function g(_,m,h,E,T,M,A,w,R,P,v){const y=M/R,L=A/P,O=M/2,H=A/2,X=w/2,K=R+1,N=P+1;let W=0,B=0;const oe=new b;for(let he=0;he<N;he++){const be=he*L-H;for(let Ge=0;Ge<K;Ge++){const Ze=Ge*y-O;oe[_]=Ze*E,oe[m]=be*T,oe[h]=X,l.push(oe.x,oe.y,oe.z),oe[_]=0,oe[m]=0,oe[h]=w>0?1:-1,f.push(oe.x,oe.y,oe.z),u.push(Ge/R),u.push(1-he/P),W+=1}}for(let he=0;he<P;he++)for(let be=0;be<R;be++){const Ge=d+be+K*he,Ze=d+be+K*(he+1),mt=d+(be+1)+K*(he+1),nt=d+(be+1)+K*he;c.push(Ge,Ze,nt),c.push(Ze,mt,nt),B+=6}o.addGroup(p,B,v),p+=B,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Pr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function nn(n){const e={};for(let t=0;t<n.length;t++){const i=Pr(n[t]);for(const r in i)e[r]=i[r]}return e}function up(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function pd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const dp={clone:Pr,merge:nn};var fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wi extends Xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fp,this.fragmentShader=hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=up(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class md extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gi=new b,Wc=new Be,Xc=new Be;class gn extends md{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ts*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cs*2*Math.atan(Math.tan(ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gi.x,gi.y).multiplyScalar(-e/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gi.x,gi.y).multiplyScalar(-e/gi.z)}getViewSize(e,t){return this.getViewBounds(e,Wc,Xc),t.subVectors(Xc,Wc)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ts*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const or=-90,lr=1;class pp extends Ct{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new gn(or,lr,e,t);r.layers=this.layers,this.add(r);const s=new gn(or,lr,e,t);s.layers=this.layers,this.add(s);const a=new gn(or,lr,e,t);a.layers=this.layers,this.add(a);const o=new gn(or,lr,e,t);o.layers=this.layers,this.add(o);const c=new gn(or,lr,e,t);c.layers=this.layers,this.add(c);const l=new gn(or,lr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===Wn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ca)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class gd extends jt{constructor(e=[],t=Ar,i,r,s,a,o,c,l,f){super(e,t,i,r,s,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class mp extends Vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new gd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new tt(5,5,5),s=new wi({name:"CubemapFromEquirect",uniforms:Pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:yi});s.uniforms.tEquirect.value=t;const a=new ue(r,s),o=t.minFilter;return t.minFilter===Hi&&(t.minFilter=Gn),new pp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class ut extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gp={type:"move"};class ro{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),h=this._getHandJoint(l,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=f.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gp)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Hl{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new et(e),this.near=t,this.far=i}clone(){return new Hl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class _p extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class xp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=dl,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const tn=new b;class ua{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ln(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ln(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new xn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ua(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Gl extends Xi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let cr;const Wr=new b,ur=new b,dr=new b,fr=new Be,Xr=new Be,_d=new ht,ks=new b,qr=new b,Hs=new b,qc=new Be,so=new Be,Yc=new Be;class xd extends Ct{constructor(e=new Gl){if(super(),this.isSprite=!0,this.type="Sprite",cr===void 0){cr=new Qt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new xp(t,5);cr.setIndex([0,1,2,0,2,3]),cr.setAttribute("position",new ua(i,3,0,!1)),cr.setAttribute("uv",new ua(i,2,3,!1))}this.geometry=cr,this.material=e,this.center=new Be(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ur.setFromMatrixScale(this.matrixWorld),_d.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),dr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ur.multiplyScalar(-dr.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;Gs(ks.set(-.5,-.5,0),dr,a,ur,r,s),Gs(qr.set(.5,-.5,0),dr,a,ur,r,s),Gs(Hs.set(.5,.5,0),dr,a,ur,r,s),qc.set(0,0),so.set(1,0),Yc.set(1,1);let o=e.ray.intersectTriangle(ks,qr,Hs,!1,Wr);if(o===null&&(Gs(qr.set(-.5,.5,0),dr,a,ur,r,s),so.set(0,1),o=e.ray.intersectTriangle(ks,Hs,qr,!1,Wr),o===null))return;const c=e.ray.origin.distanceTo(Wr);c<e.near||c>e.far||t.push({distance:c,point:Wr.clone(),uv:Tn.getInterpolation(Wr,ks,qr,Hs,qc,so,Yc,new Be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Gs(n,e,t,i,r,s){fr.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Xr.x=s*fr.x-r*fr.y,Xr.y=r*fr.x+s*fr.y):Xr.copy(fr),n.copy(e),n.x+=Xr.x,n.y+=Xr.y,n.applyMatrix4(_d)}class vp extends jt{constructor(e=null,t=1,i=1,r,s,a,o,c,l=_n,f=_n,u,d){super(null,a,o,c,l,f,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kc extends xn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const hr=new ht,jc=new ht,Vs=[],Zc=new Bn,yp=new ht,Yr=new ue,Kr=new Or;class $c extends ue{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,yp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,hr),Zc.copy(e.boundingBox).applyMatrix4(hr),this.boundingBox.union(Zc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Or),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,hr),Kr.copy(e.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(i),e.ray.intersectsSphere(Kr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,hr),jc.multiplyMatrices(i,hr),Yr.matrixWorld=jc,Yr.raycast(e,Vs);for(let a=0,o=Vs.length;a<o;a++){const c=Vs[a];c.instanceId=s,c.object=this,t.push(c)}Vs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Kc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new vp(new Float32Array(r*this.count),r,this.count,Dl,Vn));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ao=new b,Mp=new b,Sp=new We;class Ni{constructor(e=new b(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ao.subVectors(i,t).cross(Mp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ao),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Sp.getNormalMatrix(e),r=this.coplanarPoint(ao).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Di=new Or,Ep=new Be(.5,.5),Ws=new b;class Vl{constructor(e=new Ni,t=new Ni,i=new Ni,r=new Ni,s=new Ni,a=new Ni){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wn,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],f=s[4],u=s[5],d=s[6],p=s[7],g=s[8],_=s[9],m=s[10],h=s[11],E=s[12],T=s[13],M=s[14],A=s[15];if(r[0].setComponents(l-a,p-f,h-g,A-E).normalize(),r[1].setComponents(l+a,p+f,h+g,A+E).normalize(),r[2].setComponents(l+o,p+u,h+_,A+T).normalize(),r[3].setComponents(l-o,p-u,h-_,A-T).normalize(),i)r[4].setComponents(c,d,m,M).normalize(),r[5].setComponents(l-c,p-d,h-m,A-M).normalize();else if(r[4].setComponents(l-c,p-d,h-m,A-M).normalize(),t===Wn)r[5].setComponents(l+c,p+d,h+m,A+M).normalize();else if(t===ca)r[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){Di.center.set(0,0,0);const t=Ep.distanceTo(e.center);return Di.radius=.7071067811865476+t,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ws.x=r.normal.x>0?e.max.x:e.min.x,Ws.y=r.normal.y>0?e.max.y:e.min.y,Ws.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ws)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class vd extends Xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const da=new b,fa=new b,Jc=new ht,jr=new Bl,Xs=new Or,oo=new b,Qc=new b;class wp extends Ct{constructor(e=new Qt,t=new vd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)da.fromBufferAttribute(t,r-1),fa.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=da.distanceTo(fa);e.setAttribute("lineDistance",new It(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xs.copy(i.boundingSphere),Xs.applyMatrix4(r),Xs.radius+=s,e.ray.intersectsSphere(Xs)===!1)return;Jc.copy(r).invert(),jr.copy(e.ray).applyMatrix4(Jc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,f=i.index,d=i.attributes.position;if(f!==null){const p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=l){const h=f.getX(_),E=f.getX(_+1),T=qs(this,e,jr,c,h,E,_);T&&t.push(T)}if(this.isLineLoop){const _=f.getX(g-1),m=f.getX(p),h=qs(this,e,jr,c,_,m,g-1);h&&t.push(h)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=l){const h=qs(this,e,jr,c,_,_+1,_);h&&t.push(h)}if(this.isLineLoop){const _=qs(this,e,jr,c,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function qs(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(da.fromBufferAttribute(o,r),fa.fromBufferAttribute(o,s),t.distanceSqToSegment(da,fa,oo,Qc)>i)return;oo.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(oo);if(!(l<e.near||l>e.far))return{distance:l,point:Qc.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}class yd extends jt{constructor(e,t,i,r,s,a,o,c,l){super(e,t,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Md extends jt{constructor(e,t,i=Gi,r,s,a,o=_n,c=_n,l,f=os,u=1){if(f!==os&&f!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,r,s,a,o,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ol(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Sd extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class wa extends Qt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],c=[],l=[],f=t/2,u=Math.PI/2*e,d=t,p=2*u+d,g=i*2+s,_=r+1,m=new b,h=new b;for(let E=0;E<=g;E++){let T=0,M=0,A=0,w=0;if(E<=i){const v=E/i,y=v*Math.PI/2;M=-f-e*Math.cos(y),A=e*Math.sin(y),w=-e*Math.cos(y),T=v*u}else if(E<=i+s){const v=(E-i)/s;M=-f+v*t,A=e,w=0,T=u+v*d}else{const v=(E-i-s)/i,y=v*Math.PI/2;M=f+e*Math.sin(y),A=e*Math.cos(y),w=e*Math.sin(y),T=u+d+v*u}const R=Math.max(0,Math.min(1,T/p));let P=0;E===0?P=.5/r:E===g&&(P=-.5/r);for(let v=0;v<=r;v++){const y=v/r,L=y*Math.PI*2,O=Math.sin(L),H=Math.cos(L);h.x=-A*H,h.y=M,h.z=A*O,o.push(h.x,h.y,h.z),m.set(-A*H,w,A*O),m.normalize(),c.push(m.x,m.y,m.z),l.push(y+P,R)}if(E>0){const v=(E-1)*_;for(let y=0;y<r;y++){const L=v+y,O=v+y+1,H=E*_+y,X=E*_+y+1;a.push(L,O,H),a.push(O,X,H)}}}this.setIndex(a),this.setAttribute("position",new It(o,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wa(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Kt extends Qt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const f=[],u=[],d=[],p=[];let g=0;const _=[],m=i/2;let h=0;E(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(f),this.setAttribute("position",new It(u,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(p,2));function E(){const M=new b,A=new b;let w=0;const R=(t-e)/i;for(let P=0;P<=s;P++){const v=[],y=P/s,L=y*(t-e)+e;for(let O=0;O<=r;O++){const H=O/r,X=H*c+o,K=Math.sin(X),N=Math.cos(X);A.x=L*K,A.y=-y*i+m,A.z=L*N,u.push(A.x,A.y,A.z),M.set(K,R,N).normalize(),d.push(M.x,M.y,M.z),p.push(H,1-y),v.push(g++)}_.push(v)}for(let P=0;P<r;P++)for(let v=0;v<s;v++){const y=_[v][P],L=_[v+1][P],O=_[v+1][P+1],H=_[v][P+1];(e>0||v!==0)&&(f.push(y,L,H),w+=3),(t>0||v!==s-1)&&(f.push(L,O,H),w+=3)}l.addGroup(h,w,0),h+=w}function T(M){const A=g,w=new Be,R=new b;let P=0;const v=M===!0?e:t,y=M===!0?1:-1;for(let O=1;O<=r;O++)u.push(0,m*y,0),d.push(0,y,0),p.push(.5,.5),g++;const L=g;for(let O=0;O<=r;O++){const X=O/r*c+o,K=Math.cos(X),N=Math.sin(X);R.x=v*N,R.y=m*y,R.z=v*K,u.push(R.x,R.y,R.z),d.push(0,y,0),w.x=K*.5+.5,w.y=N*.5*y+.5,p.push(w.x,w.y),g++}for(let O=0;O<r;O++){const H=A+O,X=L+O;M===!0?f.push(X,X+1,H):f.push(X+1,X,H),P+=3}l.addGroup(h,P,M===!0?1:2),h+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wl extends Kt{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Wl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xl extends Qt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),l(i),f(),this.setAttribute("position",new It(s,3)),this.setAttribute("normal",new It(s.slice(),3)),this.setAttribute("uv",new It(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(E){const T=new b,M=new b,A=new b;for(let w=0;w<t.length;w+=3)p(t[w+0],T),p(t[w+1],M),p(t[w+2],A),c(T,M,A,E)}function c(E,T,M,A){const w=A+1,R=[];for(let P=0;P<=w;P++){R[P]=[];const v=E.clone().lerp(M,P/w),y=T.clone().lerp(M,P/w),L=w-P;for(let O=0;O<=L;O++)O===0&&P===w?R[P][O]=v:R[P][O]=v.clone().lerp(y,O/L)}for(let P=0;P<w;P++)for(let v=0;v<2*(w-P)-1;v++){const y=Math.floor(v/2);v%2===0?(d(R[P][y+1]),d(R[P+1][y]),d(R[P][y])):(d(R[P][y+1]),d(R[P+1][y+1]),d(R[P+1][y]))}}function l(E){const T=new b;for(let M=0;M<s.length;M+=3)T.x=s[M+0],T.y=s[M+1],T.z=s[M+2],T.normalize().multiplyScalar(E),s[M+0]=T.x,s[M+1]=T.y,s[M+2]=T.z}function f(){const E=new b;for(let T=0;T<s.length;T+=3){E.x=s[T+0],E.y=s[T+1],E.z=s[T+2];const M=m(E)/2/Math.PI+.5,A=h(E)/Math.PI+.5;a.push(M,1-A)}g(),u()}function u(){for(let E=0;E<a.length;E+=6){const T=a[E+0],M=a[E+2],A=a[E+4],w=Math.max(T,M,A),R=Math.min(T,M,A);w>.9&&R<.1&&(T<.2&&(a[E+0]+=1),M<.2&&(a[E+2]+=1),A<.2&&(a[E+4]+=1))}}function d(E){s.push(E.x,E.y,E.z)}function p(E,T){const M=E*3;T.x=e[M+0],T.y=e[M+1],T.z=e[M+2]}function g(){const E=new b,T=new b,M=new b,A=new b,w=new Be,R=new Be,P=new Be;for(let v=0,y=0;v<s.length;v+=9,y+=6){E.set(s[v+0],s[v+1],s[v+2]),T.set(s[v+3],s[v+4],s[v+5]),M.set(s[v+6],s[v+7],s[v+8]),w.set(a[y+0],a[y+1]),R.set(a[y+2],a[y+3]),P.set(a[y+4],a[y+5]),A.copy(E).add(T).add(M).divideScalar(3);const L=m(A);_(w,y+0,E,L),_(R,y+2,T,L),_(P,y+4,M,L)}}function _(E,T,M,A){A<0&&E.x===1&&(a[T]=E.x-1),M.x===0&&M.z===0&&(a[T]=A/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function h(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xl(e.vertices,e.indices,e.radius,e.details)}}class ql extends Xl{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ql(e.radius,e.detail)}}class ba extends Qt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,f=c+1,u=e/o,d=t/c,p=[],g=[],_=[],m=[];for(let h=0;h<f;h++){const E=h*d-a;for(let T=0;T<l;T++){const M=T*u-s;g.push(M,-E,0),_.push(0,0,1),m.push(T/o),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let E=0;E<o;E++){const T=E+l*h,M=E+l*(h+1),A=E+1+l*(h+1),w=E+1+l*h;p.push(T,M,w),p.push(M,A,w)}this.setIndex(p),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(_,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ba(e.width,e.height,e.widthSegments,e.heightSegments)}}class vn extends Qt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const f=[],u=new b,d=new b,p=[],g=[],_=[],m=[];for(let h=0;h<=i;h++){const E=[],T=h/i;let M=0;h===0&&a===0?M=.5/t:h===i&&c===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){const w=A/t;u.x=-e*Math.cos(r+w*s)*Math.sin(a+T*o),u.y=e*Math.cos(a+T*o),u.z=e*Math.sin(r+w*s)*Math.sin(a+T*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(w+M,1-T),E.push(l++)}f.push(E)}for(let h=0;h<i;h++)for(let E=0;E<t;E++){const T=f[h][E+1],M=f[h][E],A=f[h+1][E],w=f[h+1][E+1];(h!==0||a>0)&&p.push(T,M,w),(h!==i-1||c<Math.PI)&&p.push(M,A,w)}this.setIndex(p),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(_,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Yl extends Qt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const a=[],o=[],c=[],l=[],f=new b,u=new b,d=new b;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){const _=g/r*s,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){const _=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,h=(r+1)*(p-1)+g,E=(r+1)*p+g;a.push(_,m,E),a.push(m,h,E)}this.setIndex(a),this.setAttribute("position",new It(o,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Fe extends Xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=od,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bp extends Xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Tp extends Xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const lo={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Ap{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){const u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=l.length;u<d;u+=2){const p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Rp=new Ap;class Kl{constructor(e){this.manager=e!==void 0?e:Rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Kl.DEFAULT_MATERIAL_NAME="__DEFAULT";const pr=new WeakMap;class Cp extends Kl{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=lo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=pr.get(a);u===void 0&&(u=[],pr.set(a,u)),u.push({onLoad:t,onError:r})}return a}const o=us("img");function c(){f(),t&&t(this);const u=pr.get(this)||[];for(let d=0;d<u.length;d++){const p=u[d];p.onLoad&&p.onLoad(this)}pr.delete(this),s.manager.itemEnd(e)}function l(u){f(),r&&r(u),lo.remove(`image:${e}`);const d=pr.get(this)||[];for(let p=0;p<d.length;p++){const g=d[p];g.onError&&g.onError(u)}pr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),lo.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class Pp extends Kl{constructor(e){super(e)}load(e,t,i,r){const s=new jt,a=new Cp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class jl extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Lp extends jl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const co=new ht,eu=new b,tu=new b;class Ed{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vl,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(eu),tu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tu),t.updateMatrixWorld(),co.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(co,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(co)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const nu=new ht,Zr=new b,uo=new b;class Dp extends Ed{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Be(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new b(1,0,0),new b(-1,0,0),new b(0,0,1),new b(0,0,-1),new b(0,1,0),new b(0,-1,0)],this._cubeUps=[new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,0,1),new b(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Zr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Zr),uo.copy(i.position),uo.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(uo),i.updateMatrixWorld(),r.makeTranslation(-Zr.x,-Zr.y,-Zr.z),nu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nu,i.coordinateSystem,i.reversedDepth)}}class Zl extends jl{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Dp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class wd extends md{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ip extends Ed{constructor(){super(new wd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Up extends jl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Ip}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Np extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const iu=new ht;class $l{constructor(e,t,i=0,r=1/0){this.ray=new Bl(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new zl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return iu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(iu),this}intersectObject(e,t=!0,i=[]){return fl(e,this,i,t),i.sort(ru),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)fl(e[r],this,i,t);return i.sort(ru),i}}function ru(n,e){return n.distance-e.distance}function fl(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,o=s.length;a<o;a++)fl(s[a],e,t,!0)}}function su(n,e,t,i){const r=Fp(i);switch(t){case rd:return n*e;case Dl:return n*e/r.components*r.byteLength;case Il:return n*e/r.components*r.byteLength;case ad:return n*e*2/r.components*r.byteLength;case Ul:return n*e*2/r.components*r.byteLength;case sd:return n*e*3/r.components*r.byteLength;case Un:return n*e*4/r.components*r.byteLength;case Nl:return n*e*4/r.components*r.byteLength;case ta:case na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ia:case ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bo:case ko:return Math.max(n,16)*Math.max(e,8)/4;case Oo:case zo:return Math.max(n,8)*Math.max(e,8)/2;case Ho:case Go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case jo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case $o:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Jo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case el:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case tl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case nl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case il:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case rl:case sl:case al:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ol:case ll:return Math.ceil(n/4)*Math.ceil(e/4)*8;case cl:case ul:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fp(n){switch(n){case qn:case ed:return{byteLength:1,components:1};case ss:case td:case _s:return{byteLength:2,components:1};case Pl:case Ll:return{byteLength:2,components:4};case Gi:case Cl:case Vn:return{byteLength:4,components:1};case nd:case id:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rl);function bd(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Op(n){const e=new WeakMap;function t(o,c){const l=o.array,f=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,f),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){const f=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,f);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];n.bufferSubData(l,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zp=`#ifdef USE_ALPHAHASH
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
#endif`,kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wp=`#ifdef USE_AOMAP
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
#endif`,Xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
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
#endif`,Yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$p=`#ifdef USE_IRIDESCENCE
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
#endif`,Jp=`#ifdef USE_BUMPMAP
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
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
#endif`,om=`#define PI 3.141592653589793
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
} // validated`,lm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cm=`vec3 transformedNormal = objectNormal;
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
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bm=`#ifdef USE_GRADIENTMAP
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
}`,Tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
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
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nm=`PhysicalMaterial material;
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
#endif`,Fm=`struct PhysicalMaterial {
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
}`,Om=`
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ym=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`#ifdef USE_MORPHTARGETS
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
#endif`,e0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,a0=`#ifdef USE_NORMALMAP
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
#endif`,o0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S0=`float getShadowMask() {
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
}`,E0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,b0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,A0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const O0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B0=`uniform sampler2D t2D;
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`#include <common>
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
}`,W0=`#if DEPTH_PACKING == 3200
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
}`,X0=`#define DISTANCE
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
}`,q0=`#define DISTANCE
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`uniform float scale;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,J0=`uniform vec3 diffuse;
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
}`,Q0=`#define LAMBERT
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
}`,eg=`#define LAMBERT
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
}`,tg=`#define MATCAP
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
}`,ng=`#define MATCAP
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
}`,ig=`#define NORMAL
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
}`,rg=`#define NORMAL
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
}`,sg=`#define PHONG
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
}`,ag=`#define PHONG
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
}`,og=`#define STANDARD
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
}`,lg=`#define STANDARD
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
}`,cg=`#define TOON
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
}`,ug=`#define TOON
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
}`,dg=`uniform float size;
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
}`,fg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,pg=`uniform vec3 color;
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
}`,mg=`uniform float rotation;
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
}`,gg=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Bp,alphahash_pars_fragment:zp,alphamap_fragment:kp,alphamap_pars_fragment:Hp,alphatest_fragment:Gp,alphatest_pars_fragment:Vp,aomap_fragment:Wp,aomap_pars_fragment:Xp,batching_pars_vertex:qp,batching_vertex:Yp,begin_vertex:Kp,beginnormal_vertex:jp,bsdfs:Zp,iridescence_fragment:$p,bumpmap_pars_fragment:Jp,clipping_planes_fragment:Qp,clipping_planes_pars_fragment:em,clipping_planes_pars_vertex:tm,clipping_planes_vertex:nm,color_fragment:im,color_pars_fragment:rm,color_pars_vertex:sm,color_vertex:am,common:om,cube_uv_reflection_fragment:lm,defaultnormal_vertex:cm,displacementmap_pars_vertex:um,displacementmap_vertex:dm,emissivemap_fragment:fm,emissivemap_pars_fragment:hm,colorspace_fragment:pm,colorspace_pars_fragment:mm,envmap_fragment:gm,envmap_common_pars_fragment:_m,envmap_pars_fragment:xm,envmap_pars_vertex:vm,envmap_physical_pars_fragment:Pm,envmap_vertex:ym,fog_vertex:Mm,fog_pars_vertex:Sm,fog_fragment:Em,fog_pars_fragment:wm,gradientmap_pars_fragment:bm,lightmap_pars_fragment:Tm,lights_lambert_fragment:Am,lights_lambert_pars_fragment:Rm,lights_pars_begin:Cm,lights_toon_fragment:Lm,lights_toon_pars_fragment:Dm,lights_phong_fragment:Im,lights_phong_pars_fragment:Um,lights_physical_fragment:Nm,lights_physical_pars_fragment:Fm,lights_fragment_begin:Om,lights_fragment_maps:Bm,lights_fragment_end:zm,logdepthbuf_fragment:km,logdepthbuf_pars_fragment:Hm,logdepthbuf_pars_vertex:Gm,logdepthbuf_vertex:Vm,map_fragment:Wm,map_pars_fragment:Xm,map_particle_fragment:qm,map_particle_pars_fragment:Ym,metalnessmap_fragment:Km,metalnessmap_pars_fragment:jm,morphinstance_vertex:Zm,morphcolor_vertex:$m,morphnormal_vertex:Jm,morphtarget_pars_vertex:Qm,morphtarget_vertex:e0,normal_fragment_begin:t0,normal_fragment_maps:n0,normal_pars_fragment:i0,normal_pars_vertex:r0,normal_vertex:s0,normalmap_pars_fragment:a0,clearcoat_normal_fragment_begin:o0,clearcoat_normal_fragment_maps:l0,clearcoat_pars_fragment:c0,iridescence_pars_fragment:u0,opaque_fragment:d0,packing:f0,premultiplied_alpha_fragment:h0,project_vertex:p0,dithering_fragment:m0,dithering_pars_fragment:g0,roughnessmap_fragment:_0,roughnessmap_pars_fragment:x0,shadowmap_pars_fragment:v0,shadowmap_pars_vertex:y0,shadowmap_vertex:M0,shadowmask_pars_fragment:S0,skinbase_vertex:E0,skinning_pars_vertex:w0,skinning_vertex:b0,skinnormal_vertex:T0,specularmap_fragment:A0,specularmap_pars_fragment:R0,tonemapping_fragment:C0,tonemapping_pars_fragment:P0,transmission_fragment:L0,transmission_pars_fragment:D0,uv_pars_fragment:I0,uv_pars_vertex:U0,uv_vertex:N0,worldpos_vertex:F0,background_vert:O0,background_frag:B0,backgroundCube_vert:z0,backgroundCube_frag:k0,cube_vert:H0,cube_frag:G0,depth_vert:V0,depth_frag:W0,distanceRGBA_vert:X0,distanceRGBA_frag:q0,equirect_vert:Y0,equirect_frag:K0,linedashed_vert:j0,linedashed_frag:Z0,meshbasic_vert:$0,meshbasic_frag:J0,meshlambert_vert:Q0,meshlambert_frag:eg,meshmatcap_vert:tg,meshmatcap_frag:ng,meshnormal_vert:ig,meshnormal_frag:rg,meshphong_vert:sg,meshphong_frag:ag,meshphysical_vert:og,meshphysical_frag:lg,meshtoon_vert:cg,meshtoon_frag:ug,points_vert:dg,points_frag:fg,shadow_vert:hg,shadow_frag:pg,sprite_vert:mg,sprite_frag:gg},ce={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Hn={basic:{uniforms:nn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:nn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new et(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:nn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:nn([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:nn([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new et(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:nn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:nn([ce.points,ce.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:nn([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:nn([ce.common,ce.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:nn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:nn([ce.sprite,ce.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:nn([ce.common,ce.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:nn([ce.lights,ce.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Hn.physical={uniforms:nn([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const Ys={r:0,b:0,g:0},Ii=new ln,_g=new ht;function xg(n,e,t,i,r,s,a){const o=new et(0);let c=s===!0?0:1,l,f,u=null,d=0,p=null;function g(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?t:e).get(M)),M}function _(T){let M=!1;const A=g(T);A===null?h(o,c):A&&A.isColor&&(h(A,1),M=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,M){const A=g(M);A&&(A.isCubeTexture||A.mapping===Ea)?(f===void 0&&(f=new ue(new tt(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:Pr(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Ii.copy(M.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),f.material.uniforms.envMap.value=A,f.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(_g.makeRotationFromEuler(Ii)),f.material.toneMapped=ot.getTransfer(A.colorSpace)!==xt,(u!==A||d!==A.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,u=A,d=A.version,p=n.toneMapping),f.layers.enableAll(),T.unshift(f,f.geometry,f.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new ue(new ba(2,2),new wi({name:"BackgroundMaterial",uniforms:Pr(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ot.getTransfer(A.colorSpace)!==xt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=A,d=A.version,p=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function h(T,M){T.getRGB(Ys,pd(n)),i.buffers.color.setClear(Ys.r,Ys.g,Ys.b,M,a)}function E(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,M=1){o.set(T),c=M,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,h(o,c)},render:_,addToRenderList:m,dispose:E}}function vg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(y,L,O,H,X){let K=!1;const N=u(H,O,L);s!==N&&(s=N,l(s.object)),K=p(y,H,O,X),K&&g(y,H,O,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,M(y,L,O,H),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function f(y){return n.deleteVertexArray(y)}function u(y,L,O){const H=O.wireframe===!0;let X=i[y.id];X===void 0&&(X={},i[y.id]=X);let K=X[L.id];K===void 0&&(K={},X[L.id]=K);let N=K[H];return N===void 0&&(N=d(c()),K[H]=N),N}function d(y){const L=[],O=[],H=[];for(let X=0;X<t;X++)L[X]=0,O[X]=0,H[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:H,object:y,attributes:{},index:null}}function p(y,L,O,H){const X=s.attributes,K=L.attributes;let N=0;const W=O.getAttributes();for(const B in W)if(W[B].location>=0){const he=X[B];let be=K[B];if(be===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(be=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(be=y.instanceColor)),he===void 0||he.attribute!==be||be&&he.data!==be.data)return!0;N++}return s.attributesNum!==N||s.index!==H}function g(y,L,O,H){const X={},K=L.attributes;let N=0;const W=O.getAttributes();for(const B in W)if(W[B].location>=0){let he=K[B];he===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(he=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(he=y.instanceColor));const be={};be.attribute=he,he&&he.data&&(be.data=he.data),X[B]=be,N++}s.attributes=X,s.attributesNum=N,s.index=H}function _(){const y=s.newAttributes;for(let L=0,O=y.length;L<O;L++)y[L]=0}function m(y){h(y,0)}function h(y,L){const O=s.newAttributes,H=s.enabledAttributes,X=s.attributeDivisors;O[y]=1,H[y]===0&&(n.enableVertexAttribArray(y),H[y]=1),X[y]!==L&&(n.vertexAttribDivisor(y,L),X[y]=L)}function E(){const y=s.newAttributes,L=s.enabledAttributes;for(let O=0,H=L.length;O<H;O++)L[O]!==y[O]&&(n.disableVertexAttribArray(O),L[O]=0)}function T(y,L,O,H,X,K,N){N===!0?n.vertexAttribIPointer(y,L,O,X,K):n.vertexAttribPointer(y,L,O,H,X,K)}function M(y,L,O,H){_();const X=H.attributes,K=O.getAttributes(),N=L.defaultAttributeValues;for(const W in K){const B=K[W];if(B.location>=0){let oe=X[W];if(oe===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(oe=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(oe=y.instanceColor)),oe!==void 0){const he=oe.normalized,be=oe.itemSize,Ge=e.get(oe);if(Ge===void 0)continue;const Ze=Ge.buffer,mt=Ge.type,nt=Ge.bytesPerElement,Z=mt===n.INT||mt===n.UNSIGNED_INT||oe.gpuType===Cl;if(oe.isInterleavedBufferAttribute){const Q=oe.data,$=Q.stride,ve=oe.offset;if(Q.isInstancedInterleavedBuffer){for(let ye=0;ye<B.locationSize;ye++)h(B.location+ye,Q.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ye=0;ye<B.locationSize;ye++)m(B.location+ye);n.bindBuffer(n.ARRAY_BUFFER,Ze);for(let ye=0;ye<B.locationSize;ye++)T(B.location+ye,be/B.locationSize,mt,he,$*nt,(ve+be/B.locationSize*ye)*nt,Z)}else{if(oe.isInstancedBufferAttribute){for(let Q=0;Q<B.locationSize;Q++)h(B.location+Q,oe.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Q=0;Q<B.locationSize;Q++)m(B.location+Q);n.bindBuffer(n.ARRAY_BUFFER,Ze);for(let Q=0;Q<B.locationSize;Q++)T(B.location+Q,be/B.locationSize,mt,he,be*nt,be/B.locationSize*Q*nt,Z)}}else if(N!==void 0){const he=N[W];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(B.location,he);break;case 3:n.vertexAttrib3fv(B.location,he);break;case 4:n.vertexAttrib4fv(B.location,he);break;default:n.vertexAttrib1fv(B.location,he)}}}}E()}function A(){P();for(const y in i){const L=i[y];for(const O in L){const H=L[O];for(const X in H)f(H[X].object),delete H[X];delete L[O]}delete i[y]}}function w(y){if(i[y.id]===void 0)return;const L=i[y.id];for(const O in L){const H=L[O];for(const X in H)f(H[X].object),delete H[X];delete L[O]}delete i[y.id]}function R(y){for(const L in i){const O=i[L];if(O[y.id]===void 0)continue;const H=O[y.id];for(const X in H)f(H[X].object),delete H[X];delete O[y.id]}}function P(){v(),a=!0,s!==r&&(s=r,l(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:v,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function yg(n,e,t){let i;function r(l){i=l}function s(l,f){n.drawArrays(i,l,f),t.update(f,i,1)}function a(l,f,u){u!==0&&(n.drawArraysInstanced(i,l,f,u),t.update(f,i,u))}function o(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,u);let p=0;for(let g=0;g<u;g++)p+=f[g];t.update(p,i,1)}function c(l,f,u,d){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],f[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,f,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=f[_]*d[_];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Mg(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==Un&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const P=R===_s&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==qn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Vn&&!P)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:E,maxVaryings:T,maxFragmentUniforms:M,vertexTextures:A,maxSamples:w}}function Sg(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Ni,o=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||r;return r=d,i=u.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,h=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?f(null):l();else{const E=s?0:i,T=E*4;let M=h.clippingState||null;c.value=M,M=f(g,d,T,p);for(let A=0;A!==T;++A)M[A]=t[A];h.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,d,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const h=p+_*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<h)&&(m=new Float32Array(h));for(let T=0,M=p;T!==_;++T,M+=4)a.copy(u[T]).applyMatrix4(E,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Eg(n){let e=new WeakMap;function t(a,o){return o===Io?a.mapping=Ar:o===Uo&&(a.mapping=Rr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Io||o===Uo)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new mp(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const _r=4,au=[.125,.215,.35,.446,.526,.582],zi=20,fo=new wd,ou=new et;let ho=null,po=0,mo=0,go=!1;const Fi=(1+Math.sqrt(5))/2,mr=1/Fi,lu=[new b(-Fi,mr,0),new b(Fi,mr,0),new b(-mr,0,Fi),new b(mr,0,Fi),new b(0,Fi,-mr),new b(0,Fi,mr),new b(-1,1,-1),new b(1,1,-1),new b(-1,1,1),new b(1,1,1)],wg=new b;class cu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=wg}=s;ho=this._renderer.getRenderTarget(),po=this._renderer.getActiveCubeFace(),mo=this._renderer.getActiveMipmapLevel(),go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=du(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ho,po,mo),this._renderer.xr.enabled=go,e.scissorTest=!1,Ks(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ar||e.mapping===Rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ho=this._renderer.getRenderTarget(),po=this._renderer.getActiveCubeFace(),mo=this._renderer.getActiveMipmapLevel(),go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:_s,format:Un,colorSpace:Cr,depthBuffer:!1},r=uu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uu(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bg(s)),this._blurMaterial=Tg(s,e,t)}return r}_compileMaterial(e){const t=new ue(this._lodPlanes[0],e);this._renderer.compile(t,fo)}_sceneToCubeUV(e,t,i,r,s){const c=new gn(90,1,t,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(ou),u.toneMapping=Mi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const _=new kl({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),m=new ue(new tt,_);let h=!1;const E=e.background;E?E.isColor&&(_.color.copy(E),e.background=null,h=!0):(_.color.copy(ou),h=!0);for(let T=0;T<6;T++){const M=T%3;M===0?(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+f[T],s.y,s.z)):M===1?(c.up.set(0,0,l[T]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+f[T],s.z)):(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+f[T]));const A=this._cubeSize;Ks(r,M*A,T>2?A:0,A,A),u.setRenderTarget(r),h&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=E}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Ar||e.mapping===Rr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=du());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new ue(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;Ks(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,fo)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=lu[(r-s-1)%lu.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new ue(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*zi-1),_=s/g,m=isFinite(s)?1+Math.floor(f*_):zi;m>zi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zi}`);const h=[];let E=0;for(let R=0;R<zi;++R){const P=R/_,v=Math.exp(-P*P/2);h.push(v),R===0?E+=v:R<m&&(E+=2*v)}for(let R=0;R<h.length;R++)h[R]=h[R]/E;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-i;const M=this._sizeLods[r],A=3*M*(r>T-_r?r-T+_r:0),w=4*(this._cubeSize-M);Ks(t,A,w,3*M,2*M),c.setRenderTarget(t),c.render(u,fo)}}function bg(n){const e=[],t=[],i=[];let r=n;const s=n-_r+1+au.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let c=1/o;a>n-_r?c=au[a-n+_r-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),f=-l,u=1+l,d=[f,f,u,f,u,u,f,f,u,u,f,u],p=6,g=6,_=3,m=2,h=1,E=new Float32Array(_*g*p),T=new Float32Array(m*g*p),M=new Float32Array(h*g*p);for(let w=0;w<p;w++){const R=w%3*2/3-1,P=w>2?0:-1,v=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];E.set(v,_*g*w),T.set(d,m*g*w);const y=[w,w,w,w,w,w];M.set(y,h*g*w)}const A=new Qt;A.setAttribute("position",new xn(E,_)),A.setAttribute("uv",new xn(T,m)),A.setAttribute("faceIndex",new xn(M,h)),e.push(A),r>_r&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function uu(n,e,t){const i=new Vi(n,e,t);return i.texture.mapping=Ea,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ks(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Tg(n,e,t){const i=new Float32Array(zi),r=new b(0,1,0);return new wi({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function du(){return new wi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function fu(){return new wi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Jl(){return`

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
	`}function Ag(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===Io||c===Uo,f=c===Ar||c===Rr;if(l||f){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new cu(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return l&&p&&p.height>0||f&&p&&r(p)?(t===null&&(t=new cu(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let c=0;const l=6;for(let f=0;f<l;f++)o[f]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Rg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ds("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Cg(n,e,t,i){const r={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function l(u){const d=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const E=p.array;_=p.version;for(let T=0,M=E.length;T<M;T+=3){const A=E[T+0],w=E[T+1],R=E[T+2];d.push(A,w,w,R,R,A)}}else if(g!==void 0){const E=g.array;_=g.version;for(let T=0,M=E.length/3-1;T<M;T+=3){const A=T+0,w=T+1,R=T+2;d.push(A,w,w,R,R,A)}}else return;const m=new(cd(d)?hd:fd)(d,1);m.version=_;const h=s.get(u);h&&e.remove(h),s.set(u,m)}function f(u){const d=s.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:f}}function Pg(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,p){n.drawElements(i,p,s,d*a),t.update(p,i,1)}function l(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,d*a,g),t.update(p,i,g))}function f(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,i,1)}function u(d,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)l(d[h]/a,p[h],_[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,_,0,g);let h=0;for(let E=0;E<g;E++)h+=p[E]*_[E];t.update(h,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function Lg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Dg(n,e,t){const i=new WeakMap,r=new vt;function s(a,o,c){const l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let y=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",y)};var p=y;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let A=o.attributes.position.count*M,w=1;A>e.maxTextureSize&&(w=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const R=new Float32Array(A*w*4*u),P=new ud(R,A,w,u);P.type=Vn,P.needsUpdate=!0;const v=M*4;for(let L=0;L<u;L++){const O=h[L],H=E[L],X=T[L],K=A*w*4*L;for(let N=0;N<O.count;N++){const W=N*v;g===!0&&(r.fromBufferAttribute(O,N),R[K+W+0]=r.x,R[K+W+1]=r.y,R[K+W+2]=r.z,R[K+W+3]=0),_===!0&&(r.fromBufferAttribute(H,N),R[K+W+4]=r.x,R[K+W+5]=r.y,R[K+W+6]=r.z,R[K+W+7]=0),m===!0&&(r.fromBufferAttribute(X,N),R[K+W+8]=r.x,R[K+W+9]=r.y,R[K+W+10]=r.z,R[K+W+11]=X.itemSize===4?r.w:1)}}d={count:u,texture:P,size:new Be(A,w)},i.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Ig(n,e,t,i){let r=new WeakMap;function s(c){const l=i.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}const Td=new jt,hu=new Md(1,1),Ad=new ud,Rd=new Jh,Cd=new gd,pu=[],mu=[],gu=new Float32Array(16),_u=new Float32Array(9),xu=new Float32Array(4);function Br(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=pu[r];if(s===void 0&&(s=new Float32Array(r),pu[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Gt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ta(n,e){let t=mu[e];t===void 0&&(t=new Int32Array(e),mu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ug(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ng(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2fv(this.addr,e),Vt(t,e)}}function Fg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;n.uniform3fv(this.addr,e),Vt(t,e)}}function Og(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4fv(this.addr,e),Vt(t,e)}}function Bg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,i))return;xu.set(i),n.uniformMatrix2fv(this.addr,!1,xu),Vt(t,i)}}function zg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,i))return;_u.set(i),n.uniformMatrix3fv(this.addr,!1,_u),Vt(t,i)}}function kg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,i))return;gu.set(i),n.uniformMatrix4fv(this.addr,!1,gu),Vt(t,i)}}function Hg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Gg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2iv(this.addr,e),Vt(t,e)}}function Vg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3iv(this.addr,e),Vt(t,e)}}function Wg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4iv(this.addr,e),Vt(t,e)}}function Xg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function qg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2uiv(this.addr,e),Vt(t,e)}}function Yg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3uiv(this.addr,e),Vt(t,e)}}function Kg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4uiv(this.addr,e),Vt(t,e)}}function jg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(hu.compareFunction=ld,s=hu):s=Td,t.setTexture2D(e||s,r)}function Zg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Rd,r)}function $g(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Cd,r)}function Jg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ad,r)}function Qg(n){switch(n){case 5126:return Ug;case 35664:return Ng;case 35665:return Fg;case 35666:return Og;case 35674:return Bg;case 35675:return zg;case 35676:return kg;case 5124:case 35670:return Hg;case 35667:case 35671:return Gg;case 35668:case 35672:return Vg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return Yg;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Jg}}function e_(n,e){n.uniform1fv(this.addr,e)}function t_(n,e){const t=Br(e,this.size,2);n.uniform2fv(this.addr,t)}function n_(n,e){const t=Br(e,this.size,3);n.uniform3fv(this.addr,t)}function i_(n,e){const t=Br(e,this.size,4);n.uniform4fv(this.addr,t)}function r_(n,e){const t=Br(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function s_(n,e){const t=Br(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function a_(n,e){const t=Br(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function o_(n,e){n.uniform1iv(this.addr,e)}function l_(n,e){n.uniform2iv(this.addr,e)}function c_(n,e){n.uniform3iv(this.addr,e)}function u_(n,e){n.uniform4iv(this.addr,e)}function d_(n,e){n.uniform1uiv(this.addr,e)}function f_(n,e){n.uniform2uiv(this.addr,e)}function h_(n,e){n.uniform3uiv(this.addr,e)}function p_(n,e){n.uniform4uiv(this.addr,e)}function m_(n,e,t){const i=this.cache,r=e.length,s=Ta(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Vt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Td,s[a])}function g_(n,e,t){const i=this.cache,r=e.length,s=Ta(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Vt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Rd,s[a])}function __(n,e,t){const i=this.cache,r=e.length,s=Ta(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Vt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Cd,s[a])}function x_(n,e,t){const i=this.cache,r=e.length,s=Ta(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Vt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ad,s[a])}function v_(n){switch(n){case 5126:return e_;case 35664:return t_;case 35665:return n_;case 35666:return i_;case 35674:return r_;case 35675:return s_;case 35676:return a_;case 5124:case 35670:return o_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return f_;case 36295:return h_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return x_}}class y_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Qg(t.type)}}class M_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v_(t.type)}}class S_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const _o=/(\w+)(\])?(\[|\.)?/g;function vu(n,e){n.seq.push(e),n.map[e.id]=e}function E_(n,e,t){const i=n.name,r=i.length;for(_o.lastIndex=0;;){const s=_o.exec(i),a=_o.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){vu(t,l===void 0?new y_(o,n,e):new M_(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new S_(o),vu(t,u)),t=u}}}class sa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);E_(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function yu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const w_=37297;let b_=0;function T_(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Mu=new We;function A_(n){ot._getMatrix(Mu,ot.workingColorSpace,n);const e=`mat3( ${Mu.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case la:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Su(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+T_(n.getShaderSource(e),o)}else return s}function R_(n,e){const t=A_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function C_(n,e){let t;switch(e){case dh:t="Linear";break;case fh:t="Reinhard";break;case hh:t="Cineon";break;case ph:t="ACESFilmic";break;case gh:t="AgX";break;case _h:t="Neutral";break;case mh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const js=new b;function P_(){ot.getLuminanceCoefficients(js);const n=js.x.toFixed(4),e=js.y.toFixed(4),t=js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function D_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function I_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Jr(n){return n!==""}function Eu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const U_=/^[ \t]*#include +<([\w\d./]+)>/gm;function hl(n){return n.replace(U_,F_)}const N_=new Map;function F_(n,e){let t=qe[e];if(t===void 0){const i=N_.get(e);if(i!==void 0)t=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return hl(t)}const O_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bu(n){return n.replace(O_,B_)}function B_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Tu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function z_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===$u?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ii&&(e="SHADOWMAP_TYPE_VSM"),e}function k_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ar:case Rr:e="ENVMAP_TYPE_CUBE";break;case Ea:e="ENVMAP_TYPE_CUBE_UV";break}return e}function H_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Rr&&(e="ENVMAP_MODE_REFRACTION"),e}function G_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ju:e="ENVMAP_BLENDING_MULTIPLY";break;case ch:e="ENVMAP_BLENDING_MIX";break;case uh:e="ENVMAP_BLENDING_ADD";break}return e}function V_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function W_(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=z_(t),l=k_(t),f=H_(t),u=G_(t),d=V_(t),p=L_(t),g=D_(s),_=r.createProgram();let m,h,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Jr).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Jr).join(`
`),h.length>0&&(h+=`
`)):(m=[Tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),h=[Tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?qe.tonemapping_pars_fragment:"",t.toneMapping!==Mi?C_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,R_("linearToOutputTexel",t.outputColorSpace),P_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jr).join(`
`)),a=hl(a),a=Eu(a,t),a=wu(a,t),o=hl(o),o=Eu(o,t),o=wu(o,t),a=bu(a),o=bu(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===Ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const T=E+m+a,M=E+h+o,A=yu(r,r.VERTEX_SHADER,T),w=yu(r,r.FRAGMENT_SHADER,M);r.attachShader(_,A),r.attachShader(_,w),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function R(L){if(n.debug.checkShaderErrors){const O=r.getProgramInfoLog(_)||"",H=r.getShaderInfoLog(A)||"",X=r.getShaderInfoLog(w)||"",K=O.trim(),N=H.trim(),W=X.trim();let B=!0,oe=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,A,w);else{const he=Su(r,A,"vertex"),be=Su(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+K+`
`+he+`
`+be)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(N===""||W==="")&&(oe=!1);oe&&(L.diagnostics={runnable:B,programLog:K,vertexShader:{log:N,prefix:m},fragmentShader:{log:W,prefix:h}})}r.deleteShader(A),r.deleteShader(w),P=new sa(r,_),v=I_(r,_)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let v;this.getAttributes=function(){return v===void 0&&R(this),v};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(_,w_)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=w,this}let X_=0;class q_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Y_(e),t.set(e,i)),i}}class Y_{constructor(e){this.id=X_++,this.code=e,this.usedTimes=0}}function K_(n,e,t,i,r,s,a){const o=new zl,c=new q_,l=new Set,f=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,y,L,O,H){const X=O.fog,K=H.geometry,N=v.isMeshStandardMaterial?O.environment:null,W=(v.isMeshStandardMaterial?t:e).get(v.envMap||N),B=W&&W.mapping===Ea?W.image.height:null,oe=g[v.type];v.precision!==null&&(p=r.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));const he=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,be=he!==void 0?he.length:0;let Ge=0;K.morphAttributes.position!==void 0&&(Ge=1),K.morphAttributes.normal!==void 0&&(Ge=2),K.morphAttributes.color!==void 0&&(Ge=3);let Ze,mt,nt,Z;if(oe){const ct=Hn[oe];Ze=ct.vertexShader,mt=ct.fragmentShader}else Ze=v.vertexShader,mt=v.fragmentShader,c.update(v),nt=c.getVertexShaderID(v),Z=c.getFragmentShaderID(v);const Q=n.getRenderTarget(),$=n.state.buffers.depth.getReversed(),ve=H.isInstancedMesh===!0,ye=H.isBatchedMesh===!0,ze=!!v.map,Xt=!!v.matcap,D=!!W,bt=!!v.aoMap,ke=!!v.lightMap,Ue=!!v.bumpMap,Ee=!!v.normalMap,Tt=!!v.displacementMap,we=!!v.emissiveMap,Xe=!!v.metalnessMap,qt=!!v.roughnessMap,Ot=v.anisotropy>0,C=v.clearcoat>0,x=v.dispersion>0,k=v.iridescence>0,j=v.sheen>0,te=v.transmission>0,q=Ot&&!!v.anisotropyMap,Ce=C&&!!v.clearcoatMap,ae=C&&!!v.clearcoatNormalMap,Te=C&&!!v.clearcoatRoughnessMap,Ae=k&&!!v.iridescenceMap,re=k&&!!v.iridescenceThicknessMap,pe=j&&!!v.sheenColorMap,Ie=j&&!!v.sheenRoughnessMap,Re=!!v.specularMap,de=!!v.specularColorMap,Ve=!!v.specularIntensityMap,U=te&&!!v.transmissionMap,se=te&&!!v.thicknessMap,le=!!v.gradientMap,xe=!!v.alphaMap,ne=v.alphaTest>0,J=!!v.alphaHash,Se=!!v.extensions;let Oe=Mi;v.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Oe=n.toneMapping);const Mt={shaderID:oe,shaderType:v.type,shaderName:v.name,vertexShader:Ze,fragmentShader:mt,defines:v.defines,customVertexShaderID:nt,customFragmentShaderID:Z,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:ye,batchingColor:ye&&H._colorsTexture!==null,instancing:ve,instancingColor:ve&&H.instanceColor!==null,instancingMorph:ve&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Cr,alphaToCoverage:!!v.alphaToCoverage,map:ze,matcap:Xt,envMap:D,envMapMode:D&&W.mapping,envMapCubeUVHeight:B,aoMap:bt,lightMap:ke,bumpMap:Ue,normalMap:Ee,displacementMap:d&&Tt,emissiveMap:we,normalMapObjectSpace:Ee&&v.normalMapType===Mh,normalMapTangentSpace:Ee&&v.normalMapType===od,metalnessMap:Xe,roughnessMap:qt,anisotropy:Ot,anisotropyMap:q,clearcoat:C,clearcoatMap:Ce,clearcoatNormalMap:ae,clearcoatRoughnessMap:Te,dispersion:x,iridescence:k,iridescenceMap:Ae,iridescenceThicknessMap:re,sheen:j,sheenColorMap:pe,sheenRoughnessMap:Ie,specularMap:Re,specularColorMap:de,specularIntensityMap:Ve,transmission:te,transmissionMap:U,thicknessMap:se,gradientMap:le,opaque:v.transparent===!1&&v.blending===Sr&&v.alphaToCoverage===!1,alphaMap:xe,alphaTest:ne,alphaHash:J,combine:v.combine,mapUv:ze&&_(v.map.channel),aoMapUv:bt&&_(v.aoMap.channel),lightMapUv:ke&&_(v.lightMap.channel),bumpMapUv:Ue&&_(v.bumpMap.channel),normalMapUv:Ee&&_(v.normalMap.channel),displacementMapUv:Tt&&_(v.displacementMap.channel),emissiveMapUv:we&&_(v.emissiveMap.channel),metalnessMapUv:Xe&&_(v.metalnessMap.channel),roughnessMapUv:qt&&_(v.roughnessMap.channel),anisotropyMapUv:q&&_(v.anisotropyMap.channel),clearcoatMapUv:Ce&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:ae&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:re&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&_(v.sheenRoughnessMap.channel),specularMapUv:Re&&_(v.specularMap.channel),specularColorMapUv:de&&_(v.specularColorMap.channel),specularIntensityMapUv:Ve&&_(v.specularIntensityMap.channel),transmissionMapUv:U&&_(v.transmissionMap.channel),thicknessMapUv:se&&_(v.thicknessMap.channel),alphaMapUv:xe&&_(v.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ee||Ot),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!K.attributes.uv&&(ze||xe),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:$,skinning:H.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Ge,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Oe,decodeVideoTexture:ze&&v.map.isVideoTexture===!0&&ot.getTransfer(v.map.colorSpace)===xt,decodeVideoTextureEmissive:we&&v.emissiveMap.isVideoTexture===!0&&ot.getTransfer(v.emissiveMap.colorSpace)===xt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===si,flipSided:v.side===cn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Se&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&v.extensions.multiDraw===!0||ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Mt.vertexUv1s=l.has(1),Mt.vertexUv2s=l.has(2),Mt.vertexUv3s=l.has(3),l.clear(),Mt}function h(v){const y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(const L in v.defines)y.push(L),y.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(E(y,v),T(y,v),y.push(n.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function E(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function T(v,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),v.push(o.mask)}function M(v){const y=g[v.type];let L;if(y){const O=Hn[y];L=dp.clone(O.uniforms)}else L=v.uniforms;return L}function A(v,y){let L;for(let O=0,H=f.length;O<H;O++){const X=f[O];if(X.cacheKey===y){L=X,++L.usedTimes;break}}return L===void 0&&(L=new W_(n,y,v,s),f.push(L)),L}function w(v){if(--v.usedTimes===0){const y=f.indexOf(v);f[y]=f[f.length-1],f.pop(),v.destroy()}}function R(v){c.remove(v)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:M,acquireProgram:A,releaseProgram:w,releaseShaderCache:R,programs:f,dispose:P}}function j_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Z_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Au(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ru(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u,d,p,g,_,m){let h=n[e];return h===void 0?(h={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[e]=h):(h.id=u.id,h.object=u,h.geometry=d,h.material=p,h.groupOrder=g,h.renderOrder=u.renderOrder,h.z=_,h.group=m),e++,h}function o(u,d,p,g,_,m){const h=a(u,d,p,g,_,m);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):t.push(h)}function c(u,d,p,g,_,m){const h=a(u,d,p,g,_,m);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function l(u,d){t.length>1&&t.sort(u||Z_),i.length>1&&i.sort(d||Au),r.length>1&&r.sort(d||Au)}function f(){for(let u=e,d=n.length;u<d;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:f,sort:l}}function $_(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Ru,n.set(i,[a])):r>=s.length?(a=new Ru,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function J_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new b,color:new et};break;case"SpotLight":t={position:new b,direction:new b,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new b,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new b,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new b,halfWidth:new b,halfHeight:new b};break}return n[e.id]=t,t}}}function Q_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let ex=0;function tx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function nx(n){const e=new J_,t=Q_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new b);const r=new b,s=new ht,a=new ht;function o(l){let f=0,u=0,d=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let p=0,g=0,_=0,m=0,h=0,E=0,T=0,M=0,A=0,w=0,R=0;l.sort(tx);for(let v=0,y=l.length;v<y;v++){const L=l[v],O=L.color,H=L.intensity,X=L.distance,K=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=O.r*H,u+=O.g*H,d+=O.b*H;else if(L.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(L.sh.coefficients[N],H);R++}else if(L.isDirectionalLight){const N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,B=t.get(L);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,i.directionalShadow[p]=B,i.directionalShadowMap[p]=K,i.directionalShadowMatrix[p]=L.shadow.matrix,E++}i.directional[p]=N,p++}else if(L.isSpotLight){const N=e.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(O).multiplyScalar(H),N.distance=X,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,i.spot[_]=N;const W=L.shadow;if(L.map&&(i.spotLightMap[A]=L.map,A++,W.updateMatrices(L),L.castShadow&&w++),i.spotLightMatrix[_]=W.matrix,L.castShadow){const B=t.get(L);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,i.spotShadow[_]=B,i.spotShadowMap[_]=K,M++}_++}else if(L.isRectAreaLight){const N=e.get(L);N.color.copy(O).multiplyScalar(H),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=N,m++}else if(L.isPointLight){const N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),N.distance=L.distance,N.decay=L.decay,L.castShadow){const W=L.shadow,B=t.get(L);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,B.shadowCameraNear=W.camera.near,B.shadowCameraFar=W.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=L.shadow.matrix,T++}i.point[g]=N,g++}else if(L.isHemisphereLight){const N=e.get(L);N.skyColor.copy(L.color).multiplyScalar(H),N.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[h]=N,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==h||P.numDirectionalShadows!==E||P.numPointShadows!==T||P.numSpotShadows!==M||P.numSpotMaps!==A||P.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=M+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=h,P.numDirectionalShadows=E,P.numPointShadows=T,P.numSpotShadows=M,P.numSpotMaps=A,P.numLightProbes=R,i.version=ex++)}function c(l,f){let u=0,d=0,p=0,g=0,_=0;const m=f.matrixWorldInverse;for(let h=0,E=l.length;h<E;h++){const T=l[h];if(T.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),u++}else if(T.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),p++}else if(T.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),a.identity(),s.copy(T.matrixWorld),s.premultiply(m),a.extractRotation(s),M.halfWidth.set(T.width*.5,0,0),M.halfHeight.set(0,T.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){const M=i.point[d];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){const M=i.hemi[_];M.direction.setFromMatrixPosition(T.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:i}}function Cu(n){const e=new nx(n),t=[],i=[];function r(f){l.camera=f,t.length=0,i.length=0}function s(f){t.push(f)}function a(f){i.push(f)}function o(){e.setup(t)}function c(f){e.setupView(t,f)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function ix(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Cu(n),e.set(r,[o])):s>=a.length?(o=new Cu(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sx=`uniform sampler2D shadow_pass;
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
}`;function ax(n,e,t){let i=new Vl;const r=new Be,s=new Be,a=new vt,o=new bp({depthPacking:yh}),c=new Tp,l={},f=t.maxTextureSize,u={[Ei]:cn,[cn]:Ei,[si]:si},d=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:rx,fragmentShader:sx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Qt;g.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ue(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$u;let h=this.type;this.render=function(w,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const v=n.getRenderTarget(),y=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),O=n.state;O.setBlending(yi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const H=h!==ii&&this.type===ii,X=h===ii&&this.type!==ii;for(let K=0,N=w.length;K<N;K++){const W=w[K],B=W.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const oe=B.getFrameExtents();if(r.multiply(oe),s.copy(B.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/oe.x),r.x=s.x*oe.x,B.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/oe.y),r.y=s.y*oe.y,B.mapSize.y=s.y)),B.map===null||H===!0||X===!0){const be=this.type!==ii?{minFilter:_n,magFilter:_n}:{};B.map!==null&&B.map.dispose(),B.map=new Vi(r.x,r.y,be),B.map.texture.name=W.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();const he=B.getViewportCount();for(let be=0;be<he;be++){const Ge=B.getViewport(be);a.set(s.x*Ge.x,s.y*Ge.y,s.x*Ge.z,s.y*Ge.w),O.viewport(a),B.updateMatrices(W,be),i=B.getFrustum(),M(R,P,B.camera,W,this.type)}B.isPointLightShadow!==!0&&this.type===ii&&E(B,P),B.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(v,y,L)};function E(w,R){const P=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Vi(r.x,r.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,P,d,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,P,p,_,null)}function T(w,R,P,v){let y=null;const L=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)y=L;else if(y=P.isPointLight===!0?c:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const O=y.uuid,H=R.uuid;let X=l[O];X===void 0&&(X={},l[O]=X);let K=X[H];K===void 0&&(K=y.clone(),X[H]=K,R.addEventListener("dispose",A)),y=K}if(y.visible=R.visible,y.wireframe=R.wireframe,v===ii?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const O=n.properties.get(y);O.light=P}return y}function M(w,R,P,v,y){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===ii)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const H=e.update(w),X=w.material;if(Array.isArray(X)){const K=H.groups;for(let N=0,W=K.length;N<W;N++){const B=K[N],oe=X[B.materialIndex];if(oe&&oe.visible){const he=T(w,oe,v,y);w.onBeforeShadow(n,w,R,P,H,he,B),n.renderBufferDirect(P,null,H,he,w,B),w.onAfterShadow(n,w,R,P,H,he,B)}}}else if(X.visible){const K=T(w,X,v,y);w.onBeforeShadow(n,w,R,P,H,K,null),n.renderBufferDirect(P,null,H,K,w,null),w.onAfterShadow(n,w,R,P,H,K,null)}}const O=w.children;for(let H=0,X=O.length;H<X;H++)M(O[H],R,P,v,y)}function A(w){w.target.removeEventListener("dispose",A);for(const P in l){const v=l[P],y=w.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}const ox={[To]:Ao,[Ro]:Lo,[Co]:Do,[Tr]:Po,[Ao]:To,[Lo]:Ro,[Do]:Co,[Po]:Tr};function lx(n,e){function t(){let U=!1;const se=new vt;let le=null;const xe=new vt(0,0,0,0);return{setMask:function(ne){le!==ne&&!U&&(n.colorMask(ne,ne,ne,ne),le=ne)},setLocked:function(ne){U=ne},setClear:function(ne,J,Se,Oe,Mt){Mt===!0&&(ne*=Oe,J*=Oe,Se*=Oe),se.set(ne,J,Se,Oe),xe.equals(se)===!1&&(n.clearColor(ne,J,Se,Oe),xe.copy(se))},reset:function(){U=!1,le=null,xe.set(-1,0,0,0)}}}function i(){let U=!1,se=!1,le=null,xe=null,ne=null;return{setReversed:function(J){if(se!==J){const Se=e.get("EXT_clip_control");J?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),se=J;const Oe=ne;ne=null,this.setClear(Oe)}},getReversed:function(){return se},setTest:function(J){J?Q(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(J){le!==J&&!U&&(n.depthMask(J),le=J)},setFunc:function(J){if(se&&(J=ox[J]),xe!==J){switch(J){case To:n.depthFunc(n.NEVER);break;case Ao:n.depthFunc(n.ALWAYS);break;case Ro:n.depthFunc(n.LESS);break;case Tr:n.depthFunc(n.LEQUAL);break;case Co:n.depthFunc(n.EQUAL);break;case Po:n.depthFunc(n.GEQUAL);break;case Lo:n.depthFunc(n.GREATER);break;case Do:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=J}},setLocked:function(J){U=J},setClear:function(J){ne!==J&&(se&&(J=1-J),n.clearDepth(J),ne=J)},reset:function(){U=!1,le=null,xe=null,ne=null,se=!1}}}function r(){let U=!1,se=null,le=null,xe=null,ne=null,J=null,Se=null,Oe=null,Mt=null;return{setTest:function(ct){U||(ct?Q(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(ct){se!==ct&&!U&&(n.stencilMask(ct),se=ct)},setFunc:function(ct,Zn,kn){(le!==ct||xe!==Zn||ne!==kn)&&(n.stencilFunc(ct,Zn,kn),le=ct,xe=Zn,ne=kn)},setOp:function(ct,Zn,kn){(J!==ct||Se!==Zn||Oe!==kn)&&(n.stencilOp(ct,Zn,kn),J=ct,Se=Zn,Oe=kn)},setLocked:function(ct){U=ct},setClear:function(ct){Mt!==ct&&(n.clearStencil(ct),Mt=ct)},reset:function(){U=!1,se=null,le=null,xe=null,ne=null,J=null,Se=null,Oe=null,Mt=null}}}const s=new t,a=new i,o=new r,c=new WeakMap,l=new WeakMap;let f={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,h=null,E=null,T=null,M=null,A=null,w=null,R=new et(0,0,0),P=0,v=!1,y=null,L=null,O=null,H=null,X=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,W=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(B)[1]),N=W>=1):B.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),N=W>=2);let oe=null,he={};const be=n.getParameter(n.SCISSOR_BOX),Ge=n.getParameter(n.VIEWPORT),Ze=new vt().fromArray(be),mt=new vt().fromArray(Ge);function nt(U,se,le,xe){const ne=new Uint8Array(4),J=n.createTexture();n.bindTexture(U,J),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Se=0;Se<le;Se++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,ne):n.texImage2D(se+Se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ne);return J}const Z={};Z[n.TEXTURE_2D]=nt(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(n.DEPTH_TEST),a.setFunc(Tr),Ue(!1),Ee(Sc),Q(n.CULL_FACE),bt(yi);function Q(U){f[U]!==!0&&(n.enable(U),f[U]=!0)}function $(U){f[U]!==!1&&(n.disable(U),f[U]=!1)}function ve(U,se){return u[U]!==se?(n.bindFramebuffer(U,se),u[U]=se,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=se),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=se),!0):!1}function ye(U,se){let le=p,xe=!1;if(U){le=d.get(se),le===void 0&&(le=[],d.set(se,le));const ne=U.textures;if(le.length!==ne.length||le[0]!==n.COLOR_ATTACHMENT0){for(let J=0,Se=ne.length;J<Se;J++)le[J]=n.COLOR_ATTACHMENT0+J;le.length=ne.length,xe=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,xe=!0);xe&&n.drawBuffers(le)}function ze(U){return g!==U?(n.useProgram(U),g=U,!0):!1}const Xt={[Bi]:n.FUNC_ADD,[qf]:n.FUNC_SUBTRACT,[Yf]:n.FUNC_REVERSE_SUBTRACT};Xt[Kf]=n.MIN,Xt[jf]=n.MAX;const D={[Zf]:n.ZERO,[$f]:n.ONE,[Jf]:n.SRC_COLOR,[wo]:n.SRC_ALPHA,[rh]:n.SRC_ALPHA_SATURATE,[nh]:n.DST_COLOR,[eh]:n.DST_ALPHA,[Qf]:n.ONE_MINUS_SRC_COLOR,[bo]:n.ONE_MINUS_SRC_ALPHA,[ih]:n.ONE_MINUS_DST_COLOR,[th]:n.ONE_MINUS_DST_ALPHA,[sh]:n.CONSTANT_COLOR,[ah]:n.ONE_MINUS_CONSTANT_COLOR,[oh]:n.CONSTANT_ALPHA,[lh]:n.ONE_MINUS_CONSTANT_ALPHA};function bt(U,se,le,xe,ne,J,Se,Oe,Mt,ct){if(U===yi){_===!0&&($(n.BLEND),_=!1);return}if(_===!1&&(Q(n.BLEND),_=!0),U!==Xf){if(U!==m||ct!==v){if((h!==Bi||M!==Bi)&&(n.blendEquation(n.FUNC_ADD),h=Bi,M=Bi),ct)switch(U){case Sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ec:n.blendFunc(n.ONE,n.ONE);break;case wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ec:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}E=null,T=null,A=null,w=null,R.set(0,0,0),P=0,m=U,v=ct}return}ne=ne||se,J=J||le,Se=Se||xe,(se!==h||ne!==M)&&(n.blendEquationSeparate(Xt[se],Xt[ne]),h=se,M=ne),(le!==E||xe!==T||J!==A||Se!==w)&&(n.blendFuncSeparate(D[le],D[xe],D[J],D[Se]),E=le,T=xe,A=J,w=Se),(Oe.equals(R)===!1||Mt!==P)&&(n.blendColor(Oe.r,Oe.g,Oe.b,Mt),R.copy(Oe),P=Mt),m=U,v=!1}function ke(U,se){U.side===si?$(n.CULL_FACE):Q(n.CULL_FACE);let le=U.side===cn;se&&(le=!le),Ue(le),U.blending===Sr&&U.transparent===!1?bt(yi):bt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const xe=U.stencilWrite;o.setTest(xe),xe&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),we(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(U){y!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),y=U)}function Ee(U){U!==Gf?(Q(n.CULL_FACE),U!==L&&(U===Sc?n.cullFace(n.BACK):U===Vf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),L=U}function Tt(U){U!==O&&(N&&n.lineWidth(U),O=U)}function we(U,se,le){U?(Q(n.POLYGON_OFFSET_FILL),(H!==se||X!==le)&&(n.polygonOffset(se,le),H=se,X=le)):$(n.POLYGON_OFFSET_FILL)}function Xe(U){U?Q(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function qt(U){U===void 0&&(U=n.TEXTURE0+K-1),oe!==U&&(n.activeTexture(U),oe=U)}function Ot(U,se,le){le===void 0&&(oe===null?le=n.TEXTURE0+K-1:le=oe);let xe=he[le];xe===void 0&&(xe={type:void 0,texture:void 0},he[le]=xe),(xe.type!==U||xe.texture!==se)&&(oe!==le&&(n.activeTexture(le),oe=le),n.bindTexture(U,se||Z[U]),xe.type=U,xe.texture=se)}function C(){const U=he[oe];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(U){Ze.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Ze.copy(U))}function Ie(U){mt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),mt.copy(U))}function Re(U,se){let le=l.get(se);le===void 0&&(le=new WeakMap,l.set(se,le));let xe=le.get(U);xe===void 0&&(xe=n.getUniformBlockIndex(se,U.name),le.set(U,xe))}function de(U,se){const xe=l.get(se).get(U);c.get(se)!==xe&&(n.uniformBlockBinding(se,xe,U.__bindingPointIndex),c.set(se,xe))}function Ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},oe=null,he={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,h=null,E=null,T=null,M=null,A=null,w=null,R=new et(0,0,0),P=0,v=!1,y=null,L=null,O=null,H=null,X=null,Ze.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Q,disable:$,bindFramebuffer:ve,drawBuffers:ye,useProgram:ze,setBlending:bt,setMaterial:ke,setFlipSided:Ue,setCullFace:Ee,setLineWidth:Tt,setPolygonOffset:we,setScissorTest:Xe,activeTexture:qt,bindTexture:Ot,unbindTexture:C,compressedTexImage2D:x,compressedTexImage3D:k,texImage2D:Ae,texImage3D:re,updateUBOMapping:Re,uniformBlockBinding:de,texStorage2D:ae,texStorage3D:Te,texSubImage2D:j,texSubImage3D:te,compressedTexSubImage2D:q,compressedTexSubImage3D:Ce,scissor:pe,viewport:Ie,reset:Ve}}function cx(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Be,f=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,x){return p?new OffscreenCanvas(C,x):us("canvas")}function _(C,x,k){let j=1;const te=Ot(C);if((te.width>k||te.height>k)&&(j=k/Math.max(te.width,te.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const q=Math.floor(j*te.width),Ce=Math.floor(j*te.height);u===void 0&&(u=g(q,Ce));const ae=x?g(q,Ce):u;return ae.width=q,ae.height=Ce,ae.getContext("2d").drawImage(C,0,0,q,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+q+"x"+Ce+")."),ae}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),C;return C}function m(C){return C.generateMipmaps}function h(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,x,k,j,te=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=x;if(x===n.RED&&(k===n.FLOAT&&(q=n.R32F),k===n.HALF_FLOAT&&(q=n.R16F),k===n.UNSIGNED_BYTE&&(q=n.R8)),x===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.R8UI),k===n.UNSIGNED_SHORT&&(q=n.R16UI),k===n.UNSIGNED_INT&&(q=n.R32UI),k===n.BYTE&&(q=n.R8I),k===n.SHORT&&(q=n.R16I),k===n.INT&&(q=n.R32I)),x===n.RG&&(k===n.FLOAT&&(q=n.RG32F),k===n.HALF_FLOAT&&(q=n.RG16F),k===n.UNSIGNED_BYTE&&(q=n.RG8)),x===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RG8UI),k===n.UNSIGNED_SHORT&&(q=n.RG16UI),k===n.UNSIGNED_INT&&(q=n.RG32UI),k===n.BYTE&&(q=n.RG8I),k===n.SHORT&&(q=n.RG16I),k===n.INT&&(q=n.RG32I)),x===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RGB8UI),k===n.UNSIGNED_SHORT&&(q=n.RGB16UI),k===n.UNSIGNED_INT&&(q=n.RGB32UI),k===n.BYTE&&(q=n.RGB8I),k===n.SHORT&&(q=n.RGB16I),k===n.INT&&(q=n.RGB32I)),x===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),k===n.UNSIGNED_INT&&(q=n.RGBA32UI),k===n.BYTE&&(q=n.RGBA8I),k===n.SHORT&&(q=n.RGBA16I),k===n.INT&&(q=n.RGBA32I)),x===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),x===n.RGBA){const Ce=te?la:ot.getTransfer(j);k===n.FLOAT&&(q=n.RGBA32F),k===n.HALF_FLOAT&&(q=n.RGBA16F),k===n.UNSIGNED_BYTE&&(q=Ce===xt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function M(C,x){let k;return C?x===null||x===Gi||x===as?k=n.DEPTH24_STENCIL8:x===Vn?k=n.DEPTH32F_STENCIL8:x===ss&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Gi||x===as?k=n.DEPTH_COMPONENT24:x===Vn?k=n.DEPTH_COMPONENT32F:x===ss&&(k=n.DEPTH_COMPONENT16),k}function A(C,x){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==_n&&C.minFilter!==Gn?Math.log2(Math.max(x.width,x.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?x.mipmaps.length:1}function w(C){const x=C.target;x.removeEventListener("dispose",w),P(x),x.isVideoTexture&&f.delete(x)}function R(C){const x=C.target;x.removeEventListener("dispose",R),y(x)}function P(C){const x=i.get(C);if(x.__webglInit===void 0)return;const k=C.source,j=d.get(k);if(j){const te=j[x.__cacheKey];te.usedTimes--,te.usedTimes===0&&v(C),Object.keys(j).length===0&&d.delete(k)}i.remove(C)}function v(C){const x=i.get(C);n.deleteTexture(x.__webglTexture);const k=C.source,j=d.get(k);delete j[x.__cacheKey],a.memory.textures--}function y(C){const x=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let te=0;te<x.__webglFramebuffer[j].length;te++)n.deleteFramebuffer(x.__webglFramebuffer[j][te]);else n.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)n.deleteFramebuffer(x.__webglFramebuffer[j]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const k=C.textures;for(let j=0,te=k.length;j<te;j++){const q=i.get(k[j]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(k[j])}i.remove(C)}let L=0;function O(){L=0}function H(){const C=L;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),L+=1,C}function X(C){const x=[];return x.push(C.wrapS),x.push(C.wrapT),x.push(C.wrapR||0),x.push(C.magFilter),x.push(C.minFilter),x.push(C.anisotropy),x.push(C.internalFormat),x.push(C.format),x.push(C.type),x.push(C.generateMipmaps),x.push(C.premultiplyAlpha),x.push(C.flipY),x.push(C.unpackAlignment),x.push(C.colorSpace),x.join()}function K(C,x){const k=i.get(C);if(C.isVideoTexture&&Xe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){const j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(k,C,x);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+x)}function N(C,x){const k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){Z(k,C,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+x)}function W(C,x){const k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){Z(k,C,x);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+x)}function B(C,x){const k=i.get(C);if(C.version>0&&k.__version!==C.version){Q(k,C,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+x)}const oe={[No]:n.REPEAT,[ki]:n.CLAMP_TO_EDGE,[Fo]:n.MIRRORED_REPEAT},he={[_n]:n.NEAREST,[xh]:n.NEAREST_MIPMAP_NEAREST,[Es]:n.NEAREST_MIPMAP_LINEAR,[Gn]:n.LINEAR,[Oa]:n.LINEAR_MIPMAP_NEAREST,[Hi]:n.LINEAR_MIPMAP_LINEAR},be={[Sh]:n.NEVER,[Rh]:n.ALWAYS,[Eh]:n.LESS,[ld]:n.LEQUAL,[wh]:n.EQUAL,[Ah]:n.GEQUAL,[bh]:n.GREATER,[Th]:n.NOTEQUAL};function Ge(C,x){if(x.type===Vn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Gn||x.magFilter===Oa||x.magFilter===Es||x.magFilter===Hi||x.minFilter===Gn||x.minFilter===Oa||x.minFilter===Es||x.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,oe[x.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,oe[x.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,oe[x.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,he[x.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,he[x.minFilter]),x.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,be[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===_n||x.minFilter!==Es&&x.minFilter!==Hi||x.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Ze(C,x){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,x.addEventListener("dispose",w));const j=x.source;let te=d.get(j);te===void 0&&(te={},d.set(j,te));const q=X(x);if(q!==C.__cacheKey){te[q]===void 0&&(te[q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),te[q].usedTimes++;const Ce=te[C.__cacheKey];Ce!==void 0&&(te[C.__cacheKey].usedTimes--,Ce.usedTimes===0&&v(x)),C.__cacheKey=q,C.__webglTexture=te[q].texture}return k}function mt(C,x,k){return Math.floor(Math.floor(C/k)/x)}function nt(C,x,k,j){const q=C.updateRanges;if(q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,k,j,x.data);else{q.sort((re,pe)=>re.start-pe.start);let Ce=0;for(let re=1;re<q.length;re++){const pe=q[Ce],Ie=q[re],Re=pe.start+pe.count,de=mt(Ie.start,x.width,4),Ve=mt(pe.start,x.width,4);Ie.start<=Re+1&&de===Ve&&mt(Ie.start+Ie.count-1,x.width,4)===de?pe.count=Math.max(pe.count,Ie.start+Ie.count-pe.start):(++Ce,q[Ce]=Ie)}q.length=Ce+1;const ae=n.getParameter(n.UNPACK_ROW_LENGTH),Te=n.getParameter(n.UNPACK_SKIP_PIXELS),Ae=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let re=0,pe=q.length;re<pe;re++){const Ie=q[re],Re=Math.floor(Ie.start/4),de=Math.ceil(Ie.count/4),Ve=Re%x.width,U=Math.floor(Re/x.width),se=de,le=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ve),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,Ve,U,se,le,k,j,x.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ae),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function Z(C,x,k){let j=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=n.TEXTURE_3D);const te=Ze(C,x),q=x.source;t.bindTexture(j,C.__webglTexture,n.TEXTURE0+k);const Ce=i.get(q);if(q.version!==Ce.__version||te===!0){t.activeTexture(n.TEXTURE0+k);const ae=ot.getPrimaries(ot.workingColorSpace),Te=x.colorSpace===vi?null:ot.getPrimaries(x.colorSpace),Ae=x.colorSpace===vi||ae===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let re=_(x.image,!1,r.maxTextureSize);re=qt(x,re);const pe=s.convert(x.format,x.colorSpace),Ie=s.convert(x.type);let Re=T(x.internalFormat,pe,Ie,x.colorSpace,x.isVideoTexture);Ge(j,x);let de;const Ve=x.mipmaps,U=x.isVideoTexture!==!0,se=Ce.__version===void 0||te===!0,le=q.dataReady,xe=A(x,re);if(x.isDepthTexture)Re=M(x.format===ls,x.type),se&&(U?t.texStorage2D(n.TEXTURE_2D,1,Re,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Re,re.width,re.height,0,pe,Ie,null));else if(x.isDataTexture)if(Ve.length>0){U&&se&&t.texStorage2D(n.TEXTURE_2D,xe,Re,Ve[0].width,Ve[0].height);for(let ne=0,J=Ve.length;ne<J;ne++)de=Ve[ne],U?le&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,de.width,de.height,pe,Ie,de.data):t.texImage2D(n.TEXTURE_2D,ne,Re,de.width,de.height,0,pe,Ie,de.data);x.generateMipmaps=!1}else U?(se&&t.texStorage2D(n.TEXTURE_2D,xe,Re,re.width,re.height),le&&nt(x,re,pe,Ie)):t.texImage2D(n.TEXTURE_2D,0,Re,re.width,re.height,0,pe,Ie,re.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){U&&se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,Re,Ve[0].width,Ve[0].height,re.depth);for(let ne=0,J=Ve.length;ne<J;ne++)if(de=Ve[ne],x.format!==Un)if(pe!==null)if(U){if(le)if(x.layerUpdates.size>0){const Se=su(de.width,de.height,x.format,x.type);for(const Oe of x.layerUpdates){const Mt=de.data.subarray(Oe*Se/de.data.BYTES_PER_ELEMENT,(Oe+1)*Se/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,Oe,de.width,de.height,1,pe,Mt)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,de.width,de.height,re.depth,pe,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,Re,de.width,de.height,re.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,de.width,de.height,re.depth,pe,Ie,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,Re,de.width,de.height,re.depth,0,pe,Ie,de.data)}else{U&&se&&t.texStorage2D(n.TEXTURE_2D,xe,Re,Ve[0].width,Ve[0].height);for(let ne=0,J=Ve.length;ne<J;ne++)de=Ve[ne],x.format!==Un?pe!==null?U?le&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,de.width,de.height,pe,de.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,Re,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?le&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,de.width,de.height,pe,Ie,de.data):t.texImage2D(n.TEXTURE_2D,ne,Re,de.width,de.height,0,pe,Ie,de.data)}else if(x.isDataArrayTexture)if(U){if(se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,Re,re.width,re.height,re.depth),le)if(x.layerUpdates.size>0){const ne=su(re.width,re.height,x.format,x.type);for(const J of x.layerUpdates){const Se=re.data.subarray(J*ne/re.data.BYTES_PER_ELEMENT,(J+1)*ne/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,re.width,re.height,1,pe,Ie,Se)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,pe,Ie,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,re.width,re.height,re.depth,0,pe,Ie,re.data);else if(x.isData3DTexture)U?(se&&t.texStorage3D(n.TEXTURE_3D,xe,Re,re.width,re.height,re.depth),le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,pe,Ie,re.data)):t.texImage3D(n.TEXTURE_3D,0,Re,re.width,re.height,re.depth,0,pe,Ie,re.data);else if(x.isFramebufferTexture){if(se)if(U)t.texStorage2D(n.TEXTURE_2D,xe,Re,re.width,re.height);else{let ne=re.width,J=re.height;for(let Se=0;Se<xe;Se++)t.texImage2D(n.TEXTURE_2D,Se,Re,ne,J,0,pe,Ie,null),ne>>=1,J>>=1}}else if(Ve.length>0){if(U&&se){const ne=Ot(Ve[0]);t.texStorage2D(n.TEXTURE_2D,xe,Re,ne.width,ne.height)}for(let ne=0,J=Ve.length;ne<J;ne++)de=Ve[ne],U?le&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,pe,Ie,de):t.texImage2D(n.TEXTURE_2D,ne,Re,pe,Ie,de);x.generateMipmaps=!1}else if(U){if(se){const ne=Ot(re);t.texStorage2D(n.TEXTURE_2D,xe,Re,ne.width,ne.height)}le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,Ie,re)}else t.texImage2D(n.TEXTURE_2D,0,Re,pe,Ie,re);m(x)&&h(j),Ce.__version=q.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function Q(C,x,k){if(x.image.length!==6)return;const j=Ze(C,x),te=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+k);const q=i.get(te);if(te.version!==q.__version||j===!0){t.activeTexture(n.TEXTURE0+k);const Ce=ot.getPrimaries(ot.workingColorSpace),ae=x.colorSpace===vi?null:ot.getPrimaries(x.colorSpace),Te=x.colorSpace===vi||Ce===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const Ae=x.isCompressedTexture||x.image[0].isCompressedTexture,re=x.image[0]&&x.image[0].isDataTexture,pe=[];for(let J=0;J<6;J++)!Ae&&!re?pe[J]=_(x.image[J],!0,r.maxCubemapSize):pe[J]=re?x.image[J].image:x.image[J],pe[J]=qt(x,pe[J]);const Ie=pe[0],Re=s.convert(x.format,x.colorSpace),de=s.convert(x.type),Ve=T(x.internalFormat,Re,de,x.colorSpace),U=x.isVideoTexture!==!0,se=q.__version===void 0||j===!0,le=te.dataReady;let xe=A(x,Ie);Ge(n.TEXTURE_CUBE_MAP,x);let ne;if(Ae){U&&se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,Ve,Ie.width,Ie.height);for(let J=0;J<6;J++){ne=pe[J].mipmaps;for(let Se=0;Se<ne.length;Se++){const Oe=ne[Se];x.format!==Un?Re!==null?U?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,0,0,Oe.width,Oe.height,Re,Oe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,Ve,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,0,0,Oe.width,Oe.height,Re,de,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,Ve,Oe.width,Oe.height,0,Re,de,Oe.data)}}}else{if(ne=x.mipmaps,U&&se){ne.length>0&&xe++;const J=Ot(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,Ve,J.width,J.height)}for(let J=0;J<6;J++)if(re){U?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,pe[J].width,pe[J].height,Re,de,pe[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ve,pe[J].width,pe[J].height,0,Re,de,pe[J].data);for(let Se=0;Se<ne.length;Se++){const Mt=ne[Se].image[J].image;U?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,0,0,Mt.width,Mt.height,Re,de,Mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,Ve,Mt.width,Mt.height,0,Re,de,Mt.data)}}else{U?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Re,de,pe[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ve,Re,de,pe[J]);for(let Se=0;Se<ne.length;Se++){const Oe=ne[Se];U?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,0,0,Re,de,Oe.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,Ve,Re,de,Oe.image[J])}}}m(x)&&h(n.TEXTURE_CUBE_MAP),q.__version=te.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function $(C,x,k,j,te,q){const Ce=s.convert(k.format,k.colorSpace),ae=s.convert(k.type),Te=T(k.internalFormat,Ce,ae,k.colorSpace),Ae=i.get(x),re=i.get(k);if(re.__renderTarget=x,!Ae.__hasExternalTextures){const pe=Math.max(1,x.width>>q),Ie=Math.max(1,x.height>>q);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,q,Te,pe,Ie,x.depth,0,Ce,ae,null):t.texImage2D(te,q,Te,pe,Ie,0,Ce,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),we(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,te,re.__webglTexture,0,Tt(x)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,te,re.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(C,x,k){if(n.bindRenderbuffer(n.RENDERBUFFER,C),x.depthBuffer){const j=x.depthTexture,te=j&&j.isDepthTexture?j.type:null,q=M(x.stencilBuffer,te),Ce=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=Tt(x);we(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,q,x.width,x.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,q,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,q,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,C)}else{const j=x.textures;for(let te=0;te<j.length;te++){const q=j[te],Ce=s.convert(q.format,q.colorSpace),ae=s.convert(q.type),Te=T(q.internalFormat,Ce,ae,q.colorSpace),Ae=Tt(x);k&&we(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,Te,x.width,x.height):we(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,Te,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Te,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(C,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(x.depthTexture);j.__renderTarget=x,(!j.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),K(x.depthTexture,0);const te=j.__webglTexture,q=Tt(x);if(x.depthTexture.format===os)we(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(x.depthTexture.format===ls)we(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function ze(C){const x=i.get(C),k=C.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==C.depthTexture){const j=C.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){const te=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",te)};j.addEventListener("dispose",te),x.__depthDisposeCallback=te}x.__boundDepthTexture=j}if(C.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const j=C.texture.mipmaps;j&&j.length>0?ye(x.__webglFramebuffer[0],C):ye(x.__webglFramebuffer,C)}else if(k){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=n.createRenderbuffer(),ve(x.__webglDepthbuffer[j],C,!1);else{const te=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,q)}}else{const j=C.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),ve(x.__webglDepthbuffer,C,!1);else{const te=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(C,x,k){const j=i.get(C);x!==void 0&&$(j.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&ze(C)}function D(C){const x=C.texture,k=i.get(C),j=i.get(x);C.addEventListener("dispose",R);const te=C.textures,q=C.isWebGLCubeRenderTarget===!0,Ce=te.length>1;if(Ce||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=x.version,a.memory.textures++),q){k.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[ae]=[];for(let Te=0;Te<x.mipmaps.length;Te++)k.__webglFramebuffer[ae][Te]=n.createFramebuffer()}else k.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let ae=0;ae<x.mipmaps.length;ae++)k.__webglFramebuffer[ae]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let ae=0,Te=te.length;ae<Te;ae++){const Ae=i.get(te[ae]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&we(C)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ae=0;ae<te.length;ae++){const Te=te[ae];k.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ae]);const Ae=s.convert(Te.format,Te.colorSpace),re=s.convert(Te.type),pe=T(Te.internalFormat,Ae,re,Te.colorSpace,C.isXRRenderTarget===!0),Ie=Tt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,pe,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,k.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Ge(n.TEXTURE_CUBE_MAP,x);for(let ae=0;ae<6;ae++)if(x.mipmaps&&x.mipmaps.length>0)for(let Te=0;Te<x.mipmaps.length;Te++)$(k.__webglFramebuffer[ae][Te],C,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te);else $(k.__webglFramebuffer[ae],C,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(x)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ae=0,Te=te.length;ae<Te;ae++){const Ae=te[ae],re=i.get(Ae);let pe=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,re.__webglTexture),Ge(pe,Ae),$(k.__webglFramebuffer,C,Ae,n.COLOR_ATTACHMENT0+ae,pe,0),m(Ae)&&h(pe)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ae=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,j.__webglTexture),Ge(ae,x),x.mipmaps&&x.mipmaps.length>0)for(let Te=0;Te<x.mipmaps.length;Te++)$(k.__webglFramebuffer[Te],C,x,n.COLOR_ATTACHMENT0,ae,Te);else $(k.__webglFramebuffer,C,x,n.COLOR_ATTACHMENT0,ae,0);m(x)&&h(ae),t.unbindTexture()}C.depthBuffer&&ze(C)}function bt(C){const x=C.textures;for(let k=0,j=x.length;k<j;k++){const te=x[k];if(m(te)){const q=E(C),Ce=i.get(te).__webglTexture;t.bindTexture(q,Ce),h(q),t.unbindTexture()}}}const ke=[],Ue=[];function Ee(C){if(C.samples>0){if(we(C)===!1){const x=C.textures,k=C.width,j=C.height;let te=n.COLOR_BUFFER_BIT;const q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(C),ae=x.length>1;if(ae)for(let Ae=0;Ae<x.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);const Te=C.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ae=0;Ae<x.length;Ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);const re=i.get(x[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,k,j,0,0,k,j,te,n.NEAREST),c===!0&&(ke.length=0,Ue.length=0,ke.push(n.COLOR_ATTACHMENT0+Ae),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ke.push(q),Ue.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ue)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let Ae=0;Ae<x.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);const re=i.get(x[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const x=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Tt(C){return Math.min(r.maxSamples,C.samples)}function we(C){const x=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Xe(C){const x=a.render.frame;f.get(C)!==x&&(f.set(C,x),C.update())}function qt(C,x){const k=C.colorSpace,j=C.format,te=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==Cr&&k!==vi&&(ot.getTransfer(k)===xt?(j!==Un||te!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function Ot(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=O,this.setTexture2D=K,this.setTexture2DArray=N,this.setTexture3D=W,this.setTextureCube=B,this.rebindTextures=Xt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=$,this.useMultisampledRTT=we}function ux(n,e){function t(i,r=vi){let s;const a=ot.getTransfer(r);if(i===qn)return n.UNSIGNED_BYTE;if(i===Pl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ll)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===id)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ed)return n.BYTE;if(i===td)return n.SHORT;if(i===ss)return n.UNSIGNED_SHORT;if(i===Cl)return n.INT;if(i===Gi)return n.UNSIGNED_INT;if(i===Vn)return n.FLOAT;if(i===_s)return n.HALF_FLOAT;if(i===rd)return n.ALPHA;if(i===sd)return n.RGB;if(i===Un)return n.RGBA;if(i===os)return n.DEPTH_COMPONENT;if(i===ls)return n.DEPTH_STENCIL;if(i===Dl)return n.RED;if(i===Il)return n.RED_INTEGER;if(i===ad)return n.RG;if(i===Ul)return n.RG_INTEGER;if(i===Nl)return n.RGBA_INTEGER;if(i===ta||i===na||i===ia||i===ra)if(a===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ta)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ta)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ia)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ra)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oo||i===Bo||i===zo||i===ko)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Oo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ko)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ho||i===Go||i===Vo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ho||i===Go)return a===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Vo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Wo||i===Xo||i===qo||i===Yo||i===Ko||i===jo||i===Zo||i===$o||i===Jo||i===Qo||i===el||i===tl||i===nl||i===il)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Wo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ko)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$o)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===el)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tl)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nl)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===il)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rl||i===sl||i===al)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===rl)return a===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===al)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ol||i===ll||i===cl||i===ul)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ol)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ll)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ul)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===as?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fx=`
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

}`;class hx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Sd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new wi({vertexShader:dx,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ue(new ba(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class px extends Fr{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,f=null,u=null,d=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new hx,h={},E=t.getContextAttributes();let T=null,M=null;const A=[],w=[],R=new Be;let P=null;const v=new gn;v.viewport=new vt;const y=new gn;y.viewport=new vt;const L=[v,y],O=new Np;let H=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=A[Z];return Q===void 0&&(Q=new ro,A[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=A[Z];return Q===void 0&&(Q=new ro,A[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=A[Z];return Q===void 0&&(Q=new ro,A[Z]=Q),Q.getHandSpace()};function K(Z){const Q=w.indexOf(Z.inputSource);if(Q===-1)return;const $=A[Q];$!==void 0&&($.update(Z.inputSource,Z.frame,l||a),$.dispatchEvent({type:Z.type,data:Z.inputSource}))}function N(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",W);for(let Z=0;Z<A.length;Z++){const Q=w[Z];Q!==null&&(w[Z]=null,A[Z].disconnect(Q))}H=null,X=null,m.reset();for(const Z in h)delete h[Z];e.setRenderTarget(T),p=null,d=null,u=null,r=null,M=null,nt.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",N),r.addEventListener("inputsourceschange",W),E.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,ve=null,ye=null;E.depth&&(ye=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=E.stencil?ls:os,ve=E.stencil?as:Gi);const ze={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(ze),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Vi(d.textureWidth,d.textureHeight,{format:Un,type:qn,depthTexture:new Md(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const $={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,$),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Vi(p.framebufferWidth,p.framebufferHeight,{format:Un,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),nt.setContext(r),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(Z){for(let Q=0;Q<Z.removed.length;Q++){const $=Z.removed[Q],ve=w.indexOf($);ve>=0&&(w[ve]=null,A[ve].disconnect($))}for(let Q=0;Q<Z.added.length;Q++){const $=Z.added[Q];let ve=w.indexOf($);if(ve===-1){for(let ze=0;ze<A.length;ze++)if(ze>=w.length){w.push($),ve=ze;break}else if(w[ze]===null){w[ze]=$,ve=ze;break}if(ve===-1)break}const ye=A[ve];ye&&ye.connect($)}}const B=new b,oe=new b;function he(Z,Q,$){B.setFromMatrixPosition(Q.matrixWorld),oe.setFromMatrixPosition($.matrixWorld);const ve=B.distanceTo(oe),ye=Q.projectionMatrix.elements,ze=$.projectionMatrix.elements,Xt=ye[14]/(ye[10]-1),D=ye[14]/(ye[10]+1),bt=(ye[9]+1)/ye[5],ke=(ye[9]-1)/ye[5],Ue=(ye[8]-1)/ye[0],Ee=(ze[8]+1)/ze[0],Tt=Xt*Ue,we=Xt*Ee,Xe=ve/(-Ue+Ee),qt=Xe*-Ue;if(Q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(qt),Z.translateZ(Xe),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ye[10]===-1)Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Ot=Xt+Xe,C=D+Xe,x=Tt-qt,k=we+(ve-qt),j=bt*D/C*Ot,te=ke*D/C*Ot;Z.projectionMatrix.makePerspective(x,k,j,te,Ot,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function be(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let Q=Z.near,$=Z.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&($=m.depthFar)),O.near=y.near=v.near=Q,O.far=y.far=v.far=$,(H!==O.near||X!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),H=O.near,X=O.far),O.layers.mask=Z.layers.mask|6,v.layers.mask=O.layers.mask&3,y.layers.mask=O.layers.mask&5;const ve=Z.parent,ye=O.cameras;be(O,ve);for(let ze=0;ze<ye.length;ze++)be(ye[ze],ve);ye.length===2?he(O,v,y):O.projectionMatrix.copy(v.projectionMatrix),Ge(Z,O,ve)};function Ge(Z,Q,$){$===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy($.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=cs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Z){return h[Z]};let Ze=null;function mt(Z,Q){if(f=Q.getViewerPose(l||a),g=Q,f!==null){const $=f.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ve=!1;$.length!==O.cameras.length&&(O.cameras.length=0,ve=!0);for(let D=0;D<$.length;D++){const bt=$[D];let ke=null;if(p!==null)ke=p.getViewport(bt);else{const Ee=u.getViewSubImage(d,bt);ke=Ee.viewport,D===0&&(e.setRenderTargetTextures(M,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(M))}let Ue=L[D];Ue===void 0&&(Ue=new gn,Ue.layers.enable(D),Ue.viewport=new vt,L[D]=Ue),Ue.matrix.fromArray(bt.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(bt.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(ke.x,ke.y,ke.width,ke.height),D===0&&(O.matrix.copy(Ue.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ve===!0&&O.cameras.push(Ue)}const ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const D=u.getDepthInformation($[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(ye&&ye.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let D=0;D<$.length;D++){const bt=$[D].camera;if(bt){let ke=h[bt];ke||(ke=new Sd,h[bt]=ke);const Ue=u.getCameraImage(bt);ke.sourceTexture=Ue}}}}for(let $=0;$<A.length;$++){const ve=w[$],ye=A[$];ve!==null&&ye!==void 0&&ye.update(ve,Q,l||a)}Ze&&Ze(Z,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}const nt=new bd;nt.setAnimationLoop(mt),this.setAnimationLoop=function(Z){Ze=Z},this.dispose=function(){}}}const Ui=new ln,mx=new ht;function gx(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,pd(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,E,T,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),u(m,h)):h.isMeshPhongMaterial?(s(m,h),f(m,h)):h.isMeshStandardMaterial?(s(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,M)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),_(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?c(m,h,E,T):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===cn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===cn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const E=e.get(h),T=E.envMap,M=E.envMapRotation;T&&(m.envMap.value=T,Ui.copy(M),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),m.envMapRotation.value.setFromMatrix4(mx.makeRotationFromEuler(Ui)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,E,T){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*E,m.scale.value=T*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function f(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function u(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,E){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===cn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){const E=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function _x(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,T){const M=T.program;i.uniformBlockBinding(E,M)}function l(E,T){let M=r[E.id];M===void 0&&(g(E),M=f(E),r[E.id]=M,E.addEventListener("dispose",m));const A=T.program;i.updateUBOMapping(E,A);const w=e.render.frame;s[E.id]!==w&&(d(E),s[E.id]=w)}function f(E){const T=u();E.__bindingPointIndex=T;const M=n.createBuffer(),A=E.__size,w=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,M),M}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){const T=r[E.id],M=E.uniforms,A=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let w=0,R=M.length;w<R;w++){const P=Array.isArray(M[w])?M[w]:[M[w]];for(let v=0,y=P.length;v<y;v++){const L=P[v];if(p(L,w,v,A)===!0){const O=L.__offset,H=Array.isArray(L.value)?L.value:[L.value];let X=0;for(let K=0;K<H.length;K++){const N=H[K],W=_(N);typeof N=="number"||typeof N=="boolean"?(L.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,O+X,L.__data)):N.isMatrix3?(L.__data[0]=N.elements[0],L.__data[1]=N.elements[1],L.__data[2]=N.elements[2],L.__data[3]=0,L.__data[4]=N.elements[3],L.__data[5]=N.elements[4],L.__data[6]=N.elements[5],L.__data[7]=0,L.__data[8]=N.elements[6],L.__data[9]=N.elements[7],L.__data[10]=N.elements[8],L.__data[11]=0):(N.toArray(L.__data,X),X+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,T,M,A){const w=E.value,R=T+"_"+M;if(A[R]===void 0)return typeof w=="number"||typeof w=="boolean"?A[R]=w:A[R]=w.clone(),!0;{const P=A[R];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return A[R]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(E){const T=E.uniforms;let M=0;const A=16;for(let R=0,P=T.length;R<P;R++){const v=Array.isArray(T[R])?T[R]:[T[R]];for(let y=0,L=v.length;y<L;y++){const O=v[y],H=Array.isArray(O.value)?O.value:[O.value];for(let X=0,K=H.length;X<K;X++){const N=H[X],W=_(N),B=M%A,oe=B%W.boundary,he=B+oe;M+=oe,he!==0&&A-he<W.storage&&(M+=A-he),O.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=W.storage}}}const w=M%A;return w>0&&(M+=A-w),E.__size=M,E.__cache={},this}function _(E){const T={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(T.boundary=4,T.storage=4):E.isVector2?(T.boundary=8,T.storage=8):E.isVector3||E.isColor?(T.boundary=16,T.storage=12):E.isVector4?(T.boundary=16,T.storage=16):E.isMatrix3?(T.boundary=48,T.storage=48):E.isMatrix4?(T.boundary=64,T.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),T}function m(E){const T=E.target;T.removeEventListener("dispose",m);const M=a.indexOf(T.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function h(){for(const E in r)n.deleteBuffer(r[E]);a=[],r={},s={}}return{bind:c,update:l,dispose:h}}class xx{constructor(e={}){const{canvas:t=Xh(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,h=null;const E=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let A=!1;this._outputColorSpace=mn;let w=0,R=0,P=null,v=-1,y=null;const L=new vt,O=new vt;let H=null;const X=new et(0);let K=0,N=t.width,W=t.height,B=1,oe=null,he=null;const be=new vt(0,0,N,W),Ge=new vt(0,0,N,W);let Ze=!1;const mt=new Vl;let nt=!1,Z=!1;const Q=new ht,$=new b,ve=new vt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ze=!1;function Xt(){return P===null?B:1}let D=i;function bt(S,F){return t.getContext(S,F)}try{const S={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Rl}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ne,!1),D===null){const F="webgl2";if(D=bt(F,S),D===null)throw bt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ke,Ue,Ee,Tt,we,Xe,qt,Ot,C,x,k,j,te,q,Ce,ae,Te,Ae,re,pe,Ie,Re,de,Ve;function U(){ke=new Rg(D),ke.init(),Re=new ux(D,ke),Ue=new Mg(D,ke,e,Re),Ee=new lx(D,ke),Ue.reversedDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),Tt=new Lg(D),we=new j_,Xe=new cx(D,ke,Ee,we,Ue,Re,Tt),qt=new Eg(M),Ot=new Ag(M),C=new Op(D),de=new vg(D,C),x=new Cg(D,C,Tt,de),k=new Ig(D,x,C,Tt),re=new Dg(D,Ue,Xe),ae=new Sg(we),j=new K_(M,qt,Ot,ke,Ue,de,ae),te=new gx(M,we),q=new $_,Ce=new ix(ke),Ae=new xg(M,qt,Ot,Ee,k,p,c),Te=new ax(M,k,Ue),Ve=new _x(D,Tt,Ue,Ee),pe=new yg(D,ke,Tt),Ie=new Pg(D,ke,Tt),Tt.programs=j.programs,M.capabilities=Ue,M.extensions=ke,M.properties=we,M.renderLists=q,M.shadowMap=Te,M.state=Ee,M.info=Tt}U();const se=new px(M,D);this.xr=se,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const S=ke.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=ke.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(S){S!==void 0&&(B=S,this.setSize(N,W,!1))},this.getSize=function(S){return S.set(N,W)},this.setSize=function(S,F,G=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=S,W=F,t.width=Math.floor(S*B),t.height=Math.floor(F*B),G===!0&&(t.style.width=S+"px",t.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(N*B,W*B).floor()},this.setDrawingBufferSize=function(S,F,G){N=S,W=F,B=G,t.width=Math.floor(S*G),t.height=Math.floor(F*G),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(be)},this.setViewport=function(S,F,G,V){S.isVector4?be.set(S.x,S.y,S.z,S.w):be.set(S,F,G,V),Ee.viewport(L.copy(be).multiplyScalar(B).round())},this.getScissor=function(S){return S.copy(Ge)},this.setScissor=function(S,F,G,V){S.isVector4?Ge.set(S.x,S.y,S.z,S.w):Ge.set(S,F,G,V),Ee.scissor(O.copy(Ge).multiplyScalar(B).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(S){Ee.setScissorTest(Ze=S)},this.setOpaqueSort=function(S){oe=S},this.setTransparentSort=function(S){he=S},this.getClearColor=function(S){return S.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,G=!0){let V=0;if(S){let z=!1;if(P!==null){const ie=P.texture.format;z=ie===Nl||ie===Ul||ie===Il}if(z){const ie=P.texture.type,fe=ie===qn||ie===Gi||ie===ss||ie===as||ie===Pl||ie===Ll,Me=Ae.getClearColor(),_e=Ae.getClearAlpha(),De=Me.r,Ne=Me.g,Pe=Me.b;fe?(g[0]=De,g[1]=Ne,g[2]=Pe,g[3]=_e,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=De,_[1]=Ne,_[2]=Pe,_[3]=_e,D.clearBufferiv(D.COLOR,0,_))}else V|=D.COLOR_BUFFER_BIT}F&&(V|=D.DEPTH_BUFFER_BIT),G&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Ae.dispose(),q.dispose(),Ce.dispose(),we.dispose(),qt.dispose(),Ot.dispose(),k.dispose(),de.dispose(),Ve.dispose(),j.dispose(),se.dispose(),se.removeEventListener("sessionstart",kn),se.removeEventListener("sessionend",gc),Ai.stop()};function le(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const S=Tt.autoReset,F=Te.enabled,G=Te.autoUpdate,V=Te.needsUpdate,z=Te.type;U(),Tt.autoReset=S,Te.enabled=F,Te.autoUpdate=G,Te.needsUpdate=V,Te.type=z}function ne(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function J(S){const F=S.target;F.removeEventListener("dispose",J),Se(F)}function Se(S){Oe(S),we.remove(S)}function Oe(S){const F=we.get(S).programs;F!==void 0&&(F.forEach(function(G){j.releaseProgram(G)}),S.isShaderMaterial&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,G,V,z,ie){F===null&&(F=ye);const fe=z.isMesh&&z.matrixWorld.determinant()<0,Me=Ff(S,F,G,V,z);Ee.setMaterial(V,fe);let _e=G.index,De=1;if(V.wireframe===!0){if(_e=x.getWireframeAttribute(G),_e===void 0)return;De=2}const Ne=G.drawRange,Pe=G.attributes.position;let $e=Ne.start*De,gt=(Ne.start+Ne.count)*De;ie!==null&&($e=Math.max($e,ie.start*De),gt=Math.min(gt,(ie.start+ie.count)*De)),_e!==null?($e=Math.max($e,0),gt=Math.min(gt,_e.count)):Pe!=null&&($e=Math.max($e,0),gt=Math.min(gt,Pe.count));const Ut=gt-$e;if(Ut<0||Ut===1/0)return;de.setup(z,V,Me,G,_e);let Et,yt=pe;if(_e!==null&&(Et=C.get(_e),yt=Ie,yt.setIndex(Et)),z.isMesh)V.wireframe===!0?(Ee.setLineWidth(V.wireframeLinewidth*Xt()),yt.setMode(D.LINES)):yt.setMode(D.TRIANGLES);else if(z.isLine){let Le=V.linewidth;Le===void 0&&(Le=1),Ee.setLineWidth(Le*Xt()),z.isLineSegments?yt.setMode(D.LINES):z.isLineLoop?yt.setMode(D.LINE_LOOP):yt.setMode(D.LINE_STRIP)}else z.isPoints?yt.setMode(D.POINTS):z.isSprite&&yt.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ds("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))yt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Le=z._multiDrawStarts,Pt=z._multiDrawCounts,at=z._multiDrawCount,dn=_e?C.get(_e).bytesPerElement:1,ji=we.get(V).currentProgram.getUniforms();for(let fn=0;fn<at;fn++)ji.setValue(D,"_gl_DrawID",fn),yt.render(Le[fn]/dn,Pt[fn])}else if(z.isInstancedMesh)yt.renderInstances($e,Ut,z.count);else if(G.isInstancedBufferGeometry){const Le=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Pt=Math.min(G.instanceCount,Le);yt.renderInstances($e,Ut,Pt)}else yt.render($e,Ut)};function Mt(S,F,G){S.transparent===!0&&S.side===si&&S.forceSinglePass===!1?(S.side=cn,S.needsUpdate=!0,Ss(S,F,G),S.side=Ei,S.needsUpdate=!0,Ss(S,F,G),S.side=si):Ss(S,F,G)}this.compile=function(S,F,G=null){G===null&&(G=S),h=Ce.get(G),h.init(F),T.push(h),G.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),S!==G&&S.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),h.setupLights();const V=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ie=z.material;if(ie)if(Array.isArray(ie))for(let fe=0;fe<ie.length;fe++){const Me=ie[fe];Mt(Me,G,z),V.add(Me)}else Mt(ie,G,z),V.add(ie)}),h=T.pop(),V},this.compileAsync=function(S,F,G=null){const V=this.compile(S,F,G);return new Promise(z=>{function ie(){if(V.forEach(function(fe){we.get(fe).currentProgram.isReady()&&V.delete(fe)}),V.size===0){z(S);return}setTimeout(ie,10)}ke.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let ct=null;function Zn(S){ct&&ct(S)}function kn(){Ai.stop()}function gc(){Ai.start()}const Ai=new bd;Ai.setAnimationLoop(Zn),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(S){ct=S,se.setAnimationLoop(S),S===null?Ai.stop():Ai.start()},se.addEventListener("sessionstart",kn),se.addEventListener("sessionend",gc),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(F),F=se.getCamera()),S.isScene===!0&&S.onBeforeRender(M,S,F,P),h=Ce.get(S,T.length),h.init(F),T.push(h),Q.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),mt.setFromProjectionMatrix(Q,Wn,F.reversedDepth),Z=this.localClippingEnabled,nt=ae.init(this.clippingPlanes,Z),m=q.get(S,E.length),m.init(),E.push(m),se.enabled===!0&&se.isPresenting===!0){const ie=M.xr.getDepthSensingMesh();ie!==null&&Na(ie,F,-1/0,M.sortObjects)}Na(S,F,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(oe,he),ze=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ze&&Ae.addToRenderList(m,S),this.info.render.frame++,nt===!0&&ae.beginShadows();const G=h.state.shadowsArray;Te.render(G,S,F),nt===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,z=m.transmissive;if(h.setupLights(),F.isArrayCamera){const ie=F.cameras;if(z.length>0)for(let fe=0,Me=ie.length;fe<Me;fe++){const _e=ie[fe];xc(V,z,S,_e)}ze&&Ae.render(S);for(let fe=0,Me=ie.length;fe<Me;fe++){const _e=ie[fe];_c(m,S,_e,_e.viewport)}}else z.length>0&&xc(V,z,S,F),ze&&Ae.render(S),_c(m,S,F);P!==null&&R===0&&(Xe.updateMultisampleRenderTarget(P),Xe.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(M,S,F),de.resetDefaultState(),v=-1,y=null,T.pop(),T.length>0?(h=T[T.length-1],nt===!0&&ae.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Na(S,F,G,V){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)h.pushLight(S),S.castShadow&&h.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||mt.intersectsSprite(S)){V&&ve.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Q);const fe=k.update(S),Me=S.material;Me.visible&&m.push(S,fe,Me,G,ve.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||mt.intersectsObject(S))){const fe=k.update(S),Me=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ve.copy(S.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),ve.copy(fe.boundingSphere.center)),ve.applyMatrix4(S.matrixWorld).applyMatrix4(Q)),Array.isArray(Me)){const _e=fe.groups;for(let De=0,Ne=_e.length;De<Ne;De++){const Pe=_e[De],$e=Me[Pe.materialIndex];$e&&$e.visible&&m.push(S,fe,$e,G,ve.z,Pe)}}else Me.visible&&m.push(S,fe,Me,G,ve.z,null)}}const ie=S.children;for(let fe=0,Me=ie.length;fe<Me;fe++)Na(ie[fe],F,G,V)}function _c(S,F,G,V){const z=S.opaque,ie=S.transmissive,fe=S.transparent;h.setupLightsView(G),nt===!0&&ae.setGlobalState(M.clippingPlanes,G),V&&Ee.viewport(L.copy(V)),z.length>0&&Ms(z,F,G),ie.length>0&&Ms(ie,F,G),fe.length>0&&Ms(fe,F,G),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function xc(S,F,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[V.id]===void 0&&(h.state.transmissionRenderTarget[V.id]=new Vi(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?_s:qn,minFilter:Hi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const ie=h.state.transmissionRenderTarget[V.id],fe=V.viewport||L;ie.setSize(fe.z*M.transmissionResolutionScale,fe.w*M.transmissionResolutionScale);const Me=M.getRenderTarget(),_e=M.getActiveCubeFace(),De=M.getActiveMipmapLevel();M.setRenderTarget(ie),M.getClearColor(X),K=M.getClearAlpha(),K<1&&M.setClearColor(16777215,.5),M.clear(),ze&&Ae.render(G);const Ne=M.toneMapping;M.toneMapping=Mi;const Pe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),h.setupLightsView(V),nt===!0&&ae.setGlobalState(M.clippingPlanes,V),Ms(S,G,V),Xe.updateMultisampleRenderTarget(ie),Xe.updateRenderTargetMipmap(ie),ke.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let gt=0,Ut=F.length;gt<Ut;gt++){const Et=F[gt],yt=Et.object,Le=Et.geometry,Pt=Et.material,at=Et.group;if(Pt.side===si&&yt.layers.test(V.layers)){const dn=Pt.side;Pt.side=cn,Pt.needsUpdate=!0,vc(yt,G,V,Le,Pt,at),Pt.side=dn,Pt.needsUpdate=!0,$e=!0}}$e===!0&&(Xe.updateMultisampleRenderTarget(ie),Xe.updateRenderTargetMipmap(ie))}M.setRenderTarget(Me,_e,De),M.setClearColor(X,K),Pe!==void 0&&(V.viewport=Pe),M.toneMapping=Ne}function Ms(S,F,G){const V=F.isScene===!0?F.overrideMaterial:null;for(let z=0,ie=S.length;z<ie;z++){const fe=S[z],Me=fe.object,_e=fe.geometry,De=fe.group;let Ne=fe.material;Ne.allowOverride===!0&&V!==null&&(Ne=V),Me.layers.test(G.layers)&&vc(Me,F,G,_e,Ne,De)}}function vc(S,F,G,V,z,ie){S.onBeforeRender(M,F,G,V,z,ie),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(M,F,G,V,S,ie),z.transparent===!0&&z.side===si&&z.forceSinglePass===!1?(z.side=cn,z.needsUpdate=!0,M.renderBufferDirect(G,F,V,z,S,ie),z.side=Ei,z.needsUpdate=!0,M.renderBufferDirect(G,F,V,z,S,ie),z.side=si):M.renderBufferDirect(G,F,V,z,S,ie),S.onAfterRender(M,F,G,V,z,ie)}function Ss(S,F,G){F.isScene!==!0&&(F=ye);const V=we.get(S),z=h.state.lights,ie=h.state.shadowsArray,fe=z.state.version,Me=j.getParameters(S,z.state,ie,F,G),_e=j.getProgramCacheKey(Me);let De=V.programs;V.environment=S.isMeshStandardMaterial?F.environment:null,V.fog=F.fog,V.envMap=(S.isMeshStandardMaterial?Ot:qt).get(S.envMap||V.environment),V.envMapRotation=V.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,De===void 0&&(S.addEventListener("dispose",J),De=new Map,V.programs=De);let Ne=De.get(_e);if(Ne!==void 0){if(V.currentProgram===Ne&&V.lightsStateVersion===fe)return Mc(S,Me),Ne}else Me.uniforms=j.getUniforms(S),S.onBeforeCompile(Me,M),Ne=j.acquireProgram(Me,_e),De.set(_e,Ne),V.uniforms=Me.uniforms;const Pe=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pe.clippingPlanes=ae.uniform),Mc(S,Me),V.needsLights=Bf(S),V.lightsStateVersion=fe,V.needsLights&&(Pe.ambientLightColor.value=z.state.ambient,Pe.lightProbe.value=z.state.probe,Pe.directionalLights.value=z.state.directional,Pe.directionalLightShadows.value=z.state.directionalShadow,Pe.spotLights.value=z.state.spot,Pe.spotLightShadows.value=z.state.spotShadow,Pe.rectAreaLights.value=z.state.rectArea,Pe.ltc_1.value=z.state.rectAreaLTC1,Pe.ltc_2.value=z.state.rectAreaLTC2,Pe.pointLights.value=z.state.point,Pe.pointLightShadows.value=z.state.pointShadow,Pe.hemisphereLights.value=z.state.hemi,Pe.directionalShadowMap.value=z.state.directionalShadowMap,Pe.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Pe.spotShadowMap.value=z.state.spotShadowMap,Pe.spotLightMatrix.value=z.state.spotLightMatrix,Pe.spotLightMap.value=z.state.spotLightMap,Pe.pointShadowMap.value=z.state.pointShadowMap,Pe.pointShadowMatrix.value=z.state.pointShadowMatrix),V.currentProgram=Ne,V.uniformsList=null,Ne}function yc(S){if(S.uniformsList===null){const F=S.currentProgram.getUniforms();S.uniformsList=sa.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function Mc(S,F){const G=we.get(S);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function Ff(S,F,G,V,z){F.isScene!==!0&&(F=ye),Xe.resetTextureUnits();const ie=F.fog,fe=V.isMeshStandardMaterial?F.environment:null,Me=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Cr,_e=(V.isMeshStandardMaterial?Ot:qt).get(V.envMap||fe),De=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ne=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Pe=!!G.morphAttributes.position,$e=!!G.morphAttributes.normal,gt=!!G.morphAttributes.color;let Ut=Mi;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ut=M.toneMapping);const Et=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,yt=Et!==void 0?Et.length:0,Le=we.get(V),Pt=h.state.lights;if(nt===!0&&(Z===!0||S!==y)){const en=S===y&&V.id===v;ae.setState(V,S,en)}let at=!1;V.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Pt.state.version||Le.outputColorSpace!==Me||z.isBatchedMesh&&Le.batching===!1||!z.isBatchedMesh&&Le.batching===!0||z.isBatchedMesh&&Le.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Le.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Le.instancing===!1||!z.isInstancedMesh&&Le.instancing===!0||z.isSkinnedMesh&&Le.skinning===!1||!z.isSkinnedMesh&&Le.skinning===!0||z.isInstancedMesh&&Le.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Le.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Le.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Le.instancingMorph===!1&&z.morphTexture!==null||Le.envMap!==_e||V.fog===!0&&Le.fog!==ie||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ae.numPlanes||Le.numIntersection!==ae.numIntersection)||Le.vertexAlphas!==De||Le.vertexTangents!==Ne||Le.morphTargets!==Pe||Le.morphNormals!==$e||Le.morphColors!==gt||Le.toneMapping!==Ut||Le.morphTargetsCount!==yt)&&(at=!0):(at=!0,Le.__version=V.version);let dn=Le.currentProgram;at===!0&&(dn=Ss(V,F,z));let ji=!1,fn=!1,zr=!1;const Lt=dn.getUniforms(),Mn=Le.uniforms;if(Ee.useProgram(dn.program)&&(ji=!0,fn=!0,zr=!0),V.id!==v&&(v=V.id,fn=!0),ji||y!==S){Ee.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Lt.setValue(D,"projectionMatrix",S.projectionMatrix),Lt.setValue(D,"viewMatrix",S.matrixWorldInverse);const on=Lt.map.cameraPosition;on!==void 0&&on.setValue(D,$.setFromMatrixPosition(S.matrixWorld)),Ue.logarithmicDepthBuffer&&Lt.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Lt.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,fn=!0,zr=!0)}if(z.isSkinnedMesh){Lt.setOptional(D,z,"bindMatrix"),Lt.setOptional(D,z,"bindMatrixInverse");const en=z.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Lt.setValue(D,"boneTexture",en.boneTexture,Xe))}z.isBatchedMesh&&(Lt.setOptional(D,z,"batchingTexture"),Lt.setValue(D,"batchingTexture",z._matricesTexture,Xe),Lt.setOptional(D,z,"batchingIdTexture"),Lt.setValue(D,"batchingIdTexture",z._indirectTexture,Xe),Lt.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&Lt.setValue(D,"batchingColorTexture",z._colorsTexture,Xe));const Sn=G.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&re.update(z,G,dn),(fn||Le.receiveShadow!==z.receiveShadow)&&(Le.receiveShadow=z.receiveShadow,Lt.setValue(D,"receiveShadow",z.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Mn.envMap.value=_e,Mn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&F.environment!==null&&(Mn.envMapIntensity.value=F.environmentIntensity),fn&&(Lt.setValue(D,"toneMappingExposure",M.toneMappingExposure),Le.needsLights&&Of(Mn,zr),ie&&V.fog===!0&&te.refreshFogUniforms(Mn,ie),te.refreshMaterialUniforms(Mn,V,B,W,h.state.transmissionRenderTarget[S.id]),sa.upload(D,yc(Le),Mn,Xe)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(sa.upload(D,yc(Le),Mn,Xe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Lt.setValue(D,"center",z.center),Lt.setValue(D,"modelViewMatrix",z.modelViewMatrix),Lt.setValue(D,"normalMatrix",z.normalMatrix),Lt.setValue(D,"modelMatrix",z.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const en=V.uniformsGroups;for(let on=0,Fa=en.length;on<Fa;on++){const Ri=en[on];Ve.update(Ri,dn),Ve.bind(Ri,dn)}}return dn}function Of(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Bf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,F,G){const V=we.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),we.get(S.texture).__webglTexture=F,we.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:G,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){const G=we.get(S);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};const zf=D.createFramebuffer();this.setRenderTarget=function(S,F=0,G=0){P=S,w=F,R=G;let V=!0,z=null,ie=!1,fe=!1;if(S){const _e=we.get(S);if(_e.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(D.FRAMEBUFFER,null),V=!1;else if(_e.__webglFramebuffer===void 0)Xe.setupRenderTarget(S);else if(_e.__hasExternalTextures)Xe.rebindTextures(S,we.get(S.texture).__webglTexture,we.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Pe=S.depthTexture;if(_e.__boundDepthTexture!==Pe){if(Pe!==null&&we.has(Pe)&&(S.width!==Pe.image.width||S.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(S)}}const De=S.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(fe=!0);const Ne=we.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ne[F])?z=Ne[F][G]:z=Ne[F],ie=!0):S.samples>0&&Xe.useMultisampledRTT(S)===!1?z=we.get(S).__webglMultisampledFramebuffer:Array.isArray(Ne)?z=Ne[G]:z=Ne,L.copy(S.viewport),O.copy(S.scissor),H=S.scissorTest}else L.copy(be).multiplyScalar(B).floor(),O.copy(Ge).multiplyScalar(B).floor(),H=Ze;if(G!==0&&(z=zf),Ee.bindFramebuffer(D.FRAMEBUFFER,z)&&V&&Ee.drawBuffers(S,z),Ee.viewport(L),Ee.scissor(O),Ee.setScissorTest(H),ie){const _e=we.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,_e.__webglTexture,G)}else if(fe){const _e=F;for(let De=0;De<S.textures.length;De++){const Ne=we.get(S.textures[De]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+De,Ne.__webglTexture,G,_e)}}else if(S!==null&&G!==0){const _e=we.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_e.__webglTexture,G)}v=-1},this.readRenderTargetPixels=function(S,F,G,V,z,ie,fe,Me=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=we.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&fe!==void 0&&(_e=_e[fe]),_e){Ee.bindFramebuffer(D.FRAMEBUFFER,_e);try{const De=S.textures[Me],Ne=De.format,Pe=De.type;if(!Ue.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-V&&G>=0&&G<=S.height-z&&(S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Me),D.readPixels(F,G,V,z,Re.convert(Ne),Re.convert(Pe),ie))}finally{const De=P!==null?we.get(P).__webglFramebuffer:null;Ee.bindFramebuffer(D.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(S,F,G,V,z,ie,fe,Me=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=we.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&fe!==void 0&&(_e=_e[fe]),_e)if(F>=0&&F<=S.width-V&&G>=0&&G<=S.height-z){Ee.bindFramebuffer(D.FRAMEBUFFER,_e);const De=S.textures[Me],Ne=De.format,Pe=De.type;if(!Ue.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $e=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,$e),D.bufferData(D.PIXEL_PACK_BUFFER,ie.byteLength,D.STREAM_READ),S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Me),D.readPixels(F,G,V,z,Re.convert(Ne),Re.convert(Pe),0);const gt=P!==null?we.get(P).__webglFramebuffer:null;Ee.bindFramebuffer(D.FRAMEBUFFER,gt);const Ut=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await qh(D,Ut,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,$e),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ie),D.deleteBuffer($e),D.deleteSync(Ut),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,G=0){const V=Math.pow(2,-G),z=Math.floor(S.image.width*V),ie=Math.floor(S.image.height*V),fe=F!==null?F.x:0,Me=F!==null?F.y:0;Xe.setTexture2D(S,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,fe,Me,z,ie),Ee.unbindTexture()};const kf=D.createFramebuffer(),Hf=D.createFramebuffer();this.copyTextureToTexture=function(S,F,G=null,V=null,z=0,ie=null){ie===null&&(z!==0?(ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=z,z=0):ie=0);let fe,Me,_e,De,Ne,Pe,$e,gt,Ut;const Et=S.isCompressedTexture?S.mipmaps[ie]:S.image;if(G!==null)fe=G.max.x-G.min.x,Me=G.max.y-G.min.y,_e=G.isBox3?G.max.z-G.min.z:1,De=G.min.x,Ne=G.min.y,Pe=G.isBox3?G.min.z:0;else{const Sn=Math.pow(2,-z);fe=Math.floor(Et.width*Sn),Me=Math.floor(Et.height*Sn),S.isDataArrayTexture?_e=Et.depth:S.isData3DTexture?_e=Math.floor(Et.depth*Sn):_e=1,De=0,Ne=0,Pe=0}V!==null?($e=V.x,gt=V.y,Ut=V.z):($e=0,gt=0,Ut=0);const yt=Re.convert(F.format),Le=Re.convert(F.type);let Pt;F.isData3DTexture?(Xe.setTexture3D(F,0),Pt=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Xe.setTexture2DArray(F,0),Pt=D.TEXTURE_2D_ARRAY):(Xe.setTexture2D(F,0),Pt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);const at=D.getParameter(D.UNPACK_ROW_LENGTH),dn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ji=D.getParameter(D.UNPACK_SKIP_PIXELS),fn=D.getParameter(D.UNPACK_SKIP_ROWS),zr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Et.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Et.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,De),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ne),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Pe);const Lt=S.isDataArrayTexture||S.isData3DTexture,Mn=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){const Sn=we.get(S),en=we.get(F),on=we.get(Sn.__renderTarget),Fa=we.get(en.__renderTarget);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,on.__webglFramebuffer),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,Fa.__webglFramebuffer);for(let Ri=0;Ri<_e;Ri++)Lt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,we.get(S).__webglTexture,z,Pe+Ri),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,we.get(F).__webglTexture,ie,Ut+Ri)),D.blitFramebuffer(De,Ne,fe,Me,$e,gt,fe,Me,D.DEPTH_BUFFER_BIT,D.NEAREST);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||we.has(S)){const Sn=we.get(S),en=we.get(F);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,kf),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,Hf);for(let on=0;on<_e;on++)Lt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Sn.__webglTexture,z,Pe+on):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Sn.__webglTexture,z),Mn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,en.__webglTexture,ie,Ut+on):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,en.__webglTexture,ie),z!==0?D.blitFramebuffer(De,Ne,fe,Me,$e,gt,fe,Me,D.COLOR_BUFFER_BIT,D.NEAREST):Mn?D.copyTexSubImage3D(Pt,ie,$e,gt,Ut+on,De,Ne,fe,Me):D.copyTexSubImage2D(Pt,ie,$e,gt,De,Ne,fe,Me);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Mn?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(Pt,ie,$e,gt,Ut,fe,Me,_e,yt,Le,Et.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Pt,ie,$e,gt,Ut,fe,Me,_e,yt,Et.data):D.texSubImage3D(Pt,ie,$e,gt,Ut,fe,Me,_e,yt,Le,Et):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ie,$e,gt,fe,Me,yt,Le,Et.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ie,$e,gt,Et.width,Et.height,yt,Et.data):D.texSubImage2D(D.TEXTURE_2D,ie,$e,gt,fe,Me,yt,Le,Et);D.pixelStorei(D.UNPACK_ROW_LENGTH,at),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,dn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ji),D.pixelStorei(D.UNPACK_SKIP_ROWS,fn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zr),ie===0&&F.generateMipmaps&&D.generateMipmap(Pt),Ee.unbindTexture()},this.initRenderTarget=function(S){we.get(S).__webglFramebuffer===void 0&&Xe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Xe.setTextureCube(S,0):S.isData3DTexture?Xe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Xe.setTexture2DArray(S,0):Xe.setTexture2D(S,0),Ee.unbindTexture()},this.resetState=function(){w=0,R=0,P=null,Ee.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}function sn(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,c=new Qt;let l=0;for(let f=0;f<n.length;++f){const u=n[f];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,f),l+=p}}if(t){let f=0;const u=[];for(let d=0;d<n.length;++d){const p=n[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+f);f+=n[d].attributes.position.count}c.setIndex(u)}for(const f in s){const u=Pu(s[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(const f in a){const u=a[f][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<u;++d){const p=[];for(let _=0;_<a[f].length;++_)p.push(a[f][_][d]);const g=Pu(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(g)}}return c}function Pu(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){const f=n[l];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}const a=new e(s),o=new xn(a,t,i);let c=0;for(let l=0;l<n.length;++l){const f=n[l];if(f.isInterleavedBufferAttribute){const u=c/t;for(let d=0,p=f.count;d<p;d++)for(let g=0;g<t;g++){const _=f.getComponent(d,g);o.setComponent(d+u,g,_)}}else a.set(f.array,c);c+=f.count*t}return r!==void 0&&(o.gpuType=r),o}const Pd=[{id:"knife",name:"Cuchillo Táctico",slot:"melee",price:0,dmg:30,rpm:190,range:2.2,twoHanded:!1},{id:"fists",name:"Puños / Muñequeras",slot:"melee",price:0,dmg:12,rpm:150,range:2.6,twoHanded:!0},{id:"bat",name:"Bate de Béisbol",slot:"melee",price:140,dmg:26,rpm:90,range:3.2,twoHanded:!0},{id:"pipe",name:"Tubería de Acero",slot:"melee",price:260,dmg:22,rpm:110,range:3,twoHanded:!1},{id:"chair",name:"Silla Metálica",slot:"melee",price:450,dmg:34,rpm:60,range:3,twoHanded:!0},{id:"extinguisher",name:"Extintor",slot:"melee",price:750,dmg:28,rpm:80,range:3,twoHanded:!1},{id:"hammer",name:"Martillo de Campeón",slot:"melee",price:15e3,dmg:60,rpm:45,range:3.4,twoHanded:!0},{id:"pistol",name:"Pistola",slot:"gun1",price:0,dmg:16,rpm:300,mag:12,reserve:120,spread:.014,range:55,auto:!1,twoHanded:!1},{id:"revolver",name:"Revólver Pesado",slot:"gun1",price:650,dmg:38,rpm:110,mag:6,reserve:120,spread:.008,range:65,auto:!1,twoHanded:!1},{id:"duals",name:"Pistolas Duales",slot:"gun1",price:1400,dmg:14,rpm:420,mag:24,reserve:120,spread:.03,range:45,auto:!1,twoHanded:!0},{id:"ak27",name:"AK-27",slot:"gun2",price:0,dmg:22,rpm:600,mag:30,reserve:120,spread:.02,range:90,auto:!0,twoHanded:!0},{id:"shotgun",name:"Escopeta de Corredera",slot:"gun2",price:2500,dmg:14,pellets:7,rpm:70,mag:6,reserve:120,spread:.07,range:30,auto:!1,twoHanded:!0},{id:"sniper",name:"Rifle Francotirador",slot:"gun2",price:6e3,dmg:95,rpm:40,mag:5,reserve:120,spread:.001,range:220,auto:!1,twoHanded:!0,scope:!0},{id:"mg",name:"Ametralladora Pesada",slot:"gun2",price:1e5,killsReq:2e3,dmg:18,rpm:900,mag:100,reserve:200,spread:.035,range:100,auto:!0,twoHanded:!0}],Aa=Object.fromEntries(Pd.map(n=>[n.id,n])),xo={};function Yn(n,e,t={}){return xo[n]||(xo[n]=new Fe({color:e,roughness:t.rough??.5,metalness:t.metal??.4,emissive:t.emissive??0,emissiveIntensity:t.emissiveIntensity??1})),xo[n]}const Ft=()=>Yn("steel",3817286,{rough:.35,metal:.85}),Qe=()=>Yn("dark",2303531,{rough:.45,metal:.7}),On=()=>Yn("wood",8015656,{rough:.65,metal:.05}),ci=()=>Yn("poly",3027768,{rough:.7,metal:.15}),Kn=()=>Yn("gold",13214247,{rough:.3,metal:.9}),Lr=()=>Yn("glow",6750054,{emissive:2271778,emissiveIntensity:2,rough:.4}),Ld=()=>Yn("redglow",16733508,{emissive:11149841,emissiveIntensity:1.6});function ge(n,e,t,i,r=0,s=0,a=0,o=null){const c=new ue(new tt(n,e,t),i);return c.position.set(r,s,a),o&&c.rotation.set(o[0]||0,o[1]||0,o[2]||0),c}function lt(n,e,t,i,r=0,s=0,a=0,o=12,c=null){const l=new ue(new Kt(n,e,t,o),i);return l.position.set(r,s,a),c&&l.rotation.set(c[0]||0,c[1]||0,c[2]||0),l}function yn(n,e,t){const i=new Ct;if(i.name="rightGrip",i.position.copy(e),n.add(i),n.userData.rightGrip=i,t){const r=new Ct;r.name="leftGrip",r.position.copy(t),n.add(r),n.userData.leftGrip=r}}function qi(n,e){const t=new Ct;t.name="muzzle",t.position.copy(e),n.add(t),n.userData.muzzle=t}function pl(){const n=new ut,e=ge(.07,.075,.34,Ft(),0,.05,-.06);e.name="slide",n.add(e);for(let r=0;r<4;r++)n.add(ge(.074,.008,.02,Qe(),0,.05,-.16+r*.06));n.add(lt(.018,.018,.36,Qe(),0,.05,-.06,10,[Math.PI/2,0,0])),n.add(ge(.02,.025,.03,Qe(),0,.095,-.2)),n.add(ge(.02,.025,.03,Qe(),0,.095,.06)),n.add(ge(.008,.012,.008,Lr(),0,.112,-.2)),n.add(ge(.012,.012,.012,Lr(),0,.106,.06));const t=ge(.065,.17,.09,ci(),0,-.07,.08,[.25,0,0]);n.add(t),n.add(ge(.07,.05,.095,On(),0,-.12,.1,[.25,0,0])),n.add(ge(.06,.02,.1,Qe(),0,-.015,.03)),n.add(ge(.018,.05,.02,Qe(),0,-.03,.01)),n.add(ge(.03,.02,.05,Ft(),0,-.005,.02,[0,0,.6]));const i=ge(.05,.12,.07,Qe(),0,-.1,.09);return i.name="mag",n.add(i),yn(n,new b(0,-.06,.08),null),qi(n,new b(0,.05,-.25)),n.userData.slide=e,n.userData.mag=i,n}function vx(){const n=new ut;n.add(ge(.06,.07,.26,Ft(),0,.06,-.1)),n.add(lt(.016,.016,.3,Qe(),0,.06,-.12,10,[Math.PI/2,0,0]));const e=lt(.05,.05,.11,Ft(),0,.05,.06,8);e.rotation.x=Math.PI/2,e.name="cyl",n.add(e);for(let t=0;t<6;t++){const i=t/6*Math.PI*2;n.add(lt(.012,.012,.115,Qe(),Math.cos(i)*.028,.05+Math.sin(i)*.028,.06,6,[Math.PI/2,0,0]))}return n.add(ge(.018,.024,.03,Qe(),0,.1,-.2)),n.add(ge(.008,.012,.01,Lr(),0,.116,-.2)),n.add(ge(.06,.16,.08,On(),0,-.06,.1,[.35,0,0])),n.add(ge(.065,.045,.085,Kn(),0,-.1,.12,[.35,0,0])),n.add(ge(.016,.045,.016,Ft(),0,-.01,.02,[0,0,.3])),yn(n,new b(0,-.05,.1),null),qi(n,new b(0,.06,-.28)),n.userData.cyl=e,n}function yx(){const n=new ut,e=pl();e.position.set(0,0,-.02),n.add(e);const t=pl();return t.scale.x=-1,t.position.set(-.28,-.02,-.02),n.add(t),n.userData.primary=e,n.userData.secondary=t,n.userData.slide=e.userData.slide,n.userData.mag=e.userData.mag,yn(n,new b(0,-.06,.06),new b(-.28,-.08,.06)),qi(n,new b(0,.05,-.27)),n}function Mx(){const n=new ut,e=ge(.08,.09,.5,Ft(),0,.02,-.05);n.add(e),n.add(lt(.02,.02,.5,Qe(),0,.05,-.5,10,[Math.PI/2,0,0])),n.add(lt(.032,.032,.1,Qe(),0,.05,-.68,10,[Math.PI/2,0,0])),n.add(ge(.07,.07,.22,On(),0,.045,-.42));for(let r=0;r<3;r++)n.add(ge(.075,.012,.015,Qe(),0,.045,-.48+r*.055));const t=ge(.05,.05,.2,Qe(),0,.085,-.1);t.name="slide",n.add(t),n.add(ge(.05,.06,.06,Kn(),0,.085,-.22)),n.add(ge(.02,.04,.02,Qe(),0,.1,-.7)),n.add(ge(.014,.02,.014,Lr(),0,.125,-.7)),n.add(ge(.09,.16,.1,ci(),0,-.09,.12,[.3,0,0])),n.add(ge(.1,.06,.12,On(),0,-.05,.04));const i=ge(.055,.2,.09,ci(),0,-.13,-.08,[.35,0,0]);return i.name="mag",n.add(i),n.add(ge(.07,.14,.22,On(),0,-.01,.32,[-.12,0,0])),n.add(ge(.02,.05,.02,Qe(),0,-.03,.02)),yn(n,new b(0,-.09,.14),new b(0,-.02,-.42)),qi(n,new b(0,.05,-.74)),n.userData.slide=t,n.userData.mag=i,n}function Sx(){const n=new ut;n.add(ge(.075,.09,.45,Ft(),0,.02,-.02)),n.add(lt(.026,.026,.62,Qe(),0,.06,-.42,10,[Math.PI/2,0,0])),n.add(lt(.02,.02,.5,Qe(),0,.02,-.38,10,[Math.PI/2,0,0]));const e=ge(.08,.07,.16,On(),0,.02,-.38);n.add(e),n.add(ge(.09,.15,.11,On(),0,-.05,.14,[.32,0,0])),n.add(ge(.08,.12,.24,On(),0,0,.34,[-.1,0,0])),n.add(ge(.016,.022,.016,Lr(),0,.08,-.7));const t=ge(.035,.035,.06,Kn(),.05,.02,.16);return t.name="bolt",n.add(t),n.add(ge(.02,.05,.02,Qe(),0,-.03,.05)),yn(n,new b(0,-.06,.16),new b(0,0,-.38)),qi(n,new b(0,.06,-.74)),n.userData.pump=e,n.userData.bolt=t,n}function Ex(){const n=new ut;n.add(ge(.07,.085,.55,Ft(),0,.02,-.05)),n.add(lt(.018,.018,.7,Qe(),0,.05,-.6,10,[Math.PI/2,0,0])),n.add(lt(.03,.03,.08,Qe(),0,.05,-.9,10,[Math.PI/2,0,0]));const e=lt(.045,.045,.34,Qe(),0,.13,-.12,14,[Math.PI/2,0,0]);n.add(e),n.add(lt(.052,.052,.05,Qe(),0,.13,-.28,14,[Math.PI/2,0,0])),n.add(lt(.008,.008,.01,Lr(),0,.13,-.3,8,[Math.PI/2,0,0])),n.add(ge(.02,.05,.02,Qe(),0,.08,.02)),n.add(ge(.02,.05,.02,Qe(),0,.08,-.26));const t=lt(.014,.014,.09,Kn(),.06,.04,.1,8,[0,0,Math.PI/2]);t.name="bolt",n.add(t),n.add(ge(.085,.16,.1,ci(),0,-.09,.14,[.28,0,0]));const i=ge(.05,.12,.1,Qe(),0,-.09,-.06);return i.name="mag",n.add(i),n.add(ge(.08,.13,.26,ci(),0,-.01,.36,[-.08,0,0])),n.add(ge(.1,.02,.3,ci(),0,-.03,.42)),n.add(ge(.02,.05,.02,Qe(),0,-.03,.03)),yn(n,new b(0,-.09,.16),new b(0,-.02,-.4)),qi(n,new b(0,.05,-.95)),n.userData.bolt=t,n.userData.mag=i,n}function wx(){const n=new ut;n.add(ge(.14,.16,.5,Qe(),0,0,-.05));const e=new ut;e.name="barrels",e.position.set(0,.02,-.4);for(let t=0;t<6;t++){const i=t/6*Math.PI*2,r=lt(.022,.022,.6,Ft(),Math.cos(i)*.045,Math.sin(i)*.045,-.3,8,[Math.PI/2,0,0]);e.add(r)}return n.add(e),n.add(lt(.09,.09,.1,Ft(),0,.02,-.36,12,[Math.PI/2,0,0])),n.add(ge(.06,.08,.2,Qe(),0,.14,-.3)),n.add(ge(.05,.14,.08,ci(),0,.2,-.2)),n.add(ge(.12,.18,.12,ci(),0,-.12,.12,[.3,0,0])),n.add(ge(.14,.2,.18,Kn(),0,-.06,-.05,[.25,0,0])),n.add(ge(.05,.16,.06,Qe(),0,-.02,.06)),n.add(ge(.1,.14,.2,ci(),0,-.02,.3,[-.1,0,0])),yn(n,new b(0,-.1,.14),new b(0,.17,-.3)),qi(n,new b(0,.02,-.72)),n.userData.barrels=e,n}function bx(){const n=new ut;n.add(lt(.035,.045,.3,Qe(),0,-.15,0,10)),n.add(lt(.045,.065,.5,On(),0,.25,0,12));const e=new ue(new vn(.065,12,10),On());return e.position.set(0,.5,0),n.add(e),n.add(lt(.037,.037,.04,Kn(),0,.02,0,10)),yn(n,new b(0,-.12,0),new b(0,-.24,0)),n}function Tx(){const n=new ut;n.add(lt(.028,.028,.85,Ft(),0,.1,0,10)),n.add(lt(.036,.036,.08,Ft(),0,.5,0,10)),n.add(lt(.036,.036,.08,Ft(),0,-.28,0,10));for(let e=0;e<3;e++)n.add(lt(.03,.03,.03,Qe(),0,-.05+e*.09,0,10));return yn(n,new b(0,-.2,0),null),n}function Ax(){const n=new ut,e=Yn("chairseat",4878245,{rough:.5,metal:.5});n.add(ge(.5,.04,.45,e,0,0,0)),n.add(ge(.5,.55,.04,e,0,.3,-.22));for(const[t,i]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.add(ge(.04,.45,.04,Ft(),t*.22,-.25,i*.18));return n.add(ge(.52,.05,.05,Ft(),0,.02,-.2)),n.add(ge(.52,.05,.05,Ft(),0,.02,.2)),yn(n,new b(.24,.02,.16),new b(-.24,.02,.16)),n}function Rx(){const n=new ut,e=lt(.09,.09,.45,Yn("ext",12729134,{rough:.4,metal:.5}),0,.08,0,14);n.add(e);const t=new ue(new vn(.09,14,8,0,Math.PI*2,0,Math.PI/2),Yn("ext",12729134,{rough:.4,metal:.5}));t.position.set(0,.3,0),n.add(t),n.add(lt(.025,.025,.08,Ft(),0,.38,0,10)),n.add(ge(.1,.03,.04,Ft(),.05,.42,0)),n.add(ge(.03,.08,.03,Qe(),.09,.38,0));const i=lt(.012,.012,.3,Qe(),-.08,.28,0,8,[0,0,.5]);return n.add(i),n.add(ge(.06,.05,.02,Ld(),0,.12,.09)),yn(n,new b(0,-.12,0),null),n}function Cx(){const n=new ut;return n.add(lt(.03,.035,.55,On(),0,.05,0,10)),n.add(ge(.3,.13,.13,Ft(),0,.38,0)),n.add(ge(.1,.15,.15,Qe(),.17,.38,0)),n.add(lt(.045,.045,.02,Kn(),-.16,.38,0,12,[0,0,Math.PI/2])),n.add(lt(.032,.032,.06,Kn(),0,-.22,0,10)),yn(n,new b(0,-.05,0),new b(0,-.2,0)),n}function Px(){const n=new ut;n.add(lt(.022,.026,.16,Qe(),0,-.1,0,10));for(let r=0;r<3;r++)n.add(lt(.024,.024,.008,Kn(),0,-.04-r*.045,0,10));n.add(ge(.085,.022,.05,Ft(),0,.02,0));const e=ge(.016,.3,.045,Ft(),0,.18,0);n.add(e);const t=ge(.01,.28,.012,Kn(),0,.17,-.026);n.add(t);const i=new ue(new Wl(.023,.08,4),Ft());return i.position.set(0,.37,0),n.add(i),n.add(ge(.004,.26,.008,Ld(),0,.18,.026)),yn(n,new b(0,-.1,0),null),n}const Lx={knife:Px,pistol:pl,revolver:vx,duals:yx,ak27:Mx,shotgun:Sx,sniper:Ex,mg:wx,bat:bx,pipe:Tx,chair:Ax,extinguisher:Rx,hammer:Cx};function Dx(n){const e=Lx[n],t=e?e():new ut;return t.traverse(i=>{i.frustumCulled=!1}),t}const Dd=[{id:"grenade",name:"🧨 Granada",slot:"explosive",price:180,desc:"Explota a los 2.5s con daño en área.",stack:3},{id:"dynamite",name:"💣 Dinamita",slot:"explosive",price:250,desc:"Se planta en el suelo y explota a los 3s.",stack:3},{id:"molotov",name:"🔥 Molotov",slot:"explosive",price:300,desc:"Zona de fuego durante 5s.",stack:2},{id:"c4",name:"📡 C4",slot:"explosive",price:450,desc:"Se pega y detonas con [B] o [4].",stack:2},{id:"bandage",name:"🩹 Vendas",slot:"heal",price:80,desc:"+25% de HP al usar.",stack:4},{id:"medkit",name:"🏥 Botiquín",slot:"heal",price:200,desc:"+60% de HP al usar.",stack:2}],fs=Object.fromEntries(Dd.map(n=>[n.id,n])),Nt=(n,e={})=>new Fe({color:n,roughness:e.rough??.6,metalness:e.metal??.2,emissive:e.emissive??0,emissiveIntensity:e.emissiveIntensity??1});function ni(n,e,t,i,r=0,s=0,a=0){const o=new ue(new tt(n,e,t),i);return o.position.set(r,s,a),o.castShadow=!1,o}function wn(n,e,t,i,r=0,s=0,a=0,o=12){const c=new ue(new Kt(n,e,t,o),i);return c.position.set(r,s,a),c}function Ql(n){const e=new ut,t=new Ct;if(t.name="grip",n==="grenade"){const i=new ue(new vn(.09,14,12),Nt(4152634,{rough:.5}));i.scale.y=1.25,e.add(i),e.add(wn(.028,.028,.05,Nt(9080728,{metal:.8}),0,.13,0)),e.add(wn(.014,.014,.07,Nt(12172999,{metal:.9}),.035,.15,0)),e.add(new ue(new Yl(.03,.008,8,14),Nt(12172999,{metal:.9})).translateX(.05).translateY(.17))}else if(n==="dynamite"){const i=Nt(10234659,{rough:.55});for(let s=0;s<3;s++)e.add(wn(.035,.035,.3,i,(s-1)*.075,0,0));e.add(ni(.24,.06,.09,Nt(8022610),0,-.02,0));const r=wn(.006,.006,.12,Nt(14274472),0,.2,0);r.rotation.z=.3,e.add(r)}else if(n==="molotov"){const i=new Fe({color:8367722,transparent:!0,opacity:.75,roughness:.2});e.add(wn(.06,.075,.26,i,0,0,0)),e.add(wn(.035,.035,.08,Nt(9067051),0,.17,0));const r=wn(.014,.014,.12,Nt(15262415),.02,.26,0);r.rotation.z=.4,e.add(r);const s=wn(.05,.065,.14,Nt(13073198,{emissive:5579264}),0,-.04,0);e.add(s)}else if(n==="c4"){e.add(ni(.22,.1,.12,Nt(9407094,{rough:.8}))),e.add(ni(.1,.05,.02,Nt(2237996,{rough:.4}),0,.02,.065)),e.add(ni(.02,.03,.02,Nt(16729156,{emissive:8917265}),.035,.02,.08)),e.add(ni(.02,.03,.02,Nt(4521796,{emissive:1131537}),-.035,.02,.08));const i=wn(.005,.005,.2,Nt(14505301),.12,-.02,0);i.rotation.z=Math.PI/2,e.add(i)}else n==="medkit"?(e.add(ni(.26,.18,.14,Nt(15263976,{rough:.45}))),e.add(ni(.14,.04,.02,Nt(13644844),0,.03,.075)),e.add(ni(.04,.12,.02,Nt(13644844),0,.03,.075)),e.add(ni(.28,.03,.16,Nt(13224393),0,.105,0))):(e.add(wn(.05,.05,.18,Nt(15787730,{rough:.85}))),e.add(wn(.052,.052,.03,Nt(14207920),0,.075,0)),e.add(wn(.052,.052,.03,Nt(14207920),0,-.045,0)));return e.add(t),e.userData.grip=t,e}const Ix=[{id:"common",name:"Común",color:"#9ca3af",mult:1},{id:"rare",name:"Raro",color:"#60a5fa",mult:1.25},{id:"epic",name:"Épico",color:"#c084fc",mult:1.5},{id:"legendary",name:"Legendario",color:"#fbbf24",mult:2}];Object.fromEntries(Ix.map(n=>[n.id,n]));const Ux=3e3,Nx=[{id:"fury",name:"Furia",icon:"🔥",rarity:"rare",price:300,desc:"+40% de daño durante unos segundos."},{id:"speed",name:"Adrenalina",icon:"💨",rarity:"common",price:200,desc:"+50% de velocidad de movimiento."},{id:"armor",name:"Piel de Acero",icon:"🛡️",rarity:"epic",price:650,desc:"-50% de daño recibido."},{id:"regen",name:"Segundo Aire",icon:"❤️",rarity:"rare",price:400,desc:"Regenera 15 HP/s mientras dura."},{id:"leap",name:"Salto del Campeón",icon:"🦵",rarity:"common",price:250,desc:"Súper salto inmediato."},{id:"ghost",name:"Espectro",icon:"👻",rarity:"legendary",price:1200,desc:"Los bots te pierden de vista."},{id:"magnet",name:"Imán de Monedas",icon:"🧲",rarity:"common",price:180,desc:"Doble dinero por eliminación."},{id:"quake",name:"Sismo",icon:"🌋",rarity:"epic",price:700,desc:"Onda de choque que empuja y daña alrededor."}],Fx=Object.fromEntries(Nx.map(n=>[n.id,n]));function Ox(n=1){return Ux+(Math.max(1,n)-1)*750}let _i=null,Nn=null,is=null,xr=!1,ha=.8,ml=.5,vr=null;function Dr(){if(typeof window>"u")return null;if(!_i){const n=window.AudioContext||window.webkitAudioContext;if(!n)return null;_i=new n,Nn=_i.createGain(),Nn.gain.value=xr?0:ha,Nn.connect(_i.destination),is=_i.createGain(),is.gain.value=ml,is.connect(Nn)}return _i.state==="suspended"&&_i.resume().catch(()=>{}),_i}function Id(n,e,t,i,r){const s=n.gain;s.setValueAtTime(1e-4,e),s.linearRampToValueAtTime(t,e+i),s.exponentialRampToValueAtTime(1e-4,e+i+r)}function St({freq:n=440,freqEnd:e=null,type:t="square",peak:i=.2,attack:r=.005,decay:s=.15,delay:a=0,dest:o=null}){const c=Dr();if(!c)return;const l=c.currentTime+a,f=c.createOscillator(),u=c.createGain();f.type=t,f.frequency.setValueAtTime(n,l),e!=null&&f.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+r+s),Id(u,l,i,r,s),f.connect(u).connect(o||Nn),f.start(l),f.stop(l+r+s+.05)}function rn({peak:n=.25,attack:e=.002,decay:t=.12,delay:i=0,filterFreq:r=1800,type:s="lowpass",q:a=.8,dest:o=null}){const c=Dr();if(!c)return;const l=c.currentTime+i,f=e+t+.05,u=c.createBuffer(1,Math.ceil(c.sampleRate*f),c.sampleRate),d=u.getChannelData(0);for(let m=0;m<d.length;m++)d[m]=Math.random()*2-1;const p=c.createBufferSource();p.buffer=u;const g=c.createBiquadFilter();g.type=s,g.frequency.value=r,g.Q.value=a;const _=c.createGain();Id(_,l,n,e,t),p.connect(g).connect(_).connect(o||Nn),p.start(l)}function Bx(n){ha=Math.max(0,Math.min(1,Number(n)||0)),Nn&&(Nn.gain.value=xr?0:ha)}function zx(n){ml=Math.max(0,Math.min(1,Number(n)||0)),is&&(is.gain.value=ml)}function kx(){return xr=!xr,Nn&&(Nn.gain.value=xr?0:ha),xr}function Hx(){Dr()}function Ud(n="pistol"){switch(n){case"ak27":rn({peak:.3,decay:.09,filterFreq:2200}),St({freq:160,freqEnd:70,type:"sawtooth",peak:.22,decay:.09});break;case"shotgun":rn({peak:.4,decay:.22,filterFreq:1200}),St({freq:110,freqEnd:45,type:"sawtooth",peak:.3,decay:.2});break;case"sniper":rn({peak:.42,decay:.3,filterFreq:3200,type:"highpass"}),St({freq:220,freqEnd:50,type:"sawtooth",peak:.3,decay:.28});break;case"mg":rn({peak:.26,decay:.06,filterFreq:2600}),St({freq:180,freqEnd:80,type:"square",peak:.18,decay:.06});break;case"revolver":rn({peak:.34,decay:.16,filterFreq:1800}),St({freq:140,freqEnd:60,type:"sawtooth",peak:.24,decay:.15});break;default:rn({peak:.28,decay:.1,filterFreq:2400}),St({freq:190,freqEnd:80,type:"square",peak:.2,decay:.09})}}function Gx(){Nd("mag"),St({freq:320,type:"square",peak:.12,decay:.06,delay:.12}),Vx()}function Nd(n="mag"){n==="bolt"?(rn({peak:.16,decay:.07,filterFreq:3e3,type:"highpass"}),St({freq:520,type:"square",peak:.1,decay:.05})):(rn({peak:.14,decay:.06,filterFreq:2400,type:"highpass"}),St({freq:420,type:"square",peak:.09,decay:.05}))}function Vx(){rn({peak:.2,decay:.08,filterFreq:2800,type:"highpass"}),St({freq:300,freqEnd:140,type:"square",peak:.14,decay:.08})}function gl(n=!1){rn({peak:.2,decay:.08,filterFreq:1400}),n&&St({freq:240,freqEnd:90,type:"sawtooth",peak:.24,decay:.12})}function Wx(){St({freq:220,freqEnd:90,type:"sawtooth",peak:.22,decay:.2}),rn({peak:.14,decay:.15,filterFreq:900})}function Xx(){St({freq:880,type:"square",peak:.1,decay:.06}),St({freq:1320,type:"square",peak:.08,decay:.08,delay:.05})}function ec(){rn({peak:.5,decay:.5,filterFreq:700}),St({freq:90,freqEnd:30,type:"sawtooth",peak:.4,decay:.5})}function Ra(){St({freq:1180,type:"sine",peak:.24,decay:.9}),St({freq:1570,type:"sine",peak:.16,decay:1.1,delay:.02})}function Fd(){St({freq:660,type:"square",peak:.14,decay:.08}),St({freq:990,type:"square",peak:.14,decay:.12,delay:.08})}function _l(){St({freq:200,type:"sawtooth",peak:.16,decay:.18}),St({freq:150,type:"sawtooth",peak:.16,decay:.22,delay:.1})}function qx(){rn({peak:.16,decay:.3,filterFreq:800})}function Yx(){rn({peak:.18,decay:.16,filterFreq:1600,type:"highpass"})}function Kx(n=!1){St({freq:n?1050:740,type:"square",peak:.12,decay:n?.2:.09})}function jx(){rn({peak:.3,attack:.01,decay:.5,filterFreq:1e3})}function Zx(){St({freq:60,type:"sine",peak:.3,decay:.18}),St({freq:55,type:"sine",peak:.26,decay:.16,delay:.24})}function Od(){St({freq:520,type:"square",peak:.14,decay:.1}),St({freq:780,type:"square",peak:.14,decay:.16,delay:.1})}function $x(){const n=Dr();if(!n||vr)return;const e=n.createBuffer(1,n.sampleRate*2,n.sampleRate),t=e.getChannelData(0);for(let a=0;a<t.length;a++)t[a]=Math.random()*2-1;const i=n.createBufferSource();i.buffer=e,i.loop=!0;const r=n.createBiquadFilter();r.type="bandpass",r.frequency.value=600;const s=n.createGain();s.gain.value=.12,i.connect(r).connect(s).connect(Nn),i.start(),vr={src:i,g:s}}function Jx(){if(vr){try{vr.g.gain.setTargetAtTime(1e-4,Dr().currentTime,.2),vr.src.stop(Dr().currentTime+.6)}catch{}vr=null}}const Qx=1/40;function yr(n,e={}){return new Fe({color:n,roughness:e.rough??.6,metalness:e.metal??.1,emissive:e.emissive??0,emissiveIntensity:e.emissiveIntensity??1})}function Lu(n,e=1){const t=new ut,i=yr(n.skin,{rough:.55}),r=new ue(new vn(.055,12,10),i);r.scale.set(1,.85,1.05),t.add(r);const s=new ue(new wa(.018,.045,4,8),i);s.position.set(e*.045,.012,.01),s.rotation.z=e*.9,t.add(s);for(let l=0;l<3;l++){const f=new ue(new vn(.014,8,6),i);f.position.set((l-1)*.03,.035,-.035),t.add(f)}const a=new ue(new Kt(.052,.052,.05,12),yr(12729147,{rough:.7}));a.position.y=-.06,t.add(a);const o=new ue(new Kt(.053,.053,.012,12),yr(15921906,{rough:.7}));o.position.y=-.05,t.add(o);const c=new ue(new Kt(.053,.053,.012,12),yr(3235228,{rough:.7}));return c.position.y=-.072,t.add(c),t.userData.skin=i,t}function Du(n){const e=new ue(new wa(.052,1,4,10),yr(n.sleeve,{rough:.75}));e.geometry.translate(0,.5,0);const t=new ue(new Kt(.058,.058,.05,12),yr(15921906,{rough:.8}));return t.position.y=1,e.add(t),e}function ev(n,e=null,t={}){const i={skin:"#"+(e?.skinColor!=null?e.skinColor.toString(16).padStart(6,"0"):"e7b899"),sleeve:"#"+(e?.shirtColor!=null?e.shirtColor.toString(16).padStart(6,"0"):"315d9c")},r=new ut;r.name="fpRig",n.add(r);const s=new b(.26,-.34,.08),a=new b(-.26,-.34,.08),o=Lu(i,1),c=Lu(i,-1);r.add(o),r.add(c);const l=Du(i),f=Du(i);r.add(l),r.add(f);const u=new ut;u.name="weaponRig",r.add(u);const d={moving:0,sprinting:!1,crouch:!1,airborne:!1,aiming:!1,aimBlend:0,dying:!1,slotKind:"melee",oneHanded:!1,weapon:null,parts:{},swayX:0,swayY:0,bobT:0,recoil:0,spinSpeed:0,airBlend:0,landK:0,action:null,actionStart:0,actionDur:0,leftForceVisible:!1,slideTilt:0},p={pos:new b(.26,-.3,-.52),rot:new ln(.03,.14,-.02)},g={pos:new b(.12,-.21,-.5),rot:new ln(0,.06,0)},_={pos:new b(.24,-.28,-.5),rot:new ln(.15,-.25,.1)},m={pos:new b(.18,-.26,-.42),rot:new ln(.1,.15,0)};let h=_,E=g;function T(){d.weapon&&(u.remove(d.weapon),d.weapon.traverse(N=>{N.geometry&&N.geometry.dispose()}),d.weapon=null,d.parts={})}function M(N){const W={};if(N.traverse(B=>{B.name==="slide"&&(W.slide=B),B.name==="mag"&&(W.mag=B),B.name==="cyl"&&(W.cyl=B),B.name==="barrels"&&(W.barrels=B),B.name==="bolt"&&(W.bolt=B),B.name==="pump"&&(W.pump=B),B.name==="rightGrip"&&(W.rightGrip=B),B.name==="leftGrip"&&(W.leftGrip=B),B.name==="grip"&&(W.rightGrip=B),B.name==="muzzle"&&(W.muzzle=B)}),!W.rightGrip){const B=new Ct;N.add(B),W.rightGrip=B}return W}function A(N,W="gun",{oneHanded:B=!1}={}){T(),d.slotKind=W,d.oneHanded=!!B,N&&(d.weapon=N,d.parts=M(N),u.add(N)),W==="gun"?(h=p,E=g):W==="item"?(h=m,E=m):(h=_,E=_),d.action=null}function w(N,W){d.action=N,d.actionStart=performance.now(),d.actionDur=Math.max(100,W||500)}const R=new b,P=new b,v=new Si,y=new Si,L=new b(0,1,0);function O(N,W,B,oe,he,be){N.position.copy(oe),he&&N.quaternion.copy(he),R.copy(B).sub(oe);const Ge=Math.max(.12,R.length());W.position.copy(oe),v.setFromUnitVectors(L,R.normalize()),W.quaternion.copy(v),W.scale.set(1,Ge,1),W.visible=!0,N.visible=!0,W.userData.side=be}function H(N,W=performance.now()){const B=Math.min(N,.1);n.updateMatrixWorld(),d.aimBlend+=((d.aiming&&d.slotKind==="gun"?1:0)-d.aimBlend)*Math.min(1,B*12),d.recoil=Math.max(0,d.recoil-B*6),d.spinSpeed=Math.max(0,d.spinSpeed-B*30),d.swayX*=Math.max(0,1-B*6),d.swayY*=Math.max(0,1-B*6),d.airBlend+=((d.airborne?1:0)-d.airBlend)*Math.min(1,B*9),d.landK=Math.max(0,d.landK-B*4);const oe=d.moving*(d.sprinting?.03:.016)*(1-d.aimBlend*.7);d.bobT+=B*(d.sprinting?13:9)*Math.max(.3,d.moving);const he=Math.cos(d.bobT)*oe,be=Math.abs(Math.sin(d.bobT))*oe*.8,Ge=Math.sin(W*.0016)*.0035*(1-d.aimBlend*.5);u.position.lerpVectors(h.pos,E.pos,d.aimBlend),u.rotation.set(At.lerp(h.rot.x,E.rot.x,d.aimBlend),At.lerp(h.rot.y,E.rot.y,d.aimBlend),At.lerp(h.rot.z,E.rot.z,d.aimBlend)),u.position.x+=he-d.swayX*.02,u.position.y+=be+Ge-d.swayY*.02-(d.crouch?.03:0)-d.slideTilt*.05-d.airBlend*.045-d.landK*.09,u.position.z+=d.recoil*.07,u.rotation.x-=d.recoil*.14-d.airBlend*.1-d.landK*.22,u.rotation.z+=d.slideTilt*.25;let Ze=-1;if(d.action&&(Ze=Math.min(1,(W-d.actionStart)/d.actionDur),Ze>=1&&(d.action=null)),d.action==="reload"&&d.weapon){const $=Ze;u.rotation.z+=Math.sin(Math.min($*4,1)*Math.PI*.5)*.55,u.rotation.x+=Math.sin(Math.min($*4,1)*Math.PI*.5)*.2;const ve=d.parts.mag;if(ve){const ze=ve.userData.homeY??(ve.userData.homeY=ve.position.y);if($<.35)ve.visible=!0,ve.position.y=ze-$/.35*.3;else if($<.65){ve.visible=$>.45;const Xt=Math.max(0,($-.45)/.2);ve.position.y=ze-(1-Xt)*.3}else ve.visible=!0,ve.position.y=ze}const ye=d.parts.slide||d.parts.bolt;if(ye&&$>.72){const ze=($-.72)/.28;ye.userData.homeZ??=ye.position.z,ye.position.z=ye.userData.homeZ+Math.sin(ze*Math.PI)*.09}if(d.parts.pump&&$>.72){const ze=($-.72)/.28;d.parts.pump.userData.homeZ??=d.parts.pump.position.z,d.parts.pump.position.z=d.parts.pump.userData.homeZ+Math.sin(ze*Math.PI)*.12}d.parts.cyl&&(d.parts.cyl.rotation.z+=B*18)}else if(d.action==="melee"&&d.weapon){const $=Ze,ve=$<.3?-($/.3)*.6:$<.6?-.6+($-.3)/.3*1.6:1-($-.6)/.4;u.rotation.x+=ve*.9,u.rotation.z+=ve*.4,u.position.z+=($<.3?$/.3:1-($-.3)/.7)*.12}else if(d.action==="throw"){const $=Ze,ve=$<.35?$/.35*1:1-($-.35)/.65*1.4;u.rotation.x+=ve*.8,u.position.z+=$<.35?$/.35*.18:Math.max(-.3,.18-($-.35)/.3*.55),d.weapon&&$>.5&&(d.weapon.visible=!1)}else if(d.action==="heal"){const $=Ze;u.position.y+=Math.sin($*Math.PI)*.18,u.rotation.z+=Math.sin($*Math.PI)*.5,u.rotation.x+=Math.sin($*Math.PI)*.4}else if(d.action==="inspect"){const $=Ze;u.rotation.y+=Math.sin($*Math.PI)*1.4,u.rotation.x+=Math.sin($*Math.PI*2)*.3,u.position.z+=Math.sin($*Math.PI)*.1}else if(d.action==="celebrate"){const $=Ze;u.position.y+=Math.sin($*Math.PI)*.3,u.rotation.x-=Math.sin($*Math.PI)*.8}else if(d.action==="dash"){const $=Ze;u.position.x+=Math.sin($*Math.PI)*.12,u.rotation.z+=Math.sin($*Math.PI)*.4}d.weapon&&(d.weapon.visible=d.weapon.visible&&!(d.action==="throw"&&Ze>.5)),d.parts.barrels&&(d.parts.barrels.rotation.z+=B*(8+d.spinSpeed*40)),n.updateMatrixWorld(),u.updateWorldMatrix(!0,!0);let mt=R.set(.18,-.22,-.4),nt=y.identity();d.weapon&&d.parts.rightGrip&&(d.parts.rightGrip.getWorldPosition(mt),n.worldToLocal(mt),d.parts.rightGrip.getWorldQuaternion(nt),nt.premultiply(n.quaternion.clone().invert())),O(o,l,s,mt,nt,1);const Z=!d.dying&&(!d.oneHanded||d.action==="reload");let Q=null;if(Z&&d.weapon&&d.parts.leftGrip){Q=new b,d.parts.leftGrip.getWorldPosition(Q),n.worldToLocal(Q);const $=new Si;d.parts.leftGrip.getWorldQuaternion($),$.premultiply(n.quaternion.clone().invert()),O(c,f,a,Q,$,-1)}else if(Z&&!d.weapon){const $=new b(-.22,-.3+Math.sin(W*.0016)*.006,-.42);O(c,f,a,$,null,-1)}else c.visible=!1,f.visible=!1;t.onUpdate&&t.onUpdate(B)}function X(){d.recoil=Math.min(1,d.recoil+(d.slotKind==="gun"?.5:.2)),d.spinSpeed=Math.min(1.5,d.spinSpeed+.4);const N=d.parts.slide||d.parts.bolt;N&&(N.userData.homeZ??=N.position.z,N.position.z=N.userData.homeZ+.05,setTimeout(()=>{N&&(N.position.z=N.userData.homeZ??N.position.z)},90)),d.parts.muzzle&&t.onMuzzle&&(d.parts.muzzle.getWorldPosition(P),t.onMuzzle(P.clone())),t.onShell&&d.slotKind==="gun"&&(P.set(.3,-.15,-.3),t.onShell(P.clone()))}function K(N,W){d.swayX=At.clamp(d.swayX+N*.02,-1,1),d.swayY=At.clamp(d.swayY+W*.02,-1,1)}return{rig:r,setWeapon:A,setPalette(N){if(N&&(N.skinColor!=null&&(o.userData.skin.color.set(N.skinColor),c.userData.skin.color.set(N.skinColor)),N.shirtColor!=null&&(l.material.color.set(N.shirtColor),f.material.color.set(N.shirtColor)),N.skinTexture))try{const W=new Pp().load(N.skinTexture);W.colorSpace=mn;for(const B of[o,c])B.userData.skin.map=W,B.userData.skin.color.set(16777215),B.userData.skin.needsUpdate=!0}catch(W){console.warn("[rig] skin texture",W)}},setState(N={}){Object.assign(d,{moving:N.moving??d.moving,sprinting:N.sprinting??d.sprinting,crouch:N.crouch??d.crouch,airborne:N.airborne??d.airborne,aiming:N.aiming??d.aiming,dying:N.dying??d.dying}),N.slideTilt!=null&&(d.slideTilt=N.slideTilt)},playShot:X,playReload:(N=1600)=>w("reload",N),playMelee:(N=450)=>w("melee",N),playThrow:(N=600)=>w("throw",N),playHeal:(N=1400)=>w("heal",N),playInspect:(N=1800)=>w("inspect",N),playCelebrate:(N=1200)=>w("celebrate",N),playDash:(N=300)=>w("dash",N),playLand(N=.6){d.landK=At.clamp(d.landK+N,0,1)},addSway:K,isBusy:()=>!!d.action,update:H,FP_STEP:Qx}}const Iu=1.484;function tv({camera:n,playerRoot:e,head:t,canvas:i,hooks:r={}}){n.position.set(0,1.62,-.22),n.rotation.set(0,0,0,"YXZ"),e.add(n),t&&(t.visible=!1);const s={yaw:0,pitch:0};let a=!1;const o=ev(n,r.palette??null,r);function c(){s.pitch=At.clamp(s.pitch,-Iu,Iu),n.rotation.set(s.pitch,s.yaw,0,"YXZ")}function l(_){if(!a)return;const m=.0022*(r.sensitivity??1);s.yaw-=_.movementX*m,s.pitch-=_.movementY*m,c(),o.addSway(_.movementX,_.movementY)}function f(){a=document.pointerLockElement===i,r.onLockChange&&r.onLockChange(a)}document.addEventListener("mousemove",l),document.addEventListener("pointerlockchange",f);function u(){if(document.pointerLockElement!==i)try{i.requestPointerLock()}catch{}}function d(){document.pointerLockElement===i&&document.exitPointerLock()}function p(_,m){const h=.006*(r.sensitivity??1);s.yaw-=_*h,s.pitch-=m*h,c()}function g(_,m){o.update(_,m)}return{vision:s,rig:o,applyLook:c,requestLock:u,exitLock:d,isLocked:()=>a,touchLook:p,update:g,setPalette:_=>o.setPalette(_),dispose(){document.removeEventListener("mousemove",l),document.removeEventListener("pointerlockchange",f)}}}const nv=650,iv=2200,rv=9,sv=220,av=2500,Uu=13;function ov(){return{slideUntil:0,slideReadyAt:0,dashUntil:0,dashReadyAt:0,dashDir:{x:0,z:0}}}function lv(n,e,{grounded:t,sprinting:i}){return!t||e<n.slideReadyAt?!1:(n.slideUntil=e+(i?nv:380),n.slideReadyAt=e+iv,!0)}function cv(n,e,t=0,i=0){if(e<n.dashReadyAt)return!1;const r=Math.hypot(t,i)||1;return n.dashDir.x=t/r,n.dashDir.z=i/r,n.dashUntil=e+sv,n.dashReadyAt=e+av,!0}const uv="lucha-libre",dv="lucha-libre:",He={id:`local-${Math.random().toString(36).slice(2,9)}`,name:"Luchador",guest:!0,outfit:null,skinColor:15186073,shirtColor:3235228,creator:!1},xl=new Set,pa=new Set,fv=[],Dn=new Map;let vo={},Nu=!1,gr=null,vl=null;const yl=new Set,yo=new Set;function Wt(){return typeof window<"u"&&window.Legion&&window.Legion.SDK||null}function hv(){try{return typeof document>"u"?!1:document.querySelector('script[src*="bloxity"], script[src*="legion"]')?!0:Object.prototype.hasOwnProperty.call(window,"Legion")}catch{return!1}}function tc(n=4e3){const e=Wt();return e||!hv()?Promise.resolve(e):new Promise(t=>{const i=Date.now(),r=setInterval(()=>{const s=Wt();(s||Date.now()-i>=n)&&(clearInterval(r),t(s))},100)})}function bi(n){return dv+n}function Rt(n,e){for(const t of e)if(typeof n?.[t]=="function")return n[t].bind(n);return null}function $r(n){if(typeof n=="number"&&Number.isFinite(n))return n;if(typeof n=="string"){const e=n.trim().replace("#","");if(/^[0-9a-f]{6}$/i.test(e))return Number.parseInt(e,16);if(/^[0-9a-f]{3}$/i.test(e))return Number.parseInt(e.split("").map(t=>t+t).join(""),16)}return null}function Ml(n){if(!n||typeof n!="object")return null;const e=n.avatar&&typeof n.avatar=="object"?n.avatar:n,t=Number(e.armScale??e.armSize??e.avatarScale??e.scale);return{skinColor:$r(e.skinColor??e.skin??e.skinTone??e.bodyColor),shirtColor:$r(e.shirtColor??e.shirt??e.sleeveColor??e.torsoColor??e.topColor),sleeveColor:$r(e.sleeveColor??e.sleeve),gloveColor:$r(e.gloveColor??e.gloves??e.glove),pantsColor:$r(e.pantsColor??e.pants??e.legColor??e.legsColor),armScale:Number.isFinite(t)&&t>0?Math.min(1.3,Math.max(.8,t)):null}}function Fu(n){if(!n||typeof n!="object"||!n.id)return null;const e=Ml(n)??{},t={id:n.id,name:n.name??n.displayName??n.username??"Luchador",outfit:n.outfit??n.outfitKey??null,skinColor:e.skinColor,shirtColor:e.shirtColor};return e.sleeveColor!=null&&(t.sleeveColor=e.sleeveColor),e.gloveColor!=null&&(t.gloveColor=e.gloveColor),e.pantsColor!=null&&(t.pantsColor=e.pantsColor),e.armScale!=null&&(t.armScale=e.armScale),Dn.set(n.id,{...Dn.get(n.id)||{},...t}),t}function Qr(n){try{n?.game?.setRoomPlayers?.(Array.from(Dn.values()))}catch{}}function Zs(n){for(const e of xl)try{e(n)}catch(t){console.warn("[Boxity] onPlayerJoin listener",t)}}function pv(){try{const n=new URLSearchParams(window.location.search),e=n.get("gameSlug")??n.get("game")??n.get("slug")??n.get("gameId");if(e)return e;const t=window.location.pathname.match(/games\/([\w-]+)/);if(t)return t[1]}catch{}return uv}async function Bd(){const n=await tc();if(n){if(!Nu)try{const l=pv();await n.init?.({gameId:l,gameSlug:l}),Nu=!0}catch{}try{gr=n.environment??n.env??(typeof n.getEnv=="function"?await n.getEnv():null)??null;const l=n.portal??{},f=typeof l.isInIframe=="function"?l.isInIframe():typeof window<"u"&&window.self!==window.top,u=typeof l.isEmbeddedInLegion=="function"?l.isEmbeddedInLegion():!!f;gr={...gr??{},inIframe:!!f,embeddedInLegion:!!u}}catch{gr=n.env??null}try{await n.game?.loadingStart?.()}catch{}let e=null;const t=n.auth??n;for(const l of["getUser","getCurrentUser","user","me"])try{if(typeof t?.[l]=="function"){if(e=await t[l](),e)break}else if(t?.[l]&&typeof t[l]=="object"){e=t[l];break}}catch{}if(!e)for(const l of["getGuest","getGuestUser","guest"])try{if(typeof t?.[l]=="function"&&(e=await t[l](),e))break}catch{}e&&typeof e=="object"&&(He.id=e.id??e.playerId??He.id,He.name=e.name??e.displayName??e.username??He.name,He.guest=!!(e.guest??e.isGuest??!1),He.creator=!!(e.isCreator??e.creator??e.role==="creator"));try{const l=await n.avatar?.getOutfitKey?.();l&&(He.outfit=l,await n.character?.dress?.(l))}catch{}let i=null;try{i=await n.avatar?.getOutfit?.()}catch{}const r={...Ml(e),...Ml(i)};for(const l of["skinColor","shirtColor","sleeveColor","gloveColor","pantsColor","armScale"])r[l]!==null&&r[l]!==void 0&&(He[l]=r[l]);try{const l=Rt(n.api,["loadData","getData","load","get"]),f=l?await l("profile"):null;f&&typeof f=="object"&&localStorage.getItem(bi("profile"))===null&&localStorage.setItem(bi("profile"),JSON.stringify(f))}catch{}try{n.chat?.onMessage?.(l=>{fv.push({...typeof l=="object"?l:{text:String(l)},at:Date.now()})}),n.chat?.attachBubble?.(He.id)}catch{}try{He.env=gr}catch{}Dn.set(He.id,{id:He.id,name:He.name,outfit:He.outfit,skinColor:He.skinColor,shirtColor:He.shirtColor}),Qr(n);const s=n.game??n,a=Rt(s,["onPlayerJoin","onPlayerJoined"]),o=Rt(s,["onPlayerLeave","onPlayerLeft"]),c=Rt(s,["onPlayersChanged","onRoomPlayers","onRoomUpdate"]);if(a)try{a(l=>{Fu(l)&&Zs(l),Qr(n)})}catch{}if(o)try{o(l=>{const f=typeof l=="object"?l?.id:l;if(f&&Dn.delete(f))for(const u of pa)u(l);Qr(n)})}catch{}if(c)try{c(l=>{if(!Array.isArray(l))return;const f=new Set([He.id]);for(const u of l){const d=!Dn.has(u?.id);Fu(u)&&d&&u.id!==He.id&&Zs(u),f.add(u.id)}for(const u of[...Dn.keys()])if(!f.has(u)&&Dn.delete(u))for(const d of pa)d({id:u});Qr(n)})}catch{}try{await n.game?.loadingEnd?.(),n.game?.gameplayStart?.()}catch{}return Zs(),He}return Zs(),He}function Sl(){return He}function zd(n){return xl.add(n),()=>xl.delete(n)}function kd(n){return pa.add(n),()=>pa.delete(n)}function Hd(n){if(n&&typeof n=="object"&&n.id){const e=Dn.get(n.id)||{};Dn.set(n.id,{...e,...n,outfit:e.outfit??He.outfit,skinColor:e.skinColor??He.skinColor,shirtColor:e.shirtColor??He.shirtColor})}return vo={...vo,...n},Qr(Wt()),vo}function mv(){return Array.from(Dn.values())}function Gd(n,e){localStorage.setItem(bi(n),JSON.stringify(e));const t=Rt(Wt()?.api,["saveData","setData","save","put"]);if(t)try{Promise.resolve(t(n,e)).catch(()=>{})}catch{}}function Vd(n,e=null){const t=localStorage.getItem(bi(n));return t===null?e:JSON.parse(t)}function gv(){return He.creator||!1}function nc(n=0){const e=Rt(Wt()?.api,["submitScore","sendScore","reportScore"]);if(e)try{Promise.resolve(e("kills",n)).catch(()=>{})}catch{}try{const t=JSON.parse(localStorage.getItem(bi("leaderboard"))||"[]");t.push({id:He.id,name:He.name,kills:n,at:Date.now()}),t.sort((i,r)=>r.kills-i.kills),localStorage.setItem(bi("leaderboard"),JSON.stringify(t.slice(0,50)))}catch{}return n}function Wd(n={}){const e=Rt(Wt()?.api,["reportDeath","reportEvent"]);if(e)try{Promise.resolve(e("death",n)).catch(()=>{})}catch{}try{const t=JSON.parse(localStorage.getItem(bi("deaths"))||"[]");t.push({at:Date.now(),id:He.id,...n}),localStorage.setItem(bi("deaths"),JSON.stringify(t.slice(-50)))}catch{}return!0}function ic(){try{Wt()?.game?.gameplayStart?.()}catch{}}function Ca(){try{Wt()?.game?.gameplayStop?.()}catch{}}function _v(){return gr}function Xd(){const n=Wt(),e=Rt(n?.ui,["openMenu"])??Rt(n,["openMenu"]);if(e)try{return e(),El(!0),!0}catch{}const t=Rt(n?.portal,["showMenu"]);if(t)try{return t(!0),El(!0),!0}catch{}return!1}function qd(){const n=Wt(),e=Rt(n?.portal,["reportEscape","escape","onEscape"])??Rt(n,["reportEscape"]);if(e)try{Promise.resolve(e()).catch(()=>{})}catch{}return!0}function Yd(n=!0){const e=Wt(),t=Rt(e?.portal,["showMenu"])??Rt(e?.ui,["showMenu"]);if(t)try{return t(!!n),El(!!n),!0}catch{}return Xd()}function xv(){return He.outfit??null}function Pa(){return{skinColor:He.skinColor??null,shirtColor:He.shirtColor??null,sleeveColor:He.sleeveColor??null,gloveColor:He.gloveColor??null,pantsColor:He.pantsColor??null,armScale:He.armScale??null,outfit:He.outfit??null}}function El(n){try{vl?.({open:n})}catch{}}function Kd(n){vl=n;const e=Wt(),t=e?.ui??e,i=Rt(t,["onMenuToggle","onMenuChange","onMenu"]);if(i)try{i(s=>n?.(typeof s=="object"?s:{open:!!s}))}catch{}const r=Rt(t,["onMenuClose"]);if(r)try{r(()=>n?.({open:!1}))}catch{}return()=>{vl=null}}function jd(n){yl.add(n);const e=Wt(),t=e?.character??e?.ui??e,i=Rt(t,["onReset","onCharacterReset","onResetCharacter"]);if(i)try{i(()=>vv())}catch{}return()=>yl.delete(n)}function vv(){for(const n of[...yl])try{n()}catch{}}function Zd(n){yo.add(n);const e=Wt(),t=e?.emotes??e?.character??e,i=Rt(t,["onEmote","onEmoteTriggered","onEmoteSelect"]);if(i)try{i(r=>{for(const s of[...yo])try{s(r)}catch{}})}catch{}return()=>yo.delete(n)}function yv(n){const e=Rt(Wt()?.character,["dress"]);if(e&&n)try{Promise.resolve(e(n)).catch(()=>{})}catch{}return n??He.outfit}async function $d(n=null){const e=Wt(),t=Rt(e?.character,["create","createCharacter","spawn","instantiate"]);if(!t)return null;const i=n??He.outfit;let r=null;try{r=await t(i?{outfit:i,outfitKey:i}:{})}catch{try{r=await t()}catch{return null}}if(r==null)return null;if(i){const s=Rt(r,["dress"]);if(s)try{await s(i)}catch{}try{await Promise.resolve(e?.character?.dress?.(i))}catch{}}return r}function wl(){const n=Wt()?.settings;if(!n)return{};if(typeof n.get=="function")try{return n.get()??{}}catch{return{}}return typeof n=="object"?n:{}}function Jd(n){const e=Wt(),t=e?.settings??e,i=Rt(t,["onChange","onUpdate","onSettingsChange","subscribe"]);if(i)try{i(r=>n?.(r??wl()))}catch{}try{n?.(wl())}catch{}return()=>{}}function rc(n={}){const e=Wt(),t=e?.stats;for(const[s,a]of Object.entries(n)){if(a==null)continue;const o=t?Rt(t,["report","send","increment","set","record","track"]):null;if(o)try{Promise.resolve(o(s,a)).catch(()=>{})}catch{}}const i=e?.leaderboard,r=i?Rt(i,["submitScore","submit","report","setScore","update","post"]):null;if(r)try{Promise.resolve(r(n)).catch(()=>{})}catch{}return n}const ma=new Set;let Ou=!1;function Mo(n){if(n)for(const e of ma)try{e(n)}catch{}}async function Mv(){if(Ou)return;Ou=!0;const n=await tc(),e=n?.game;if(e)for(const t of["onPlayerState","onPlayerUpdate","onStateUpdate","onRemoteState"]){const i=e[t];if(typeof i=="function")try{i.call(e,r=>Mo(r))}catch{}}setInterval(()=>{if(!ma.size)return;const t=n?.game??n?.api;for(const i of["getPlayerStates","getStates","getRoomState","getPlayersState"]){const r=t?.[i];if(typeof r=="function"){try{Promise.resolve(r.call(t)).then(s=>{if(Array.isArray(s))for(const a of s)Mo(a);else s&&typeof s=="object"&&Mo(s)}).catch(()=>{})}catch{}break}}},500)}function Qd(n){return typeof n=="function"&&ma.add(n),Mv(),()=>ma.delete(n)}typeof window<"u"&&(window.Boxity={init:Bd,getPlayer:Sl,onPlayerJoin:zd,onPlayerLeave:kd,sendPlayerState:Hd,getRoomPlayers:mv,saveData:Gd,loadData:Vd,isCreator:gv,submitScore:nc,reportDeath:Wd,gameplayStart:ic,gameplayStop:Ca,getPlatformEnv:_v,openMenu:Xd,onMenu:Kd,onReset:jd,onEmote:Zd,dressOutfit:yv,createCharacter:$d,getSettings:wl,onSettings:Jd,reportStats:rc,onPlayerState:Qd,reportEscape:qd,showMenu:Yd,getOutfit:xv,getAppearance:Pa,getAvatarSpec:ef});async function ef(){let n=null;try{n=await tc(6e3)}catch{}const e=n?.avatar??null;let t=null;try{const s=e&&typeof e.getEquipped=="function"?await e.getEquipped():null;s&&typeof s=="object"&&(t=s)}catch{}!t&&He.outfit&&(t={outfitKey:He.outfit});let i=null;try{const s=e&&typeof e.getProportions=="function"?await e.getProportions():null;s&&typeof s=="object"&&(i={height:Number(s.height)>0?Number(s.height):1.8,shoulderWidth:Number(s.shoulderWidth)>0?Number(s.shoulderWidth):.5,armLength:Number(s.armLength)>0?Number(s.armLength):.75})}catch{}if(!i){const s=Number(He.armScale)>0?Number(He.armScale):1;i={height:1.8,shoulderWidth:.5*s,armLength:.75*s}}let r=null;try{t&&e&&typeof e.getSkinTextureUrlFor=="function"&&(r=await e.getSkinTextureUrlFor(t)??null)}catch{}return{equipped:t,proportions:i,skinTextureUrl:r,colors:Pa()}}const Sv=240,it=65,ga=new b(-38,it,0),Ke=new b(2e3,0,0),Ev=new b(Ke.x,48,Ke.z),tf=new b(Ke.x,52,-40),nf=new b(Ke.x-60,52,0),rf=new b(Ke.x+60,52,0),sf=1.62,wv=1.05,hs=22,Y={};for(const n of["hud","room-count","room-status","health","damage","money","kills","medkits","bombs","ability","ammo","mute","zone","weapon-label","round-clock","team-score","shop-modal","shop-title","shop-tabs","shop-items","shop-close","quick-bar","mode-panel","mode-ffa","mode-teams","simulate-16","deploy-countdown","hotbar","touch-controls","move-pad","joy-knob","minimap","damage-vignette","damage-indicator","crosshair","toast","podium","podium-list","podium-next"]){const e=document.getElementById(n);Y[n]=e,Y[n.replace(/-([a-z])/g,(t,i)=>i.toUpperCase())]=e}const _a=document.getElementById("world"),$s=Y.toast;let Bu=0;function wt(n,e=2200){$s&&($s.textContent=n,$s.classList.add("show"),clearTimeout(Bu),Bu=setTimeout(()=>$s.classList.remove("show"),e))}const ps=new xx({canvas:_a,antialias:!0});ps.setSize(window.innerWidth,window.innerHeight);ps.setPixelRatio(Math.min(window.devicePixelRatio,2));const me=new _p;me.background=new et(9357807);me.fog=new Hl(9357807,90,260);const kt=new gn(75,window.innerWidth/window.innerHeight,.08,400);kt.rotation.order="YXZ";window.addEventListener("resize",()=>{kt.aspect=window.innerWidth/window.innerHeight,kt.updateProjectionMatrix(),ps.setSize(window.innerWidth,window.innerHeight)});me.add(new Lp(13625599,5331050,1.05));const af=new Up(16774102,1.15);af.position.set(40,90,30);me.add(af);const Ht=[];function ai(n,e){Ht.push({min:n.clone(),max:e.clone()})}function sc(n){n.updateMatrixWorld(!0);const e=new Bn().setFromObject(n);Ht.push({min:e.min.clone(),max:e.max.clone()})}function _t(n,e,t,i,r,s){Ht.push({min:new b(i-n/2,r-e/2,s-t/2),max:new b(i+n/2,r+e/2,s+t/2)})}function rs(){const n=[];return{add(e,t,i,r,s,a,o=0,c=0){const l=new tt(e,t,i);c&&l.rotateZ(c),o&&l.rotateY(o),l.translate(r,s,a),n.push(l)},addCyl(e,t,i,r,s,a,o=10){const c=new Kt(e,t,i,o);c.translate(r,s,a),n.push(c)},count(){return n.length},flush(e,{metalness:t=.1,emissive:i=0,emissiveIntensity:r=1,rough:s=.85}={}){if(!n.length)return null;const a=sn(n,!1);n.length=0;const o=new ue(a,new Fe({color:e,roughness:s,metalness:t,emissive:i,emissiveIntensity:r}));return me.add(o),o}}}function zt(n,e,t,i,r,s,a,{collide:o=!0,rotY:c=0}={}){const l=new ue(new tt(n,e,t),new Fe({color:i,roughness:.85}));return l.position.set(r,s,a),l.rotation.y=c,me.add(l),o&&sc(l),l}function of(n,e,t,i,r){const s=new ut,a=[],o=[],c=[],l=(w,R,P,v,y,L,O,H=0)=>{const X=new tt(R,P,v);H&&X.rotateY(H),X.translate(y,L,O),w.push(X)},f=(w,R,P,v,y,L,O,H=10)=>{const X=new Kt(R,P,v,H);X.translate(y,L,O),w.push(X)};l(a,5,2.2,7,0,2.1,0),l(a,4.6,1.2,6.4,0,.9,0),l(a,3.6,1.5,1.7,0,1.95,-4.05),l(a,4.9,.28,7.1,0,3.32,0),l(a,.7,.7,5,0,2.4,5.4),l(a,.22,1.9,1,0,3.45,7.4),l(a,3.2,.14,.55,0,2.95,6.9),l(a,.5,.4,1.2,0,.75,3.6);for(const w of[-1,1])l(o,.1,1.4,.1,w*2.48,1.6,-1.2),l(o,.1,1.4,.1,w*2.48,1.6,1.6),l(o,.1,.1,2.9,w*2.48,2.25,.2),l(o,.1,.1,2.9,w*2.48,.95,.2),l(o,.7,.08,.5,w*2.2,.06,-1.9);const u=new Fe({color:10475759,roughness:.1,metalness:.6,transparent:!0,opacity:.5}),d=new ue(new tt(4.1,1.5,.12),u);d.position.set(0,2.35,-3.15),d.rotation.x=-.28,s.add(d);for(const w of[-1,1]){const R=new ue(new tt(.08,1.1,2.7),u);R.position.set(w*2.5,1.62,.2),s.add(R)}const p=new ue(new tt(3.4,.08,1.4),u);p.position.set(0,3.28,-2.3),s.add(p);for(const[w,R]of[[-.95,-1.7],[.95,-1.7],[-.95,.9],[.95,.9]])l(o,.85,.14,.85,w,1.05,R),l(o,.85,.75,.14,w,1.5,R+.38);l(o,3.4,.1,3.4,0,.55,-.4);for(const w of[-1,1])l(o,.22,.22,5.6,w*1.7,.1,.2),l(o,.14,.85,.14,w*1.7,.6,-1.6),l(o,.14,.85,.14,w*1.7,.6,1.8);f(o,.16,.2,.7,0,3.65,0,8),f(o,.42,.42,.22,0,3.98,0,12);const g=[];for(let w=0;w<4;w++){const R=new tt(9.4,.09,.46);R.rotateY(w/4*Math.PI*2),g.push(R)}const _=new ue(sn(g,!1),new Fe({color:2369324,roughness:.6}));_.position.y=4.12,s.add(_);const m=[];for(let w=0;w<3;w++){const R=new tt(.07,2.3,.26);R.rotateX(w/3*Math.PI),m.push(R)}const h=new ue(sn(m,!1),new Fe({color:2369324,roughness:.6}));h.position.set(.52,3.45,7.4),s.add(h),l(c,.05,1.1,.05,.8,4.3,2.2),f(c,.16,.2,.24,0,.45,-4.3,10);for(const w of[-1,1])f(o,.14,.14,1,w*1.6,.95,3.4,8);const E=new ue(sn(a,!1),new Fe({color:r,roughness:.5,metalness:.4})),T=new ue(sn(o,!1),new Fe({color:2896184,roughness:.65,metalness:.3})),M=new ue(sn(c,!1),new Fe({color:14209988,roughness:.7}));s.add(E,T,M);const A=new ue(new vn(.16,10,8),new Fe({color:16773824,emissive:16769162,emissiveIntensity:1.6}));return A.position.set(0,.62,-4.45),s.add(A),s.position.set(e,t,i),s.traverse(w=>{w.frustumCulled=!1}),n.add(s),{body:s,rotor:_,tailRotor:h}}const ac=[],Wi={};function oc(n,e,t){const i=of(me,e.x,e.y,e.z,t);i.key=n,i.floor={min:new b(e.x-2.5,e.y-1,e.z-3.3),max:new b(e.x+2.5,e.y+.2,e.z+3.3)},Ht.push(i.floor),i.walls=[];const r=[[5.2,.9,.3,e.x,e.y+.65,e.z-3.25],[5.2,.9,.3,e.x,e.y+.65,e.z+3.25],[.3,.9,6.8,e.x-2.45,e.y+.65,e.z],[.3,.9,6.8,e.x+2.45,e.y+.65,e.z]];for(const[s,a,o,c,l,f]of r){const u={min:new b(c-s/2,l-a/2,f-o/2),max:new b(c+s/2,l+a/2,f+o/2)};Ht.push(u),i.walls.push(u)}Wi[n]=i,ac.push(i)}oc("ffa",tf,11747375);oc("blue",nf,3104179);oc("red",rf,11747375);function bv(){for(const n of Object.keys(Wi)){const e=Wi[n],t=un==="teams"?n!=="ffa":n==="ffa";e.body.visible=t;const i=[e.floor,...e.walls??[]];for(const r of i){const s=Ht.indexOf(r);t&&s<0?Ht.push(r):!t&&s>=0&&Ht.splice(s,1)}}}const bl=[{x:-.95,y:1.35,z:-1.7,pilot:!0},{x:.95,y:1.35,z:-1.7},{x:-.95,y:1.35,z:.9},{x:.95,y:1.35,z:.9}],Yi=[],zu=400,lc=[];function ms(n){const e=n.heliCol;if(!e)return;if(!n.alive){e.min.set(0,-9999,0),e.max.set(0,-9999,0);return}const t=n.body.position,i=8.4,r=3.2,s=Math.abs(Math.sin(n.yaw)),a=Math.abs(Math.cos(n.yaw)),o=s*i+a*r,c=a*i+s*r;e.min.set(t.x-o,t.y-.2,t.z-c),e.max.set(t.x+o,t.y+4.4,t.z+c)}function Tv(){const n=document.createElement("canvas");n.width=256,n.height=40;const e=new yd(n),t=new xd(new Gl({map:e,transparent:!0,depthTest:!1}));return t.scale.set(5,.78,1),t.renderOrder=5,{spr:t,cnv:n,tex:e}}function cc(n,e,t){const i=n.cnv.getContext("2d");i.clearRect(0,0,256,40),i.fillStyle="#0b0f14d0",i.beginPath(),i.roundRect(2,2,252,36,9),i.fill(),i.strokeStyle="#ffffff70",i.lineWidth=3,i.stroke();const r=Math.max(0,Math.min(1,e))*236;i.fillStyle=t,i.beginPath(),i.roundRect(10,8,r,24,6),i.fill(),n.tex.needsUpdate=!0}function lf(n,e,t,i,r){const s=Ke.x+n,a=Ke.z+e,o=new ut,c=[],l=[],f=[],u=(M,A,w,R,P,v,y)=>{const L=new tt(A,w,R);L.translate(P,v,y),M.push(L)},d=(M,A,w,R,P,v,y=8)=>{const L=new Kt(A,A,w,y);L.translate(R,P,v),M.push(L)};u(c,16,.5,16,0,.25,0),u(c,17,.34,.7,0,.17,-8.2),u(c,17,.34,.7,0,.17,8.2),u(c,.7,.34,17,-8.2,.17,0),u(c,.7,.34,17,8.2,.17,0),u(c,13,.1,1.1,0,.55,-6.4),u(l,1.4,.09,10,-2.7,.54,0),u(l,1.4,.09,10,2.7,.54,0),u(l,4,.09,1.4,0,.54,0);for(const[M,A]of[[-7.4,-7.4],[7.4,-7.4],[-7.4,7.4],[7.4,7.4]])d(f,.14,1.2,M,.9,A),ai(new b(s+M-.2,0,a+A-.2),new b(s+M+.2,1.5,a+A+.2));const p=new ue(sn(c,!1),new Fe({color:3817544,roughness:.9})),g=new ue(sn(l,!1),new Fe({color:15922422,roughness:.7})),_=new ue(sn(f,!1),new Fe({color:2237995,roughness:.6,metalness:.3}));o.add(p,g,_);const m=new Fe({color:r,emissive:r,emissiveIntensity:1.4}),h=[];for(const[M,A]of[[-7.4,-7.4],[7.4,-7.4],[-7.4,7.4],[7.4,7.4]]){const w=new vn(.22,8,6);w.translate(M,1.56,A),h.push(w)}o.add(new ue(sn(h,!1),m)),o.position.set(s,0,a),me.add(o),ai(new b(s-8.5,0,a-8.5),new b(s+8.5,.5,a+8.5));const E=of(me,s,1.15,a,i);E.id=t,E.combat=!0,E.barColor=r,E.maxHp=zu,E.hp=zu,E.alive=!0,E.pad={x:s,y:1.15,z:a},E.baseYaw=n<0?Math.PI*1.25:Math.PI*.25,E.yaw=E.baseYaw,E.speed=0,E.vy=0,E.tilt={pitch:0,roll:0},E.engine=0,E.seats=bl.map(()=>null),E.body.rotation.y=E.yaw;const T=Tv();return T.spr.position.y=5.2,E.body.add(T.spr),cc(T,1,r),E.bar=T,E.heliCol={min:new b,max:new b},Ht.push(E.heliCol),ms(E),Yi.push(E),ac.push(E),lc.push({id:t,group:o,heli:E}),E}lf(-84,-84,"heli-pad-blue",3104179,"#4d8bff");lf(84,84,"heli-pad-red",11747375,"#ff5d3a");function cf(n,e){!n.combat||!n.alive||(n.hp-=e,cc(n.bar,n.hp/n.maxHp,n.barColor),n.hp<=0&&Rv(n))}function Av(n){ec(),ui(n.clone(),16752698,34,10,.16,.8),ui(n.clone(),3356733,20,5,.25,1.4);const e=new Zl(16746547,40,26);e.position.copy(n),me.add(e),setTimeout(()=>me.remove(e),140)}function Rv(n){n.alive&&(n.alive=!1,n.hp=0,Av(n.body.position),n.body.visible=!1,n.respawnAt=performance.now()+3e4,I.heli===n&&uf(),n.seats=n.seats.map(()=>null),ms(n))}function Cv(n){const e=un==="teams";for(const t of lc){const i=t.heli;if(t.group.visible=e,!e){i.body.visible=!1,i.heliCol.min.set(0,-9999,0),i.heliCol.max.set(0,-9999,0);continue}!i.alive&&n>=i.respawnAt&&(i.alive=!0,i.hp=i.maxHp,i.body.position.set(i.pad.x,i.pad.y,i.pad.z),i.yaw=i.baseYaw,i.speed=0,i.vy=0,i.tilt.pitch=0,i.tilt.roll=0,i.engine=0,i.body.rotation.set(0,i.yaw,0),i.seats=i.seats.map(()=>null),cc(i.bar,1,i.barColor),ms(i)),i.body.visible=i.alive,i.alive?ms(i):(i.heliCol.min.set(0,-9999,0),i.heliCol.max.set(0,-9999,0))}}function uc(n,e){const t=bl[e]??bl[1];return new b(t.x,t.y??1.35,t.z).applyAxisAngle(new b(0,1,0),n.yaw)}function Pv(){if(I.heli)return!1;const n=Ye.position;let e=null,t=5;for(const r of Yi){if(r.combat&&!r.alive)continue;const s=Math.hypot(n.x-r.body.position.x,n.z-r.body.position.z)+Math.abs(n.y-r.body.position.y)*.4;s<t&&(t=s,e=r)}if(!e)return!1;let i=e.seats.findIndex(r=>r==null);return i<0?(wt("🚁 Helicóptero lleno (4 asientos)"),!0):(e.seats[i]=1,I.heli=e,I.heliSeat=i,I.aiming=!1,I.attackHeli=!0,wt(i===0?"🚁 ¡Piloto! W/S acelerar · A/D girar · Espacio subir · C bajar · F salir":"🚁 Pasajero a bordo · sin disparar dentro · F para saltar"),!0)}function uf(){const n=I.heli;if(!n)return;I.heliSeat>=0&&I.heliSeat<n.seats.length&&(n.seats[I.heliSeat]=null),I.heli=null,I.heliSeat=-1;const e=new b(Math.cos(n.yaw),0,-Math.sin(n.yaw)).multiplyScalar(5);Ye.position.copy(n.body.position).add(e).add(new b(0,.8,0)),I.vel.set(n.speed*-Math.sin(n.yaw)*.4,-1,n.speed*-Math.cos(n.yaw)*.4),I.zone="town",Y.zone&&(Y.zone.textContent="Cayendo al Pueblo")}function Lv(n,e){const t=I.heli;if(!t)return;const i=Ye.position;if(Math.hypot(i.x-t.body.position.x,i.z-t.body.position.z)>7||Math.abs(i.y-t.body.position.y)>6){I.heliSeat>=0&&I.heliSeat<t.seats.length&&(t.seats[I.heliSeat]=null),I.heli=null,I.heliSeat=-1,I.zone="town",Y.zone&&(Y.zone.textContent="Cayendo al Pueblo");return}const s=I.heliSeat===0;if(s){const a=(st.has("keyw")?1:0)-(st.has("keys")?1:0),o=(st.has("keya")?1:0)-(st.has("keyd")?1:0);t.yaw+=o*1.3*n,t.speed+=(a*24-t.speed)*Math.min(1,n*1.4);let c=0;st.has("space")?c=9:(st.has("keyc")||st.has("controlleft"))&&(c=-8),t.vy+=(c-t.vy)*Math.min(1,n*3);const l=-Math.sin(t.yaw),f=-Math.cos(t.yaw);t.body.position.x+=l*t.speed*n,t.body.position.z+=f*t.speed*n,t.body.position.y=At.clamp(t.body.position.y+t.vy*n,.9,150),t.body.position.x=At.clamp(t.body.position.x,Ke.x-95,Ke.x+95),t.body.position.z=At.clamp(t.body.position.z,Ke.z-95,Ke.z+95),t.tilt.pitch=At.lerp(t.tilt.pitch,-t.speed/24*.2,Math.min(1,n*3)),t.tilt.roll=At.lerp(t.tilt.roll,o*.16,Math.min(1,n*3)),t.body.rotation.set(t.tilt.pitch,t.yaw,t.tilt.roll,"YXZ"),t.engine=1}else t.engine=Math.max(t.engine,.5);Ye.position.copy(t.body.position).add(uc(t,I.heliSeat)),I.vel.set(0,0,0),I.grounded=!1,I.parachuteOpen=!1,Y.zone&&(Y.zone.textContent=s?"🚁 Pilotando helicóptero":"🚁 Pasajero")}const df=[];function ku(n,e){const t=document.createElement("canvas");t.width=512,t.height=128;const i=t.getContext("2d");i.fillStyle="#111827e0",i.roundRect(6,6,500,116,26),i.fill(),i.strokeStyle=e,i.lineWidth=8,i.roundRect(6,6,500,116,26),i.stroke(),i.fillStyle=e,i.font="bold 72px Inter, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(n,256,68);const r=new yd(t),s=new xd(new Gl({map:r,transparent:!0}));return s.scale.set(6.4,1.6,1),s}const ff=[{x:-50,z:7.5,color:11747375,sign:"ARMAS",label:"🔫 Tienda de Armas [F]",kind:"weapons"},{x:-36,z:8.5,color:4025302,sign:"EQUIPAMIENTO",label:"🎒 Tienda de Equipamiento [F]",kind:"gear"},{x:-23.5,z:7.5,color:4040299,sign:"MEJORAS",label:"⚙️ Tienda de Mejoras [F]",kind:"perks"}];function Dv(){zt(40,1,26,10134189,-38,it-.5,0),zt(40,.35,.5,14146787,-38,it+.1,-12.9),zt(40,.35,.5,14146787,-38,it+.1,12.9),zt(.5,.35,26,14146787,-57.9,it+.1,0),zt(.5,.35,26,14146787,-18.1,it+.1,0);const n=[{name:"NORTE",x:-38,z:-10.5,color:14826299,css:"#ff7b7b"},{name:"SUR",x:-38,z:10.5,color:4025302,css:"#7fb2ff"},{name:"ESTE",x:-21,z:0,color:4040299,css:"#7fe0a8"},{name:"OESTE",x:-55,z:0,color:15975741,css:"#ffd24b"}];for(const i of n){const r=new ue(new tt(.6,2.6,.6),new Fe({color:i.color,roughness:.5}));r.position.set(i.x,it+1.3,i.z),me.add(r),ai(new b(i.x-.4,it,i.z-.4),new b(i.x+.4,it+2.6,i.z+.4));const s=ku(i.name,i.css);s.position.set(i.x,it+3.6,i.z),me.add(s),df.push({name:i.name,x:i.x,z:i.z})}for(const[i,r,s,a]of[[-38,-12.7,40,.5],[-38,12.7,40,.5],[-57.7,0,.5,26],[-18.3,0,.5,26]])zt(s,1.05,a,3818834,i,it+.52,r),zt(s===.5?.7:s,.16,a===.5?.7:a,15975741,i,it+1.12,r,{collide:!1});const e=[[-46,-6,1.6,9071423],[-44.2,-6.4,1.1,10123850],[-45.3,-4.9,.8,8018995],[-30,7,1.8,9071423],[-27.9,7.4,1.2,10123850],[-33,-6,1.4,9071423],[-50,6,1.5,9071423],[-25,-3,1.1,10123850]];for(const[i,r,s,a]of e)zt(s,s,s,a,i,it+s/2,r);const t=new ue(new tt(1.4,6.5,1.4),new Fe({color:4871528,roughness:.6}));t.position.set(-38,it+3.25,-4.5),me.add(t),ai(new b(-38.7,it,-5.2),new b(-37.3,it+6.5,-3.8));for(const i of ff){const r=rs(),s=rs(),a=rs();r.add(3,.14,1.2,i.x,it+1.02,i.z),s.add(3,.95,.1,i.x,it+.5,i.z+.55);for(const l of[-1.32,1.32])for(const f of[-.45,.45])s.add(.12,.95,.12,i.x+l,it+.48,i.z+f);for(const l of[-1.42,1.42])r.add(.12,2.3,.34,i.x+l,it+1.15,i.z+.85);for(const l of[.62,1.2,1.78])r.add(2.85,.09,.34,i.x,it+l,i.z+.85);for(let l=0;l<6;l++)a.add(.36,.26,.24,i.x-.95+l%3*.95,it+[.8,1.38][Math.floor(l/3)],i.z+.85);for(const l of[-1.5,1.5])s.add(.1,2.7,.1,i.x+l,it+1.35,i.z+.92);for(let l=0;l<4;l++)(l%2?a:r).add(.8,.1,1.75,i.x-1.2+l*.8,it+2.8,i.z+.25,0,.1);r.add(.8,.6,.8,i.x+2.15,it+.3,i.z-.4),r.add(.6,.45,.6,i.x+2.15,it+.83,i.z-.4),s.add(.08,1.6,.08,i.x-2.1,it+.8,i.z+.92),s.add(.5,.08,.08,i.x-1.88,it+1.58,i.z+.92),ai(new b(i.x-1.6,it,i.z-.7),new b(i.x+1.6,it+1.1,i.z+1.1)),r.flush(8018995),s.flush(2896184,{metalness:.3}),a.flush(i.color);const o=new ue(new vn(.13,10,8),new Fe({color:16773824,emissive:16769162,emissiveIntensity:1.8}));o.position.set(i.x-1.88,it+1.42,i.z+.92),me.add(o);const c=ku(i.sign+" [F]","#ffd24b");c.position.set(i.x,it+3.5,i.z),me.add(c)}}const xs=[];function Iv(n,e,t,i=5323302){const r=new ut;r.position.set(n,0,e),r.rotation.y=t;const s=new ue(new tt(1.3,2.2,.12),new Fe({color:i,roughness:.8}));s.position.set(.65,1.1,0),r.add(s);const a=new ue(new vn(.07,8,8),new Fe({color:14200906,metalness:.7,roughness:.3}));a.position.set(1.08,1.1,.1),r.add(a),me.add(r),r.updateMatrixWorld(!0);const o=new Bn().setFromObject(r),c={min:o.min.clone(),max:o.max.clone()};Ht.push(c),xs.push({pivot:r,baseRotY:t,open:!1,target:null,col:c,closedMin:o.min.clone(),closedMax:o.max.clone()})}function hf(){const n=Ye.position;let e=null,t=2.8;for(const r of xs){const s=Math.hypot(n.x-r.wx,n.z-r.wz);s<t&&(t=s,e=r)}if(!e)return;e.open=!e.open,e.target=e.open?e.baseRotY+1.9:e.baseRotY;const i=Ht.indexOf(e.col);e.open?i>=0&&Ht.splice(i,1):i<0&&(e.col.min.copy(e.closedMin),e.col.max.copy(e.closedMax),Ht.push(e.col));try{Nd("bolt")}catch(r){console.warn("[doors]",r)}}function Uv(n){for(const e of xs){if(e.target==null)continue;const t=e.pivot.rotation.y+(e.target-e.pivot.rotation.y)*Math.min(1,n*6);Math.abs(e.target-t)<.015?(e.pivot.rotation.y=e.target,e.target=null):e.pivot.rotation.y=t}}function bn(n,e,t,i,r=!1){const s=t?n+6.85:n-6.85,a=t?n-6.85:n+6.85,o=[],c=[],l=[],f=[],u=(d,p,g,_,m,h,E,T=0)=>{const M=new tt(p,g,_);T&&M.rotateZ(T),M.translate(m,h,E),d.push(M)};if(r){u(o,.3,3,10,s,1.5,e),_t(.3,3,10,s,1.5,e);for(let d=0;d<3;d++)u(l,2.2,.28,.14,s,.75+d*.75,e-.24,.14*(d-1)),u(l,2.2,.28,.14,s,.7+d*.75,e+.24,-.12*(d-1));for(let d=0;d<4;d++){const[p,g]=[[-5.2,1],[5.2,1],[-5.2,-1],[5.2,-1]][d];u(l,2.1,.26,.12,a,1.6,e+g*3.1,.1*(d-1.5))}}else u(o,.3,3,4.25,s,1.5,e-2.875),_t(.3,3,4.25,s,1.5,e-2.875),u(o,.3,3,4.25,s,1.5,e+2.875),_t(.3,3,4.25,s,1.5,e+2.875),u(o,.3,.8,1.5,s,2.6,e),_t(.3,.8,1.5,s,2.6,e);u(o,.3,1,10,a,.5,e),_t(.3,1,10,a,.5,e),u(o,.3,.8,10,a,2.6,e),_t(.3,.8,10,a,2.6,e),u(o,.3,1.2,4.1,a,1.6,e-2.95),_t(.3,1.2,4.1,a,1.6,e-2.95),u(o,.3,1.2,4.1,a,1.6,e+2.95),_t(.3,1.2,4.1,a,1.6,e+2.95),u(c,.38,.12,1.9,a,1.02,e),u(c,.38,.12,1.9,a,2.18,e),u(c,.38,1.28,.12,a,1.6,e-.95),u(c,.38,1.28,.12,a,1.6,e+.95);for(const d of[-1,1])u(o,13.4,1,.3,n,.5,e+d*4.85),_t(13.4,1,.3,n,.5,e+d*4.85),u(o,13.4,.8,.3,n,2.6,e+d*4.85),_t(13.4,.8,.3,n,2.6,e+d*4.85),u(o,5.8,1.2,.3,n-3.8,1.6,e+d*4.85),_t(5.8,1.2,.3,n-3.8,1.6,e+d*4.85),u(o,5.8,1.2,.3,n+3.8,1.6,e+d*4.85),_t(5.8,1.2,.3,n+3.8,1.6,e+d*4.85),u(c,1.9,.12,.38,n,1.02,e+d*4.85),u(c,1.9,.12,.38,n,2.18,e+d*4.85),u(c,.12,1.28,.38,n-.95,1.6,e+d*4.85),u(c,.12,1.28,.38,n+.95,1.6,e+d*4.85);if(me.add(new ue(sn(o,!1),new Fe({color:i,roughness:.85}))),me.add(new ue(sn(c,!1),new Fe({color:7033395,roughness:.8}))),r)u(f,14,.25,10,n,3.125,e),_t(14,.25,10,n,3.125,e),u(f,1.2,.7,1.2,n-3,3.6,e-2),u(f,1.2,.7,1.2,n+3,3.6,e+2),u(f,.9,1.4,.9,n+4,3.9,e-3);else{u(f,8.2,.25,10,n-2.9,3.125,e),_t(8.2,.25,10,n-2.9,3.125,e),u(f,2.3,.25,10,n+5.85,3.125,e),_t(2.3,.25,10,n+5.85,3.125,e),u(f,3.5,.25,.3,n+2.95,3.125,e-4.85),_t(3.5,.25,.3,n+2.95,3.125,e-4.85),u(f,3.5,.25,8.2,n+2.95,3.125,e+.9),_t(3.5,.25,8.2,n+2.95,3.125,e+.9);const d=[];for(let p=0;p<8;p++){const g=.35*(p+1);u(d,.6,g,1.3,n+6-p*.6,g/2,e-4),_t(.6,g,1.3,n+6-p*.6,g/2,e-4)}me.add(new ue(sn(d,!1),new Fe({color:9405816,roughness:.9}))),u(l,1.7,.1,.95,n-2,.78,e+1.2);for(const[p,g]of[[-.72,-.36],[.72,-.36],[-.72,.36],[.72,.36]])u(l,.1,.72,.1,n-2+p,.37,e+1.2+g);_t(1.7,1,.95,n-2,.5,e+1.2);for(const p of[-3.5,-.6])u(l,.48,.07,.48,n+p,.47,e+1.2),u(l,.48,.58,.08,n+p,.76,e+1.43),u(l,.44,.42,.4,n+p,.24,e+1.2);u(l,1.6,.09,.42,n+4.5,.6,e+4.4),u(l,1.6,.09,.42,n+4.5,1.2,e+4.4),u(l,1.6,.09,.42,n+4.5,1.8,e+4.4);for(const p of[-.78,.78])u(l,.09,2,.42,n+4.5+p,1,e+4.4);_t(1.7,2,.46,n+4.5,1,e+4.4);for(let p=0;p<4;p++)u(l,.34,.26,.3,n+3.95+p%2*1.1,[.79,1.39][Math.floor(p/2)],e+4.4);u(l,2.1,.42,1.15,n-4.5,.21,e-3.6),_t(2.1,.6,1.15,n-4.5,.3,e-3.6),u(l,2,.2,1.05,n-4.5,.52,e-3.6),u(c,.55,.14,.85,n-5.2,.68,e-3.6),u(l,.85,.6,.85,n+1.5,.3,e+3.4),_t(.85,.6,.85,n+1.5,.3,e+3.4),u(l,.65,.5,.65,n+1.5,.85,e+3.4),u(l,.75,.55,.75,n+2.6,.28,e+3.2),_t(.75,.55,.75,n+2.6,.28,e+3.2),u(c,.06,.5,.06,n-1,2.75,e+.5)}u(f,.25,.5,10,n-6.875,3.5,e),_t(.25,.5,10,n-6.875,3.5,e),u(f,.25,.5,10,n+6.875,3.5,e),_t(.25,.5,10,n+6.875,3.5,e),u(f,14,.5,.25,n,3.5,e-4.875),_t(14,.5,.25,n,3.5,e-4.875),u(f,14,.5,.25,n,3.5,e+4.875),_t(14,.5,.25,n,3.5,e+4.875),me.add(new ue(sn(f,!1),new Fe({color:9059118,roughness:.85}))),me.add(new ue(sn(l,!1),new Fe({color:8018995,roughness:.85}))),r||Iv(s,e-.75,-Math.PI/2)}function Hu(n,e,t,i){const r=new Fe({color:10133670,roughness:.9}),s=[[t,2,n,e-i/2+1],[t,2,n,e+i/2-1],[2,i-4,n-t/2+1,e],[2,i-4,n+t/2-1,e]];for(const[a,o,c,l]of s){const f=new ue(new tt(a,.14,o),r);f.position.set(c,.07,l),me.add(f),sc(f)}}function xi(n,e,t,i,r,s){const a=rs(),o=rs();a.add(t,i,r,n,i/2,e),_t(t,i,r,n,i/2,e),a.add(t*.92,.5,r*.92,n,i+.25,e);for(const[c,l,f,u]of[[0,-r/2,t,.3],[0,r/2,t,.3],[-t/2,0,.3,r],[t/2,0,.3,r]])o.add(f,.35,u,n+c,i+.62,e+l);o.add(1.4,2.3,.16,n,1.15,e+r/2+.06),o.add(1.9,.16,.9,n,.08,e+r/2+.55),o.add(1.9,.1,1.2,n,1.5,e-r/2-.3);for(let c=1;c*2.6<i-1;c++){const l=c*2.6;for(const f of[-t*.28,t*.28])o.add(1.3,1.2,.12,n+f,l,e+r/2+.07),o.add(1.3,1.2,.12,n+f,l,e-r/2-.07),o.add(1.44,.1,1.3,n+f,l-.62,e+r/2+.07),o.add(1.44,.1,1.3,n+f,l+.62,e+r/2+.07),o.add(.12,1.2,1.3,n+t/2+.07,l,e),o.add(.12,1.2,1.3,n-t/2-.07,l,e)}o.add(1,.7,.9,n-t*.3,i+.85,e-r*.2),o.add(.8,.6,.8,n+t*.25,i+.8,e+r*.25),a.addCyl(.14,.14,i*.8,n-t/2-.22,i*.4,e-r/4,8),a.addCyl(.12,.12,i*.6,n+t/2+.2,i*.3,e+r/4,8),a.flush(s),o.flush(3818834)}function Nv(){const n=new ue(new tt(200,1,200),new Fe({color:7306580,roughness:.95}));n.position.set(0,-.5,0),me.add(n),ai(new b(-100,-2,-100),new b(100,0,100));const e=new Fe({color:3882821,roughness:.9}),t=new Fe({color:15258447,roughness:.8}),i=new Fe({color:14672872,roughness:.85});for(const A of[-75,-25,25,75]){const w=new ue(new tt(12,.06,200),e);w.position.set(A,.03,0),me.add(w);const R=new ue(new tt(200,.06,12),e);R.position.set(0,.035,A),me.add(R);for(let P=-96;P<=96;P+=8){if([-75,-25,25,75].some(L=>Math.abs(P-L)<8))continue;const v=new ue(new tt(.3,.02,2.4),t);v.position.set(A,.065,P),me.add(v);const y=new ue(new tt(2.4,.02,.3),t);y.position.set(P,.07,A),me.add(y)}}for(const[A,w]of[[25,25],[-25,-25],[25,-75],[-25,75]])for(let R=-2;R<=2;R++){const P=new ue(new tt(.8,.02,10),i);P.position.set(A+R*1.6,.075,w+8),me.add(P);const v=new ue(new tt(10,.02,.8),i);v.position.set(A+8,.075,w+R*1.6),me.add(v)}Hu(0,0,38,38);for(const[A,w]of[[50,0],[-50,0],[0,50],[0,-50],[50,50],[-50,50],[50,-50],[-50,-50]])Hu(A,w,38,38);const r=new ue(new tt(34,.12,34),new Fe({color:5143098,roughness:.95}));r.position.set(0,.06,0),me.add(r),sc(r);const s=new ue(new Kt(4,4.4,.7,20),new Fe({color:9278363,roughness:.8}));s.position.set(0,.35,0),me.add(s),ai(new b(-4,0,-4),new b(4,.7,4));const a=new ue(new Kt(3.4,3.4,.1,20),new Fe({color:4165567,roughness:.2,transparent:!0,opacity:.75}));a.position.set(0,.72,0),me.add(a);const o=new ue(new Kt(.5,.7,2.6,12),new Fe({color:11120824,roughness:.7}));o.position.set(0,1.8,0),me.add(o),ai(new b(-.8,0,-.8),new b(.8,3.2,.8));const c=new ue(new vn(.7,12,10),new Fe({color:14200906,metalness:.6,roughness:.3}));c.position.set(0,3.5,0),me.add(c);const l=[[-13,-13],[-6,-14],[6,-14],[13,-12],[-14,-4],[14,-4],[-14,2],[13,5],[6,13],[-6,13],[12,12],[0,-9],[-9,-3],[8,-2]],f=new $c(new Kt(.35,.5,3,7),new Fe({color:7031339,roughness:.9}),l.length),u=new $c(new ql(2.4,0),new Fe({color:4157231,roughness:.95}),l.length),d=new ht;l.forEach(([A,w],R)=>{d.makeTranslation(A,1.5,w),f.setMatrixAt(R,d),d.makeTranslation(A,4.1,w),u.setMatrixAt(R,d),ai(new b(A-.55,0,w-.55),new b(A+.55,3,w+.55))}),me.add(f),me.add(u);for(const[A,w]of[[12,2],[-4,-12],[2,12],[-14,-10]])zt(1.8,.45,.6,8016432,A,.35,w),zt(1.8,.5,.15,8016432,A,.75,w-.25,{collide:!1});const p=-8,g=8;zt(12,1.1,7,3027768,p,.55,g);const _=new ue(new tt(11.2,.12,6.2),new Fe({color:14212580,roughness:.7}));_.position.set(p,1.16,g),me.add(_);for(const[A,w]of[[-5.5,-3],[5.5,-3],[-5.5,3],[5.5,3]]){const R=new ue(new Kt(.2,.2,3.4,10),new Fe({color:10134189,metalness:.6,roughness:.4}));R.position.set(p+A,2.8,g+w),me.add(R)}const m=new Fe({color:13777723});for(const[A,w,R,P]of[[0,-3,11,0],[0,3,11,0],[-5.5,0,6,Math.PI/2]]){const v=new ue(new tt(R,.08,.08),m);v.position.set(p+A,3.9,g+w),v.rotation.y=P,me.add(v)}zt(2.4,.36,.8,10134189,p,.18,g+4.7),zt(2.4,.72,.8,10134189,p,.36,g+3.9);const h=[11569512,9284036,12887181,10268552];bn(50,50,!1,h[0]),bn(-50,50,!0,h[1]),bn(50,-50,!1,h[2]),bn(-50,-50,!0,h[3]);const E=[11569512,9284036,12887181,10268552];bn(41,0,!1,E[0]),bn(59,0,!0,E[1],!0),bn(-41,0,!0,E[2]),bn(-59,0,!1,E[3],!0),bn(0,41,!0,E[1]),bn(0,59,!1,E[0]),bn(0,-41,!0,E[3]),bn(0,-59,!1,E[2],!0),xi(90,0,16,7,30,10784420),xi(-90,0,16,7,30,9284036),xi(0,90,30,7,16,11569512),xi(0,-90,30,7,16,10268552),xi(90,90,14,5,14,12887181),xi(-90,90,14,5,14,9284036),xi(90,-90,14,5,14,11569512),xi(-90,-90,14,5,14,10784420);const T=[10894653,4025254,13224393,4040299];[[25,25,.4],[-25,25,1.2],[25,-25,1.2],[-25,-25,.4],[75,25,1.2],[-75,-25,.4],[25,75,.4],[-25,-75,1.2]].forEach(([A,w,R],P)=>{zt(4.2,1.3,2,T[P%4],A,.75,w,{rotY:R}),zt(2.2,.9,1.8,2895668,A,1.75,w,{rotY:R,collide:!1})});const M=[[31,-14,6,.6,1.35],[-31,14,6,.6,1.35],[14,31,.6,6,1.35],[-14,-31,.6,6,1.35],[69,69,.6,6,2.4],[-69,-69,.6,6,2.4],[81,-25,6,.6,2.4],[-81,25,6,.6,2.4]];for(const[A,w,R,P,v]of M)zt(R,v,P,8221802,A,v/2,w);zt(2,6,204,6116940,-99,3,0),zt(2,6,204,6116940,99,3,0),zt(204,6,2,6116940,0,3,-99),zt(204,6,2,6116940,0,3,99)}Dv();const es=new ut;{const n=me.children.length,e=Ht.length;Nv();const t=me.children.splice(n,me.children.length-n);es.add(...t),es.position.copy(Ke),es.updateMatrixWorld(!0),me.add(es);for(let i=e;i<Ht.length;i++)Ht[i].min.add(Ke),Ht[i].max.add(Ke);for(const i of xs)i.wx=i.pivot.position.x+Ke.x,i.wz=i.pivot.position.z+Ke.z,i.closedMin.add(Ke),i.closedMax.add(Ke)}const Ye=new ut;me.add(Ye);const ee={money:0,kills:0,rebirths:0,owned:{melee:["knife","fists"],gun1:["pistol"],gun2:["ak27"],explosive:["grenade"],heal:["medkit"]},ammo:{},items:{grenade:0,dynamite:0,molotov:0,c4:0,bandage:0,medkit:2},abilities:{},abilityLevels:{},perks:{fastReload:!1,lightSprint:!1,vest:!1},bombUnlock:!1},Fv=[{id:"fastReload",name:"⚡ Recarga Rápida",desc:"Recargas un 35% más rápido.",price:300},{id:"lightSprint",name:"🏃 Sprint Ligero",desc:"Corres un 12% más rápido.",price:250},{id:"vest",name:"🦺 Chaleco Antibalas",desc:"+25 HP de vida máxima.",price:400}];let aa=0;function Ki(){aa=1.2}function Ov(){try{Gd("profile",{money:ee.money,kills:ee.kills,rebirths:ee.rebirths,owned:ee.owned,ammo:ee.ammo,items:ee.items,abilities:ee.abilities,abilityLevels:ee.abilityLevels,perks:ee.perks,bombUnlock:ee.bombUnlock})}catch(n){console.warn("[Boxity] save",n)}}const I={hp:100,maxHp:100,vel:new b,grounded:!1,crouch:!1,sliding:!1,dying:!1,zone:"lobby",team:"red",activeSlot:0,slotIdx:{melee:0,gun1:0,gun2:0},activeItem:{explosive:"grenade",heal:"medkit"},aiming:!1,parachuteOpen:!1,heli:null,heliSeat:-1,lastShotAt:0,reloadUntil:0,meleeUntil:0,useUntil:0},Mr=ov(),st=new Set;let zn=!1;const ft={id:null,kind:null,spec:null,model:null};function gs(n){const e=Aa[n];if(!e||e.mag==null)return null;ee.ammo[n]||(ee.ammo[n]={mag:e.mag,reserve:Math.max(120,e.reserve??120)});const t=ee.ammo[n];return t.reserve=Math.max(120,Number(t.reserve)||0),t.mag==null&&(t.mag=e.mag),t}function Bv(){const n=vs[I.activeSlot];if(n==="heal"||n==="explosive")return I.activeItem[n];const e=ee.owned[n];return e[I.slotIdx[n]%Math.max(1,e.length)]??null}let pf=!1;const mf={palette:Pa(),sensitivity:1,onLockChange:()=>{document.pointerLockElement&&(pf=!0),st.clear(),zn=!1,I.aiming=!1},onMuzzle:n=>zv(n),onShell:n=>Gv(n)},je=tv({camera:kt,playerRoot:Ye,canvas:_a,hooks:mf}),vs=["gun2","gun1","melee","heal","explosive"];function xa(){const n=Bv();if(!n||ft.id===n)return;ft.id=n,ft.model&&Ye.remove(ft.model);const e=vs[I.activeSlot];if(e==="heal"||e==="explosive"){const t=fs[n],i=Ql(n);ft.model=i,ft.kind="item",ft.spec=t,je.rig.setWeapon(i,"item",{oneHanded:!0})}else{const t=Aa[n],i=Dx(n);ft.model=i,ft.kind=e==="melee"?"melee":"gun",ft.spec=t,je.rig.setWeapon(i,e==="melee"?"melee":"gun",{oneHanded:!t.twoHanded})}jn()}function La(n){const e=vs[n];if(e){if(e==="heal"||e==="explosive"){const t=ee.owned[e].filter(i=>(ee.items[i]??0)>0);if(!t.length){wt("🎒 Sin "+(e==="explosive"?"bombas":"curaciones")),_l();return}if(I.activeSlot===n){const i=t.indexOf(I.activeItem[e]);I.activeItem[e]=t[(i+1)%t.length]}else t.includes(I.activeItem[e])||(I.activeItem[e]=t[0])}else{const t=ee.owned[e];if(!t.length){_l();return}I.activeSlot===n&&(I.slotIdx[e]=(I.slotIdx[e]+1)%t.length)}I.activeSlot=n,ft.id=null,xa()}}function zv(n){const e=new Zl(16764006,14,9);e.position.copy(n),me.add(e),setTimeout(()=>me.remove(e),60)}const wr=[],kv=new Kt(.014,.014,.05,6),Hv=new Fe({color:13214247,metalness:.9,roughness:.3});function Gv(n){const e=new ue(kv,Hv);e.position.copy(n),e.userData.vel=new b((Math.random()-.2)*2.2,1.6+Math.random(),(Math.random()-.5)*1.2),e.userData.spin=new b(Math.random()*12,Math.random()*12,Math.random()*12),e.userData.life=1.1,me.add(e),wr.push(e),wr.length>40&&me.remove(wr.shift())}const oa=[];function gf(n,e,t=16769162){const i=new Qt().setFromPoints([n.clone(),e.clone()]),r=new wp(i,new vd({color:t,transparent:!0,opacity:.85}));me.add(r),oa.push({line:r,life:.09})}const br=[];function ui(n,e,t=12,i=5,r=.08,s=.5){for(let a=0;a<t;a++){const o=new ue(new vn(r,6,5),new kl({color:e}));o.position.copy(n),o.userData.vel=new b((Math.random()-.5)*i,Math.random()*i*.8+1,(Math.random()-.5)*i),o.userData.life=s*(.6+Math.random()*.8),me.add(o),br.push(o)}for(;br.length>220;)me.remove(br.shift())}function _f(n={},e={}){const t=new ut,i=new Fe({color:n.skinColor??15186073,roughness:.6}),r=new Fe({color:n.shirtColor??3235228,roughness:.7}),s=new Fe({color:n.pantsColor??2895672,roughness:.8}),a=new ue(new tt(.7,.75,.4),r);a.position.y=1.12,t.add(a);const o=new ue(new tt(.42,.42,.42),i);o.name="head",o.position.y=1.72,t.add(o);const c=Number(e.shoulderWidth)>0?Number(e.shoulderWidth)/.5:1,l=Number(e.armLength)>0?Number(e.armLength)/.7:1;for(const f of[-1,1]){const u=new ue(new tt(.2,.7,.2),r);u.scale.y=l,u.position.set(f*.47*c,1.49-.35*l,0),u.name=f<0?"armL":"armR",t.add(u);const d=new ue(new tt(.24,.75,.24),s);d.position.set(f*.18,.37,0),d.userData.leg=f,d.name=f<0?"legL":"legR",t.add(d)}return t.traverse(f=>{f.frustumCulled=!1}),t}function Vv(n,e={}){const t=Number(e?.height)>0?Number(e.height):1.8;try{const i=new Bn().setFromObject(n),r=Math.max(.01,i.max.y-i.min.y);n.scale.multiplyScalar(t/r);const s=new Bn().setFromObject(n);n.position.y-=s.min.y}catch(i){console.warn("[avatar] proportions",i)}}async function Wv(n){let e=null;try{e=await $d(n.outfit??null)}catch(t){console.warn("[Boxity] avatar",t)}if(!e||!e.isObject3D)e=_f(n??{},n?.proportions??{});else try{Vv(e,n?.proportions??{}),e.traverse(t=>{t.name&&/head|cara|face/i.test(t.name)&&(t.visible=!1)})}catch(t){console.warn("[Boxity] normalize",t)}return e}const pt=[],Gu=["Rayo","Tornado","Cóndor","Relámpago","Titán","Vórtice","Furia","Sombra","Coloso","Cometa","Puma","Trueno","Halcón","Dinamo","Machete"],Ir=[[-25,0],[25,0],[-75,0],[75,0],[0,-25],[0,25],[0,-75],[0,75],[-25,-25],[25,25],[-25,25],[25,-25],[-75,-75],[75,75],[-75,75],[75,-75]],Xv=[13777723,3894226,3920491,13808187,10173394,13790011,3920580,11680722,13777802,7066171,3902162,13804091,9059282,3920477,13786427],Vu=[15186073,13208927,9263675,15913392,7029801],Wu=[2895672,2042167,3813926,2503229,3615805],qv=[[25,25],[-25,25],[25,-25],[-25,-25],[75,25],[-75,-25],[25,75],[-25,-75],[31,-14],[-31,14],[14,31],[-14,-31],[69,69],[-69,-69],[81,-25],[-81,25],[0,-30],[0,30],[-50,-50],[50,50]];function xf(n,e=null){const t=pt.length%Gu.length,i=_f({shirtColor:Xv[t],skinColor:Vu[(t*3+1)%Vu.length],pantsColor:Wu[(t*2+1)%Wu.length]}),r={name:Gu[t],team:e??(un==="teams"?pt.length%2===0?"blue":"red":null),hp:100,alive:!0,weapon:"ak27",mesh:i,pos:new b(Ke.x+Ir[t][0],0,Ke.z+Ir[t][1]),yaw:Math.random()*Math.PI*2,nextShot:0,nextThink:0,strafe:Math.random()<.5?1:-1,respawnAt:0,roundKills:0,markedUntil:0,engaged:!1,marker:null,ammo:{ak27:30,pistol:12},slot:"ak27",burstLeft:0,zone:"town",dropAt:0,target:null,targetIsPlayer:!1,lastKnown:new b,lastSeenAt:-999999,seesPlayer:!1,grenadeCd:0,healUntil:0,nextHealTick:0,reloadAt:0,hitAt:0,jumpCd:0,jumpUntil:0,dashCd:0,dashUntil:0,dashDir:{x:0,z:0},heli:null,heliSeat:-1,heliUntil:0,speedMul:.85+Math.random()*.3,accuracyMul:.7+Math.random()*.5,walkT:Math.random()*10,legL:null,legR:null,armL:null,armR:null};return i.traverse(s=>{s.name==="legL"?r.legL=s:s.name==="legR"?r.legR=s:s.name==="armL"?r.armL=s:s.name==="armR"&&(r.armR=s)}),me.add(r.mesh),pt.push(r),r}const an=new Map,vf=new Map;function Xu(n,e){if(an.has(n))return;const t=new ut;me.add(t);const i={root:t,mesh:null,target:{x:ga.x,y:it,z:ga.z+2,yaw:0,crouch:!1,zone:"lobby"}};an.set(n,i),Wv(e??{}).then(r=>{an.has(n)&&(i.mesh=r,t.add(r))})}function Yv(n){const e=an.get(n);e&&(me.remove(e.root),an.delete(n),vf.delete(n))}let un="ffa",Ur=!1,yf=0,Ti=!1,An=null;const In={active:!1,endsAt:0,lastBeep:99};function Kv(){Ur=!0,yf=performance.now()+Sv*1e3,Y.roundClock&&(Y.roundClock.hidden=!1),Ra()}function jv(){In.active||(In.active=!0,In.endsAt=performance.now()+1e4,In.lastBeep=10,Y.deployCountdown&&(Y.deployCountdown.hidden=!1),Y.modePanel&&(Y.modePanel.hidden=!0))}function Zv(n){if(!In.active)return;const e=Math.max(0,In.endsAt-n),t=Math.ceil(e/1e3);Y.deployCountdown&&(Y.deployCountdown.textContent="⏳ Iniciando partida en 0:"+String(Math.min(10,t)).padStart(2,"0")+"..."),t<=3&&t<In.lastBeep&&(In.lastBeep=t,Kx(t===1)),e<=0&&(In.active=!1,Y.deployCountdown&&(Y.deployCountdown.hidden=!0),Da())}function Da(){I.dying=!1,I.hp=I.maxHp,I.parachuteOpen=!1,I.vel.set(0,0,0),ee.items.grenade=ee.bombUnlock?fs.grenade?.stack??3:0,ee.items.medkit=fs.medkit?.stack??2,I.activeItem.explosive="grenade",I.activeItem.heal="medkit";const n=un==="teams"?I.team==="blue"?nf:rf:tf;Ye.position.copy(n).add(new b(0,.3,1.5)),je.vision.yaw=Math.PI,je.applyLook(),I.zone="plane";for(const e of pt)e.pos.set(n.x+(Math.random()-.5)*3,n.y+.4,n.z+2+(Math.random()-.5)*3),e.alive=!0,e.hp=100,e.mesh.visible=!0;for(const[,e]of an)e.target.x=n.x+(Math.random()-.5)*3,e.target.y=n.y+.4,e.target.z=n.z+2+(Math.random()-.5)*3,e.target.zone="lobby";Od(),wt("🚁 Salta por la compuerta con [E]!"),Y.zone&&(Y.zone.textContent="Avión de Despliegue (inmune)"),Kv()}function $v(){Ye.position.copy(Ev),I.vel.set(0,0,0),I.zone="town",I.parachuteOpen=!1,je.vision.yaw=0,je.applyLook(),Y.zone&&(Y.zone.textContent="Cayendo al Pueblo"),$x(),pt.forEach((n,e)=>{const t=Ir[e%Ir.length];n.pos.set(Ke.x+t[0]+(Math.random()-.5)*8,0,Ke.z+t[1]+(Math.random()-.5)*8)})}function Mf(){if(I.heli){const n=I.heli;I.heliSeat>=0&&I.heliSeat<n.seats.length&&(n.seats[I.heliSeat]=null),I.heli=null,I.heliSeat=-1}I.dying=!1,I.hp=I.maxHp,I.vel.set(0,0,0),I.parachuteOpen=!1,I.zone="lobby",Da()}function Sf(){for(const n of pt)n.heli&&n.heliSeat>=0&&n.heliSeat<n.heli.seats.length&&(n.heli.seats[n.heliSeat]=null),me.remove(n.mesh);pt.length=0,Y.roomCount&&(Y.roomCount.textContent=1+an.size+"/16")}function Jv(){Sf();const n=Math.max(0,Math.min(15,15-an.size));for(let t=0;t<n;t++){const i=un==="teams"?t<8?"blue":"red":null;xf(null,i)}const e=performance.now();pt.forEach((t,i)=>{const r=un==="teams"?Wi[t.team==="blue"?"blue":"red"]:Wi.ffa;t.zone="plane",t.dropAt=e+1200+i*220,t.pos.set(r.body.position.x+(Math.random()-.5)*2.5,r.body.position.y+.3,r.body.position.z+1.2+(Math.random()-.5)*2.4),t.mesh.visible=!0})}function Ef(){if(pt.length>0){Sf(),wt("🤖 Bots simulados retirados de la sala");return}Jv(),wt("🤖 Sala llena: tú + 15 bots Pro IA"),!Ur&&!In.active&&jv()}function Qv(){const n=Math.max(0,Math.min(15,15-an.size));for(;pt.length<n;)xf(null,un==="teams"?pt.length%2===0?"blue":"red":null)}function wf(n){if(un=n,n==="teams")I.team="red",pt.forEach((e,t)=>{e.team=t%2===0?"blue":"red"}),wt("🔴🔵 TEAM VS TEAM: 2 aviones de bando");else{for(const e of pt)e.team=null;wt("⚔️ TODOS CONTRA TODOS: avión central")}Qv(),bv(),Y.modePanel&&(Y.modePanel.hidden=!0),Da()}Y.modeFfa&&Y.modeFfa.addEventListener("click",()=>wf("ffa"));Y.modeTeams&&Y.modeTeams.addEventListener("click",()=>wf("teams"));Y["simulate-16"]&&Y["simulate-16"].addEventListener("click",Ef);let Fn=null;function va(n,e=null){if(I.dying||I.hp<=0||I.zone==="plane")return;let t=n;Fn&&Fn.id==="armor"&&performance.now()<Fn.until&&(t*=.5),I.hp=Math.max(0,I.hp-t),Wx(),Y.damageVignette&&(Y.damageVignette.classList.add("hit"),setTimeout(()=>Y.damageVignette.classList.remove("hit"),350)),e&&ey(e),I.hp<=0&&ty()}function ey(n){if(!Y.damageIndicator)return;const e=n.x-Ye.position.x,t=n.z-Ye.position.z,i=Math.atan2(e,t)-je.vision.yaw+Math.PI;Y.damageIndicator.style.transform="translate(-50%, -50%) rotate("+i*180/Math.PI+"deg)",Y.damageIndicator.classList.add("show"),clearTimeout(Y.damageIndicator._t),Y.damageIndicator._t=setTimeout(()=>Y.damageIndicator.classList.remove("show"),700)}function ty(){if(!I.dying){I.dying=!0;try{Wd({zone:I.zone})}catch(n){console.warn("[Boxity]",n)}document.body.classList.add("in-death"),Zx(),setTimeout(()=>{document.body.classList.remove("in-death"),Mf()},1800)}}function bf(){const n=performance.now();if(I.dying||n<I.lastShotAt||n<I.reloadUntil)return;if((I.zone==="plane"||I.heli&&!I.heli.combat)&&I.activeSlot!==3){(!I.blockedFireToastAt||n-I.blockedFireToastAt>2500)&&(I.blockedFireToastAt=n,wt("🚫 Sin disparar a bordo · sáltate con [F] para atacar"));return}if(I.activeSlot===4){ry();return}if(I.activeSlot===3){ay();return}if(I.activeSlot===2){iy(n);return}const t=ft.spec;if(!t||ft.kind!=="gun")return;const i=gs(t.id);if(!i)return;if(i.mag<=0){Ia();return}I.lastShotAt=n+6e4/t.rpm,i.mag-=1,Ud(t.id),je.rig.playShot();const r=t.pellets??1,s=kt.getWorldPosition(new b),a=kt.getWorldDirection(new b),o=I.aiming?.35:1;for(let c=0;c<r;c++){const l=a.clone();l.x+=(Math.random()-.5)*t.spread*2*o,l.y+=(Math.random()-.5)*t.spread*2*o,l.z+=(Math.random()-.5)*t.spread*2*o,l.normalize(),ny(s,l,t)}Ki(),jn()}function Tf(n){for(const e of pt){let t=n;for(;t;){if(e.mesh===t)return e;t=t.parent}}return null}function qu(n){let e=n;for(;e;){for(const t of Yi)if(t.body===e)return t;e=e.parent}return null}function ny(n,e,t){const i=new $l(n,e,.1,t.range),r=pt.filter(u=>u.alive&&dc(u)).map(u=>u.mesh),s=i.intersectObjects(r,!0),a=i.intersectObjects(me.children,!0).filter(u=>!r.includes(u.object)&&qu(u.object)!==I.heli),o=a.length?a[0]:null,c=s.length?s[0]:null,l=o?qu(o.object):null;if(l&&l.combat&&l.alive&&(!c||o.distance<c.distance)){cf(l,t.dmg),ui(o.point,16765562,6,3.4,.05,.35);return}const f=c&&(!o||c.distance<o.distance)?c.point:o?o.point:n.clone().addScaledVector(e,t.range);if(gf(n,f),c&&(!o||c.distance<o.distance)){const u=Tf(c.object);if(u){let d=t.dmg;const p=c.distance;t.id==="shotgun"&&(d*=p<=8?1:Math.max(.15,1-(p-8)/12)),t.id==="sniper"&&(d*=p>=20?1.25:1),Nr(u,d),ui(c.point,13777723,6,3,.05,.4),Xx()}}else o&&ui(o.point,16765562,5,3,.04,.3)}function dc(n){return un!=="teams"?!0:n.team!==I.team}function Nr(n,e,t=null){if(n.alive&&(n.hp-=e,n.hitAt=performance.now(),n.hp<=0)){if(n.alive=!1,n.mesh.visible=!1,n.heli&&n.heliSeat>=0&&n.heliSeat<n.heli.seats.length&&(n.heli.seats[n.heliSeat]=null),n.heli=null,n.heliSeat=-1,t)t.roundKills+=1;else{I.kills+=1,ee.money+=100*(Fn?.id==="magnet"&&performance.now()<Fn.until?2:1),Ki(),Ra(),wt("💥 Eliminaste a "+n.name+" (+$100)");try{nc(ee.kills),rc({kills:ee.kills,money:ee.money})}catch(i){console.warn("[Boxity]",i)}jn()}n.respawnAt=performance.now()+6e3}}function iy(n){n<I.meleeUntil||(I.meleeUntil=n+450,je.rig.playMelee(),gl(!1),setTimeout(()=>{const e=kt.getWorldPosition(new b),t=kt.getWorldDirection(new b),i=ft.spec??Aa.fists,r=new $l(e,t,.1,i.range??2.6),s=pt.filter(o=>o.alive&&dc(o)).map(o=>o.mesh),a=r.intersectObjects(s,!0);if(a.length){const o=Tf(a[0].object);o&&(Nr(o,i.dmg??12),gl(!0))}},140))}function Ia(){const n=ft.spec;if(!n||ft.kind!=="gun"||n.mag==null)return;const e=performance.now();if(e<I.reloadUntil)return;const t=gs(n.id);if(!t||t.reserve<=0||t.mag>=n.mag)return;I.aiming=!1;const i=ee.perks.fastReload?1100:1700;I.reloadUntil=e+i,Gx(),je.rig.playReload(i),setTimeout(()=>{const r=Math.min(n.mag-t.mag,t.reserve);t.mag+=r,t.reserve-=r,jn(),Ki()},i-200)}const Xn=[],Js=[];function ry(){const n=performance.now();if(n<I.useUntil)return;const e=I.activeItem.explosive;if((ee.items[e]??0)<=0)return;I.useUntil=n+700,ee.items[e]-=1,je.rig.playThrow(600);const t=kt.getWorldPosition(new b),i=kt.getWorldDirection(new b),r=Ql(e);r.position.copy(t).addScaledVector(i,.5),me.add(r),e==="c4"?(Xn.push({mesh:r,kind:"c4",vel:i.clone().multiplyScalar(9).add(new b(0,3,0)),bornAt:n,stuck:!1,done:!1}),wt("📡 C4 lanzado — detonas con [Q]")):e==="dynamite"?(r.position.set(Ye.position.x,Math.max(.1,Ye.position.y-1.4),Ye.position.z),Xn.push({mesh:r,kind:"dynamite",bornAt:n,fuse:3e3,done:!1}),wt("💣 Dinamita plantada (3s)")):Xn.push({mesh:r,kind:e,vel:i.clone().multiplyScalar(13).add(new b(0,5,0)),bornAt:n,fuse:e==="grenade"?2500:1500,done:!1}),jn(),Ki()}function sy(){const n=Xn.find(e=>e.kind==="c4"&&!e.done);n&&(ya(n.mesh.position,90,7),me.remove(n.mesh),n.done=!0)}function ya(n,e,t,i=null){ec(),ui(n,16752698,26,9,.14,.7),ui(n,5592405,16,4,.22,1.2);const r=new Zl(16755268,30,t*4);r.position.copy(n),me.add(r),setTimeout(()=>me.remove(r),120);for(const a of pt){if(!a.alive)continue;const o=a.pos.distanceTo(n);o<t&&Nr(a,e*(1-o/t),i)}for(const a of Yi){if(!a.combat||!a.alive)continue;const o=a.body.position.distanceTo(n),c=t+3;o<c&&cf(a,e*(1-o/c))}const s=Ye.position.distanceTo(n);s<t&&va(e*(1-s/t),n)}function ay(){const n=performance.now();if(n<I.useUntil)return;const e=I.activeItem.heal;(ee.items[e]??0)<=0||(I.useUntil=n+1600,je.rig.playHeal(1400),setTimeout(()=>{ee.items[e]-=1;const t=e==="medkit"?.6:.25;I.hp=Math.min(I.maxHp,I.hp+I.maxHp*t),Fd(),wt("🏥 +"+Math.round(I.maxHp*t)+" HP"),jn(),Ki()},1300))}function Af(){const n=Object.keys(ee.abilities);if(!n.length){wt("⚡ Compra una habilidad en la tienda");return}const e=n[I.abilityIdx??0]??n[0],t=Fx[e];if(!t)return;const i=performance.now(),r=Ox(ee.abilityLevels[e]??1);Fn&&i<Fn.until&&Fn.id===e||(Fn={id:e,until:i+r},Od(),wt(t.icon+" "+t.name+" activa ("+Math.round(r/1e3)+"s)"),e==="quake"&&ya(Ye.position.clone(),40,8),e==="leap"&&(I.vel.y=14),Y.ability&&(Y.ability.textContent="⚡ [F] "+t.name))}const oy=ff.map(n=>({x:n.x,y:it,z:n.z,r:2.8,label:n.label,kind:n.kind}));let Dt=null;function ly(){Dt=null;const n=Ye.position;for(const i of oy)if(Math.hypot(n.x-i.x,n.z-i.z)+Math.abs(n.y-i.y)*.5<i.r){Dt=i;break}if(!Dt&&I.zone==="plane"&&(Dt={label:"🪂 Saltar al Pueblo [E]",kind:"jump"}),!Dt&&!I.heli)for(const i of Yi){if(i.combat&&!i.alive)continue;if(Math.hypot(n.x-i.body.position.x,n.z-i.body.position.z)+Math.abs(n.y-i.body.position.y)*.4<5){Dt={label:"🚁 Abordar helicóptero [F]",kind:"info"};break}}if(I.heli&&(Dt={label:"🚁 [F] Saltar del helicóptero",kind:"info"}),!Dt){for(const i of xs)if(Math.hypot(n.x-i.wx,n.z-i.wz)<2.4){Dt={label:i.open?"🚪 Cerrar puerta [F]":"🚪 Abrir puerta [F]",kind:"door"};break}}const e=cy(),t=pf?"":"🎥 Haz clic para capturar el mouse · WASD moverse · Shift correr · Espacio saltar · ";Y.roomStatus&&(Y.roomStatus.textContent=t+(Dt?Dt.label+" · ":"")+e)}function cy(){const n=Ye.position,e=Math.round(At.euclideanModulo(je.vision.yaw,Math.PI*2)*180/Math.PI),t={x:-Math.sin(je.vision.yaw),z:-Math.cos(je.vision.yaw)};let i=null,r=.7;for(const s of df){const a=s.x-n.x,o=s.z-n.z,c=Math.hypot(a,o)||1,l=a/c*t.x+o/c*t.z,f=Math.acos(At.clamp(l,-1,1));f<r&&(r=f,i=s.name)}return"🎥 yaw "+e+"°"+(i?" · Mirando: "+i:"")}function uy(){return In.active?"⏳ Iniciando partida...":Ur?"🔥 ¡Combate abierto!":"⏳ Esperando jugadores: "+(pt.length+1+an.size)+"/16 — pulsa [B]"}function Rf(n){An=n,Y.shopModal&&(Y.shopModal.hidden=!1),Y.shopTitle&&(Y.shopTitle.textContent=n==="weapons"?"🔫 Tienda de Armas":n==="gear"?"🎒 Tienda de Equipamiento":"⚙️ Tienda de Mejoras"),Oi=n==="weapons"?"gun1":n==="gear"?"explosive":"perks",fc(),je.exitLock(),st.clear(),zn=!1}function Ma(){An=null,Y.shopModal&&(Y.shopModal.hidden=!0)}Y.shopClose&&Y.shopClose.addEventListener("click",Ma);let Oi="gun1";function fc(){if(!Y.shopTabs||!Y.shopItems)return;const n=Y.shopTabs,e=Y.shopItems;n.innerHTML="",e.innerHTML="";const t=An==="weapons"?[["melee","👊 Lucha"],["gun1","🔫 Pistolas"],["gun2","🔥 Armas"],["ammo","🧰 Munición"]]:An==="gear"?[["explosive","💣 Bombas"],["heal","🏥 Curaciones"]]:[["perks","⚙️ Mejoras"]];for(const[r,s]of t){const a=document.createElement("button");a.className="shop-tab"+(Oi===r?" active":""),a.textContent=s,a.addEventListener("click",()=>{Oi=r,fc()}),n.appendChild(a)}const i=[];if(An==="perks")for(const r of Fv)i.push({kind:"perk",id:r.id,label:r.name,price:r.price,spec:r});else if(An==="weapons")if(Oi==="ammo")i.push({kind:"ammoBuy",id:"pistol",label:"Caja Balas de Pistola (+90)",price:40},{kind:"ammoBuy",id:"ak27",label:"Munición Rifle/Ametralladora (+120)",price:80},{kind:"ammoBuy",id:"shotgun",label:"Cartuchos de Escopeta (+60)",price:60},{kind:"ammoBuy",id:"sniper",label:"Balas de Francotirador (+40)",price:100});else for(const r of Pd.filter(s=>s.slot===Oi))i.push({kind:"weapon",id:r.id,label:r.name,price:r.price,spec:r});else{An==="gear"&&Oi==="explosive"&&!ee.bombUnlock&&i.push({kind:"bombUnlock",id:"bombs",label:"💣 Desbloquear Bombas (permanente)",price:150,spec:{desc:"Reapareces siempre con bombas recargadas gratis."}});for(const r of Dd.filter(s=>s.slot===Oi))i.push({kind:"item",id:r.id,label:r.name,price:r.price,spec:r})}for(const r of i){const s=document.createElement("div");s.className="shop-row";const a=document.createElement("div");a.className="shop-info";const o=document.createElement("b");if(o.textContent=r.label,a.appendChild(o),r.spec?.desc){const u=document.createElement("span");u.textContent=r.spec.desc,a.appendChild(u)}s.appendChild(a);const c=document.createElement("button");c.className="small-button";const l=r.kind==="weapon"&&ee.owned[r.spec.slot]?.includes(r.id),f=r.kind==="perk"&&ee.perks[r.id]||r.kind==="bombUnlock"&&ee.bombUnlock;l?(c.textContent="Equipar",c.addEventListener("click",()=>{const u=["melee","gun1","gun2"].indexOf(r.spec.slot);I.slotIdx[r.spec.slot]=ee.owned[r.spec.slot].indexOf(r.id),I.activeSlot=u,ft.id=null,xa(),Ma()})):f?(c.textContent="✓ Comprado",c.disabled=!0):(c.textContent="$"+r.price,c.disabled=ee.money<r.price,c.addEventListener("click",()=>dy(r))),s.appendChild(c),e.appendChild(s)}}function dy(n){if(ee.money<n.price){_l();return}if(ee.money-=n.price,Fd(),n.kind==="weapon"){ee.owned[n.spec.slot].includes(n.id)||ee.owned[n.spec.slot].push(n.id);const e=gs(n.id);e&&(e.reserve=Math.max(120,e.reserve)),wt("🔓 Compraste "+n.label)}else if(n.kind==="item")ee.items[n.id]=Math.min(n.spec.stack??3,(ee.items[n.id]??0)+1),ee.owned[n.spec.slot].includes(n.id)||ee.owned[n.spec.slot].push(n.id),wt("🎒 "+n.label+" x"+ee.items[n.id]);else if(n.kind==="perk")ee.perks[n.id]=!0,n.id==="vest"&&(I.maxHp=125,I.hp=Math.min(I.maxHp,I.hp+25)),wt("⚙️ Perk activado: "+n.label);else if(n.kind==="bombUnlock")ee.bombUnlock=!0,ee.items.grenade=fs.grenade?.stack??3,ee.owned.explosive.includes("grenade")||ee.owned.explosive.push("grenade"),wt("💣 ¡Bombas desbloqueadas para siempre! Reapareces con ellas recargadas.");else if(n.kind==="ammoBuy"){const e=gs(n.id);e&&(e.reserve=Math.max(120,e.reserve+(n.id==="ak27"?120:n.id==="sniper"?40:n.id==="shotgun"?60:90))),wt("🧰 Munición comprada")}Ki(),jn(),fc()}function jn(){if(!Y.hotbar)return;const n=vs;for(let t=0;t<n.length;t++){const i=Y.hotbar.querySelector('[data-slot="'+n[t]+'"]');if(!i)continue;i.classList.toggle("active",I.activeSlot===t);const r=i.querySelector(".slot-count");n[t]==="explosive"?r.textContent="x"+(ee.items[I.activeItem.explosive]??0):n[t]==="heal"?r.textContent="x"+(ee.items[I.activeItem.heal]??0):r.textContent=""}const e=ft.spec;if(ft.kind==="gun"&&e?.mag!=null){const t=gs(e.id);Y.ammo&&(Y.ammo.textContent=t?t.mag+" / "+t.reserve:"—")}else ft.kind==="item"&&Y.ammo?Y.ammo.textContent="x"+(ee.items[ft.id]??0):Y.ammo&&(Y.ammo.textContent="—");Y.weaponLabel&&(Y.weaponLabel.textContent=ft.id?Aa[ft.id]?.name??fs[ft.id]?.name??ft.id:"Puños / Muñequeras")}function Tl(){if(Y.health&&(Y.health.textContent=Math.round(I.hp)+" / "+I.maxHp),Y.money&&(Y.money.textContent="$"+ee.money),Y.kills&&(Y.kills.textContent=String(ee.kills)),Y.roomCount&&(Y.roomCount.textContent=pt.length+1+an.size+"/16"),Y.medkits&&(Y.medkits.textContent=String(ee.items.medkit??0)),Y.bombs&&(Y.bombs.textContent=String(ee.items.grenade??0)),Ur){const n=Math.max(0,yf-performance.now()),e=Math.floor(n/6e4),t=Math.floor(n%6e4/1e3);Y.roundClock&&(Y.roundClock.textContent="⏱ "+e+":"+String(t).padStart(2,"0")),n<=0&&fy()}if(un==="teams"&&Ur){const n=pt.filter(t=>t.team==="red").reduce((t,i)=>t+i.roundKills,0),e=pt.filter(t=>t.team==="blue").reduce((t,i)=>t+i.roundKills,0);Y.teamScore&&(Y.teamScore.hidden=!1,Y.teamScore.textContent="🔴 "+n+" vs "+e+" 🔵")}else Y.teamScore&&(Y.teamScore.hidden=!0)}function fy(){Ur=!1;const n=[{name:"TÚ (Jugador)",kills:ee.kills,me:!0},...pt.map(t=>({name:t.name,kills:t.roundKills,me:!1}))];n.sort((t,i)=>i.kills-t.kills);const e=[1e3,500,250];Y.podiumList&&(Y.podiumList.innerHTML="",n.slice(0,3).forEach((t,i)=>{const r=document.createElement("div");r.className="podium-row place-"+(i+1),r.textContent=["🥇","🥈","🥉"][i]+" "+t.name+" — "+t.kills+" kills",Y.podiumList.appendChild(r)})),n.slice(0,3).forEach((t,i)=>{t.me&&e[i]&&(ee.money+=e[i],wt("🏆 Premio: +$"+e[i]))}),Ki(),Y.podium&&(Y.podium.hidden=!1),Ti=!0,je.exitLock();try{nc(ee.kills),rc({kills:ee.kills,money:ee.money,round:"ended"})}catch(t){console.warn("[Boxity]",t)}}Y.podiumNext&&Y.podiumNext.addEventListener("click",()=>{Y.podium&&(Y.podium.hidden=!0),Ti=!1;for(const n of pt)n.roundKills=0;Da()});function Yu(n,e,t=.35,i=1.7){for(const r of["x","z","y"]){n[r]+=e[r];for(const s of Ht)n.x+t>s.min.x&&n.x-t<s.max.x&&n.z+t>s.min.z&&n.z-t<s.max.z&&n.y+i>s.min.y&&n.y<s.max.y&&(r==="y"?e.y<=0?(n.y=s.max.y,I.vel.y=0,I.grounded=!0):(n.y=s.min.y-i,I.vel.y=0):r!=="y"&&s.max.y-n.y<=.55&&I.vel.y<=.1?(n.y=s.max.y,I.vel.y=0,I.grounded=!0):e[r]>0?n[r]=s.min[r]-t:n[r]=s.max[r]+t)}}const ri={active:!1,x:0,y:0};function hy(){return un==="teams"?Wi[I.team==="blue"?"blue":"red"]:Wi.ffa}function py(n,e){if(I.dying)return;if(I.zone==="plane"&&!I.heli){const m=hy();if(m){const h=Ye.position;h.x>m.floor.min.x-.7&&h.x<m.floor.max.x+.7&&h.z>m.floor.min.z-.7&&h.z<m.floor.max.z+.7&&h.y>m.floor.min.y-2&&h.y<m.floor.max.y+3.5||(I.zone="town",Y.zone&&(Y.zone.textContent="Cayendo al Pueblo"))}}if(I.heli){Lv(n);return}const t=st.has("shiftleft")||st.has("shiftright");t&&I.aiming&&(st.has("keyw")||st.has("keya")||st.has("keys")||st.has("keyd"))&&(I.aiming=!1);let i=0,r=0;st.has("keyw")&&(r-=1),st.has("keys")&&(r+=1),st.has("keya")&&(i-=1),st.has("keyd")&&(i+=1),ri.active&&(i+=ri.x,r+=ri.y);const s=Math.hypot(i,r);s>1&&(i/=s,r/=s);const a=e<Mr.slideUntil,o=e<Mr.dashUntil;I.sliding=a;let c=(I.crouch?2.6:t?ee.perks.lightSprint?9.4:8.4:5.2)*(Fn?.id==="speed"&&e<Fn.until?1.5:1);a&&(c=rv),I.aiming&&(c*=.6);const l=Math.sin(je.vision.yaw),f=Math.cos(je.vision.yaw),u=(i*f+r*l)*c*n+(o?Mr.dashDir.x*Uu*n:0),d=(r*f-i*l)*c*n+(o?Mr.dashDir.z*Uu*n:0),p=I.grounded,g=I.vel.y;I.grounded=!1,Yu(Ye.position,new b(u,0,d)),I.vel.y-=hs*n,I.parachuteOpen&&(I.vel.y=Math.max(I.vel.y,-4.5)),st.has("keye")&&!I.grounded&&!I.parachuteOpen&&Ye.position.y<60&&I.vel.y<-3&&(I.parachuteOpen=!0,jx(),Jx(),wt("🪂 ¡Paracaídas abierto!")),Yu(Ye.position,new b(0,I.vel.y*n,0)),I.grounded&&!p&&g<-4&&je.rig.playLand(Math.min(1,-g/16)),Ye.position.y<-10&&(Ye.position.copy(ga),I.vel.set(0,0,0)),I.grounded&&I.parachuteOpen&&(I.parachuteOpen=!1,wt("🛬 Aterrizaje seguro")),st.has("space")&&I.grounded&&!An&&!Ti&&(I.vel.y=8.6,I.crouch=!1);const _=s>.1||a||o?t?1:.6:0;je.rig.setState({moving:_,sprinting:t&&_>0,crouch:I.crouch,airborne:!I.grounded,aiming:I.aiming,dying:I.dying,slideTilt:a?1:0}),kt.position.set(0,I.crouch||a?wv:sf,-.22),zn&&ft.kind==="gun"&&ft.spec?.auto&&bf()}function my(n){const e=[];!I.dying&&I.zone==="town"&&(un!=="teams"||I.team!==n.team)&&e.push({pos:Ye.position,isPlayer:!0});for(const t of pt)t===n||!t.alive||t.zone!=="town"||un==="teams"&&t.team===n.team||e.push({pos:t.pos,isPlayer:!1,bot:t});return e}const Qs=new $l;function Cf(n,e){const t=new b().subVectors(e,n),i=t.length();return i<1?!0:(Qs.set(n,t.normalize()),Qs.near=.1,Qs.far=Math.max(.2,i-.6),Qs.intersectObject(es,!0).length===0)}function gy(n){let e=null,t=1/0;for(const[i,r]of qv){const s=Ke.x+i,a=Ke.z+r,o=Math.hypot(s-n.pos.x,a-n.pos.z);o<t&&(t=o,e={x:s,z:a})}return e}function Ku(n,e,t){if(!e)return;const i=.4,r=t==="x"?n.pos.x+e:n.pos.x,s=t==="z"?n.pos.z+e:n.pos.z;for(const a of Ht)if(r+i>a.min.x&&r-i<a.max.x&&s+i>a.min.z&&s-i<a.max.z&&a.max.y>.3&&a.min.y<1.7)return;t==="x"?n.pos.x=At.clamp(r,Ke.x-92,Ke.x+92):n.pos.z=At.clamp(s,Ke.z-92,Ke.z+92)}function _y(n,e){n.grenadeCd=e+9e3;const t=Ql("grenade"),i=n.pos.clone().add(new b(0,1.6,0));t.position.copy(i),me.add(t);const r=n.lastKnown.clone().add(new b(0,.3,0)),s=i.distanceTo(r),a=new b().subVectors(r,i).normalize().multiplyScalar(Math.min(16,6+s*.45));a.y=Math.max(4,s*.35),Xn.push({mesh:t,kind:"grenade",vel:a,bornAt:e,fuse:2500,done:!1,killerBot:n})}function Pf(n,e){n.strafe=Math.random()<.5?1:-1;const t=my(n),i=n.pos.clone().add(new b(0,1.55,0));let r=null,s=1/0;for(const a of t){const o=n.pos.distanceTo(a.pos);o<s&&o<65&&Cf(i,a.pos.clone().add(new b(0,1.3,0)))&&(s=o,r=a)}if(n.target=r,n.targetIsPlayer=r?r.isPlayer:!1,n.seesPlayer=!!r,r&&(n.lastKnown.copy(r.pos),n.lastSeenAt=e),!n.heli&&(n.hp<38&&e>n.healUntil&&(!r||s>9)?(n.healUntil=e+2600,n.slot="heal"):n.slot==="heal"&&e>n.healUntil&&(n.slot=n.ammo.ak27>0?"ak27":"pistol"),n.slot==="pistol"&&n.ammo.pistol<=0&&(n.slot="melee",n.reloadAt=e+2200),n.reloadAt&&e>=n.reloadAt&&(n.ammo.ak27=30,n.reloadAt=0,n.slot!=="heal"&&(n.slot="ak27")),!n.seesPlayer&&e-n.lastSeenAt<2600&&e>=n.grenadeCd&&n.pos.distanceTo(n.lastKnown)<34&&_y(n,e),un==="teams"&&Math.random()<.05))for(const a of lc){const o=a.heli;if(!o.alive||n.pos.distanceTo(o.body.position)>42)continue;const c=o.seats.findIndex(l=>l==null);if(!(c<0)){o.seats[c]=1,n.heli=o,n.heliSeat=c,n.heliUntil=e+14e3+Math.random()*1e4;break}}}function Lf(n,e,t){const i=n.target;if(!i||!n.seesPlayer||n.slot==="heal")return;if(n.targetIsPlayer){if(I.dying||I.zone!=="town"){n.target=null;return}}else if(!i.bot.alive){n.target=null;return}const r=n.targetIsPlayer?Ye.position:i.bot.pos,s=n.pos.distanceTo(r),a=n.pos.clone().add(new b(0,1.55,0));if(n.slot==="melee"){s<2.2&&t>=n.nextShot&&(n.nextShot=t+650,s<45&&gl(!1),n.targetIsPlayer?va(13,n.pos):Nr(i.bot,18,n));return}if(t<n.nextShot)return;if(n.burstLeft<=0){n.burstLeft=n.slot==="ak27"?3+Math.floor(Math.random()*4):1,n.nextShot=t+(n.slot==="ak27"?350+Math.random()*450:500+Math.random()*400);return}if(n.nextShot=t+(n.slot==="ak27"?110:320),n.burstLeft--,n.ammo[n.slot]<=0){n.burstLeft=0;return}const o=r.clone().add(new b(0,1.3,0));if(!Cf(a,o)){n.seesPlayer=!1;return}n.ammo[n.slot]--,gf(a,o,16746598);const c=n.slot==="ak27"?"ak27":"pistol";s<48&&Math.random()<.55&&Ud(c);let l=!0;n.targetIsPlayer&&I.vel&&(l=Math.hypot(I.vel.x??0,I.vel.z??0)>4);const f=Math.max(.15,(1-s/75)*(n.accuracyMul??1)*(l?.75:1));Math.random()<f*.55&&(n.targetIsPlayer?va(n.slot==="ak27"?8:5,n.pos):Nr(i.bot,(n.slot==="ak27"?8:5)*1.4,n))}function xy(n,e,t,i,r){const s=Math.min(1,i/4.5);n.walkT+=e*(6+s*8)*Math.max(.25,s);const a=Math.sin(n.walkT)*.55*s;n.legL&&(n.legL.rotation.x=a),n.legR&&(n.legR.rotation.x=-a);const o=Math.min(1,e*8);n.armL&&(n.armL.rotation.x=At.lerp(n.armL.rotation.x,r?-1.15:-a*.7,o)),n.armR&&(n.armR.rotation.x=At.lerp(n.armR.rotation.x,r?-1.3:a*.7,o))}function vy(n,e,t){const i=n.heli;if(!i||!i.alive){i&&n.heliSeat>=0&&n.heliSeat<i.seats.length&&(i.seats[n.heliSeat]=null),i&&n.pos.set(i.body.position.x,.1,i.body.position.z),n.heli=null,n.heliSeat=-1;return}if(n.heliSeat===0){i.engine=1;const r=Ye.position.x-i.body.position.x,s=Ye.position.z-i.body.position.z,a=Math.hypot(r,s)||1;let c=Math.atan2(-r,-s)-i.yaw;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;i.yaw+=At.clamp(c,-1.2*e,1.2*e),i.speed+=((a>25?13:0)-i.speed)*Math.min(1,e*1.2),i.vy+=((22-i.body.position.y)*.4-i.vy)*Math.min(1,e*2);const l=-Math.sin(i.yaw),f=-Math.cos(i.yaw);i.body.position.x=At.clamp(i.body.position.x+l*i.speed*e,Ke.x-92,Ke.x+92),i.body.position.z=At.clamp(i.body.position.z+f*i.speed*e,Ke.z-92,Ke.z+92),i.body.position.y=At.clamp(i.body.position.y+i.vy*e,2,60),i.tilt.pitch=At.lerp(i.tilt.pitch,-i.speed/24*.2,Math.min(1,e*3)),i.tilt.roll=At.lerp(i.tilt.roll,0,Math.min(1,e*3)),i.body.rotation.set(i.tilt.pitch,i.yaw,i.tilt.roll,"YXZ")}else i.engine=Math.max(i.engine,.6);if(n.pos.copy(i.body.position).add(uc(i,n.heliSeat)),n.mesh.position.copy(n.pos),n.mesh.rotation.y=i.yaw+Math.PI,n.legL&&(n.legL.rotation.x=.35),n.legR&&(n.legR.rotation.x=.35),t>=n.nextThink&&(n.nextThink=t+500,Pf(n,t)),n.target&&n.seesPlayer&&Lf(n,e,t),n.heliSeat!==0&&t>=n.heliUntil){i.seats[n.heliSeat]=null;const r=new b(Math.cos(i.yaw),0,-Math.sin(i.yaw)).multiplyScalar(4.5);n.pos.set(i.body.position.x+r.x,.1,i.body.position.z+r.z),n.heli=null,n.heliSeat=-1}}function yy(n,e,t){let i=0,r=0,s=!1,a=0;const o=n.slot==="heal"&&t<n.healUntil,c=n.target,l=c?n.targetIsPlayer?Ye.position:c.bot.pos:null;if(o){const u=gy(n);if(u){const d=u.x-n.pos.x,p=u.z-n.pos.z,g=Math.hypot(d,p);g>2&&(i=d/g,r=p/g,a=5.2)}}else if(l&&n.seesPlayer){s=!0;const u=l.x-n.pos.x,d=l.z-n.pos.z,p=Math.hypot(u,d)||1;n.yaw=Math.atan2(u,d);const g=u/p,_=d/p,m=n.slot==="melee"?p>1.6?5:0:p>16?4.6:p<7?-2.6:0;i=g*m-_*n.strafe*2.4,r=_*m+g*n.strafe*2.4,a=Math.min(6,Math.hypot(i,r)),t-n.hitAt<700&&t>=n.dashCd&&(n.dashCd=t+2600,n.dashUntil=t+380,n.dashDir={x:-_*n.strafe,z:g*n.strafe}),t>=n.jumpCd&&Math.random()<.015&&(n.jumpCd=t+1800+Math.random()*1600,n.jumpUntil=t+550)}else if(l){const u=l.x-n.pos.x,d=l.z-n.pos.z,p=Math.hypot(u,d)||1;p>3&&(i=u/p,r=d/p,a=5.2,n.yaw=Math.atan2(u,d))}else n.yaw+=Math.sin(t*4e-4+pt.indexOf(n))*e*.7,i=Math.sin(n.yaw)*2.2,r=Math.cos(n.yaw)*2.2,a=2.2;if(n.dashUntil&&t<n.dashUntil?(i=n.dashDir.x*9,r=n.dashDir.z*9,a=9):n.dashUntil=0,a>.01){const u=Math.max(.001,Math.hypot(i,r)),d=Math.min(a,6)*(n.speedMul??1)*e;Ku(n,i/u*d,"x"),Ku(n,r/u*d,"z")}n.pos.y=0;let f=.1;n.jumpUntil&&t<n.jumpUntil?f=.1+Math.abs(Math.sin((n.jumpUntil-t)/550*Math.PI))*.9:n.jumpUntil=0,n.mesh.position.set(n.pos.x,f,n.pos.z),n.mesh.rotation.y=n.yaw,xy(n,e,t,a,s),Lf(n,e,t),o&&t>=n.nextHealTick&&(n.nextHealTick=t+400,n.hp=Math.min(100,n.hp+6))}function My(n,e){for(const t of pt){if(!t.alive){e>=t.respawnAt&&(t.alive=!0,t.hp=100,t.mesh.visible=!0,t.zone="town",t.heli=null,t.heliSeat=-1,t.ammo={ak27:30,pistol:12},t.slot="ak27",t.burstLeft=0,t.reloadAt=0,t.pos.set(Ke.x+(Math.random()-.5)*90,0,Ke.z+(Math.random()-.5)*90));continue}if(t.zone==="plane")if(e>=t.dropAt){const i=Ir[pt.indexOf(t)%Ir.length];t.pos.set(Ke.x+i[0]+(Math.random()-.5)*8,0,Ke.z+i[1]+(Math.random()-.5)*8),t.zone="town"}else{t.mesh.position.copy(t.pos);continue}if(t.heli){vy(t,n,e);continue}e>=t.nextThink&&(t.nextThink=e+350+Math.random()*500,Pf(t,e)),yy(t,n,e)}}function Sy(n,e){for(const t of Xn)if(!t.done){if(t.kind==="c4"){t.stuck||(t.vel.y-=hs*n,t.mesh.position.addScaledVector(t.vel,n),t.mesh.position.y<=.1&&(t.mesh.position.y=.1,t.stuck=!0));continue}if(t.kind==="dynamite"){e-t.bornAt>=t.fuse&&(ya(t.mesh.position,100,8),t.done=!0,me.remove(t.mesh));continue}t.vel.y-=hs*n,t.mesh.position.addScaledVector(t.vel,n),t.mesh.rotation.x+=n*6,(t.mesh.position.y<=.12||e-t.bornAt>=t.fuse)&&(t.kind==="molotov"?(Js.push({pos:t.mesh.position.clone(),until:e+5e3}),ui(t.mesh.position,16742195,18,4,.12,1),ec()):ya(t.mesh.position,90,7,t.killerBot??null),t.done=!0,me.remove(t.mesh))}for(let t=Xn.length-1;t>=0;t--)Xn[t].done&&Xn.splice(t,1);for(let t=Js.length-1;t>=0;t--){const i=Js[t];if(e>=i.until){Js.splice(t,1);continue}Math.random()<n*8&&ui(i.pos.clone().add(new b((Math.random()-.5)*3,.2,(Math.random()-.5)*3)),16742195,2,1.5,.08,.4),Math.hypot(Ye.position.x-i.pos.x,Ye.position.z-i.pos.z)<3&&Ye.position.y<2&&va(14*n,i.pos);for(const r of pt)r.alive&&Math.hypot(r.pos.x-i.pos.x,r.pos.z-i.pos.z)<3&&Nr(r,16*n)}}function Ey(n){for(let e=oa.length-1;e>=0;e--){const t=oa[e];t.life-=n,t.line.material.opacity=Math.max(0,t.life/.09),t.life<=0&&(me.remove(t.line),t.line.geometry.dispose(),oa.splice(e,1))}for(let e=br.length-1;e>=0;e--){const t=br[e];if(t.userData.life-=n,t.userData.life<=0){me.remove(t),br.splice(e,1);continue}t.userData.vel.y-=hs*.4*n,t.position.addScaledVector(t.userData.vel,n)}for(let e=wr.length-1;e>=0;e--){const t=wr[e];if(t.userData.life-=n,t.userData.life<=0){me.remove(t),wr.splice(e,1);continue}t.userData.vel.y-=hs*n,t.position.addScaledVector(t.userData.vel,n),t.rotation.x+=t.userData.spin.x*n,t.rotation.y+=t.userData.spin.y*n}for(const e of ac){e.seats&&(e.engine=Math.max(0,e.engine-n*.5));const t=e.seats?2+e.engine*28:7;e.rotor.rotation.y+=n*t,e.tailRotor.rotation.x+=n*t*1.7}for(const e of Yi)ms(e);Cv(now)}function wy(n){for(const[e,t]of an){const i=vf.get(e);if(i&&Object.assign(t.target,i),t.target.heli){const{h:a,seat:o}=t.target.heli;t.root.position.copy(a.body.position).add(uc(a,o)),t.root.rotation.y=a.yaw+Math.PI,t.root.scale.y=1;continue}t.root.position.lerp(new b(t.target.x,t.target.y,t.target.z),Math.min(1,n*8));const s=t.target.yaw+Math.PI-t.root.rotation.y;t.root.rotation.y+=Math.atan2(Math.sin(s),Math.cos(s))*Math.min(1,n*8),t.root.scale.y=t.target.crouch?.7:1}}const rt=Y.minimap?Y.minimap.getContext("2d"):null;function by(){if(!rt)return;const n=Y.minimap.width,e=n/210;rt.clearRect(0,0,n,n),rt.save();const t=Ye.position;if(rt.translate(n/2,n/2),rt.rotate(-je.vision.yaw),t.x>1500){const s=Ke.x-t.x,a=Ke.z-t.z;rt.fillStyle="#6f7d54",rt.fillRect((s-100)*e,(a-100)*e,200*e,200*e),rt.fillStyle="#3b3f45";for(const o of[-75,-25,25,75])rt.fillRect((s+o-6)*e,(a-100)*e,12*e,200*e),rt.fillRect((s-100)*e,(a+o-6)*e,200*e,12*e);rt.fillStyle="#4e7a3a",rt.fillRect((s-17)*e,(a-17)*e,34*e,34*e),rt.fillStyle="#2e3338",rt.beginPath(),rt.arc((s-8)*e,(a+8)*e,6*e,0,Math.PI*2),rt.fill()}else{const s=-38-t.x,a=0-t.z;rt.fillStyle="#9aa2ad",rt.fillRect((s-20)*e,(a-13)*e,40*e,26*e)}const r=performance.now();for(const s of pt)!s.alive||r>=s.markedUntil||(rt.fillStyle=dc(s)?"#e23b3b":"#3bd26b",rt.beginPath(),rt.arc((s.pos.x-t.x)*e,(s.pos.z-t.z)*e,3,0,Math.PI*2),rt.fill());for(const[,s]of an)s.target.zone==="town"&&(rt.fillStyle="#3bd26b",rt.beginPath(),rt.arc((s.target.x-t.x)*e,(s.target.z-t.z)*e,3,0,Math.PI*2),rt.fill());rt.restore(),rt.fillStyle="#ffffff",rt.beginPath(),rt.moveTo(n/2,n/2-6),rt.lineTo(n/2-4,n/2+5),rt.lineTo(n/2+4,n/2+5),rt.fill()}let So=0,Eo=0;function Ty(n,e){if(Zv(e),!Ti&&!An&&py(n,e),My(n,e),Sy(n,e),Uv(n),Ey(n),wy(n),ly(),je.update(n,e),So-=n,So<=0&&(So=.15,Tl(),jn(),by()),Eo-=n,Eo<=0){Eo=.12;try{const t=I.heli?I.heliSeat===0?{id:I.heli.id,x:I.heli.body.position.x,y:I.heli.body.position.y,z:I.heli.body.position.z,yaw:I.heli.yaw,pitch:I.heli.tilt.pitch,roll:I.heli.tilt.roll,seats:I.heli.seats.map(i=>i==null?0:1)}:{id:I.heli.id,seat:I.heliSeat}:null;Hd({x:Ye.position.x,y:Ye.position.y,z:Ye.position.z,yaw:je.vision.yaw,crouch:I.crouch,zone:I.zone,hp:Math.round(I.hp),team:I.team,weapon:ft.id,heli:t,proportions:Nf?.proportions??null})}catch(t){console.warn("[Boxity]",t)}}aa>0&&(aa-=n,aa<=0&&Ov()),kt.parent!==Ye&&Ye.add(kt),Number.isFinite(kt.position.x+kt.position.y+kt.position.z)||kt.position.set(0,sf,-.22),kt.rotation.z=0,je.rig.rig.visible=!0}let Al=performance.now();function Df(){requestAnimationFrame(Df);const n=performance.now(),e=Math.min(.1,(n-Al)/1e3);Al=n;try{Ty(e,n),ps.render(me,kt)}catch(t){console.warn("[frame]",t);try{ps.render(me,kt)}catch{}}}function ys(){return!Ti&&!An&&!I.dying}function Ua(n=performance.now()){ys()&&(n<I.reloadUntil||n<I.useUntil||bf())}function hc(){ys()&&Dt&&(Dt.kind==="jump"?$v():Dt.kind==="door"?hf():(Dt.kind==="weapons"||Dt.kind==="gear"||Dt.kind==="perks")&&Rf(Dt.kind))}function pc(n=performance.now()){if(!ys())return;const e=st.has("shiftleft")||st.has("shiftright");lv(Mr,n,{grounded:I.grounded,sprinting:e})?(qx(),je.rig.playDash(650)):I.crouch=!I.crouch}function mc(n=performance.now()){if(!ys())return;let e=0,t=0;st.has("keyw")&&(t-=1),st.has("keys")&&(t+=1),st.has("keya")&&(e-=1),st.has("keyd")&&(e+=1),!e&&!t&&(t=-1);const i=je.vision.yaw,r=Math.sin(i),s=Math.cos(i),a=e*s+t*r,o=t*s-e*r;cv(Mr,n,a,o)&&(Yx(),je.rig.playDash(300))}window.addEventListener("keydown",n=>{const e=n.code.toLowerCase();if(e==="escape"){try{qd(),Yd(!0)}catch(t){console.warn("[Boxity] escape",t)}je.exitLock(),st.clear(),zn=!1,I.aiming=!1,Ma();return}if(!n.repeat){if(e==="space"&&Y.podiumNext&&Ti){Y.podiumNext.click();return}if(An){(e==="keye"||e==="enter")&&Ma();return}if(!Ti){if(st.add(e),e.startsWith("digit")){const t=Number(e.slice(5));t>=1&&t<=5&&La(t-1);return}switch(e){case"keye":Dt?hc():ft.kind==="gun"&&(I.aiming=!I.aiming);break;case"keyf":if(I.heli){uf();break}if(Pv())break;Dt&&Dt.kind!=="door"&&Dt.kind!=="jump"?Rf(Dt.kind):hf();break;case"keyr":Ia();break;case"keyc":pc();break;case"keyv":mc();break;case"keyt":je.rig.playInspect(1800);break;case"keyg":je.rig.playCelebrate(1200),Ra();break;case"keyq":I.heli||(zn=!0,Ua());break;case"keyb":Xn.some(t=>t.kind==="c4"&&!t.done)?sy():Ef();break;case"keym":If();break}}}});window.addEventListener("keyup",n=>{const e=n.code.toLowerCase();st.delete(e),e==="keyq"&&(zn=!1)});window.addEventListener("mousedown",n=>{Ti||An||n.target&&n.target!==_a&&!_a.contains(n.target)&&n.target.closest&&n.target.closest("#hud, #shop-modal, #quick-bar, #hotbar, #mode-panel, #podium, #touch-controls")||(window.focus(),je.requestLock(),n.button===0?(zn=!0,Ua()):n.button===2&&(I.aiming=!0))});window.addEventListener("mouseup",n=>{n.button===0&&(zn=!1),n.button===2&&(I.aiming=!1)});window.addEventListener("contextmenu",n=>n.preventDefault());window.addEventListener("pagehide",()=>{try{Ca()}catch{}});window.addEventListener("beforeunload",()=>{try{Ca()}catch{}});document.addEventListener("visibilitychange",()=>{try{document.hidden?Ca():ic()}catch{}});function If(){const n=kx();Y.mute&&(Y.mute.textContent=n?"🔇":"🔊")}Y.mute&&Y.mute.addEventListener("click",If);Y.hotbar&&Y.hotbar.querySelectorAll("[data-slot]").forEach(n=>{n.addEventListener("click",()=>{const t=["melee","gun1","gun2","explosive","heal"].indexOf(n.dataset.slot);t>=0&&La(t)})});Y.quickBar&&Y.quickBar.querySelectorAll("[data-action]").forEach(n=>{n.addEventListener("click",e=>{e.stopPropagation();const t=n.dataset.action;t==="slide"?pc():t==="dash"?mc():t==="aim"?I.aiming=!I.aiming:t==="reload"?Ia():t==="ability"?Af():t==="interact"?hc():t==="attack"?Ua():t==="jump"&&I.grounded&&(I.vel.y=8.6)})});window.addEventListener("wheel",n=>{if(!ys())return;const e=[0,1,2,3,4].filter(s=>{const a=vs[s];return a==="melee"?!0:a==="gun1"||a==="gun2"?(ee.owned[a]?.length??0)>0:ee.owned[a].some(o=>(ee.items[o]??0)>0)});if(e.length<2)return;const t=e.indexOf(I.activeSlot),i=t>=0?t:0,r=e[(i+(n.deltaY>0?1:e.length-1))%e.length];r!==I.activeSlot&&La(r)},{passive:!0});const Jt={moveId:null,lookId:null,lx:0,ly:0};let ju=!1;function Uf(){ju||!Y.touchControls||(ju=!0,Y.touchControls.hidden=!1)}function Ay(){return"ontouchstart"in window&&(window.innerWidth<=900||navigator.maxTouchPoints>1&&window.innerWidth<=1280)}Ay()&&Uf();window.addEventListener("touchstart",Uf,{once:!0,passive:!0});const ea=Y["move-pad"]??Y.movePad;if(ea){let t=function(a,o){n&&(n.style.transform="translate("+a*e+"px,"+o*e+"px)")},i=function(a){for(const o of a.changedTouches)if(o.identifier===Jt.moveId){const c=ea.getBoundingClientRect();let l=(o.clientX-(c.left+c.width/2))/e,f=(o.clientY-(c.top+c.height/2))/e;const u=Math.hypot(l,f);u>1&&(l/=u,f/=u),ri.active=!0,ri.x=l,ri.y=f,t(l,f)}else o.identifier===Jt.lookId&&(je.touchLook(o.clientX-Jt.lx,o.clientY-Jt.ly),Jt.lx=o.clientX,Jt.ly=o.clientY);a.preventDefault()},r=function(a){for(const o of a.changedTouches){const c=ea.getBoundingClientRect();o.clientX>=c.left-20&&o.clientX<=c.right+20&&o.clientY>=c.top-20&&o.clientY<=c.bottom+20&&Jt.moveId===null?Jt.moveId=o.identifier:Jt.lookId===null&&(Jt.lookId=o.identifier,Jt.lx=o.clientX,Jt.ly=o.clientY)}},s=function(a){for(const o of a.changedTouches)o.identifier===Jt.moveId?(Jt.moveId=null,ri.active=!1,ri.x=0,ri.y=0,t(0,0)):o.identifier===Jt.lookId&&(Jt.lookId=null)};var Cy=t,Py=i,Ly=r,Dy=s;const n=Y["joy-knob"]??Y.joyKnob,e=55;ea.addEventListener("touchstart",r,{passive:!0}),window.addEventListener("touchmove",i,{passive:!1}),window.addEventListener("touchend",s),window.addEventListener("touchcancel",s)}const Zu=document.getElementById("fight-pad");Zu&&Zu.querySelectorAll("button[data-action]").forEach(n=>{const e=n.dataset.action;n.addEventListener("touchstart",t=>{t.preventDefault(),t.stopPropagation(),e==="attack"?(zn=!0,Ua()):e==="jump"?(st.add("space"),setTimeout(()=>st.delete("space"),120)):e==="interact"?hc():e==="aim"?I.aiming=!I.aiming:e==="reload"?Ia():e==="slide"?pc():e==="dash"?mc():e==="ability"?Af():e==="slot"?La(I.activeSlot):e==="parachute"&&(I.parachuteOpen=!0)},{passive:!1}),n.addEventListener("touchend",t=>{e==="attack"&&(zn=!1)})});let Nf=null;function Sa(){if(!Sa.done){Sa.done=!0;try{Bd()}catch(n){console.warn("[Boxity] init",n)}try{ef().then(n=>{if(!n)return;Nf=n;const e={...Pa()};n.skinTextureUrl&&(e.skinTexture=n.skinTextureUrl),je.rig.setPalette(e)}).catch(n=>console.warn("[Boxity] avatar spec",n))}catch(n){console.warn("[Boxity] avatar spec",n)}try{Hx()}catch(n){console.warn("[sounds]",n)}try{ic()}catch(n){console.warn("[Boxity] gameplayStart",n)}try{zd(n=>{const e=n?.id??n?.playerId??n?.userId;e!=null&&e!==Sl()?.id&&Xu(e,n)})}catch(n){console.warn("[Boxity] join",n)}try{kd(n=>{const e=n?.id??n?.playerId??n?.userId;e!=null&&Yv(e)})}catch(n){console.warn("[Boxity] leave",n)}try{Qd(n=>{const e=Array.isArray(n)?n:n&&typeof n=="object"?[n]:[];for(const t of e){const i=t.id??t.playerId??t.userId;if(i==null||i===Sl()?.id)continue;let r=an.get(i);if(r||(Xu(i,t),r=an.get(i)),r)if(r.target.x=t.x??r.target.x,r.target.y=t.y??r.target.y,r.target.z=t.z??r.target.z,r.target.yaw=t.yaw??r.target.yaw,r.target.crouch=!!t.crouch,r.target.zone=t.zone??"lobby",t.heli&&t.heli.id){const s=Yi.find(a=>a.id===t.heli.id);s&&(t.heli.seat!=null?r.target.heli={h:s,seat:t.heli.seat}:t.heli.x!=null&&(!I.heli||I.heli.id!==s.id)&&(s.body.position.set(t.heli.x,t.heli.y,t.heli.z),s.yaw=t.heli.yaw??s.yaw,s.tilt.pitch=t.heli.pitch??0,s.tilt.roll=t.heli.roll??0,s.body.rotation.set(s.tilt.pitch,s.yaw,s.tilt.roll,"YXZ"),s.engine=1))}else r.target.heli&&(r.target.heli=null)}})}catch(n){console.warn("[Boxity] state",n)}try{Kd(n=>{n&&(je.exitLock(),st.clear(),zn=!1)})}catch(n){console.warn("[Boxity] menu",n)}try{jd(()=>Mf())}catch(n){console.warn("[Boxity] reset",n)}try{Zd(()=>{je.rig.playCelebrate(1200),Ra()})}catch(n){console.warn("[Boxity] emote",n)}try{Jd(n=>{n&&(n.volume!=null&&Bx(n.volume),n.music!=null&&zx(n.music),n.sensitivity!=null&&Ry(n.sensitivity))})}catch(n){console.warn("[Boxity] settings",n)}try{Vd("profile").then(n=>{if(n){ee.money=n.money??ee.money,ee.kills=n.kills??ee.kills,ee.rebirths=n.rebirths??ee.rebirths,Object.assign(ee.owned,n.owned??{}),Object.assign(ee.items,n.items??{}),Object.assign(ee.ammo,n.ammo??{}),Object.assign(ee.abilities,n.abilities??{}),Object.assign(ee.abilityLevels,n.abilityLevels??{}),Object.assign(ee.perks,n.perks??{}),ee.bombUnlock=!!n.bombUnlock,ee.bombUnlock||(ee.items.grenade=0),ee.perks.vest&&(I.maxHp=125);for(const e of Object.keys(ee.ammo)){const t=ee.ammo[e];t&&(t.reserve=Math.max(120,Number(t.reserve)||0))}ee.owned.melee?.length||(ee.owned.melee=["fists"]),ee.owned.gun1?.length||(ee.owned.gun1=["pistol"]),ee.owned.explosive?.length||(ee.owned.explosive=["grenade"]),ee.owned.heal?.length||(ee.owned.heal=["medkit"]),ee.owned.gun2?.includes("ak27")||(ee.owned.gun2=["ak27",...ee.owned.gun2??[]]),ee.owned.melee?.includes("knife")||(ee.owned.melee=["knife",...ee.owned.melee??[]]),xa(),Tl(),jn()}}).catch(n=>console.warn("[Boxity] load",n))}catch(n){console.warn("[Boxity] load",n)}ee.owned.gun2?.length||wt("🎯 Tip: gana $ en el pueblo y compra el AK-27 en la Armería"),xa(),Tl(),jn(),Y.roomCount&&(Y.roomCount.textContent="👥 1/6"),Y.roomStatus&&(Y.roomStatus.textContent=uy()),Ye.position.copy(ga),je.vision.yaw=-Math.PI/2,je.applyLook(),Al=performance.now(),Df()}}function Ry(n){mf.sensitivity=Math.max(.2,Math.min(3,Number(n)||1))}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Sa):Sa();
