(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,ct=2301,P=2302,lt=2303,ut=2400,dt=2401,F=2402,ft=3200,pt=`srgb`,I=`srgb-linear`,mt=`linear`,ht=`srgb`,gt=7680,_t=35044,vt=35048,yt=`300 es`,bt=2e3;function xt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function St(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ct(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function wt(){let e=Ct(`canvas`);return e.style.display=`block`,e}var Tt={};function Et(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function en(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=en(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=en(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function tn(...e){let t=e.join(` `);t in Tt||(Tt[t]=!0,L(...e))}function nn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var rn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},an=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},on=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),sn=1234567,cn=Math.PI/180,ln=180/Math.PI;function un(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(on[e&255]+on[e>>8&255]+on[e>>16&255]+on[e>>24&255]+`-`+on[t&255]+on[t>>8&255]+`-`+on[t>>16&15|64]+on[t>>24&255]+`-`+on[n&63|128]+on[n>>8&255]+`-`+on[n>>16&255]+on[n>>24&255]+on[r&255]+on[r>>8&255]+on[r>>16&255]+on[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function dn(e,t){return(e%t+t)%t}function fn(e,t,n){return(1-n)*e+n*t}function pn(e){return 2**Math.floor(Math.log2(e))}function mn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function hn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function gn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var _n={DEG2RAD:cn,RAD2DEG:ln,generateUUID:un,clamp:z,euclideanModulo:dn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:fn,damp:function(e,t,n,r){return fn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(dn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(sn=e);let t=sn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*cn},radToDeg:function(e){return e*ln},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:pn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:gn,denormalize:hn},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yn.copy(this).projectOnVector(e),this.sub(yn)}reflect(e){return this.sub(yn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yn=new V,bn=new vn,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return tn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(xn.makeScale(e,t)),this}rotate(e){return tn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(xn.makeRotation(-e)),this}translate(e,t){return tn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(xn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xn=new H,Sn=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cn=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),wn=function(){let e={enabled:!0,workingColorSpace:I,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Tn(e.r),e.g=Tn(e.g),e.b=Tn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=En(e.r),e.g=En(e.g),e.b=En(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[I]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:Sn,fromXYZ:Cn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:Sn,fromXYZ:Cn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),e}();function Tn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function En(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var er,tr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{er===void 0&&(er=Ct(`canvas`)),er.width=e.width,er.height=e.height;let t=er.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ct(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Tn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Tn(t[e]/255)*255):t[e]=Tn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},nr=0,rr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nr++}),this.uuid=un(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ir(r[t].image)):e.push(ir(r[t]))}else e=ir(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ir(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?tr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var ar=0,or=new V,sr=class r extends an{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ar++}),this.uuid=un(),this.name=``,this.source=new rr(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(or).x}get height(){return this.source.getSize(or).y}get depth(){return this.source.getSize(or).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sr.DEFAULT_IMAGE=null,sr.DEFAULT_MAPPING=300,sr.DEFAULT_ANISOTROPY=1;var U=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=z(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cr=class extends an{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new U(0,0,e,t),this.scissorTest=!1,this.viewport=new U(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new sr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new rr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},lr=class extends cr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends sr{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dr=class extends lr{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new ur(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},fr=class extends sr{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},pr=class extends lr{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new fr(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},mr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/hr.setFromMatrixColumn(e,0).length(),i=1/hr.setFromMatrixColumn(e,1).length(),a=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_r,e,vr)}lookAt(e,t,n){let r=this.elements;return xr.subVectors(e,t),xr.lengthSq()===0&&(xr.z=1),xr.normalize(),yr.crossVectors(n,xr),yr.lengthSq()===0&&(Math.abs(n.z)===1?xr.x+=1e-4:xr.z+=1e-4,xr.normalize(),yr.crossVectors(n,xr)),yr.normalize(),br.crossVectors(xr,yr),r[0]=yr.x,r[4]=br.x,r[8]=xr.x,r[1]=yr.y,r[5]=br.y,r[9]=xr.y,r[2]=yr.z,r[6]=br.z,r[10]=xr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=hr.set(r[0],r[1],r[2]).length(),o=hr.set(r[4],r[5],r[6]).length(),s=hr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),gr.copy(this);let c=1/a,l=1/o,u=1/s;return gr.elements[0]*=c,gr.elements[1]*=c,gr.elements[2]*=c,gr.elements[4]*=l,gr.elements[5]*=l,gr.elements[6]*=l,gr.elements[8]*=u,gr.elements[9]*=u,gr.elements[10]*=u,t.setFromRotationMatrix(gr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hr=new V,gr=new mr,_r=new V(0,0,0),vr=new V(1,1,1),yr=new V,br=new V,xr=new V,Sr=new mr,Cr=new vn,wr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cr.setFromEuler(this),this.setFromQuaternion(Cr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wr.DEFAULT_ORDER=`XYZ`;var Tr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Er=0,ei=new V,ti=new vn,ni=new mr,ri=new V,ii=new V,ai=new V,oi=new vn,si=new V(1,0,0),ci=new V(0,1,0),li=new V(0,0,1),ui={type:`added`},di={type:`removed`},fi={type:`childadded`,child:null},pi={type:`childremoved`,child:null},mi=!0,hi=!0,gi=class e extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Er++}),this.uuid=un(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new wr,r=new vn,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new mr},normalMatrix:{value:new H}}),this.matrix=new mr,this.matrixWorld=new mr,this.matrixAutoUpdate=mi,this.matrixWorldAutoUpdate=hi,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.multiply(ti),this}rotateOnWorldAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.premultiply(ti),this}rotateX(e){return this.rotateOnAxis(si,e)}rotateY(e){return this.rotateOnAxis(ci,e)}rotateZ(e){return this.rotateOnAxis(li,e)}translateOnAxis(e,t){return ei.copy(e).applyQuaternion(this.quaternion),this.position.add(ei.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(si,e)}translateY(e){return this.translateOnAxis(ci,e)}translateZ(e){return this.translateOnAxis(li,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ri.copy(e):ri.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(ii,ri,this.up):ni.lookAt(ri,ii,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),ti.setFromRotationMatrix(ni),this.quaternion.premultiply(ti.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(R(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,e,ai),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,oi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return tn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){tn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return tn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){tn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hi=e}};gi.DEFAULT_UP=new V(0,1,0);var _i=class extends gi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},vi={type:`move`},yi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},xi={h:0,s:0,l:0},Si={h:0,s:0,l:0};function Ci(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=wn.workingColorSpace){return this.r=e,this.g=t,this.b=n,wn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=wn.workingColorSpace){if(e=dn(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ci(i,r,e+1/3),this.g=Ci(i,r,e),this.b=Ci(i,r,e-1/3)}return wn.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=bi[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}copyLinearToSRGB(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return wn.workingToColorSpace(wi.copy(this),e),Math.round(z(wi.r*255,0,255))*65536+Math.round(z(wi.g*255,0,255))*256+Math.round(z(wi.b*255,0,255))}getHexString(e=pt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wn.workingColorSpace){wn.workingToColorSpace(wi.copy(this),t);let n=wi.r,r=wi.g,i=wi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=wn.workingColorSpace){return wn.workingToColorSpace(wi.copy(this),t),e.r=wi.r,e.g=wi.g,e.b=wi.b,e}getStyle(e=pt){wn.workingToColorSpace(wi.copy(this),e);let t=wi.r,n=wi.g,r=wi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Si),xi.s===0&&(xi.h=Si.h),Si.s===0&&(Si.h=xi.h);let n=fn(xi.h,Si.h,t),r=fn(xi.s,Si.s,t),i=fn(xi.l,Si.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wi=new W;W.NAMES=bi;var Ti=class extends gi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wr,this.environmentIntensity=1,this.environmentRotation=new wr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new V,ea=new V,ta=new V,na=new V,ra=new V,ia=new V,aa=new V,oa=new V,sa=new V,ca=new V,la=new U,ua=new U,da=new U,fa=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ei.subVectors(e,t),r.cross(Ei);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ei.subVectors(r,t),ea.subVectors(n,t),ta.subVectors(e,t);let a=Ei.dot(Ei),o=Ei.dot(ea),s=Ei.dot(ta),c=ea.dot(ea),l=ea.dot(ta),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,na)!==null&&na.x>=0&&na.y>=0&&na.x+na.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,na)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,na.x),s.addScaledVector(a,na.y),s.addScaledVector(o,na.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return la.setScalar(0),ua.setScalar(0),da.setScalar(0),la.fromBufferAttribute(e,t),ua.fromBufferAttribute(e,n),da.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(la,i.x),a.addScaledVector(ua,i.y),a.addScaledVector(da,i.z),a}static isFrontFacing(e,t,n,r){return Ei.subVectors(n,t),ea.subVectors(e,t),Ei.cross(ea).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ea.subVectors(this.a,this.b),Ei.cross(ea).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ra.subVectors(r,n),ia.subVectors(i,n),oa.subVectors(e,n);let s=ra.dot(oa),c=ia.dot(oa);if(s<=0&&c<=0)return t.copy(n);sa.subVectors(e,r);let l=ra.dot(sa),u=ia.dot(sa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ra,a);ca.subVectors(e,i);let f=ra.dot(ca),p=ia.dot(ca);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ia,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return aa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(aa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ra,a).addScaledVector(ia,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pa=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ha.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ha.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ha.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ha):ha.fromBufferAttribute(r,t),ha.applyMatrix4(e.matrixWorld),this.expandByPoint(ha);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ha),ha.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ca),wa.subVectors(this.max,Ca),_a.subVectors(e.a,Ca),va.subVectors(e.b,Ca),ya.subVectors(e.c,Ca),!to(eo,_a,va,ya,wa)))return!1;ba.subVectors(va,_a),xa.subVectors(ya,va),Sa.subVectors(_a,ya);let t=[0,-ba.z,ba.y,0,-xa.z,xa.y,0,-Sa.z,Sa.y,ba.z,0,-ba.x,xa.z,0,-xa.x,Sa.z,0,-Sa.x,-ba.y,ba.x,0,-xa.y,xa.x,0,-Sa.y,Sa.x,0];return to(t,_a,va,ya,wa)?(Ta.crossVectors(ba,xa),t=[Ta.x,Ta.y,Ta.z],to(t,_a,va,ya,wa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ha).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ha).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ma)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ma=[new V,new V,new V,new V,new V,new V,new V,new V],ha=new V,ga=new pa,_a=new V,va=new V,ya=new V,ba=new V,xa=new V,Sa=new V,Ca=new V,wa=new V,Ta=new V,Ea=new V,eo=[1,0,0,0,1,0,0,0,1];function to(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ea.fromArray(e,a);let o=i.x*Math.abs(Ea.x)+i.y*Math.abs(Ea.y)+i.z*Math.abs(Ea.z),s=t.dot(Ea),c=n.dot(Ea),l=r.dot(Ea);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var no=new V,ro=new B,io=0,ao=class extends an{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:io++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_t,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:mn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix4(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyNormalMatrix(e),this.setXYZ(t,no.x,no.y,no.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.transformDirection(e),this.setXYZ(t,no.x,no.y,no.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?gn(e,this.array):Math.round(e*t)}},oo=class extends ao{constructor(e,t,n){super(new Uint16Array(e),t,n)}},so=class extends ao{constructor(e,t,n){super(new Uint32Array(e),t,n)}},co=class extends ao{constructor(e,t,n){super(new Float32Array(e),t,n)}},lo=new pa,uo=new V,fo=new V,po=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?lo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(uo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(fo)),this.expandByPoint(uo.copy(e.center).sub(fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mo=0,ho=new mr,go=new gi,_o=new V,vo=new pa,yo=new pa,bo=new V,xo=new V,So=new V,Co=class e extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mo++}),this.uuid=un(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(xt(e)?so:oo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ho.makeRotationFromQuaternion(e),this.applyMatrix4(ho),this}rotateX(e){return ho.makeRotationX(e),this.applyMatrix4(ho),this}rotateY(e){return ho.makeRotationY(e),this.applyMatrix4(ho),this}rotateZ(e){return ho.makeRotationZ(e),this.applyMatrix4(ho),this}translate(e,t,n){return ho.makeTranslation(e,t,n),this.applyMatrix4(ho),this}scale(e,t,n){return ho.makeScale(e,t,n),this.applyMatrix4(ho),this}lookAt(e){return go.lookAt(e),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new co(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vo.setFromBufferAttribute(n),this.morphTargetsRelative?(xo.addVectors(this.boundingBox.min,vo.min),So.addVectors(this.boundingBox.max,vo.max),this.boundingBox.expandByPoint(xo),this.boundingBox.expandByPoint(So)):(this.boundingBox.expandByPoint(vo.min),this.boundingBox.expandByPoint(vo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new po);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(vo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yo.setFromBufferAttribute(n),this.morphTargetsRelative?(xo.addVectors(vo.min,yo.min),So.addVectors(vo.max,yo.max),vo.expandByPoint(xo),vo.expandByPoint(So)):(vo.expandByPoint(yo.min),vo.expandByPoint(yo.max))}vo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)bo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(bo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)bo.fromBufferAttribute(a,t),o&&(_o.fromBufferAttribute(e,t),bo.add(_o)),r=Math.max(r,n.distanceToSquared(bo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ao(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ao(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bo.fromBufferAttribute(e,t),bo.normalize(),e.setXYZ(t,bo.x,bo.y,bo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ao(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},wo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=_t,this.updateRanges=[],this.version=0,this.uuid=un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=To(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=To(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function To(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=un()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Eo=new V,es=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:mn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Eo.fromBufferAttribute(this,t),Eo.applyMatrix4(e),this.setXYZ(t,Eo.x,Eo.y,Eo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Eo.fromBufferAttribute(this,t),Eo.applyNormalMatrix(e),this.setXYZ(t,Eo.x,Eo.y,Eo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Eo.fromBufferAttribute(this,t),Eo.transformDirection(e),this.setXYZ(t,Eo.x,Eo.y,Eo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Et(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ao(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Et(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?gn(e,this.data.array):Math.round(e*t)}},ts=new V,ns=new V,rs=new H,is=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ts.subVectors(n,t).cross(ns.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ts),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rs.getNormalMatrix(e),r=this.coplanarPoint(ts).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},as=0,os=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:as++}),this.uuid=un(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gt,this.stencilZFail=gt,this.stencilZPass=gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new is().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ss=new V,cs=new V,ls=new V,us=new V,ds=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){cs.copy(e).add(t).multiplyScalar(.5),ls.copy(t).sub(e).normalize(),us.copy(this.origin).sub(cs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ls),o=us.dot(this.direction),s=-us.dot(ls),c=us.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(cs).addScaledVector(ls,d),f}intersectSphere(e,t){if(e.radius<0)return null;ss.subVectors(e.center,this.origin);let n=ss.dot(this.direction),r=ss.dot(ss)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*te,ce=j-ne*te,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=N*(le*D+ue*A+de*te);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fs=class extends os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ps=new mr,ms=new ds,hs=new po,gs=new V,_s=new V,vs=new V,ys=new V,bs=new V,xs=new V,Ss=new V,Cs=new B,ws=new B,Ts=new B,Es=new U,ec=new U,tc=new V,nc=new V,rc=class extends gi{constructor(e=new Co,t=new fs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ec.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Es.fromBufferAttribute(a[e],t),o?ec.addScaledVector(Es,r):ec.addScaledVector(Es.sub(n),r))}n.add(ec)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hs.copy(n.boundingSphere),hs.applyMatrix4(i),ms.copy(e.ray).recast(e.near),hs.containsPoint(ms.origin)===!1&&(ms.intersectSphere(hs,gs)===null||ms.origin.distanceToSquared(gs)>(e.far-e.near)**2)||(ps.copy(i).invert(),ms.copy(e.ray).applyMatrix4(ps),(n.boundingBox===null||ms.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ac(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ac(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ac(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ac(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ic(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;nc.copy(s),nc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(nc);return c<n.near||c>n.far?null:{distance:c,point:nc.clone(),object:e}}function ac(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,_s),e.getVertexAttribute(`position`,c,vs),e.getVertexAttribute(`position`,l,ys);let u=ic(e,t,n,r,_s,vs,ys,tc);if(u){let t=new V;fa.getBarycoord(tc,_s,vs,ys,t),i&&(e.getVertexAttribute(`uv`,s,Cs),e.getVertexAttribute(`uv`,c,ws),e.getVertexAttribute(`uv`,l,Ts),u.uv=new B().addScaledVector(Cs,t.x).addScaledVector(ws,t.y).addScaledVector(Ts,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Cs),e.getVertexAttribute(`uv1`,c,ws),e.getVertexAttribute(`uv1`,l,Ts),u.uv1=new B().addScaledVector(Cs,t.x).addScaledVector(ws,t.y).addScaledVector(Ts,t.z)),o&&(e.getVertexAttribute(`normal`,s,bs),e.getVertexAttribute(`normal`,c,xs),e.getVertexAttribute(`normal`,l,Ss),u.normal=new V().addScaledVector(bs,t.x).addScaledVector(xs,t.y).addScaledVector(Ss,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};fa.getNormal(_s,vs,ys,n.normal),u.face=n,u.barycoord=t}return u}var oc=class extends sr{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sc=class extends ao{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cc=new mr,lc=new mr,uc=[],dc=new pa,fc=new mr,pc=new rc,mc=new po,hc=class extends rc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,fc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cc),dc.copy(e.boundingBox).applyMatrix4(cc),this.boundingBox.union(dc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new po),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cc),mc.copy(e.boundingSphere).applyMatrix4(cc),this.boundingSphere.union(mc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(pc.geometry=this.geometry,pc.material=this.material,pc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(n),e.ray.intersectsSphere(mc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,cc),lc.multiplyMatrices(n,cc),pc.matrixWorld=lc,pc.raycast(e,uc);for(let e=0,n=uc.length;e<n;e++){let n=uc[e];n.instanceId=i,n.object=this,t.push(n)}uc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new sc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new oc(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gc=new po,_c=new B(.5,.5),vc=new V,yc=class{constructor(e=new is,t=new is,n=new is,r=new is,i=new is,a=new is){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gc)}intersectsSprite(e){return gc.center.set(0,0,0),gc.radius=.7071067811865476+_c.distanceTo(e.center),gc.applyMatrix4(e.matrixWorld),this.intersectsSphere(gc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(vc.x=r.normal.x>0?e.max.x:e.min.x,vc.y=r.normal.y>0?e.max.y:e.min.y,vc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bc=new mr,xc=class e{constructor(){this.coordinateSystem=bt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];bc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new yc),n[e].setFromProjectionMatrix(bc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new yc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Sc=class extends os{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cc=new mr,wc=new ds,Tc=new po,Ec=new V,el=class extends gi{constructor(e=new Co,t=new Sc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tc.copy(n.boundingSphere),Tc.applyMatrix4(r),Tc.radius+=i,e.ray.intersectsSphere(Tc)===!1)return;Cc.copy(r).invert(),wc.copy(e.ray).applyMatrix4(Cc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Ec.fromBufferAttribute(l,n),tl(Ec,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Ec.fromBufferAttribute(l,a),tl(Ec,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function tl(e,t,n,r,i,a,o){let s=wc.distanceSqToPoint(e);if(s<n){let n=new V;wc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var nl=class extends sr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rl=class extends sr{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},il=class extends rl{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},al=class extends sr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ol=class e extends Co{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new co(c,3)),this.setAttribute(`normal`,new co(l,3)),this.setAttribute(`uv`,new co(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},sl=class e extends Co{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new V,g=new V;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new co(o,3)),this.setAttribute(`normal`,new co(s,3)),this.setAttribute(`uv`,new co(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},cl=class e extends Co{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new co(u,3)),this.setAttribute(`normal`,new co(d,3)),this.setAttribute(`uv`,new co(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ll=class e extends Co{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new co(i,3)),this.setAttribute(`normal`,new co(i.slice(),3)),this.setAttribute(`uv`,new co(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ul=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new B:new V);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new mr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(z(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(z(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},dl=class extends ul{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fl=class extends dl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function pl(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ml=new V,hl=new V,gl=new pl,_l=new pl,vl=new pl,yl=class extends ul{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(hl.subVectors(r[0],r[1]).add(r[0]),c=hl);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ml.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ml),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),gl.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),_l.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),vl.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(gl.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),_l.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),vl.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(gl.calc(s),_l.calc(s),vl.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function xl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function Sl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var Cl=class extends ul{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Sl(e,r.x,i.x,a.x,o.x),Sl(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wl=class extends ul{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Sl(e,r.x,i.x,a.x,o.x),Sl(e,r.y,i.y,a.y,o.y),Sl(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tl=class extends ul{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends ul{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eu=class extends ul{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(xl(e,r.x,i.x,a.x),xl(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tu=class extends ul{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(xl(e,r.x,i.x,a.x),xl(e,r.y,i.y,a.y),xl(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nu=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:yl,CubicBezierCurve:Cl,CubicBezierCurve3:wl,EllipseCurve:dl,LineCurve:Tl,LineCurve3:El,QuadraticBezierCurve:eu,QuadraticBezierCurve3:tu,SplineCurve:class extends ul{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(bl(o,s.x,c.x,l.x,u.x),bl(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}}}),ru=class extends ul{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new nu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new nu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},iu=class e extends ll{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},au=class e extends Co{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=z(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new B,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new co(a,3)),this.setAttribute(`uv`,new co(o,2)),this.setAttribute(`normal`,new co(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ou=class e extends Co{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new co(p,3)),this.setAttribute(`normal`,new co(m,3)),this.setAttribute(`uv`,new co(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},su=class e extends Co{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new co(p,3)),this.setAttribute(`normal`,new co(m,3)),this.setAttribute(`uv`,new co(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},cu=class e extends Co{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new co(c,3)),this.setAttribute(`normal`,new co(l,3)),this.setAttribute(`uv`,new co(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},lu=class e extends Co{constructor(e=new tu(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,s=new V,c=new B,l=new V,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new co(u,3)),this.setAttribute(`normal`,new co(d,3)),this.setAttribute(`uv`,new co(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new nu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function uu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(fu(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(fu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function du(e){let t={};for(let n=0;n<e.length;n++){let r=uu(e[n]);for(let e in r)t[e]=r[e]}return t}function fu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function pu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function mu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:wn.workingColorSpace}var hu={clone:uu,merge:du},gu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vu=class extends os{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gu,this.fragmentShader=_u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uu(e.uniforms),this.uniformsGroups=pu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new mr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yu=class extends vu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},bu=class extends os{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xu=class extends bu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new W(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new W(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new W(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return z(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return tn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){tn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Su=class extends os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ft,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cu=class extends os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Tu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Eu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ed=class extends Eu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ut,endingEnd:ut}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case F:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case F:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},td=class extends Eu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},nd=class extends Eu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rd=class extends Eu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=od(n,t,g,y,r);i[p]=id(x,o,_,b,m)}return i}};function id(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ad(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function od(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=id(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ad(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var sd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=wu(t,this.TimeBufferType),this.values=wu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wu(e.times,Array),values:wu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Tu(e.settings)&&(n.settings={inTangents:wu(e.settings.inTangents,Array),outTangents:wu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ed(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case P:t=this.InterpolantFactoryMethodSmooth;break;case lt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return P;case this.InterpolantFactoryMethodBezier:return lt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Tu(this.settings)&&(cd(this.settings.inTangents,e),cd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Tu(this.settings)&&(ld(this.settings.inTangents,e),ld(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&St(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===P,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Tu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function cd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ld(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}sd.prototype.ValueTypeName=``,sd.prototype.TimeBufferType=Float32Array,sd.prototype.ValueBufferType=Float32Array,sd.prototype.DefaultInterpolation=ct;var ud=class extends sd{constructor(e,t,n){super(e,t,n)}};ud.prototype.ValueTypeName=`bool`,ud.prototype.ValueBufferType=Array,ud.prototype.DefaultInterpolation=st,ud.prototype.InterpolantFactoryMethodLinear=void 0,ud.prototype.InterpolantFactoryMethodSmooth=void 0;var dd=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}};dd.prototype.ValueTypeName=`color`;var fd=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}};fd.prototype.ValueTypeName=`number`;var pd=class extends Eu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)vn.slerpFlat(i,0,a,c-o,a,c,s);return i}},md=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new pd(this.times,this.values,this.getValueSize(),e)}};md.prototype.ValueTypeName=`quaternion`,md.prototype.InterpolantFactoryMethodSmooth=void 0;var hd=class extends sd{constructor(e,t,n){super(e,t,n)}};hd.prototype.ValueTypeName=`string`,hd.prototype.ValueBufferType=Array,hd.prototype.DefaultInterpolation=st,hd.prototype.InterpolantFactoryMethodLinear=void 0,hd.prototype.InterpolantFactoryMethodSmooth=void 0;var gd=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}};gd.prototype.ValueTypeName=`vector`;var _d=class extends gi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vd=new mr,yd=new V,bd=new V,xd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new mr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yc,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new U(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(yd),bd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){vd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vd,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(vd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sd=new V,Cd=new vn,wd=new V,Td=class extends gi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new mr,this.projectionMatrix=new mr,this.projectionMatrixInverse=new mr,this.coordinateSystem=bt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sd,Cd,wd),wd.x===1&&wd.y===1&&wd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sd,Cd,wd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Sd,Cd,wd),wd.x===1&&wd.y===1&&wd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sd,Cd,wd.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ed=new V,ef=new B,tf=new B,nf=class extends Td{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ln*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ln*2*Math.atan(Math.tan(cn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ed.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ed.x,Ed.y).multiplyScalar(-e/Ed.z),Ed.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ed.x,Ed.y).multiplyScalar(-e/Ed.z)}getViewSize(e,t){return this.getViewBounds(e,ef,tf),t.subVectors(tf,ef)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rf=class extends xd{constructor(){super(new nf(90,1,.5,500)),this.isPointLightShadow=!0}},af=class extends _d{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new rf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},of=class extends Td{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sf=class extends Co{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},cf=class extends wo{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},lf=-90,uf=1,df=class extends gi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new nf(lf,uf,e,t);r.layers=this.layers,this.add(r);let i=new nf(lf,uf,e,t);i.layers=this.layers,this.add(i);let a=new nf(lf,uf,e,t);a.layers=this.layers,this.add(a);let o=new nf(lf,uf,e,t);o.layers=this.layers,this.add(o);let s=new nf(lf,uf,e,t);s.layers=this.layers,this.add(s);let c=new nf(lf,uf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ff=class extends nf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},pf=RegExp(`[\\[\\]\\.:\\/]`,`g`),mf=`[^\\[\\]\\.:\\/]`,hf=`((?:WC+[\\/:])*)`.replace(`WC`,mf),gf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,mf),_f=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,mf),vf=RegExp(`^`+hf+`([^\\[\\]:\\/]+)?`+gf+_f+`$`),yf=[`material`,`materials`,`bones`,`map`],bf=[`__proto__`,`constructor`,`prototype`],xf=class{constructor(e,t,n){let r=n||Sf.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Sf=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(pf,``)}static parseTrackName(e){let t=vf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);yf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(bf.includes(r)||bf.includes(n.objectIndex)||bf.includes(i)||bf.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Sf.Composite=xf,Sf.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Sf.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Sf.prototype.GetterByBindingType=[Sf.prototype._getValue_direct,Sf.prototype._getValue_array,Sf.prototype._getValue_arrayElement,Sf.prototype._getValue_toArray],Sf.prototype.SetterByBindingTypeAndVersioning=[[Sf.prototype._setValue_direct,Sf.prototype._setValue_direct_setNeedsUpdate,Sf.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Sf.prototype._setValue_array,Sf.prototype._setValue_array_setNeedsUpdate,Sf.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Sf.prototype._setValue_arrayElement,Sf.prototype._setValue_arrayElement_setNeedsUpdate,Sf.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Sf.prototype._setValue_fromArray,Sf.prototype._setValue_fromArray_setNeedsUpdate,Sf.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Cf(e,t,n,r){let i=wf(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function wf(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Tf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ef(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var ep={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},tp=class extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ol(5,5,5),i=new vu({name:`CubemapFromEquirect`,uniforms:uu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new rc(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new df(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},np=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new df(1,10,null),this._boxMesh=new rc(new ol(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=op(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ap(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=op(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ap(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rp(e,t,n){return new tp(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:I,depthBuffer:n})}function ip(e,t,n){return new vu({name:e,uniforms:t,vertexShader:ep.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ap(e){return ip(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function op(e){return ip(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sp=256,cp=256,lp=512,up=class{constructor(e){this._cubeMapGenerator=new np(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(pn(6/i),16),sp),s=Math.min(2*a,cp),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=rp(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dp());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(pn(n),cp),lp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function dp(){return ip(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var G={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},fp={basic:{uniforms:du([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:ep.meshbasic_vert,fragmentShader:ep.meshbasic_frag},lambert:{uniforms:du([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:ep.meshlambert_vert,fragmentShader:ep.meshlambert_frag},phong:{uniforms:du([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ep.meshphong_vert,fragmentShader:ep.meshphong_frag},standard:{uniforms:du([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ep.meshphysical_vert,fragmentShader:ep.meshphysical_frag},toon:{uniforms:du([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new W(0)}}]),vertexShader:ep.meshtoon_vert,fragmentShader:ep.meshtoon_frag},matcap:{uniforms:du([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:ep.meshmatcap_vert,fragmentShader:ep.meshmatcap_frag},points:{uniforms:du([G.points,G.fog]),vertexShader:ep.points_vert,fragmentShader:ep.points_frag},dashed:{uniforms:du([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ep.linedashed_vert,fragmentShader:ep.linedashed_frag},depth:{uniforms:du([G.common,G.displacementmap]),vertexShader:ep.depth_vert,fragmentShader:ep.depth_frag},normal:{uniforms:du([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:ep.meshnormal_vert,fragmentShader:ep.meshnormal_frag},sprite:{uniforms:du([G.sprite,G.fog]),vertexShader:ep.sprite_vert,fragmentShader:ep.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ep.background_vert,fragmentShader:ep.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:ep.backgroundCube_vert,fragmentShader:ep.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ep.cube_vert,fragmentShader:ep.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ep.equirect_vert,fragmentShader:ep.equirect_frag},distance:{uniforms:du([G.common,G.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ep.distance_vert,fragmentShader:ep.distance_frag},shadow:{uniforms:du([G.lights,G.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:ep.shadow_vert,fragmentShader:ep.shadow_frag}};fp.physical={uniforms:du([fp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:ep.meshphysical_vert,fragmentShader:ep.meshphysical_frag};var pp={r:0,b:0,g:0},mp=new mr,hp=new H;hp.set(-1,0,0,0,1,0,0,0,1);function gp(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new up(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(pp,mu(e)),n.buffers.color.setClear(pp.r,pp.g,pp.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new rc(new ol(1,1,1),new vu({name:`BackgroundCubeMaterial`,uniforms:uu(fp.backgroundCube.uniforms),vertexShader:fp.backgroundCube.vertexShader,fragmentShader:fp.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(mp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(hp),l.material.toneMapped=wn.getTransfer(i.colorSpace)!==ht,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new rc(new ou(2,2),new vu({name:`BackgroundMaterial`,uniforms:uu(fp.background.uniforms),vertexShader:fp.background.vertexShader,fragmentShader:fp.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=wn.getTransfer(i.colorSpace)!==ht,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function _p(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function vp(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function yp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function bp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new is,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var xp=256,Sp=3,Cp=20,wp=256,Tp=16,Ep=3,em=new V,tm=new W,nm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new np(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=em}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(tm));let h=new df(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xp,pn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?xp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rp(e,!1,!1),n=Math.log2(e)-Sp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rm(),this._integrationMaterial=im());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Tp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ep)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(wp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=am());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function rm(){return ip(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function im(){return ip(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function am(){return ip(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cp}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function om(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new tp(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new nm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new nm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function sm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&tn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function cm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?so:oo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function lm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function um(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function dm(e,t,n){let r=new WeakMap,i=new U;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new ur(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new B(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function fm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var pm={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function mm(e,t,n,r,i,a){let o=new lr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Co;u.setAttribute(`position`,new co([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new co([0,2,0,0,2,0],2));let d=new yu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new rc(u,d),p=new of(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new lr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new lr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new rl(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},wn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=pm[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var hm=new sr,gm=new rl(1,1),_m=new il(1),vm=new ur,ym=new fr,bm=new nl,xm=[],Sm=[],Cm=new Float32Array(16),wm=new Float32Array(9),Tm=new Float32Array(4);function Em(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=xm[i];if(a===void 0&&(a=new Float32Array(i),xm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function eh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function th(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function nh(e,t){let n=Sm[t];n===void 0&&(n=new Int32Array(t),Sm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function rh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ih(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(eh(n,t))return;e.uniform2fv(this.addr,t),th(n,t)}}function ah(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(eh(n,t))return;e.uniform3fv(this.addr,t),th(n,t)}}function oh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(eh(n,t))return;e.uniform4fv(this.addr,t),th(n,t)}}function sh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(eh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),th(n,t)}else{if(eh(n,r))return;Tm.set(r),e.uniformMatrix2fv(this.addr,!1,Tm),th(n,r)}}function ch(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(eh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),th(n,t)}else{if(eh(n,r))return;wm.set(r),e.uniformMatrix3fv(this.addr,!1,wm),th(n,r)}}function lh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(eh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),th(n,t)}else{if(eh(n,r))return;Cm.set(r),e.uniformMatrix4fv(this.addr,!1,Cm),th(n,r)}}function uh(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function dh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(eh(n,t))return;e.uniform2iv(this.addr,t),th(n,t)}}function fh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(eh(n,t))return;e.uniform3iv(this.addr,t),th(n,t)}}function ph(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(eh(n,t))return;e.uniform4iv(this.addr,t),th(n,t)}}function mh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function hh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(eh(n,t))return;e.uniform2uiv(this.addr,t),th(n,t)}}function gh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(eh(n,t))return;e.uniform3uiv(this.addr,t),th(n,t)}}function _h(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(eh(n,t))return;e.uniform4uiv(this.addr,t),th(n,t)}}function vh(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function yh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?vh(gm):hm,n.setTexture2D(t||a,i)}function bh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ym,i)}function xh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?vh(_m):bm,n.setTextureCube(t||a,i)}function Sh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||vm,i)}function Ch(e){switch(e){case 5126:return rh;case 35664:return ih;case 35665:return ah;case 35666:return oh;case 35674:return sh;case 35675:return ch;case 35676:return lh;case 5124:case 35670:return uh;case 35667:case 35671:return dh;case 35668:case 35672:return fh;case 35669:case 35673:return ph;case 5125:return mh;case 36294:return hh;case 36295:return gh;case 36296:return _h;case 35678:case 36198:case 36298:case 36306:case 35682:return yh;case 35679:case 36299:case 36307:return bh;case 35680:case 36300:case 36308:case 36293:return xh;case 36289:case 36303:case 36311:case 36292:return Sh}}function wh(e,t){e.uniform1fv(this.addr,t)}function Th(e,t){let n=Em(t,this.size,2);e.uniform2fv(this.addr,n)}function Eh(e,t){let n=Em(t,this.size,3);e.uniform3fv(this.addr,n)}function eg(e,t){let n=Em(t,this.size,4);e.uniform4fv(this.addr,n)}function tg(e,t){let n=Em(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ng(e,t){let n=Em(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function rg(e,t){let n=Em(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ig(e,t){e.uniform1iv(this.addr,t)}function ag(e,t){e.uniform2iv(this.addr,t)}function og(e,t){e.uniform3iv(this.addr,t)}function sg(e,t){e.uniform4iv(this.addr,t)}function cg(e,t){e.uniform1uiv(this.addr,t)}function lg(e,t){e.uniform2uiv(this.addr,t)}function ug(e,t){e.uniform3uiv(this.addr,t)}function dg(e,t){e.uniform4uiv(this.addr,t)}function fg(e,t,n){let r=this.cache,i=t.length,a=nh(n,i),o;eh(r,a)||(e.uniform1iv(this.addr,a),th(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?vh(gm):hm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function pg(e,t,n){let r=this.cache,i=t.length,a=nh(n,i);eh(r,a)||(e.uniform1iv(this.addr,a),th(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ym,a[e])}function mg(e,t,n){let r=this.cache,i=t.length,a=nh(n,i),o;eh(r,a)||(e.uniform1iv(this.addr,a),th(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?vh(_m):bm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function hg(e,t,n){let r=this.cache,i=t.length,a=nh(n,i);eh(r,a)||(e.uniform1iv(this.addr,a),th(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||vm,a[e])}function gg(e){switch(e){case 5126:return wh;case 35664:return Th;case 35665:return Eh;case 35666:return eg;case 35674:return tg;case 35675:return ng;case 35676:return rg;case 5124:case 35670:return ig;case 35667:case 35671:return ag;case 35668:case 35672:return og;case 35669:case 35673:return sg;case 5125:return cg;case 36294:return lg;case 36295:return ug;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return hg}}var _g=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ch(t.type)}},vg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gg(t.type)}},yg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},bg=/(\w+)(\])?(\[|\.)?/g;function xg(e,t){e.seq.push(t),e.map[t.id]=t}function Sg(e,t,n){let r=e.name,i=r.length;for(bg.lastIndex=0;;){let a=bg.exec(r),o=bg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){xg(n,l===void 0?new _g(s,e,t):new vg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new yg(s),xg(n,e)),n=e}}}var Cg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Sg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function wg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Tg=37297,Eg=0;function e_(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var t_=new H;function n_(e){wn._getMatrix(t_,wn.workingColorSpace,e);let t=`mat3( ${t_.elements.map(e=>e.toFixed(4))} )`;switch(wn.getTransfer(e)){case mt:return[t,`LinearTransferOETF`];case ht:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function r_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+e_(e.getShaderSource(t),r)}return i}var i_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},a_=new V;function o_(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function s_(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function c_(e){return e!==``}function l_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function u_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var d_=/^[ \t]*#include +<([\w\d./]+)>/gm;function f_(e){return e.replace(d_,p_)}function p_(e,t){let n=ep[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return f_(n)}var m_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function h_(e){return e.replace(m_,g_)}function g_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function __(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var v_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},y_={302:`ENVMAP_MODE_REFRACTION`},b_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function x_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return v_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:y_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:b_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(c_).join(`
`),p=o_(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(c_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(c_).join(`
`)).length>0&&(g+=`
`)):(h=[__(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(c_).join(`
`),g=[__(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ep.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=i_[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ep.colorspace_pars_fragment,function(e,t){let n=n_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(wn.getLuminanceCoefficients(a_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${a_.x.toFixed(4)}, ${a_.y.toFixed(4)}, ${a_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(c_).join(`
`)),o=f_(o),o=l_(o,n),o=u_(o,n),s=f_(s),s=l_(s,n),s=u_(s,n),o=h_(o),s=h_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=wg(i,i.VERTEX_SHADER,v),x=wg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=r_(i,b,`vertex`),n=r_(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Cg(i,m),w=s_(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Tg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Eg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var S_=0,C_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new w_(e),t.set(e,n)),n}},w_=class{constructor(e){this.id=S_++,this.code=e,this.usedTimes=0}};function T_(e,t,n,r,i,a){let o=new Tr,s=new C_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=fp[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,P=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,dt=!!i.extensions,F=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(F=e.toneMapping);let ft=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:wn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ft.length-1:null,envMapSize:ie?ft[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:P,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:P&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||P),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:F,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&wn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&wn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=fp[t];n=hu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new x_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function E_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function e1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function t1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function n1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||e1),r.length>1&&r.sort(t||t1),i.length>1&&i.sort(t||t1)}}}function r1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new n1,e.set(t,[i])):n>=r.length?(i=new n1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function i1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new W};break;case`SpotLight`:n={position:new V,direction:new V,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function a1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var o1=0;function s1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function c1(e){let t=new i1,n=a1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new mr,o=new mr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(s1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=o1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function l1(e){let t=new c1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function u1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new l1(e),t.set(n,[a])):r>=i.length?(a=new l1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var d1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,p1=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],m1=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],h1=new mr,g1=new V,_1=new V;function v1(e,t,n){let i=new yc,a=new B,s=new B,c=new U,l=new Su,u=new Cu,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new vu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:d1,fragmentShader:f1}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new Co;y.setAttribute(`position`,new ao(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new rc(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new lr(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new rl(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new tp(a.x),p.map.depthTexture=new il(a.x,m)):(p.map=new lr(a.x,a.y),p.map.depthTexture=new rl(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),g1.setFromMatrixPosition(d.matrixWorld),e.position.copy(g1),_1.copy(e.position),_1.add(p1[t]),e.up.copy(m1[t]),e.lookAt(_1),e.updateMatrixWorld(),n.makeTranslation(-g1.x,-g1.y,-g1.z),h1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(h1,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new lr(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function y1(e,t){let n=new function(){let t=!1,n=new U,r=null,i=new U(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=rn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=ee>=1);let te=null,M={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new U().fromArray(ne),ie=new U().fromArray(N);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+k-1:te);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},te=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function b1(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new B,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Ct(`canvas`)}function O(e,t,n){let r=1,i=it(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=u.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?mt:wn.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function le(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ae(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let ue=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(e,t){let n=f.get(e);if(e.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function pe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?Se(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let me={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},he={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},ge={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function _e(e,t){let n=t.magFilter,a=t.minFilter;if(t.type===1015&&t.format!==1026&&t.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((n!==1003||a!==1003&&a!==1004)&&tn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),n=r,a=a!==1003&&a!==1006&&t.mipmaps.length>0?i:r),l.texParameteri(e,l.TEXTURE_WRAP_S,me[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,me[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,me[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,he[n]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,he[a]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,ge[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ve(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=de(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ce(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ye(r.start,t.width,4),c=ye(n.start,t.width,4);r.start<=o+1&&s===c&&ye(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function xe(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ve(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=wn.getPrimaries(wn.workingColorSpace),n=t.colorSpace===``?null:wn.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let s=O(t.image,!1,p.maxTextureSize);s=rt(t,s);let c=m.convert(t.format,t.colorSpace),u=m.convert(t.type),f=j(t.internalFormat,c,u,t.normalized,t.colorSpace,t.isVideoTexture);_e(r,t);let h,g=t.mipmaps,_=t.isVideoTexture!==!0,v=o.__version===void 0||i===!0,y=a.dataReady,x=M(t,s);if(t.isDepthTexture)f=te(t.format===E,t.type),v&&(_?d.texStorage2D(l.TEXTURE_2D,1,f,s.width,s.height):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,null));else if(t.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data);t.generateMipmaps=!1}else _?(v&&d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height),y&&be(t,s,c,u)):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,s.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){_&&v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,s.depth);for(let e=0,n=g.length;e<n;e++)if(h=g[e],t.format!==1023){if(c!==null){if(_){if(y){if(t.layerUpdates.size>0){let n=Cf(h.width,h.height,t.format,t.type);for(let r of t.layerUpdates){let t=h.data.subarray(r*n/h.data.BYTES_PER_ELEMENT,(r+1)*n/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,r,h.width,h.height,1,c,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,h.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,u,h.data):d.texImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,c,u,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,n=g.length;e<n;e++)h=g[e],t.format===1023?_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data):c===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,h.data):d.compressedTexImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(_){if(v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,s.width,s.height,s.depth),y){if(t.layerUpdates.size>0){let e=Cf(s.width,s.height,t.format,t.type);for(let n of t.layerUpdates){let t=s.data.subarray(n*e/s.data.BYTES_PER_ELEMENT,(n+1)*e/s.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,n,s.width,s.height,1,c,u,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,f,s.width,s.height,s.depth,0,c,u,s.data)}else if(t.isData3DTexture)_?(v&&d.texStorage3D(l.TEXTURE_3D,x,f,s.width,s.height,s.depth),y&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)):d.texImage3D(l.TEXTURE_3D,0,f,s.width,s.height,s.depth,0,c,u,s.data);else if(t.isFramebufferTexture){if(v){if(_)d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height);else{let e=s.width,t=s.height;for(let n=0;n<x;n++)d.texImage2D(l.TEXTURE_2D,n,f,e,t,0,c,u,null),e>>=1,t>>=1}}}else if(t.isHTMLTexture){if(typeof l.texElementSubImage2D==`function`){let n=l.canvas,r;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),s.hasAttribute(`drawable`)||s.setAttribute(`drawable`,``),s.parentNode!==n){n.appendChild(s),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{r=n.getElementImageDefaultSize(s)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let i=Math.ceil(r.width),a=Math.ceil(r.height);if(i===0||a===0)return;(v||e.__width!==i||e.__height!==a)&&(d.texImage2D(l.TEXTURE_2D,0,l.RGBA8,i,a,0,l.RGBA,l.UNSIGNED_BYTE,null),e.__width=i,e.__height=a),l.texElementSubImage2D(l.TEXTURE_2D,0,0,0,s,{width:i,height:a}),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let e=it(g[0]);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,c,u,h):d.texImage2D(l.TEXTURE_2D,e,f,c,u,h);t.generateMipmaps=!1}else if(_){if(v){let e=it(s);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}y&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,c,u,s)}else d.texImage2D(l.TEXTURE_2D,0,f,c,u,s);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n){if(t.image.length!==6)return;let r=ve(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=wn.getPrimaries(wn.workingColorSpace),o=t.colorSpace===``?null:wn.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=rt(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h),C;if(_e(l.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=it(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Ce(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),nt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,tt(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function we(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;nt(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,tt(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,tt(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);nt(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,tt(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,tt(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Te(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?pe(t.depthTexture,0):fe(t.depthTexture,0);let o=i.__webglTexture,s=tt(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)nt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)nt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Te(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Te(t.__webglFramebuffer[0],e,0):Te(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),we(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),we(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let et=[];function tt(e){return Math.min(p.maxSamples,e.samples)}function nt(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function rt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(wn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function it(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ue;return e>=p.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ue+=1,e},this.resetTextureUnits=function(){ue=0},this.getTextureUnits=function(){return ue},this.setTextureUnits=function(e){ue=e},this.setTexture2D=fe,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=pe,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&Ce(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Ee(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ie),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&nt(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=tt(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),we(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),_e(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Ce(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),_e(o,r),Ce(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),_e(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Ce(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Ee(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(nt(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(et.length=0,et.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&et.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,et))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=nt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function x1(e,t){return{convert:function(n,r=``){let i,a=wn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var S1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C1=`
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

}`,w1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new al(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vu({vertexShader:S1,fragmentShader:C1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rc(new ou(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},T1=class extends an{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new w1,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new B,k=null,A=null,ee=new nf;ee.viewport=new U;let j=new nf;j.viewport=new U;let te=[ee,j],M=new ff,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new lr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new rl(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new lr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ln*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null,le=new Tf;le.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new nf,o.layers.enable(n),o.viewport=new U,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new al,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},E1=new mr,e0=new H;e0.set(-1,0,0,0,1,0,0,0,1);function t0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(E1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(e0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,mu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function n0(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var r0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),i0=null;function a0(){return i0===null&&(i0=new oc(r0,16,16,k,g),i0.name=`DFG_LUT`,i0.minFilter=o,i0.magFilter=o,i0.wrapS=t,i0.wrapT=t,i0.generateMipmaps=!1,i0.needsUpdate=!0),i0}var o0=class{constructor(e={}){let{canvas:t=wt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=pt;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new U,me=new U,he=null,ge=new W(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new U(0,0,ve,ye),we=new U(0,0,ve,ye),Te=!1,Ee=new yc,et=new xc,tt=!1,nt=!1,rt=new mr,it=new V,at=new U,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let P=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,F,ft,I,mt,ht,gt,_t,vt,yt,xt,St,Ct,Tt,en,tn,rn,an,on,sn,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,dn,!1),t.addEventListener(`webglcontextrestored`,fn,!1),t.addEventListener(`webglcontextcreationerror`,pn,!1),P===null){let t=`webgl2`;if((P=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),R(`WebGLRenderer: `+e.message),e}function un(){ut=new sm(P),ut.init(),sn=new x1(P,ut),dt=new yp(P,ut,e,sn),F=new y1(P,ut),dt.reversedDepthBuffer&&h&&F.buffers.depth.setReversed(!0),ae=P.createFramebuffer(),oe=P.createFramebuffer(),se=P.createFramebuffer(),ft=new um(P),I=new E_,mt=new b1(P,ut,F,I,dt,sn,ft),ht=new om(N),gt=new Ef(P),cn=new _p(P,gt),_t=new cm(P,gt,ft,cn),vt=new fm(P,_t,gt,cn,ft),rn=new dm(P,dt,mt),Tt=new bp(I),yt=new T_(N,ht,ut,dt,cn,Tt),xt=new t0(N,I),St=new r1,Ct=new u1(ut),tn=new gp(N,ht,F,vt,x,s),en=new v1(N,vt,dt),ln=new n0(P,ft,dt,F),an=new vp(P,ut,ft),on=new lm(P,ut,ft),ft.programs=yt.programs,N.capabilities=dt,N.extensions=ut,N.properties=I,N.renderLists=St,N.shadowMap=en,N.state=F,N.info=ft}S!==1009&&(ne=new mm(S,t.width,t.height,o,r,i));let z=new T1(N,P);this.xr=z,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){z.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(tn.getClearColor())},this.setClearColor=function(){tn.setClearColor(...arguments)},this.getClearAlpha=function(){return tn.getClearAlpha()},this.setClearAlpha=function(){tn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=C.has(t)}if(e){let e=ue.texture.type,t=w.has(e),n=tn.getClearColor(),r=tn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,P.clearBufferuiv(P.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferiv(P.COLOR,0,E))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),ne!==null&&ne.dispose(),tn.dispose(),St.dispose(),Ct.dispose(),mt.dispose(),I.dispose(),ht.dispose(),vt.dispose(),_t.dispose(),cn.dispose(),ln.dispose(),yt.dispose(),z.dispose(),z.removeEventListener(`sessionstart`,_n),z.removeEventListener(`sessionend`,B),vn.stop()};function dn(e){e.preventDefault(),Et(`WebGLRenderer: Context Lost.`),re=!0}function fn(){Et(`WebGLRenderer: Context Restored.`),re=!1;let e=ft.autoReset,t=en.enabled,n=en.autoUpdate,r=en.needsUpdate,i=en.type;un(),ft.autoReset=e,en.enabled=t,en.autoUpdate=n,en.needsUpdate=r,en.type=i}function pn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mn(e){let t=e.target;t.removeEventListener(`dispose`,mn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&yt.releaseShaderCache(e)})(e),I.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=nr(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_t.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;cn.setup(i,r,s,n,c);let h,g=an;if(c!==null&&(h=gt.get(c),(g=on).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ct()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ct()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function hn(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),tt===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),j=Ct.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ie!==null&&ie.updateLights(j.state.lightsArray),nt=this.localClippingEnabled,(tt=Tt.init(this.clippingPlanes,nt))===!0&&Tt.setGlobalState(this.clippingPlanes,t),ie!==null&&en.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hn(o,n,t,e),r.add(o)}else hn(i,n,t,e),r.add(i)}}),j=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gn=null;function _n(){vn.stop()}function B(){vn.start()}let vn=new Tf;vn.setAnimationLoop(function(e){gn&&gn(e)}),typeof self<`u`&&vn.setContext(self),this.setAnimationLoop=function(e){gn=e,z.setAnimationLoop(e),e===null?vn.stop():vn.start()},z.addEventListener(`sessionstart`,_n),z.addEventListener(`sessionend`,B),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=z.enabled===!0&&z.isPresenting===!0,r=ne!==null&&(ue===null||n)&&ne.begin(N,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(z.cameraAutoUpdate===!0&&z.updateCamera(t),t=z.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,ue),j=Ct.get(e,M.length),j.init(t),j.state.textureUnits=mt.getTextureUnits(),M.push(j),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,bt,t.reversedDepth),nt=this.localClippingEnabled,tt=Tt.init(this.clippingPlanes,nt),k=St.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,z.enabled===!0&&z.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&yn(e,t,-1/0,N.sortObjects)}yn(e,t,0,N.sortObjects),k.finish(),ie!==null&&ie.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(xe,Se),(st=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1)&&tn.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&Tt.beginShadows();let i=j.state.shadowsArray;if(en.render(i,e,t),tt===!0&&Tt.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)H(n,r,e,i[t]);st&&tn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bn(k,e,n,n.viewport)}}else r.length>0&&H(n,r,e,t),st&&tn.render(e),bn(k,e,t)}ue!==null&&le===0&&(mt.updateMultisampleRenderTarget(ue),mt.updateRenderTargetMipmap(ue)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),cn.resetDefaultState(),de=-1,fe=null,M.pop(),M.length>0?(j=M[M.length-1],mt.setTextureUnits(j.state.textureUnits),tt===!0&&Tt.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()};function yn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=vt.update(e),a=e.material;a.visible&&k.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,at.z,s,t)}}else a.visible&&k.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yn(i[e],t,n,r)}function bn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),tt===!0&&Tt.setGlobalState(N.clippingPlanes,n),r&&F.viewport(pe.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function H(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new lr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ge),(_e=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),st&&tn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),tt===!0&&Tt.setGlobalState(N.clippingPlanes,r),xn(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),N.toneMapping=f}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=ot);let r=I.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=yt.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function En(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Cg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nr(e,t,n,r,i){t.isScene!==!0&&(t=ot),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ue===null?N.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:wn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),y=j.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;Tt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Tt.numPlanes||v.numIntersection!==Tt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Cn(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?En(r,t,i,s,h):Tn(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(F.useProgram(S.program)&&(T=w=C=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(P,`projectionMatrix`,e.projectionMatrix),E.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(P,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&E.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(P,`sunShadowMap`,y.state.sunShadowMap,mt),y.state.directionalShadowMap.length>0&&E.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,mt),y.state.spotShadowMap.length>0&&E.setValue(P,`spotShadowMap`,y.state.spotShadowMap,mt),y.state.pointShadowMap.length>0&&E.setValue(P,`pointShadowMap`,y.state.pointShadowMap,mt)),i.isSkinnedMesh){E.setOptional(P,i,`bindMatrix`),E.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(P,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(E.setOptional(P,i,`batchingTexture`),E.setValue(P,`batchingTexture`,i._matricesTexture,mt),E.setOptional(P,i,`batchingIdTexture`),E.setValue(P,`batchingIdTexture`,i._indirectTexture,mt),E.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(P,`batchingColorTexture`,i._colorsTexture,mt));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&rn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=a0()),w){if(E.setValue(P,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&rr(O,T),a&&r.fog===!0&&xt.refreshFogUniforms(O,a),xt.refreshMaterialUniforms(O,r,be,ye,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}Cg.upload(P,er(v),O,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Cg.upload(P,er(v),O,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(P,`center`,i.center),E.setValue(P,`modelViewMatrix`,i.modelViewMatrix),E.setValue(P,`normalMatrix`,i.normalMatrix),E.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,S),ln.bind(n,S)}}return S}function rr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(pe),F.scissor(me),F.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).round(),me.copy(we).multiplyScalar(be).round(),he=Te;if(n!==0&&(r=ae),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(pe),F.scissor(me),F.setScissorTest(he),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}de=-1};function ir(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=ir(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=ir(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,sn.convert(u),sn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await nn(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,oe),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,F.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return bt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wn._getDrawingBufferColorSpace(e),t.unpackColorSpace=wn._getUnpackColorSpace()}},s0=Math.PI*2,c0=Math.PI/180,K=(e,t=0,n=1)=>e<t?t:e>n?n:e,q=(e,t,n)=>e+(t-e)*n,J=(e,t,n)=>{let r=K((n-e)/(t-e));return r*r*(3-2*r)},Y=(e,t,n,r)=>q(e,t,1-Math.exp(-n*r)),l0=e=>(e=(e+Math.PI)%s0)<0?e+Math.PI:e-Math.PI;function u0(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}function d0(e,t,n=0){let r=Math.imul(e|0,668265261)^Math.imul(t|0,374761393)^Math.imul(n|0,0x9e3779b1);return r=Math.imul(r^r>>>15,0x85ebca6b),(((r=Math.imul(r^r>>>13,0xc2b2ae35))^r>>>16)>>>0)/4294967296}var f0=class{p=new Uint8Array(512);constructor(e){let t=u0(e),n=Array.from({length:256},(e,t)=>t);for(let e=255;e>0;e--){let r=Math.floor(t()*(e+1));[n[e],n[r]]=[n[r],n[e]]}for(let e=0;e<512;e++)this.p[e]=n[e&255]}n2(e,t){let n=this.p,r=Math.floor(e),i=Math.floor(t),a=r&255,o=i&255;e-=r,t-=i;let s=e*e*e*(e*(e*6-15)+10),c=t*t*t*(t*(t*6-15)+10),l=(e,t,n)=>{switch(e&7){case 0:return t+n;case 1:return t-n;case 2:return-t+n;case 3:return-t-n;case 4:return t*1.414;case 5:return-t*1.414;case 6:return n*1.414;default:return-n*1.414}},u=n[a]+o,d=n[a+1]+o;return q(q(l(n[u],e,t),l(n[d],e-1,t),s),q(l(n[u+1],e,t-1),l(n[d+1],e-1,t-1),s),c)}n3(e,t,n){let r=this.p,i=Math.floor(e),a=Math.floor(t),o=Math.floor(n),s=i&255,c=a&255,l=o&255;e-=i,t-=a,n-=o;let u=e=>e*e*e*(e*(e*6-15)+10),d=u(e),f=u(t),p=u(n),m=(e,t,n,r)=>{e&=15;let i=e<8?t:n,a=e<4?n:e===12||e===14?t:r;return(e&1?-i:i)+(e&2?-a:a)},h=r[s]+c,g=r[h]+l,_=r[h+1]+l,v=r[s+1]+c,y=r[v]+l,b=r[v+1]+l;return q(q(q(m(r[g],e,t,n),m(r[y],e-1,t,n),d),q(m(r[_],e,t-1,n),m(r[b],e-1,t-1,n),d),f),q(q(m(r[g+1],e,t,n-1),m(r[y+1],e-1,t,n-1),d),q(m(r[_+1],e,t-1,n-1),m(r[b+1],e-1,t-1,n-1),d),f),p)}fbm2(e,t,n,r=2.03,i=.5){let a=0,o=1,s=0;for(let c=0;c<n;c++){a+=o*this.n2(e,t),s+=o,o*=i;let n=e*r+17.3,c=t*r-9.7;e=n*.8-c*.6,t=n*.6+c*.8}return a/s}ridged2(e,t,n,r=2.07,i=.5){let a=0,o=1,s=0,c=1;for(let l=0;l<n;l++){let n=1-Math.abs(this.n2(e,t));n*=n*c,c=K(n*1.8),a+=n*o,s+=o,o*=i;let l=e*r-5.1,u=t*r+11.9;e=l*.8+u*.6,t=-l*.6+u*.8}return a/s}},p0=class e{ctx=null;master;world;muffle;musicBus;reverb;white;brown;sea;crest;wash;bow;windLow;windHi;surf;deep;flap;leaves;nextBird=3;nextCricket=0;r=u0(4242);nextLap=0;nextCreak=0;nextGull=6;nextNote=0;nextPad=0;nextBubble=0;nextCrest=0;chord=0;lastSplash=0;get started(){return this.ctx!==null}start(){if(this.ctx){this.ctx.resume();return}let e;try{e=new AudioContext({latencyHint:`playback`})}catch{return}this.ctx=e;let t=(t,n)=>{let r=Math.floor(e.sampleRate*t),i=e.createBuffer(2,r,e.sampleRate);for(let t=0;t<2;t++){let a=i.getChannelData(t),o=0;for(let e=0;e<r;e++){let t=this.r()*2-1;n?(o=(o+.02*t)/1.02,a[e]=o*3.5):a[e]=t}let s=Math.floor(e.sampleRate*.25);for(let e=0;e<s;e++){let t=e/s;a[e]=a[e]*Math.sqrt(t)+a[r-s+e]*Math.sqrt(1-t)}}return i};this.white=t(5,!1),this.brown=t(9,!0),this.master=e.createGain(),this.master.gain.value=0;let n=e.createDynamicsCompressor();n.threshold.value=-12,n.ratio.value=6,n.attack.value=.005,n.release.value=.3,this.master.connect(n).connect(e.destination),this.world=e.createGain(),this.muffle=e.createBiquadFilter(),this.muffle.type=`lowpass`,this.muffle.frequency.value=2e4,this.muffle.Q.value=.4,this.world.connect(this.muffle).connect(this.master),this.reverb=e.createConvolver();let r=Math.floor(e.sampleRate*4.5),i=e.createBuffer(2,r,e.sampleRate);for(let e=0;e<2;e++){let t=i.getChannelData(e),n=0;for(let e=0;e<r;e++){let i=e/r,a=.55-.45*i;n+=(this.r()*2-1-n)*a,t[e]=n*(1-i)**3.2}}this.reverb.buffer=i;let a=e.createGain();a.gain.value=.5,this.reverb.connect(a).connect(this.master),this.musicBus=e.createGain(),this.musicBus.gain.value=0,this.musicBus.connect(this.master),this.musicBus.connect(this.reverb);let o=(t,n,r,i,a=this.world,o=1)=>{let s=e.createBufferSource();s.buffer=t,s.loop=!0,s.playbackRate.value=o,s.loopEnd=t.duration-.25;let c=e.createBiquadFilter();c.type=n,c.frequency.value=r,c.Q.value=i;let l=e.createGain();return l.gain.value=0,s.connect(c).connect(l).connect(a),s.start(0,this.r()*3),{gain:l,filter:c}};this.sea=o(this.brown,`lowpass`,420,.3),this.crest=o(this.white,`bandpass`,900,.5),this.wash=o(this.white,`bandpass`,620,.45,this.world,.8),this.bow=o(this.white,`highpass`,1500,.3,this.world,.9),this.windLow=o(this.brown,`bandpass`,260,.7,this.world,1.4),this.windHi=o(this.white,`bandpass`,720,5,this.world,.6),this.surf=o(this.white,`lowpass`,800,.3,this.world,.7),this.flap=o(this.brown,`bandpass`,180,.8,this.world,2),this.leaves=o(this.white,`bandpass`,2600,.5,this.world,.7),this.deep=o(this.brown,`lowpass`,160,.8,this.master,.6)}suspend(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}update(e,t){let n=this.ctx;if(!n||n.state!==`running`)return;let r=n.currentTime,i=(e,t,n=.25)=>{e.setTargetAtTime(t,r,n)};i(this.master.gain,t.volume*t.volume*1.1,.15);let a=+!!t.underwater;i(this.muffle.frequency,a?380:18e3,.08),i(this.world.gain,a?.5:1,.1);let o=.5+.5*Math.sin(e*.42+Math.sin(e*.113)*2),s=.5+.5*Math.sin(e*.67+1.7+Math.sin(e*.19)*1.6),c=K(t.waveHeight/3);i(this.sea.gain.gain,(.1+.42*Math.sqrt(c))*(.65+.5*o)),i(this.sea.filter.frequency,240+380*c+160*o),i(this.crest.gain.gain,(.006+.055*c)*(.3+s*s)),i(this.crest.filter.frequency,700+500*s);let l=K(t.speed/5.5);i(this.wash.gain.gain,t.aboard*(.012+.085*l)*(.7+.5*o)),i(this.wash.filter.frequency,420+420*l+130*s),i(this.bow.gain.gain,t.aboard*.02*l*l*(.4+.9*s));let u=K(t.wind/16),d=.7+.35*Math.sin(e*.31)*Math.sin(e*.17+2)+.15*Math.sin(e*1.3);i(this.windLow.gain.gain,.28*u**1.4*d),i(this.windLow.filter.frequency,180+330*u*d),i(this.windHi.gain.gain,.02*u*u*d*t.aboard),i(this.windHi.filter.frequency,520+640*u*d,.6);let f=(.5+.5*Math.sin(e*.62))**3,p=(.5+.5*Math.sin(e*.47+2.1))**3;i(this.surf.gain.gain,t.shore*(.035+.17*Math.max(f,p*.8))),i(this.surf.filter.frequency,380+1700*Math.max(f,p)),i(this.flap.gain.gain,t.luff*.35*u*(.5+.5*Math.sin(e*17)*Math.sin(e*5.3)),.02),i(this.leaves.gain.gain,t.forest*(.003+.03*u)*d),i(this.leaves.filter.frequency,2100+1500*d,.5),i(this.deep.gain.gain,a*.6),i(this.musicBus.gain,t.music*.5,.8),e>this.nextLap&&(this.nextLap=e+.5+this.r()*1.8/(.4+l+c),t.aboard&&!a&&this.lap(.05+.1*(c+l*.4))),e>this.nextCreak&&(this.nextCreak=e+4+this.r()*11/(.5+c*2+Math.abs(t.heel)*3),t.aboard&&!a&&this.creak(.012+.03*c)),e>this.nextCrest&&(this.nextCrest=e+5+this.r()*9,!a&&c>.12&&this.noiseSwell(.05*c,700+this.r()*600,1.2,2.6)),a&&e>this.nextBubble&&(this.nextBubble=e+.3+this.r()*2.4,this.bubble()),e>this.nextGull&&(this.nextGull=e+14+this.r()*30,!a&&t.night<.4&&this.gull(.012+.03*t.shore,this.r()*2-1)),e>this.nextBird&&(this.nextBird=e+1.2+this.r()*5,!a&&t.forest>.05&&t.night<.35&&this.songbird(.016*t.forest*(.35+this.r()))),e>this.nextCricket&&(this.nextCricket=e+.35+this.r()*.9,!a&&t.forest>.05&&t.night>.25&&this.cricket(.0065*t.forest*t.night)),t.music>.01&&this.score(e,t.night)}step(e,t){let n=this.ctx;if(!n||n.state!==`running`)return;let r=K(.45+t*.14,.4,1.1)*(.85+this.r()*.3),i=this.r()*.3-.15;if(e===`water`){this.noiseSwell(.05*r,1100+this.r()*500,.03,.28,i,.5),this.drop(.012*r,.1+this.r()*.1);return}if(e===`wood`){let e=n.currentTime,t=n.createOscillator(),a=n.createGain(),o=105+this.r()*45;t.type=`triangle`,t.frequency.setValueAtTime(o*1.5,e),t.frequency.exponentialRampToValueAtTime(o,e+.05),a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(.11*r,e+.004),a.gain.exponentialRampToValueAtTime(1e-4,e+.13),t.connect(a).connect(this.pan(i)),t.start(e),t.stop(e+.15),this.noiseSwell(.022*r,760,.004,.05,i,1.6);return}let a=e===`sand`;this.noiseSwell(.045*r,a?520:300,.012,a?.16:.09,i,.7),this.r()<.75&&this.noiseSwell((a?.012:.02)*r,a?2400:3100+this.r()*900,.02,a?.14:.06,i,.8)}songbird(e){let t=this.ctx,n=this.pan(this.r()*1.8-.9),r=2+Math.floor(this.r()*5),i=2100+this.r()*2300,a=.07+this.r()*.13,o=this.r()<.35;n.connect(this.reverb);let s=t.currentTime+.02,c=i;for(let l=0;l<r;l++){let r=o?.05:.08+this.r()*.16,l=t.createOscillator(),u=t.createGain();o||(c=i*(.82+this.r()*.45)),l.frequency.setValueAtTime(c*(.9+this.r()*.1),s),l.frequency.linearRampToValueAtTime(c*(1.02+this.r()*.16),s+r*.5),l.frequency.linearRampToValueAtTime(c*(.84+this.r()*.14),s+r),u.gain.setValueAtTime(1e-4,s),u.gain.linearRampToValueAtTime(e,s+r*.3),u.gain.exponentialRampToValueAtTime(1e-4,s+r),l.connect(u).connect(n),l.start(s),l.stop(s+r+.02),s+=r+(o?.02:a)}}cricket(e){let t=this.ctx,n=t.currentTime+.01,r=t.createOscillator(),i=t.createGain(),a=3+Math.floor(this.r()*2);r.frequency.value=4100+this.r()*700,i.gain.setValueAtTime(1e-4,n);for(let t=0;t<a;t++){let r=n+t*.042;i.gain.linearRampToValueAtTime(e,r+.012),i.gain.linearRampToValueAtTime(1e-4,r+.03)}r.connect(i).connect(this.pan(this.r()*1.8-.9)),r.start(n),r.stop(n+a*.042+.03)}pan(e,t=this.world){let n=this.ctx.createStereoPanner();return n.pan.value=K(e,-1,1),n.connect(t),n}noiseSwell(e,t,n,r,i=this.r()*1.6-.8,a=.6){let o=this.ctx,s=o.currentTime,c=o.createBufferSource();c.buffer=this.white,c.loop=!0;let l=o.createBiquadFilter();l.type=`bandpass`,l.Q.value=a,l.frequency.setValueAtTime(t*.7,s),l.frequency.linearRampToValueAtTime(t*1.3,s+n),l.frequency.linearRampToValueAtTime(t*.5,s+n+r);let u=o.createGain();u.gain.setValueAtTime(1e-4,s),u.gain.linearRampToValueAtTime(e,s+n),u.gain.exponentialRampToValueAtTime(1e-4,s+n+r),c.connect(l).connect(u).connect(this.pan(i)),c.start(s,this.r()*4),c.stop(s+n+r+.05)}lap(e){this.noiseSwell(e,260+this.r()*260,.05+this.r()*.08,.25+this.r()*.35,this.r()*1.4-.7,.9);let t=Math.floor(this.r()*4);for(let n=0;n<t;n++)this.drop(e*.16,.08+this.r()*.45)}drop(e,t){let n=this.ctx,r=n.currentTime+t,i=n.createOscillator(),a=n.createGain(),o=420+this.r()*900;i.frequency.setValueAtTime(o,r),i.frequency.exponentialRampToValueAtTime(o*(1.5+this.r()),r+.06),a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(e,r+.006),a.gain.exponentialRampToValueAtTime(1e-4,r+.09),i.connect(a).connect(this.pan(this.r()*1.2-.6)),i.start(r),i.stop(r+.12)}bubble(){let e=2+Math.floor(this.r()*5);for(let t=0;t<e;t++)this.drop(.05,t*.06+this.r()*.08)}creak(e){let t=this.ctx,n=t.currentTime,r=.35+this.r()*.6,i=Math.floor(t.sampleRate*r),a=t.createBuffer(1,i,t.sampleRate),o=a.getChannelData(0),s=0,c=38+this.r()*40;for(let e=0;e<i;e++){let n=e/i;e>=s&&(o[e]=(.5+this.r()*.5)*Math.sin(Math.PI*n),s=e+t.sampleRate/(c*(1+.7*n)*(.85+this.r()*.3)))}let l=t.createBufferSource();l.buffer=a;let u=this.pan(this.r()*1.2-.6);for(let[n,r,i]of[[310,14,1],[720,18,.6],[1240,20,.3]]){let a=t.createBiquadFilter();a.type=`bandpass`,a.frequency.value=n*(.9+this.r()*.2),a.Q.value=r;let o=t.createGain();o.gain.value=e*i*9,l.connect(a).connect(o).connect(u)}l.start(n)}gull(e,t){let n=this.ctx;if(!n||n.state!==`running`)return;let r=2+Math.floor(this.r()*4),i=n.currentTime+this.r()*.2,a=900+this.r()*260,o=this.pan(t*.8);o.connect(this.reverb);for(let t=0;t<r;t++){let t=.24+this.r()*.2,r=n.createOscillator(),s=n.createOscillator(),c=n.createGain(),l=n.createBiquadFilter();r.type=`sawtooth`,s.type=`triangle`,l.type=`bandpass`,l.frequency.value=2100,l.Q.value=1.4;for(let[e,n]of[[r,1],[s,2.01]])e.frequency.setValueAtTime(a*n*.82,i),e.frequency.linearRampToValueAtTime(a*n*1.28,i+t*.28),e.frequency.exponentialRampToValueAtTime(a*n*.78,i+t),e.connect(l),e.start(i),e.stop(i+t+.02);c.gain.setValueAtTime(1e-4,i),c.gain.linearRampToValueAtTime(e,i+.04),c.gain.setValueAtTime(e,i+t*.5),c.gain.exponentialRampToValueAtTime(1e-4,i+t),l.connect(c).connect(o),i+=t+.06+this.r()*.14}}dolphin(e,t){let n=this.ctx;if(!n||n.state!==`running`)return;let r=n.currentTime,i=.5+this.r()*.5,a=n.createOscillator(),o=n.createGain(),s=this.pan(t),c=5200+this.r()*2600;a.type=`sine`,a.frequency.setValueAtTime(c,r),a.frequency.linearRampToValueAtTime(c*(1.3+this.r()*.4),r+i*.45),a.frequency.linearRampToValueAtTime(c*(.85+this.r()*.3),r+i),o.gain.setValueAtTime(1e-4,r),o.gain.linearRampToValueAtTime(e,r+.08),o.gain.exponentialRampToValueAtTime(1e-4,r+i),a.connect(o).connect(s),s.connect(this.reverb),a.start(r),a.stop(r+i+.05)}splash(e,t,n){let r=this.ctx;if(!r||r.state!==`running`||r.currentTime-this.lastSplash<.06)return;this.lastSplash=r.currentTime;let i=K(e)*.3/(1+t*.06);i<.002||(this.noiseSwell(i,900,.02,.35+e*.5,n,.4),this.noiseSwell(i*.6,2600,.06,.6+e*.6,n,.5))}blow(e,t){this.ctx?.state===`running`&&(this.noiseSwell(e,520,.12,1.5,t,.7),this.noiseSwell(e*.5,210,.1,1.1,t,1.2))}static CHORDS=[[50,57,62,66,69],[47,54,59,62,66],[43,55,59,62,69],[45,57,61,64,69],[50,57,61,66,73],[52,59,62,67,71],[43,50,59,66,69],[45,52,59,62,64]];score(t,n){let r=this.ctx,i=e=>440*2**((e-69)/12);if(t>this.nextPad){this.nextPad=t+13+this.r()*4,this.chord=(this.chord+1+Math.floor(this.r()*3))%e.CHORDS.length;let a=r.currentTime,o=r.createBiquadFilter();o.type=`lowpass`,o.frequency.setValueAtTime(260,a),o.frequency.linearRampToValueAtTime(q(1e3,640,n),a+8.1),o.frequency.linearRampToValueAtTime(260,a+18),o.Q.value=.3;let s=r.createGain();s.gain.setValueAtTime(0,a),s.gain.linearRampToValueAtTime(.055,a+6),s.gain.linearRampToValueAtTime(.045,a+11),s.gain.linearRampToValueAtTime(0,a+18),o.connect(s).connect(this.musicBus),e.CHORDS[this.chord].slice(0,4).forEach((e,t)=>{for(let n of[-5,4]){let s=r.createOscillator();s.type=t===0?`triangle`:`sawtooth`,s.frequency.value=i(e),s.detune.value=n+this.r()*3;let c=r.createGain();c.gain.value=t===0?.8:.26,s.connect(c).connect(o),s.start(a),s.stop(a+18+.1)}})}if(t>this.nextNote&&(this.nextNote=t+[.8,1.6,2.4,3.2,5][Math.floor(this.r()*5)]*(1+n*.4),this.r()<.72)){let t=e.CHORDS[this.chord][1+Math.floor(this.r()*4)]+(this.r()<.55?12:24),n=r.currentTime+.02,a=.018+this.r()*.03,o=this.pan(this.r()*1.1-.55,this.musicBus);for(let[e,s,c]of[[1,1,4.2],[2.001,.34,2.4],[3.004,.13,1.3],[4.01,.05,.7]]){let l=r.createOscillator(),u=r.createGain();l.frequency.value=i(t)*e,u.gain.setValueAtTime(1e-4,n),u.gain.linearRampToValueAtTime(a*s,n+.012+J(0,1,this.r())*.01),u.gain.exponentialRampToValueAtTime(1e-4,n+c),l.connect(u).connect(o),l.start(n),l.stop(n+c+.05)}}}},m0=new Co;m0.setAttribute(`position`,new ao(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var h0=new of,g0=new Ti,_0=new rc(m0,new fs);_0.frustumCulled=!1,g0.add(_0),g0.matrixAutoUpdate=!1;var v0=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.5, 1.0);
}`;function y0(e,t,n={}){let r=new vu({vertexShader:v0,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,blending:0,toneMapped:!1,...n});return b0.push(r),r}var b0=[],x0=[];function S0(e,t){x0.push({material:e,run:t})}async function C0(e){let t=new Ti;for(let e of new Set([...b0,...x0.map(e=>e.material)]))t.add(new rc(m0,e));await e.compileAsync(t,h0);for(let e of x0)e.run(),e.material.dispose();x0.length=b0.length=0}function w0(e,t,n,r=0,i=0){let a=e.autoClear,o=e.shadowMap.autoUpdate;e.autoClear=!1,e.shadowMap.autoUpdate=!1,_0.material=t,e.setRenderTarget(n,r,i),e.render(g0,h0),e.autoClear=a,e.shadowMap.autoUpdate=o}function T0(e,t,n={}){return new lr(e,t,{type:g,format:w,minFilter:o,magFilter:o,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,...n})}var E0=class{a;b;constructor(e){this.a=e(),this.b=e()}get read(){return this.a.texture}get write(){return this.b}swap(){let e=this.a;this.a=this.b,this.b=e}},ev=`
uint mwKey(float x) { return uint(int(floor(x * 64.0 + 0.5))); }
uint mwStir(uint k) {
  k = (k ^ (k >> 16)) * 0x9E3779B9u;
  k = (k ^ (k >> 15)) * 0xB504F333u;
  return k ^ (k >> 16);
}
float mwUnit(uint k) { return float(k >> 8) / 16777216.0; }
uint mwSeed(vec2 p) { return mwStir(mwKey(p.x) * 0x6A09E667u + mwKey(p.y) * 0xBB67AE85u + 977u); }
uint mwSeed(vec3 p) { return mwStir(mwKey(p.x) * 0x6A09E667u + mwKey(p.y) * 0xBB67AE85u + mwKey(p.z) * 0x3C6EF373u + 977u); }
float hash12(vec2 p) { return mwUnit(mwSeed(p)); }
float hash13(vec3 p) { return mwUnit(mwSeed(p)); }
vec2 hash22(vec2 p) { uint k = mwSeed(p); return vec2(mwUnit(k), mwUnit(mwStir(k + 1u))); }
vec3 hash33(vec3 p) { uint k = mwSeed(p); return vec3(mwUnit(k), mwUnit(mwStir(k + 1u)), mwUnit(mwStir(k + 2u))); }
`,tv={time:17.95,freeze:!1,cycle:!0,cycleMinutes:120,clouds:.46,windSpeed:7,windFrom:4,waveHeight:.9,chop:.45,waterColor:`#0b6f96`,clarity:.62,visibility:45,haze:.4,fog:0,islands:.5,wildlife:.6,volume:.7,music:.25,quality:`high`,idleCinema:!0},nv=[{name:`Deep ocean`,hex:`#0a4f86`},{name:`Tropical`,hex:`#0b6f96`},{name:`Turquoise`,hex:`#0a93a0`},{name:`Emerald`,hex:`#0c7f68`},{name:`Northern`,hex:`#3a5f68`},{name:`Twilight`,hex:`#2a3f7c`}],rv=[{name:`Trade winds`,hint:`Bright, brisk and blue`,p:{time:10,clouds:.42,windSpeed:8,waveHeight:1.1,chop:.5,visibility:50,haze:.2,fog:0}},{name:`Glass calm`,hint:`A perfect mirror`,p:{time:7.1,clouds:.34,windSpeed:1,waveHeight:0,chop:.1,visibility:60,haze:.2,fog:0}},{name:`Golden hour`,hint:`Low sun, long light`,p:{time:17.8,clouds:.46,windSpeed:5,waveHeight:.6,chop:.35,visibility:45,haze:.4,fog:0}},{name:`Afterglow`,hint:`Just past sunset`,p:{time:18.5,clouds:.5,windSpeed:4,waveHeight:.4,chop:.25,visibility:55,haze:.35,fog:0}},{name:`Milky Way`,hint:`Moonless night, soft swell`,p:{time:4.1,clouds:.1,windSpeed:4,waveHeight:.35,chop:.2,visibility:70,haze:.05,fog:0}},{name:`Morning mist`,hint:`Quiet and close`,p:{time:6.7,clouds:.3,windSpeed:2,waveHeight:.18,chop:.15,visibility:14,haze:.6,fog:.4}},{name:`Ocean swell`,hint:`Big, slow and majestic`,p:{time:15.2,clouds:.6,windSpeed:13,waveHeight:3.4,chop:.6,visibility:32,haze:.45,fog:0}}],iv=`miles-away.settings.v2`,av=e=>1-.65*(1-J(.45,.85,Math.abs(Math.abs(e-12)-6.15))),ov=Array.from({length:480},(e,t)=>1/av((t+.5)/20)).reduce((e,t)=>e+t)/480,sv=class{target;now;water=new W;hoursPerSecond=0;held=!1;listeners=[];saveTimer=0;timeGoal=null;constructor(){this.target={...tv};try{let e=JSON.parse(localStorage.getItem(iv)??`{}`);for(let t of Object.keys(tv))typeof e[t]==typeof tv[t]&&(this.target[t]=e[t]);this.target.freeze||(this.target.time=tv.time)}catch{}this.now={...this.target},this.water.set(this.target.waterColor)}onChange(e){this.listeners.push(e)}set(e,t=!1){Object.assign(this.target,e),e.time!==void 0&&(this.timeGoal=(e.time%24+24)%24),t&&(Object.assign(this.now,this.target),this.timeGoal=null,this.water.set(this.target.waterColor));for(let e of this.listeners)e(this.target);clearTimeout(this.saveTimer),this.saveTimer=window.setTimeout(()=>{try{localStorage.setItem(iv,JSON.stringify({...this.target,time:this.now.time}))}catch{}},400)}update(e){let t=this.now,n=this.target,r=(r,i)=>{t[r]=Y(t[r],n[r],i,e),Math.abs(t[r]-n[r])<1e-4&&(t[r]=n[r])};r(`clouds`,.55),r(`windSpeed`,.7),r(`waveHeight`,.5),r(`chop`,.5),r(`clarity`,1.2),r(`visibility`,.9),r(`haze`,.9),r(`fog`,.7),r(`islands`,2),r(`wildlife`,2),r(`volume`,6),r(`music`,3),t.windFrom=(t.windFrom+l0((n.windFrom-t.windFrom)*c0)/c0*(1-Math.exp(-.6*e))+360)%360,this.water.lerp(cv.set(n.waterColor),1-Math.exp(-1.2*e)),t.freeze=n.freeze,t.cycle=n.cycle,t.cycleMinutes=n.cycleMinutes,t.quality=n.quality,t.waterColor=n.waterColor,t.idleCinema=n.idleCinema;let i=t.time;if(this.timeGoal!==null){let n=l0((this.timeGoal-t.time)/24*Math.PI*2)/(Math.PI*2)*24,r=K(n*(1-Math.exp(-1.7*e)),-3.2*e,3.2*e);t.time+=r,Math.abs(n)<.004&&(t.time=this.timeGoal,this.timeGoal=null)}else!n.freeze&&!this.held&&(t.time+=n.cycle?24/(n.cycleMinutes*60)*av(t.time)*ov*e:e/3600);t.time=(t.time%24+24)%24,this.timeGoal===null&&(n.time=t.time);let a=t.time-i;a>12&&(a-=24),a<-12&&(a+=24),this.hoursPerSecond=e>0?a/e:0}},cv=new W,lv=[];for(let e of[-5.6,-2.8,0,2.8,5.6])for(let t of[-1.5,0,1.5])lv.push([t,e]);var uv=[[0,0],[25,.18],[38,.62],[52,.86],[75,.98],[100,1.04],[125,.99],[150,.86],[180,.74]];function dv(e){for(let t=1;t<uv.length;t++)if(e<=uv[t][0]){let[n,r]=uv[t-1],[i,a]=uv[t];return q(r,a,J(n,i,e))}return .74}var fv=class{x;w;zeta;v=0;constructor(e,t,n){this.x=e,this.w=t,this.zeta=n}step(e,t,n=0){let r=Math.ceil(t/.012),i=t/r;for(let t=0;t<r;t++)this.v+=(this.w*this.w*(e-this.x)-2*this.zeta*this.w*(this.v-n))*i,this.x+=this.v*i;return this.x}},pv=class{x=0;z=0;heading=-28*c0;speed=2.5;yawRate=0;helm=0;power=1;anchored=!1;waiting=!1;anchorDrop=0;autopilot=`off`;holdHeading=this.heading;destination=``;heave=new fv(0,3.4,.6);lastH=0;lift=0;pitch=new fv(0,2.3,.42);roll=new fv(0,1.75,.26);sail={boom:.3,main:1,jib:1,fill:1,side:1,luff:0,time:0,wind:6};windLocal=new B(0,5);awa=0;twa=0;electric=!1;velocity=new V;visited=new Map;target=null;orbitSide=1;lingerUntil=0;depth=70;steer(e,t){e!==0&&this.autopilot!==`off`&&(this.autopilot=`off`),this.helm=Y(this.helm,e,e===0?2.6:1.9,t)}setAutopilot(e){this.autopilot=e,this.holdHeading=this.heading,this.target=null,this.destination=``}update(e,t,n,r,i,a){let o=Math.sin(this.heading),s=Math.cos(this.heading),c=o,l=-s,u=s,d=o,f=Math.hypot(t.windX,t.windZ),p=t.windX-c*this.speed,m=t.windZ-l*this.speed;this.windLocal.set(p*u+m*d,-(p*c+m*l)),this.awa=Math.atan2(-this.windLocal.x,this.windLocal.y),this.twa=Math.atan2(-(t.windX*u+t.windZ*d),-(t.windX*c+t.windZ*l));let h=this.windLocal.length(),g=this.sail,_=this.anchored?0:this.power,v=.28,y=J(10.5,17,f);g.main=K(g.main+K(J(.02,.75,_)*(1-.3*y)-g.main,-.28*e,v*e)),g.jib=K(g.jib+K(J(.18,.95,_)*(1-.45*y)-g.jib,-.28*e,v*e));let b=Math.abs(this.awa),x=this.awa>0?-1:1;g.side=Y(g.side,b>172*c0?Math.sign(g.side)||1:x,1.5,e);let S=K((b-27*c0)*.6+.07,.07,1.36);g.boom=Y(g.boom,S*Math.sign(g.side||1)*Math.min(Math.abs(g.side)*1.3,1),1.6,e);let C=J(17*c0,32*c0,b)*J(.4,3.2,h);g.fill=Y(g.fill,.18+.82*C,2.2,e),g.luff=Y(g.luff,1-J(14*c0,30*c0,b),2,e)*J(.8,4,h),g.time=t.time,g.wind=h,this.autopilot!==`off`&&!this.anchored&&this.pilot(e,t);let w=.55*g.main+.45*g.jib,T=5.4*(1-Math.exp(-f/6.2))*dv(Math.abs(this.twa)/c0)*w,E=1.7*J(.02,.4,_);this.electric=!this.anchored&&_>.05&&T<E,T=Math.max(T,E),(this.anchored||this.waiting)&&(T=0);let D=16+this.speed*5,O=t.heightAt(this.x+c*D,this.z+l*D),k=t.heightAt(this.x+c*5,this.z+l*5);this.depth=-k;let A=Math.min(-k,-O+1.5);T*=K((A-2.3)/3.5,0,1),this.speed+=(T-this.speed)*(1-Math.exp(-e*(T>this.speed?.16:.3)));let ee=.1+.052*this.speed,j=this.anchored?0:this.helm*ee;if(this.yawRate=Y(this.yawRate,j,1.1,e),this.anchored){let n=Math.atan2(-t.windX,t.windZ);this.yawRate+=K(l0(n-this.heading),-.4,.4)*.05*e*Math.min(f,8)*.4,this.yawRate*=Math.exp(-.5*e)}this.heading=l0(this.heading+this.yawRate*e);let te=c*this.speed,M=l*this.speed;if(this.depth<3.2){let e=t.heightAt(this.x+6,this.z)-t.heightAt(this.x-6,this.z),n=t.heightAt(this.x,this.z+6)-t.heightAt(this.x,this.z-6),r=Math.hypot(e,n)||1,i=K((3.2-this.depth)*.5,0,1.4);te-=e/r*i,M-=n/r*i}te+=u*x*.05*this.speed*w,M+=d*x*.05*this.speed*w,this.velocity.set(te,0,M),this.x+=te*e,this.z+=M*e,this.anchorDrop=K(this.anchorDrop+(this.anchored?.16:-.22)*e);let ne=0,N=0,re=0,ie=0,ae=0;for(let e=0;e<lv.length;e++){let t=n[e*4],[r,i]=lv[e];ne+=t,N+=r*t,re+=i*t,ie+=r*r,ae+=i*i}ne/=lv.length;let oe=N/ie,se=re/ae,ce=Math.sign(-x)*.27*w*Math.min((h/11)**2,1)*Math.abs(Math.sin(this.awa))*g.fill;this.lift=e>0?Y(this.lift,K((ne-this.lastH)/e,-4,4),9,e):this.lift,this.lastH=ne;let le=this.heave.step(ne,e,this.lift),ue=this.pitch.step(-Math.atan(se)+.006*Math.min(this.speed,6),e),de=this.roll.step(Math.atan(oe)*.8+ce+this.yawRate*this.speed*.05,e);r.position.set(this.x-i,le,this.z-a),r.rotation.set(ue,-this.heading,de,`YXZ`),r.updateMatrixWorld(!0)}pilot(e,t){let n=this.holdHeading;this.autopilot===`explore`&&(n=this.explore(t));let r=0;for(let e of[45,110,210]){let n=n=>t.heightAt(this.x+Math.sin(this.heading+n)*e,this.z-Math.cos(this.heading+n)*e),i=n(0),a=n(-.55),o=n(.55),s=J(-9,-4,Math.max(i,Math.min(a,o)-1));s>0&&(r+=(a<o?-1:1)*s*(1.1-e/300))}let i=l0(n-this.heading)*(Math.abs(r)>.3?.2:1);this.helm=Y(this.helm,K(i*1.7-this.yawRate*2.6+r*1.2,-1,1),1.6,e),Math.abs(r)>.3&&this.autopilot===`hold`&&(this.holdHeading=l0(this.holdHeading+r*.12*e))}explore(e){if(this.target&&!e.islands.some(e=>e.name===this.target.name)&&(this.target=null),!this.target){let t=1/0;for(let n of e.islands){let e=(Math.hypot(n.x-this.x,n.z-this.z)+(this.visited.has(n.name)?9e3+(this.visited.get(n.name)??0):0))*(1+.25*Math.abs(l0(Math.atan2(n.x-this.x,-(n.z-this.z))-this.heading)));e<t&&(t=e,this.target={...n})}if(this.lingerUntil=0,this.destination=this.target?.name??``,!this.target)return Math.atan2(e.windX,-e.windZ)+1.25+.5*Math.sin(e.time*.011);let n=Math.atan2(this.target.x-this.x,-(this.target.z-this.z));this.orbitSide=l0(this.heading-n)>0?1:-1}let t=this.target,n=t.x-this.x,r=t.z-this.z,i=Math.hypot(n,r),a=Math.atan2(n,-r),o=t.radius+150;if(i<o*1.35&&this.lingerUntil===0&&(this.lingerUntil=e.time+260),this.lingerUntil>0&&e.time>this.lingerUntil)return this.visited.set(t.name,e.time),this.target=null,this.heading;let s=K((i-o)/(o*.9),-.6,1);return a+this.orbitSide*(1-s)*Math.PI*.5}},mv=class{keys=new Set;look=[0,0];wheel=0;dragging=!1;handlers=new Map;pad=[0,0,0,0];padButtons=[];wantLock=!1;onAny=null;constructor(e){window.addEventListener(`keydown`,e=>{let t=e.target;t instanceof HTMLInputElement&&t.type!==`range`&&t.type!==`checkbox`||e.ctrlKey||e.metaKey||e.altKey||(this.onAny?.(),[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`].includes(e.code)&&!(t instanceof HTMLInputElement)&&!(t instanceof HTMLButtonElement)&&e.preventDefault(),t instanceof HTMLInputElement&&e.code.startsWith(`Arrow`))||(e.repeat||this.handlers.get(e.code)?.(),this.keys.add(e.code))}),window.addEventListener(`keyup`,e=>this.keys.delete(e.code)),window.addEventListener(`blur`,()=>this.keys.clear()),e.addEventListener(`pointerdown`,t=>{if(this.onAny?.(),document.activeElement?.blur?.(),this.dragging=!0,e.setPointerCapture(t.pointerId),this.wantLock&&t.pointerType===`mouse`&&document.pointerLockElement!==e)try{e.requestPointerLock()?.catch?.(()=>{})}catch{}});let t=()=>{this.dragging=!1};e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t),e.addEventListener(`pointermove`,t=>{let n=document.pointerLockElement===e;if(!this.dragging&&!n)return;let r=n?.0021:.0042,i=Math.max(-150,Math.min(150,t.movementX)),a=Math.max(-150,Math.min(150,t.movementY));this.look[0]+=i*r*(this.wantLock?1:1.2),this.look[1]+=a*r}),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.wheel+=e.deltaY},{passive:!1}),e.addEventListener(`contextmenu`,e=>e.preventDefault())}on(e,t){this.handlers.set(e,t)}k(...e){return e.some(e=>this.keys.has(e))}poll(e){let t=navigator.getGamepads?.().find(e=>e?.connected);if(!t){this.pad=[0,0,0,0];return}let n=e=>Math.abs(e)<.14?0:e;this.pad=[n(t.axes[0]??0),n(t.axes[1]??0),n(t.axes[2]??0),n(t.axes[3]??0)],this.look[0]+=this.pad[2]*e*2,this.look[1]+=this.pad[3]*e*1.6;let r={0:`KeyE`,1:`KeyC`,2:`KeyF`,3:`KeyV`,9:`KeyH`};t.buttons.forEach((e,t)=>{e.pressed&&!this.padButtons[t]&&r[t]&&(this.onAny?.(),this.handlers.get(r[t])?.()),this.padButtons[t]=e.pressed})}get moveX(){return hv(+!!this.k(`KeyD`)-!!this.k(`KeyA`)+this.pad[0])}get moveY(){return hv(+!!this.k(`KeyW`)-!!this.k(`KeyS`)-this.pad[1])}get arrowX(){return+!!this.k(`ArrowRight`)-!!this.k(`ArrowLeft`)}get arrowY(){return+!!this.k(`ArrowUp`)-!!this.k(`ArrowDown`)}get run(){return this.k(`ShiftLeft`,`ShiftRight`)}get up(){return this.k(`Space`)}get down(){return this.k(`KeyQ`,`ControlLeft`)}get zoom(){return this.k(`KeyZ`)}takeLook(){let e=this.look;return this.look=[0,0],e}takeWheel(){let e=this.wheel;return this.wheel=0,e}},hv=e=>Math.max(-1,Math.min(1,e)),gv=1.66,_v=1.32,vv=2.3,yv=4.7,bv=.3,xv=1.4,Sv=class{feet=new V;eye=new V;bench=null;afloat=!1;fall=0;onStep=null;vel=new B;airborne=!1;stride=0;dip=0;place(e,t,n){this.feet.set(e,t,n),this.eye.set(e,t+gv,n),this.vel.set(0,0),this.fall=0,this.airborne=this.afloat=!1,this.bench=null}shift(e,t){for(let n of[this.feet,this.eye,this.bench])n&&(n.x-=e,n.z-=t)}sit(e){this.bench=e,this.vel.set(0,0)}standUp(){let e=this.bench;e&&this.place(e.x+Math.sin(e.yaw)*.62,e.y-.46,e.z-Math.cos(e.yaw)*.62)}update(e,t,n,r){if(this.bench){if(!n.moveX&&!n.moveY){this.eye.set(this.bench.x,this.bench.y+.76,this.bench.z);return}this.standUp()}let i=this.feet,a=this.vel,o=Math.sin(t),s=Math.cos(t),c=Math.hypot(n.moveX,n.moveY),l=Math.max(c,1),u=r.waterAt(i.x,i.z),d=K((u-i.y)/_v),f=(n.run?yv:vv)*q(1,.45,d),p=(s*n.moveX+o*n.moveY)/l,m=(o*n.moveX-s*n.moveY)/l,h=r.standAt(i.x,i.z,i.y)>r.floorAt(i.x,i.z)+.02;if(c&&!h){let e=.6,t=(r.floorAt(i.x+e,i.z)-r.floorAt(i.x-e,i.z))/(2*e),n=(r.floorAt(i.x,i.z+e)-r.floorAt(i.x,i.z-e))/(2*e),a=Math.hypot(t,n),o=p*t+m*n;if(o>xv&&!r.onPath(i.x,i.z)){let e=o/(a*a);p-=t*e,m-=n*e}f/=1+(o>0?1.5:.6)*Math.min(o*o,2)}let g=1-Math.exp(-e*(this.airborne?1.2:9));a.x+=(p*f-a.x)*g,a.y+=(m*f-a.y)*g;let _={x:i.x+a.x*e,z:i.z+a.y*e};r.pushOut(_,i.y,bv);let v=Math.hypot(_.x-i.x,_.z-i.z);i.x=_.x,i.z=_.z;let y=r.standAt(i.x,i.z,i.y);if(!this.airborne&&y<i.y-.5&&(this.airborne=!0),!this.airborne&&n.up&&d<.4&&(this.airborne=!0,this.fall=-3.3),this.airborne?(this.fall+=9.8*e,i.y<u-.6&&(this.fall=Y(this.fall,.8,5,e)),i.y-=this.fall*e,i.y<=y&&this.fall>0&&(i.y=y,this.dip=K(this.fall*.035,0,.3),this.fall>1.5&&this.onStep?.(yv),this.airborne=!1,this.fall=0)):i.y=Y(i.y,y,13,e),this.afloat=u-i.y>1.32&&u-y>1.32,!this.airborne&&v>5e-4){let t=Math.floor(this.stride);this.stride+=v/(n.run?1.15:.78),Math.floor(this.stride)!==t&&this.onStep?.(v/e)}this.dip=Y(this.dip,0,7,e);let b=K(v/e/vv)*+!this.airborne;this.eye.set(i.x,i.y+gv-this.dip+(.5-Math.abs(Math.sin(this.stride*Math.PI)))*.045*b,i.z),d>.3&&(this.eye.y=Math.max(this.eye.y,u+.27))}},Cv={x:.5,z:-4.35},wv={x:0,y:.62,z:4.45},Tv=.01,Ev=()=>new V,ey=class{camera;yacht;boat;mode=`orbit`;wanted=`orbit`;feet=new V(Cv.x,0,Cv.z);floorY=0;yaw=0;lookPitch=Tv;seat=-1;atHelm=!1;swim=new V;swimVel=Ev();walker=new Sv;onPlunge=null;underwater=!1;fade=1;orbYaw=.62;orbPitch=.16;orbDist=21;orbDistT=21;bob=0;focus=Ev();shot=-1;shotT=0;shotLen=0;shotSeed=u0(77);p1=Ev();p2=Ev();r1=0;r2=0;fov=55;eye=Ev();first=!0;pending=null;constructor(e,t,n){this.camera=e,this.yacht=t,this.boat=n,this.feet.y=this.floorY=t.floorAt(Cv.x,Cv.z)??0}cut(e){let t=this.pending;this.pending=t?()=>{t(),e()}:e}setMode(e){e!==this.wanted&&(this.wanted=e,this.cut(()=>{this.away&&this.feet.set(wv.x,wv.y,wv.z),this.mode=e,this.seat=-1,this.atHelm=!1,this.shot=-1,this.first=!0,e===`deck`&&(this.floorY=this.feet.y,this.yaw=0,this.lookPitch=Tv),e===`swim`&&(this.eye.set(2.6,0,ty+1.4).applyMatrix4(this.yacht.group.matrixWorld),this.swim.set(this.eye.x,.1,this.eye.z),this.swimVel.set(0,-.6,0),this.yaw=this.boat.heading,this.lookPitch=-.1)}))}get away(){return this.mode===`swim`||this.mode===`shore`}goAshore(e,t,n,r){this.wanted=`shore`,this.cut(()=>{this.mode=`shore`,this.seat=-1,this.atHelm=!1,this.walker.place(e,t,n),this.swim.copy(this.walker.eye),this.yaw=r,this.lookPitch=Tv})}sitAshore(e){this.cut(()=>{this.mode===`shore`&&(this.walker.sit(e),this.yaw=e.yaw,this.lookPitch=0)})}distanceToBoat(){return Math.hypot(this.swim.x-this.yacht.group.position.x,this.swim.z-this.yacht.group.position.z)}nearHelm(){return this.mode===`deck`&&this.seat<0&&Math.abs(Math.abs(this.feet.x)-.84)<.75&&Math.abs(this.feet.z-5.2)<.75}toggleSeat(){if(this.mode!==`deck`||this.wanted!==`deck`)return;if(this.seat>=0){let e=this.yacht.seats[this.seat];this.seat=-1,this.feet.set(e.pos.x*.35,0,e.pos.z);let t=this.yacht.floorAt(this.feet.x,this.feet.z)??.62;this.yacht.floorAt(this.feet.x,this.feet.z)===null&&this.feet.set(.42,0,e.pos.z),this.feet.y=t,this.floorY=t;return}let e=0,t=1/0;this.yacht.seats.forEach((n,r)=>{let i=Math.hypot(n.pos.x-this.feet.x,n.pos.z-this.feet.z);i<t&&(t=i,e=r)}),this.cut(()=>{this.seat=e,this.atHelm=!1,this.yaw=this.yacht.seats[e].yaw,this.lookPitch=0})}shift(e,t){for(let n of[this.swim,this.focus,this.camera.position])n.x-=e,n.z-=t;if(this.walker.shift(e,t),this.shot>=0)for(let n of[this.p1,this.p2])n.x-=e,n.z-=t}update(e,t,n){this.pending?(this.fade=Math.max(0,this.fade-e*5),this.fade<=.001&&(this.pending(),this.pending=null)):this.fade=Math.min(1,this.fade+e*2.2);let[r,i]=t.takeLook(),a=t.takeWheel(),o=55;switch(this.mode){case`orbit`:this.orbit(e,r,i,a,n);break;case`deck`:this.deck(e,r,i,t),o=62;break;case`swim`:this.swimming(e,r,i,t,n),o=64;break;case`shore`:this.walking(e,r,i,t,n),o=64;break;case`cinema`:o=this.cinema(e,n)}this.fov=this.mode===`cinema`?o:Y(this.fov,t.zoom?o*.42:o,5,e),Math.abs(this.camera.fov-this.fov)>.01&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix()),this.camera.updateMatrixWorld(!0),this.first=!1}orbit(e,t,n,r,i){let a=this.yacht.group;this.orbYaw+=t,this.orbPitch=K(this.orbPitch+n*.8,-.05,1.35),this.orbDistT=K(this.orbDistT*Math.exp(r*.0011),7,90),this.orbDist=Y(this.orbDist,this.orbDistT,4,e);let o=K((this.orbDist-7)/30),s=this.eye.set(0,q(2.2,6.2,o),q(.8,0,o)).applyMatrix4(a.matrixWorld);s.y=q(s.y,a.position.y*.3+q(2.2,6.2,o),.6),this.first&&this.focus.copy(s),this.focus.x=s.x,this.focus.z=s.z,this.focus.y=Y(this.focus.y,s.y,3,e);let c=this.boat.heading+Math.PI+this.orbYaw,l=Math.cos(this.orbPitch),u=Math.sin(this.orbPitch),d=this.camera;d.position.set(this.focus.x+Math.sin(c)*l*this.orbDist,this.focus.y+u*this.orbDist,this.focus.z-Math.cos(c)*l*this.orbDist);let f=Math.max(i.waterAtCamera,i.waterAt(d.position.x,d.position.z))+.55,p=i.floorAt(d.position.x,d.position.z)+1.2;d.position.y=Math.max(d.position.y,f,p),d.up.set(0,1,0),d.lookAt(this.focus)}deck(e,t,n,r){this.yaw=l0(this.yaw+t),this.lookPitch=K(this.lookPitch-n,-1.45,1.45);let i=this.yacht.group,a,o,s;if(this.seat>=0){let e=this.yacht.seats[this.seat].pos;a=e.x,o=e.y,s=e.z,(r.moveX||r.moveY)&&this.toggleSeat()}else{let t=(r.run?3:1.7)*e,n=0,i=0;if(!this.atHelm){let e=Math.sin(this.yaw),a=Math.cos(this.yaw),o=Math.hypot(r.moveX,r.moveY)||1;n=(a*r.moveX+e*r.moveY)/o*t,i=(e*r.moveX-a*r.moveY)/o*t}(this.tryMove(n,i)||this.tryMove(n,0)||this.tryMove(0,i))&&(n||i)&&(this.bob+=Math.hypot(n,i)*4.2),this.feet.y=Y(this.feet.y,this.floorY,9,e),a=this.feet.x,o=this.feet.y+gv+Math.sin(+this.bob)*.018,s=this.feet.z}let c=this.camera;c.position.set(a,o,s).applyMatrix4(i.matrixWorld);let l=new vn().setFromEuler(new wr(0,-this.boat.heading,0)),u=i.quaternion.clone().slerp(l,.45);c.quaternion.copy(u).multiply(new vn().setFromEuler(new wr(this.lookPitch,-this.yaw,0,`YXZ`)))}tryMove(e,t){let n=this.feet.x+e,r=this.feet.z+t,i=this.yacht.floorAt(n,r);return i===null||Math.abs(i-this.floorY)>.62?!1:(this.feet.x=n,this.feet.z=r,this.floorY=i,!0)}swimming(e,t,n,r,i){this.yaw=l0(this.yaw+t),this.lookPitch=K(this.lookPitch-n,-1.5,1.5);let a=this.swim,o=this.swimVel,s=i.waterAt(a.x,a.z),c=i.floorAt(a.x,a.z),l=Math.sin(this.yaw),u=Math.cos(this.yaw),d=Math.cos(this.lookPitch),f=Math.sin(this.lookPitch),p=r.run?3.4:1.9,m=a.y>s-.25,h=m&&f>-.35?0:f,g=(u*r.moveX+l*d*r.moveY)*p,_=(l*r.moveX-u*d*r.moveY)*p,v=h*r.moveY*p+(r.up?1.5:0)-(r.down?1.5:0);r.down||r.moveY||r.up||(v+=a.y<s+.05?.1:0);let y=1-Math.exp(-e*2.1);o.x+=(g-o.x)*y,o.z+=(_-o.z)*y,o.y+=(v-o.y)*y,a.x+=o.x*e,a.z+=o.z*e,a.y+=o.y*e,i.pushOut(a,a.y-.6,.35);let b=s+.27;a.y>b?a.y=Y(a.y,b,9,e):m&&v>=-.05&&(a.y=Y(a.y,b,3.5,e)),a.y<c+.45&&(a.y=c+.45,o.y=Math.max(o.y,0)),s-c<1.1&&(this.walker.place(a.x,a.y-gv,a.z),this.turnInto(`shore`));let x=this.eye.copy(a).applyMatrix4(this.yacht.group.matrixWorld.clone().invert());if(x.y>-2.4&&x.y<2&&Math.abs(x.z)<7.9){let e=2.35*Math.sqrt(Math.max(1-(x.z/8)**2,0))*J(-2.4,-.5,x.y);Math.abs(x.x)<e&&(x.x=(x.x<0?-1:1)*e,x.applyMatrix4(this.yacht.group.matrixWorld),a.x=x.x,a.z=x.z)}let S=this.camera;S.position.copy(a);let C=Math.sin(i.time*.7)*.012;S.quaternion.setFromEuler(new wr(this.lookPitch,-this.yaw,C,`YXZ`))}walking(e,t,n,r,i){this.yaw=l0(this.yaw+t),this.lookPitch=K(this.lookPitch-n,-1.5,1.5);let a=this.walker;a.update(e,this.yaw,r,i),this.swim.copy(a.eye),a.afloat&&(this.swimVel.set(a.vel.x*.6,-a.fall*.6,a.vel.y*.6),a.fall>1.5&&this.onPlunge?.(a.fall),this.turnInto(`swim`)),this.camera.position.copy(a.eye),this.camera.quaternion.setFromEuler(new wr(this.lookPitch,-this.yaw,0,`YXZ`))}turnInto(e){this.wanted===this.mode&&(this.wanted=e),this.mode=e}cinema(e,t){this.shotT+=e,(this.shot<0||this.shotT>this.shotLen&&!this.pending)&&(this.shot<0?this.nextShot(t):this.cut(()=>this.nextShot(t)));let n=this.yacht.group,r=this.camera,i=this.boat.heading,a=K(this.shotT/this.shotLen),o=a*a*(3-2*a),s=n.position.x,c=n.position.z,l=(e,t,n,r)=>r.set(s+Math.sin(e)*t,n,c-Math.cos(e)*t),u=this.eye,d=45;switch(r.up.set(0,1,0),this.shot){case 0:l(i+q(this.r1,this.r1+1.1*this.r2,a),q(46,34,o),q(20,13,o),r.position),u.set(s,6.5,c),d=42;break;case 1:l(i+q(.55,.95,a)*this.r2,q(19,15,o),0,r.position),r.position.y=t.waterAt(r.position.x,r.position.z)*.8+1.25,u.set(s,5.4,c),d=50;break;case 2:r.position.copy(this.p1),r.position.y=t.waterAt(this.p1.x,this.p1.z)*.75+1.7,u.set(s,5.5,c),d=38;break;case 3:r.position.set(this.r2*.9,2.6,-7.6).applyMatrix4(n.matrixWorld),u.set(0,q(4.5,9.5,o),1).applyMatrix4(n.matrixWorld),d=68;break;case 4:r.position.set(q(-.7,.7,o)*this.r2,2.75,6.4).applyMatrix4(n.matrixWorld),u.set(0,2.9,-12).applyMatrix4(n.matrixWorld),d=60;break;case 5:l(Math.atan2(t.sunDir.x,-t.sunDir.z)+Math.PI+q(-.12,.12,a),85,5,r.position),u.set(s,8,c),d=17;break;case 6:l(i+Math.PI+q(-.4,.4,a)*this.r2,q(17,11,o),q(38,48,o),r.position),u.set(s+Math.sin(i)*3,0,c-Math.cos(i)*3),d=40;break;default:l(i+Math.PI+q(.7,.35,o)*this.r2,q(25,20,o),q(5.5,7.5,o),r.position),u.set(s+Math.sin(i)*6,5,c-Math.cos(i)*6),d=46}return r.position.y=Math.max(r.position.y,t.waterAtCamera+.6,t.floorAt(r.position.x,r.position.z)+2),r.lookAt(u),d}nextShot(e){let t=e.sunDir.y<.42&&e.sunDir.y>.01,n=this.shot;for(;n===this.shot||n===5&&!t;)n=Math.floor(this.shotSeed()*8);this.shot=n,this.shotT=0,this.shotLen=[22,15,17,13,15,18,16,17][n],this.r1=this.shotSeed()*Math.PI*2,this.r2=this.shotSeed()<.5?-1:1;let r=this.yacht.group.position,i=this.boat.heading,a=this.boat.speed*this.shotLen*.55+6;this.p1.set(r.x+Math.sin(i)*a+Math.cos(i)*11*this.r2,0,r.z-Math.cos(i)*a+Math.sin(i)*11*this.r2)}skipShot(){this.mode===`cinema`&&(this.shotT=1e9)}bearing(){let e=this.eye.set(0,0,-1).applyQuaternion(this.camera.quaternion);return Math.atan2(e.x,-e.z)}},ty=6.8,X={uTime:{value:0},uOrigin:{value:new B},uSunDir:{value:new V(.3,.8,.2).normalize()},uSunColor:{value:new W(10,9.6,9)},uWind:{value:new B(5,0)},uCloudShadowMap:{value:null},uCloudShadowXf:{value:new U(0,0,5e-5,0)},uCausticsMap:{value:null},uWaterExt:{value:new V(.32,.07,.045)},uCausticStrength:{value:1},uTorch:{value:0},uTorchDry:{value:0},uWetLevel:{value:.5},uClipY:{value:new B(-1e9,1e9)},uMirrorHaze:{value:0},uMirrorFade:{value:0},uPixel:{value:.001}},ny={vertexPars:`uniform float uPixel;`,vertexMain:`transformed += objectNormal * max(-(modelViewMatrix * vec4(transformed, 1.0)).z * uPixel * 0.80 - 0.005, 0.0) / max(length(modelMatrix[0].xyz), 1e-4);`},ry=`
uniform float uTime;
uniform vec2 uOrigin;
uniform vec3 uSunDir;
uniform sampler2D uCloudShadowMap;
uniform vec4 uCloudShadowXf;
uniform sampler2D uCausticsMap;
uniform vec3 uWaterExt;
uniform float uCausticStrength;
uniform float uTorch;
uniform float uTorchDry;
uniform vec2 uClipY;
uniform float uMirrorHaze;
uniform float uMirrorFade;

float sceneCloudShadow(vec3 p) {
  vec2 q = p.xz - uSunDir.xz / max(uSunDir.y, 0.12) * p.y;
  vec2 uv = (q - uCloudShadowXf.xy) * uCloudShadowXf.z + 0.5;
  float s = textureLod(uCloudShadowMap, uv, 0.0).r;
  vec2 e = smoothstep(vec2(0.5), vec2(0.42), abs(uv - 0.5));
  return mix(1.0, s, uCloudShadowXf.w * e.x * e.y);
}

vec3 sceneCaustics(vec3 p) {
  vec2 q = p.xz + uOrigin - uSunDir.xz / max(uSunDir.y, 0.35) * p.y * 0.75;
  float t = uTime * 0.035;
  float a = texture2D(uCausticsMap, q * 0.115 + vec2(t, t * 0.6)).r;
  float b = texture2D(uCausticsMap, q.yx * 0.093 + vec2(-t * 0.8, t * 0.7)).r;
  float c = min(a, b);
  float fade = exp(p.y * 0.09) * smoothstep(0.0, -0.7, p.y);
  return vec3(mix(1.0, 0.38 + c * 5.4, fade * uCausticStrength));
}

vec3 sceneSunMod(vec3 p) {
  vec3 m = vec3(sceneCloudShadow(p));
  if (p.y < 0.0) m *= sceneCaustics(p) * exp(uWaterExt * p.y * vec3(0.65, 0.95, 1.1));
  return m;
}
`,iy=0;function ay(e,t={}){let n=t.key??(Object.keys(t).length?`patch${iy++}`:`patch-base`);return e.onBeforeCompile=e=>{Object.assign(e.uniforms,X,t.uniforms??{});let n=e.vertexShader,r=e.fragmentShader;t.vertexPars&&(n=n.replace(`#include <common>`,`#include <common>
${t.vertexPars}`)),t.vertexNormal&&(n=n.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
${t.vertexNormal}`)),t.vertexMain&&(n=n.replace(`#include <begin_vertex>`,`#include <begin_vertex>
${t.vertexMain}`)),t.shadowLift&&(n=n.replace(`#include <common>`,`#include <common>
uniform vec3 uSunDir;`).replace(`#include <shadowmap_vertex>`,`#include <shadowmap_vertex>
          #if defined(USE_SHADOWMAP) && NUM_SUN_LIGHT_SHADOWS > 0
            vSunShadowWorldPosition.xyz += uSunDir * ${t.shadowLift.toFixed(3)}; vSunShadowWorldNormal = vec3(0.0);
          #endif`)),r=r.replace(`#include <common>`,`#include <common>
${ry}
${t.fragmentPars??``}`),r=r.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
       vec3 scenePos = cameraPosition + (vec4(-vViewPosition, 0.0) * viewMatrix).xyz;
       if (scenePos.y < uClipY.x || scenePos.y > uClipY.y) discard;
       vec3 sceneMod = sceneSunMod(scenePos);`),t.fragmentColor&&(r=r.replace(`#include <color_fragment>`,`#include <color_fragment>
${t.fragmentColor}`)),t.fragmentRoughness&&(r=r.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
${t.fragmentRoughness}`)),t.fragmentNormal&&(r=r.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
${t.fragmentNormal}`));let i=ep.lights_fragment_begin.replace(`getSunLightInfo( sunLight, directLight );`,`getSunLightInfo( sunLight, directLight ); directLight.color *= sceneMod;`);if(t.translucency!==void 0){let e=typeof t.translucency==`number`?t.translucency.toFixed(3):t.translucency;i=i.replace(/(getSunShadow\( sunShadowMap\[ i \], sunLightShadow, UNROLLED_LOOP_INDEX \) : 1\.0;\s*#endif)/,`$1
        {
          float backLit = saturate(dot(-geometryNormal, directLight.direction));
          reflectedLight.directDiffuse += directLight.color * backLit * (${e}) * RECIPROCAL_PI * diffuseColor.rgb;
        }`)}r=r.replace(`#include <lights_fragment_begin>`,i),r=r.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
       // Eyes and cameras adapt to skylight, so shade reads as less blue than it measures.
       reflectedLight.indirectDiffuse = mix(vec3(dot(reflectedLight.indirectDiffuse, vec3(0.2126, 0.7152, 0.0722))), reflectedLight.indirectDiffuse, 0.42);
       if (scenePos.y < 0.0) { vec3 wa = exp(uWaterExt * scenePos.y); reflectedLight.indirectDiffuse *= wa; reflectedLight.indirectSpecular *= wa * 0.15; }
       if (uTorch > 0.0) {
         float td = length(vViewPosition);
         vec3 tv = vViewPosition / td;
         float lit = smoothstep(mix(0.72, 0.1, uTorchDry), 0.98, tv.z) * saturate(dot(normal, tv) * 0.85 + 0.15) / (1.0 + td * td * mix(0.05, 0.11, uTorchDry));
         reflectedLight.directDiffuse += diffuseColor.rgb * RECIPROCAL_PI * uTorch * lit * mix(exp(-uWaterExt * td * 0.8), vec3(1.0, 0.62, 0.32), uTorchDry);
       }
       ${t.fragmentLight??``}`),r=r.replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
       if (uMirrorHaze > 0.0) {
         float md = length(vViewPosition);
         // Haze thins the image to nothing. Colour is premultiplied, so the mirrored sky fills the gap.
         vec3 mt = exp(-uMirrorHaze * md * vec3(0.62, 0.86, 1.35));
         // Chop breaks up the images of distant things as well.
         gl_FragColor = vec4(gl_FragColor.rgb * mt, mt.g) * (1.0 - uMirrorFade * smoothstep(70.0, 420.0, md));
       }`),e.vertexShader=n,e.fragmentShader=r},e.customProgramCacheKey=()=>n,e}function oy(e,t){return ay(new bu(e),t)}function sy(e,t){return ay(new xu(e),t)}var cy={MAIN:0,REFLECT:1,REFRACT:2};function ly(e,t,n){e.traverse(e=>{e.layers.enable(cy.MAIN),t&&e.layers.enable(cy.REFLECT),n&&e.layers.enable(cy.REFRACT)})}var uy=`
${ev}
float lhash(vec3 p) { return hash13(p); }
vec4 lcorner(uvec4 k) {
  k = (k ^ (k >> 16)) * 0x9E3779B9u;
  k = (k ^ (k >> 15)) * 0xB504F333u;
  return vec4(k >> 8) / 16777216.0;
}
// Four corners at a time: many skins call this often, and long shaders are slow to compile.
float lnoise(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  uvec3 q = uvec3(ivec3(i)) * uvec3(0x6A09E667u, 0xBB67AE85u, 0x3C6EF373u);
  uvec4 k = q.x + q.y + q.z + uvec4(0u, 0x6A09E667u, 0xBB67AE85u, 0x6A09E667u + 0xBB67AE85u);
  vec4 z = mix(lcorner(k), lcorner(k + 0x3C6EF373u), f.z);
  vec2 y = mix(z.xy, z.zw, f.y);
  return mix(y.x, y.y, f.x);
}
float lfbm(vec3 p) { return (lnoise(p) * 0.5 + lnoise(p * 2.03 + 7.1) * 0.27 + lnoise(p * 4.1 + 3.7) * 0.15 + lnoise(p * 8.3) * 0.08); }
/** Where the point of cell c sits inside it. */
vec2 ljitter(vec2 c) {
  uvec2 q = uvec2(ivec2(c)) * uvec2(0x6A09E667u, 0xBB67AE85u);
  uvec2 k = q.x + q.y + uvec2(977u, 0x3C6EF373u);
  k = (k ^ (k >> 16)) * 0x9E3779B9u;
  k = (k ^ (k >> 15)) * 0xB504F333u;
  return vec2(k >> 8) / 16777216.0 * 0.7 + 0.15;
}
/** x = distance to nearest cell, y = distance to the cell border, z = cell id. */
vec3 lcell(vec2 p) {
  vec2 n = floor(p), f = fract(p); vec2 mr = vec2(0.0); float md = 8.0; vec2 mg = vec2(0.0);
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 g = vec2(float(i), float(j));
    vec2 r = g + ljitter(n + g) - f; float d = dot(r, r);
    if (d < md) { md = d; mr = r; mg = g; }
  }
  float id = lhash(vec3(n + mg, 3.0)); float mb = 8.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 g = mg + vec2(float(i), float(j));
    vec2 r = g + ljitter(n + g) - f;
    if (dot(mr - r, mr - r) > 0.00001) mb = min(mb, dot(0.5 * (mr + r), normalize(r - mr)));
  }
  return vec3(sqrt(md), mb, id);
}
vec3 lifeBump(vec3 n, float h, float k) {
  vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
  vec3 r1 = cross(py, n), r2 = cross(n, px);
  float det = dot(px, r1);
  vec3 g = sign(det) * (dFdx(h) * k * r1 + dFdy(h) * k * r2);
  return normalize(abs(det) * n - g);
}
`,dy=`
void bendSpine(inout vec3 p, inout vec3 n, float eps) {
  vec2 o = spine(p.z);
  vec2 d = (spine(p.z + eps) - spine(p.z - eps)) / (2.0 * eps);
  vec3 T = normalize(vec3(d, 1.0));
  vec3 X = normalize(vec3(1.0, 0.0, -d.x));
  vec3 Y = cross(T, X);
  p = vec3(o, p.z) + X * p.x + Y * p.y;
  n = X * n.x + Y * n.y + T * n.z;
}
mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
`,fy=`
attribute vec4 aPart;
attribute vec4 iA;
attribute vec4 iB;
`,py=class{mesh;a;b;shadowCount=1/0;constructor(e){this.a=new sc(new Float32Array(e.max*4),4).setUsage(vt),this.b=new sc(new Float32Array(e.max*4),4).setUsage(vt),e.geometry.setAttribute(`iA`,this.a),e.geometry.setAttribute(`iB`,this.b);let t=`varying vec3 vObj; varying vec3 vRN; varying vec4 vPart; varying vec4 vA; varying vec4 vB;
`,n=sy(e.material,{uniforms:e.uniforms,vertexPars:fy+t+e.deform,vertexNormal:`vec3 lp = position, ln = normal; deform(lp, ln); objectNormal = ln;`,vertexMain:`transformed = lp; vObj = position; vRN = normal; vPart = aPart; vA = iA; vB = iB;`,fragmentPars:t+uy+(e.fragPars??``),fragmentColor:e.color,fragmentRoughness:e.rough,fragmentNormal:e.normal,fragmentLight:e.light,translucency:e.translucency});if(this.mesh=new hc(e.geometry,n,e.max),this.mesh.instanceMatrix.setUsage(vt),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.visible=!1,e.castShadow){this.mesh.castShadow=!0;let t=new Su;t.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
${fy}${e.deform}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec3 lp = position, ln = vec3(0.0, 1.0, 0.0); deform(lp, ln); transformed = lp;`)};let n=`life-depth-${this.mesh.id}`;t.customProgramCacheKey=()=>n,this.mesh.customDepthMaterial=t;let r=0;this.mesh.onBeforeShadow=()=>{r=this.mesh.count,this.mesh.count=Math.min(r,this.shadowCount)},this.mesh.onAfterShadow=()=>{this.mesh.count=r}}this.mesh.receiveShadow=!0,ly(this.mesh,e.reflect,e.refract)}commit(e){this.mesh.count=e,this.mesh.visible=e>0,e&&(this.mesh.instanceMatrix.needsUpdate=!0,this.a.needsUpdate=!0,this.b.needsUpdate=!0)}},my=6.6;function hy(e,t,n,r){let i=Math.sin(e.boatHeading),a=Math.cos(e.boatHeading),o=t-e.boatPos.x,s=n-e.boatPos.z,c=Math.max(-6.6,Math.min(my,o*i-s*a));return r.x=o-c*i,r.z=s+c*a,r.d=Math.hypot(r.x,r.z),r}var gy=new wr(0,0,0,`YXZ`),_y=new vn,vy=new V,yy=new V,by=new mr;function xy(e,t,n,r,i,a,o,s,c,l=c,u=c){gy.set(o,-a,-s),_y.setFromEuler(gy),e.mesh.setMatrixAt(t,by.compose(vy.set(n,r,i),_y,yy.set(c,l,u)))}var Sy=class{x;y;m;constructor(e,t){this.x=e,this.y=t;let n=e.length,r=[];for(let i=0;i<n-1;i++)r.push((t[i+1]-t[i])/(e[i+1]-e[i]));this.m=e.map((t,i)=>{if(i===0)return r[0];if(i===n-1)return r[n-2];if(r[i-1]*r[i]<=0)return 0;let a=e[i]-e[i-1],o=e[i+1]-e[i],s=2*o+a,c=o+2*a;return(s+c)/(s/r[i-1]+c/r[i])})}at(e){let{x:t,y:n,m:r}=this,i=t.length;if(e<=t[0])return n[0];if(e>=t[i-1])return n[i-1];let a=0;for(;e>t[a+1];)a++;let o=t[a+1]-t[a],s=(e-t[a])/o,c=s*s,l=c*s;return(2*l-3*c+1)*n[a]+(l-2*c+s)*o*r[a]+(-2*l+3*c)*n[a+1]+(l-c)*o*r[a+1]}};function Cy(e){let t=e.map(e=>e[0]);return e[0].slice(1).map((n,r)=>new Sy(t,e.map(e=>e[r+1])))}var wy=e=>Math.max(0,10*(.2969*Math.sqrt(e)-.126*e-.3516*e*e+.2843*e**3-.1036*e**4)),Ty=class{pos=[];idx=[];part=[];v(e,t,n,r,i,a,o){return this.pos.push(e,t,n),this.part.push(r,i,a,o),this.pos.length/3-1}orient(e){let{pos:t,idx:n}=this,r=0;for(let i=e;i<n.length;i+=3){let e=n[i]*3,a=n[i+1]*3,o=n[i+2]*3;r+=t[e]*(t[a+1]*t[o+2]-t[a+2]*t[o+1])-t[e+1]*(t[a]*t[o+2]-t[a+2]*t[o])+t[e+2]*(t[a]*t[o+1]-t[a+1]*t[o])}if(r<0)for(let t=e;t<n.length;t+=3)[n[t+1],n[t+2]]=[n[t+2],n[t+1]]}grid(e,t,n){let r=this.idx.length;for(let r=0;r<e;r++)for(let e=0;e<t;e++){let i=(e+1)%t,a=n(r,e),o=n(r,i),s=n(r+1,i),c=n(r+1,e);this.idx.push(a,o,s,a,s,c)}let i=(e,r)=>{let i=0,a=0,o=0;for(let r=0;r<t;r++){let t=n(e,r)*3;i+=this.pos[t],a+=this.pos[t+1],o+=this.pos[t+2]}let s=n(e,0)*4,c=this.v(i/t,a/t,o/t,this.part[s],this.part[s+1],this.part[s+2],this.part[s+3]);for(let i=0;i<t;i++){let a=(i+1)%t;r?this.idx.push(c,n(e,a),n(e,i)):this.idx.push(c,n(e,i),n(e,a))}};i(0,!0),i(e,!1),this.orient(r)}loft(e){let t=Cy(e.rows),n=this.pos.length/3;for(let n=0;n<=e.rings;n++){let r=(n/e.rings)**+(e.pack??1),i=t[0].at(r),a=t[1].at(r),o=t[2].at(r),s=t[3]?t[3].at(r):1,c=(a+o)/2,l=(a-o)/2;for(let t=0;t<e.segs;t++){let n=t/e.segs*Math.PI*2,a=Math.cos(n),o=Math.sin(n),u=Math.sign(a)*Math.abs(a)**s,d=Math.sign(o)*Math.abs(o)**s,f=e.bump?e.bump(r,n):0;this.v(u*i+a*f,c+d*l+o*f,e.z0+(e.z1-e.z0)*r,e.part??0,r,o,a)}}return this.grid(e.rings,e.segs,(t,r)=>n+t*e.segs+r),this}fin(e){let t=new V(...e.span).normalize(),n=new V(...e.chord).normalize(),r=new V().crossVectors(t,n).normalize(),i=this.pos.length/3,a=e.nC*2;for(let i=0;i<=e.nS;i++){let o=1-(1-i/e.nS)**(e.tipPack??1.4),s=e.lead(o),c=e.trail(o),l=e.thick(o),u=e.round??.07;if(o>1-u){let e=(o-1+u)/u,t=Math.sqrt(Math.max(8e-4,1-e*e)),n=s+(c-s)*.6;s=n+(s-n)*t,c=n+(c-n)*t,l*=.25+.75*t}for(let i=0;i<a;i++){let u=i/a*Math.PI*2,d=.5*(1-Math.cos(u)),f=(i<=e.nC?1:-1)*.5*l*wy(d)+(e.bend?e.bend(o,d):0),p=s+(c-s)*d,m=o*e.len;this.v(e.origin[0]+t.x*m+n.x*p+r.x*f,e.origin[1]+t.y*m+n.y*p+r.y*f,e.origin[2]+t.z*m+n.z*p+r.z*f,e.part,o,d,e.side??0)}}return this.grid(e.nS,a,(e,t)=>i+e*a+t),this}sheet(e){let t=new V(...e.span).normalize(),n=new V(...e.chord).normalize(),r=new V().crossVectors(t,n).normalize(),i=this.pos.length/3,a=e.nC+1;for(let i=0;i<=e.nS;i++){let o=1-(1-i/e.nS)**(e.tipPack??1.4),s=e.lead(o),c=e.trail(o);for(let i=0;i<a;i++){let a=i/e.nC,l=s+(c-s)*a,u=o*e.len,d=e.bend?e.bend(o,a):0;this.v(e.origin[0]+t.x*u+n.x*l+r.x*d,e.origin[1]+t.y*u+n.y*l+r.y*d,e.origin[2]+t.z*u+n.z*l+r.z*d,e.part,o,a,e.side??0)}}for(let t=0;t<e.nS;t++)for(let n=0;n<e.nC;n++){let e=i+t*a+n;this.idx.push(e,e+1,e+a+1,e,e+a+1,e+a)}return this}ball(e,t,n,r=0,i=10){let a=this.pos.length/3,o=i*2;for(let a=0;a<=i;a++){let s=(a+.02)/(i+.04)*Math.PI;for(let c=0;c<o;c++){let l=c/o*Math.PI*2;this.v(e[0]+t[0]*Math.sin(s)*Math.cos(l),e[1]+t[1]*Math.cos(s),e[2]+t[2]*Math.sin(s)*Math.sin(l),n,a/i,c/o,r)}}return this.grid(i,o,(e,t)=>a+e*o+t),this}build(){let e=new Co;return e.setAttribute(`position`,new co(this.pos,3)),e.setAttribute(`aPart`,new co(this.part,4)),e.setIndex(this.idx),e.computeVertexNormals(),e}},Ey=-1.15,e2=7,t2=9.8;function n2(){let e=new Ty;e.loft({rows:[[0,.01,-.05,-.066,1],[.006,.021,-.04,-.078,.95],[.02,.03,-.031,-.09,.92],[.038,.037,-.022,-.1,.92],[.05,.046,-.008,-.106,.94],[.062,.062,.03,-.112,.96],[.08,.083,.078,-.121,.98],[.11,.11,.118,-.137,1],[.15,.137,.145,-.157,1],[.21,.17,.172,-.182,1],[.29,.204,.2,-.21,.98],[.38,.22,.222,-.226,.97],[.48,.212,.222,-.222,.98],[.6,.17,.196,-.19,1],[.72,.112,.158,-.14,1.03],[.82,.064,.12,-.096,1.05],[.9,.035,.084,-.066,1.05],[.955,.024,.048,-.04,1],[1,.01,.01,-.008,1]],z0:Ey,z1:1.5500000000000003,rings:76,segs:34,pack:1.35,part:0}),e.fin({origin:[0,.19,.038000000000000256],span:[0,1,0],chord:[0,0,1],len:.27,nS:16,nC:8,part:1,lead:e=>.03+.3*e**1.25-.09*J(.18,0,e),trail:e=>.36-.115*Math.sin(e*2.1)**1.1+.095*e**2.4+.1*J(.2,0,e),thick:e=>.042*(1-e)**.7+.004+.03*J(.15,0,e)});for(let t of[-1,1])e.fin({origin:[t*.135,-.13,-.48849999999999993],span:[t*.74,-.52,.42],chord:[t*-.12,0,1],len:.42,nS:16,nC:7,part:2,side:t,lead:e=>.1*e*e+.05*e**5-.03*J(.2,0,e),trail:e=>.165-.075*e+.055*e**3-.012*Math.sin(e*3.1),thick:e=>.036*(1-e)**.6+.005+.02*J(.15,0,e),bend:e=>.035*e*e});for(let t of[-1,1])e.fin({origin:[0,0,1.3475000000000006],span:[t,0,0],chord:[0,0,1],len:.34,nS:18,nC:7,part:3,side:t,lead:e=>-.1+.05*e+.29*e**1.35-.1*J(.22,0,e),trail:e=>.195+.05*J(0,.16,e)-.08*Math.sin(e*Math.PI)**1.2+0*e,thick:e=>.034*(1-e)**.6+.004});for(let t of[-1,1])e.ball([t*.1165,-.012,-.7989999999999999],[.0125,.0125,.016],4,t,7);return e.build()}var r2=`
vec2 spine(float z) {
  float u = clamp((z + 0.55) / 2.1, 0.0, 1.0);
  float env = u * u * 0.95 + 0.02;
  float y = iA.y * env * sin(iA.x - z * 1.35) - 0.5 * iA.z * z * z;
  float x = -0.5 * iA.w * z * z;
  return vec2(x, y);
}
${dy}
void deform(inout vec3 p, inout vec3 n) {
  if (aPart.x > 2.5 && aPart.x < 3.5) p.y -= iA.y * 1.1 * cos(iA.x - 2.4) * p.x * p.x;
  if (aPart.x > 1.5 && aPart.x < 2.5) {
    float s = aPart.y; p.y += (0.10 * sin(iA.x * 0.5) * iA.y * 4.0 - 0.03) * s * s;
  }
  bendSpine(p, n, 0.03);
}`,i2=`
float part = vPart.x;
float seed = vB.x;
float bt = (vObj.z - ${Ey.toFixed(3)}) / ${2.7.toFixed(3)};
float mott = lfbm(vObj * vec3(9.0, 9.0, 4.0) + seed * 13.0);
float fine = lnoise(vObj * vec3(70.0, 70.0, 26.0));
vec3 cape = vec3(0.040, 0.047, 0.056), flank = vec3(0.128, 0.142, 0.156), belly = vec3(0.56, 0.515, 0.48);
vec3 skin;
if (part < 0.5) {
  float h = vPart.z + (mott - 0.5) * 0.22;
  float capeLine = 0.34 - 0.34 * smoothstep(0.30, 0.52, bt) + 0.62 * smoothstep(0.62, 0.92, bt) - 0.15 * smoothstep(0.16, 0.05, bt);
  float bellyLine = -0.60 + 0.12 * smoothstep(0.35, 0.05, bt) - 0.55 * smoothstep(0.55, 0.86, bt);
  skin = mix(belly, flank, smoothstep(bellyLine - 0.20, bellyLine + 0.26, h));
  skin = mix(skin, cape, smoothstep(capeLine - 0.18, capeLine + 0.42, h));
  // Pale flank blaze sweeping up behind the dorsal fin.
  skin = mix(skin, flank * 1.35, 0.55 * smoothstep(0.5, 0.0, abs(h - 0.18 - (bt - 0.62) * 1.1)) * smoothstep(0.42, 0.62, bt) * smoothstep(0.9, 0.7, bt));
  // Mouth: runs back along the beak and lifts at the corner.
  float mz = bt / 0.112;
  float my = mix(-0.062, -0.076, smoothstep(0.0, 0.55, mz)) + 0.020 * smoothstep(0.72, 1.0, mz);
  float inMouth = smoothstep(1.02, 0.97, mz);
  float dm = abs(vObj.y - my);
  skin = mix(skin, belly * 0.72, smoothstep(0.004, -0.012, vObj.y - my) * smoothstep(1.35, 0.6, mz) * 0.8);
  skin *= 1.0 - 0.9 * smoothstep(0.0034, 0.0010, dm) * inMouth;
  // Bridle from eye to beak and the darker eye patch.
  vec2 ep = vec2(vObj.z - ${(-.7989999999999999).toFixed(3)}, vObj.y + 0.012);
  skin *= 1.0 - 0.45 * smoothstep(0.034, 0.012, length(ep * vec2(0.75, 1.2)));
  // Eyelid folds.
  skin *= 1.0 - 0.45 * smoothstep(0.004, 0.0012, abs(length(ep * vec2(0.8, 1.15)) - 0.0195));
  float br = abs(ep.y - ep.x * 0.10);
  skin *= 1.0 - 0.32 * smoothstep(0.012, 0.002, br) * smoothstep(0.0, -0.03, ep.x) * smoothstep(-0.21, -0.15, ep.x);
  // Blowhole.
  vec2 bh = vec2(vObj.x, vObj.z - ${(-.8043999999999999).toFixed(3)} - vObj.x * vObj.x * 14.0);
  skin *= 1.0 - 0.92 * smoothstep(0.024, 0.017, abs(bh.x)) * smoothstep(0.0065, 0.0025, abs(bh.y)) * step(0.0, vRN.y);
  // Tooth-rake scars.
  float sc = lnoise(vec3(vObj.z * 5.0, vObj.y * 60.0 + vObj.z * 38.0, seed * 9.0));
  skin = mix(skin, flank * 2.0, smoothstep(0.86, 0.95, sc) * 0.32 * smoothstep(-0.3, 0.2, h));
} else if (part < 3.5) {
  skin = mix(cape, flank, 0.30 + mott * 0.25);
  if (part > 2.5 && vRN.y < 0.0) skin = mix(skin, flank * 1.7, 0.45);
  if (part < 1.5) skin = mix(skin, flank * 0.9, smoothstep(0.45, 0.0, vPart.y) * 0.4);
  skin *= mix(1.0, 0.72, smoothstep(0.88, 1.0, vPart.z));
} else skin = vec3(0.008, 0.007, 0.006);
skin *= 0.90 + 0.14 * mott + 0.08 * fine;
diffuseColor.rgb = skin;
`,a2={Away:0,Come:1,Ride:2,Leave:3},o2=class{spray;emit;creature=new py({geometry:n2(),max:e2,material:{color:0xffffff,roughness:.42,clearcoat:1,clearcoatRoughness:.09,ior:1.38},deform:r2,color:i2,rough:`if (vPart.x > 3.5) roughnessFactor = 0.05;`,normal:`normal = lifeBump(normal, lnoise(vObj * vec3(55.0, 55.0, 18.0)) * 0.0006 + lnoise(vObj * 11.0) * 0.002, 1.0);`,castShadow:!0,reflect:!0,refract:!0});d=[];pod=a2.Away;timer=25;n=0;r=u0(4177);constructor(e,t){this.spray=e,this.emit=t;for(let e=0;e<e2;e++)this.d.push({x:0,y:-3,z:0,vy:0,speed:4,heading:0,pitch:0,roll:0,phase:e*1.7,amp:.2,arch:0,bend:0,state:0,timer:2+e*1.1,power:5,wasOut:!1,slotX:0,slotZ:0,jx:0,jz:0,size:.86+this.r()*.24,seed:this.r(),breath:1});this.d[5].size=.66}summon(e,t=!1){this.pod=a2.Come,this.n=4+Math.floor(this.r()*3.99),this.timer=70+this.r()*60;let n=e.boatHeading+(this.r()-.5)*2.4,r=t?14:130;for(let t=0;t<e2;t++){let i=this.d[t];i.x=e.boatPos.x+Math.sin(n)*r+(this.r()-.5)*14,i.z=e.boatPos.z-Math.cos(n)*r+(this.r()-.5)*14,i.y=-2.5-this.r(),i.vy=0,i.state=0,i.pitch=0,i.heading=n+Math.PI,i.speed=6,i.timer=.5+this.r()*4,i.wasOut=!1,this.slot(i,t)}}slot(e,t){e.slotX=(t%2?1:-1)*(1.9+this.r()*2.2+(t>>1)*1.5),e.slotZ=10.5-(t>>1)*3.6+this.r()*3.5}update(e,t){if(this.timer-=e,this.pod===a2.Away){if(this.timer<0&&t.abundance>.02&&!s2(t))this.summon(t);else{this.creature.commit(0);return}}else if(this.pod!==a2.Leave&&(this.timer<0||t.abundance<=.02))this.pod=a2.Leave,this.timer=22;else if(this.pod===a2.Leave&&this.timer<0){this.pod=a2.Away,this.timer=(50+this.r()*90)/Math.max(t.abundance,.15),this.creature.commit(0);return}let n=Math.hypot(t.boatVel.x,t.boatVel.z),r=n>1.6,i=Math.sin(t.boatHeading),a=-Math.cos(t.boatHeading);for(let o=0;o<this.n;o++)this.step(this.d[o],o,e,t,n,r,i,a);this.creature.commit(this.n)}step(e,t,n,r,i,a,o,s){let c,l,u;if(this.pod===a2.Leave)c=e.x+Math.sin(r.boatHeading+1.1)*40,l=e.z-Math.cos(r.boatHeading+1.1)*40,u=7.5;else if(a){let n=r.time*.23+t*2.1,a=e.slotX+Math.sin(n)*.9,d=e.slotZ+Math.sin(n*.7+1)*2;c=r.boatPos.x+o*d-s*a+o*6,l=r.boatPos.z+s*d+o*a+s*6,u=K(i+((c-e.x)*o+(l-e.z)*s-6)*.55,1.5,11)}else{let n=r.time*.21+t*.75,i=12+t%3*3.5;c=r.boatPos.x+Math.cos(n)*i,l=r.boatPos.z+Math.sin(n)*i*1.15,u=K(2.4+(Math.hypot(c-e.x,l-e.z)-3)*.35,2.2,8)}for(let n=0;n<this.n;n++){if(n===t)continue;let r=this.d[n],i=e.x-r.x,a=e.z-r.z,o=i*i+a*a;if(o<4){let e=(2-Math.sqrt(o))*1.4/(Math.sqrt(o)+.1);c+=i*e,l+=a*e}}let d=e.x-r.boatPos.x,f=e.z-r.boatPos.z,p=d*-s+f*o,m=d*o+f*s;if(Math.abs(m)<8.5&&Math.abs(p)<3.2){let e=(p>=0?1:-1)*(3.2-Math.abs(p))*4;c+=-s*e,l+=o*e}if(m>-8&&m<14&&Math.abs(p)<2.3){let t=(p>=0?1:-1)*Math.min(2.3-Math.abs(p),1)*5*n;e.x+=-s*t,e.z+=o*t}let h=l0(Math.atan2(c-e.x,-(l-e.z))-e.heading),g=e.state===2,_=g?0:K(h*1.8,-1.3,1.3);e.heading+=_*n,e.bend=Y(e.bend,-_*.1,4,n),e.roll=Y(e.roll,g?e.roll:_*.45,3,n),g||(e.speed=Y(e.speed,e.state===1?Math.max(u,5.5):u,1.4,n)),e.x+=Math.sin(e.heading)*e.speed*n,e.z-=Math.cos(e.heading)*e.speed*n;let v=r.waterHeight(e.x,e.z),y=r.seaFloor(e.x,e.z);if(e.timer-=n,e.state===0){let t=r.time*.42+e.seed*20,i=Math.max(0,Math.sin(t))**6,a=K((v+Math.max(q(-1.25-.5*Math.sin(r.time*.31+e.seed*9),-.13,i),y+.7)-e.y)*2.2,-2.2,2.4);e.vy=Y(e.vy,a,5,n),i>.9&&e.breath<0&&(e.breath=5,this.spray.blow(e.x+Math.sin(e.heading)*.75,v+.12,e.z-Math.cos(e.heading)*.75,Math.sin(e.heading)*e.speed*.5,-Math.cos(e.heading)*e.speed*.5,.75,12)),e.breath-=n,e.arch=Y(e.arch,i*.32,4,n),e.timer<0&&e.speed>3&&y<-4&&(e.state=1,e.power=3.9+this.r()*1.9+(this.r()>.82?1.2:0))}else e.state===1?(e.vy=v-e.y>1.9||e.vy>.6?Math.min(e.power,e.vy+15*n):Y(e.vy,-2.6,5,n),e.arch=Y(e.arch,e.vy>0?-.16:.05,6,n),e.y>v-.12&&e.vy>1&&(e.state=2,e.wasOut=!1)):(e.vy-=t2*n,e.arch=Y(e.arch,.36,3.2,n),!e.wasOut&&e.y>v+.1&&(e.wasOut=!0,this.hit(e,v,.45)),e.y<v-.1&&e.vy<0&&(e.state=0,e.timer=3.5+this.r()*9,this.hit(e,v,K(-e.vy/5,.6,1.3)),this.r()>.75&&this.emit(`dolphin`,e.x,e.y,e.z,.7)));e.y+=e.vy*n;let b=Math.atan2(e.vy,Math.max(e.speed,2.2));e.pitch=Y(e.pitch,b,g?5.5:7,n);let x=g?.35:e.state===1?1.5:.6+e.speed*.07;e.amp=Y(e.amp,.17*x,4,n),e.phase+=n*(g?5:4.5+e.speed*1.05+(e.state===1?4:0)),xy(this.creature,t,e.x,e.y,e.z,e.heading,e.pitch,e.roll,e.size),this.creature.a.setXYZW(t,e.phase,e.amp,e.arch,e.bend),this.creature.b.setXYZW(t,e.seed,0,0,0)}hit(e,t,n){let r=Math.sin(e.heading)*e.speed,i=-Math.cos(e.heading)*e.speed;this.spray.splash(e.x+r*.1,t,e.z+i*.1,r,i,n),this.emit(`splash`,e.x,t,e.z,n*.5)}shift(e,t){for(let n of this.d)n.x-=e,n.z-=t}};function s2(e){return e.seaFloor(e.boatPos.x,e.boatPos.z)>-8}var c2=[[2,.13,.18,1.08,.82],[5,.2,.28,.6,.85],[0,.18,.25,.98,.62],[4,.09,.13,.8,.85],[5,.22,.3,.6,.85],[1,.14,.19,1.32,.52],[3,.36,.52,.86,1],[2,.12,.17,1.08,.82],[0,.17,.24,.98,.62]],l2=c2.length,u2=24,d2=l2*u2,f2=5;function p2(){let e=new Ty,t=[[0,.01,.006,-.026],[.02,.022,.036,-.046],[.08,.044,.094,-.082],[.18,.064,.15,-.13],[.32,.074,.182,-.165],[.48,.064,.172,-.158],[.64,.042,.118,-.11],[.77,.021,.06,-.056],[.86,.011,.042,-.04],[.92,.004,.046,-.044]].map(e=>[e[0]/.92,e[1],e[2],e[3]]);e.loft({rows:t,z0:-.5,z1:.36,rings:18,segs:10,part:0,pack:1.2});let n=(e,t)=>.006*Math.abs(Math.sin(e*Math.PI*t));e.sheet({origin:[0,.125,-.26],span:[0,0,1],chord:[0,1,0],len:.54,nS:16,nC:2,part:1,tipPack:1,lead:e=>-.02-.09*J(.35,1,e),trail:e=>.028+.085*Math.sin(Math.min(1,e*1.05+.1)*Math.PI)**.6-.07*J(.75,1,e)-.045*J(.4,.8,e)+n(e,8)}),e.sheet({origin:[0,-.12,0],span:[0,0,1],chord:[0,-1,0],len:.29,nS:10,nC:2,part:1,tipPack:1,lead:e=>-.02-.08*J(.2,1,e),trail:e=>.02+.075*Math.sin(Math.min(1,e*1.05+.12)*Math.PI)**.6-.08*J(.5,1,e)});for(let t of[-1,1])e.sheet({origin:[0,0,.335],span:[0,t,.45],chord:[0,-t*.2,1],len:.165,nS:8,nC:3,part:2,side:t,round:.25,lead:e=>.085*e*e,trail:e=>.105-.005*e+.07*e*e,bend:(e,t)=>.012*e*t});for(let t of[-1,1])e.sheet({origin:[t*.06,-.03,-.245],span:[t*.72,-.26,.62],chord:[0,-.9,-.25],len:.145,nS:6,nC:2,part:3,side:t,round:.6,tipPack:1.2,lead:e=>-.012-.014*e,trail:e=>.018+.026*Math.sin(e*2.4)}),e.ball([t*.045,.03,-.392],[.012,.023,.023],4,t,5);return e.build()}var m2=`
vec2 spine(float z) {
  float u = clamp(z + 0.35, 0.0, 1.0);
  return vec2(iA.y * u * u * sin(iA.x - z * 3.6) - 0.5 * iA.z * z * z, 0.0);
}
${dy}
void deform(inout vec3 p, inout vec3 n) {
  if (aPart.x > 2.5 && aPart.x < 3.5) p.x += aPart.w * aPart.y * 0.05 * sin(iA.x * 0.7 + iB.x * 9.0);
  bendSpine(p, n, 0.02);
}`,h2=class{creature=new py({geometry:p2(),max:d2,material:{color:0xffffff,roughness:.38,clearcoat:.5,clearcoatRoughness:.25,side:2},deform:m2,color:`
float part = vPart.x; int sp = int(vA.w + 0.5); float seed = vB.x;
float z = vObj.z + 0.5; float y = vObj.y;
float n = lnoise(vObj * 24.0 + seed * 20.0);
bool fin = part > 0.5 && part < 3.5;
vec3 col; metal = 0.0;
if (sp == 0) { // surgeonfish: royal blue with a black palette mark and yellow tail
  col = mix(vec3(0.030, 0.095, 0.30), vec3(0.014, 0.055, 0.26), smoothstep(-0.12, 0.12, y)) * (0.75 + 0.5 * n);
  float mark = smoothstep(0.035, 0.015, abs(y - 0.085 - 0.03 * sin(z * 9.0))) * smoothstep(0.12, 0.22, z) * smoothstep(0.86, 0.78, z);
  mark = max(mark, smoothstep(0.03, 0.012, abs(y + 0.005 - (z - 0.42) * 0.22)) * smoothstep(0.38, 0.45, z) * smoothstep(0.86, 0.8, z));
  col = mix(col, vec3(0.004, 0.005, 0.012), mark);
  if (part > 1.5 && part < 2.5) col = mix(vec3(0.85, 0.55, 0.02), vec3(0.01), smoothstep(0.02, 0.0, vPart.z - 0.05));
  if (part > 0.5 && part < 1.5) col = mix(col, vec3(0.004), smoothstep(0.7, 0.95, vPart.z));
} else if (sp == 1) { // lemon-yellow tang
  col = vec3(0.86, 0.60, 0.015) * (0.86 + 0.2 * n);
  col = mix(col, vec3(0.92, 0.84, 0.45), smoothstep(0.012, 0.004, abs(y - 0.0)) * smoothstep(0.4, 0.7, z) * 0.6);
} else if (sp == 2) { // sergeant damselfish: silver with bars and a yellow back
  col = mix(vec3(0.50, 0.56, 0.58), vec3(0.62, 0.55, 0.10), smoothstep(0.02, 0.13, y));
  float b = 0.0;
  for (int i = 0; i < 5; i++) { float c = 0.24 + float(i) * 0.135; b = max(b, smoothstep(0.030, 0.018, abs(z - c - y * 0.12)) * (1.0 - 0.5 * smoothstep(-0.08, -0.16, y))); }
  if (part < 1.5) col = mix(col, vec3(0.012, 0.014, 0.02), b);
  if (part > 1.5 && part < 2.5) col = vec3(0.30, 0.32, 0.33);
  metal = 0.25;
} else if (sp == 3) { // parrotfish: turquoise with pink scale edges
  vec2 q = vec2(z * 30.0, y * 32.0); q.x += 0.5 * mod(floor(q.y), 2.0);
  float e = smoothstep(0.32, 0.55, length(fract(q) - vec2(0.38, 0.5)));
  col = mix(vec3(0.020, 0.25, 0.25), vec3(0.40, 0.19, 0.20), e * 0.45 + 0.25 * n) * (0.8 + 0.4 * n);
  col = mix(col, vec3(0.02, 0.50, 0.30), smoothstep(0.24, 0.12, z));
  col = mix(col, vec3(0.75, 0.42, 0.12), smoothstep(0.02, 0.008, abs(y + 0.02 - (z - 0.12) * 0.3)) * smoothstep(0.26, 0.2, z));
  if (fin) col = mix(vec3(0.02, 0.28, 0.55), vec3(0.65, 0.22, 0.18), smoothstep(0.35, 0.5, abs(vPart.z - 0.5)));
} else if (sp == 4) { // anthias: orange-pink
  col = mix(vec3(0.82, 0.30, 0.20), vec3(0.90, 0.20, 0.045), smoothstep(-0.12, 0.10, y)) * (0.88 + 0.2 * n);
  if (fin) col = mix(col, vec3(0.70, 0.12, 0.30), 0.5);
} else { // fusilier: silver-blue open-water schooler
  col = mix(vec3(0.62, 0.66, 0.68), vec3(0.035, 0.12, 0.24), smoothstep(-0.02, 0.08, y));
  col = mix(col, vec3(0.80, 0.60, 0.05), smoothstep(0.018, 0.008, abs(y - 0.055)) * smoothstep(0.1, 0.2, z));
  metal = 0.55;
}
// Scales, gill cover and mouth.
if (part < 0.5) {
  vec2 q = vec2(z * 46.0, y * 52.0); q.x += 0.5 * mod(floor(q.y), 2.0);
  col *= 0.90 + 0.18 * smoothstep(0.5, 0.2, length(fract(q) - vec2(0.35, 0.5)));
  float g = length(vec2(z - 0.10, y * 0.85));
  col *= 1.0 - 0.45 * smoothstep(0.009, 0.002, abs(g - 0.125)) * step(0.10, z);
  col *= 1.0 - 0.7 * smoothstep(0.005, 0.001, abs(y + 0.010 - z * 0.12)) * smoothstep(0.045, 0.03, z);
  col *= mix(1.0, 0.72, smoothstep(0.05, 0.19, y));
}
if (fin) {
  float ray = abs(fract((part < 1.5 ? vObj.z * 46.0 : vPart.z * 9.0)) - 0.5);
  if (part > 2.5) col = mix(col, vec3(0.34, 0.38, 0.38), 0.55);
  col *= 0.62 + 0.6 * ray;
}
if (part > 3.5) { float r = length(vec2(y - 0.030, vObj.z + 0.392)); col = mix(vec3(0.005), vec3(0.55, 0.50, 0.36), smoothstep(0.0135, 0.0155, r)); col *= 1.0 - 0.8 * smoothstep(0.019, 0.022, r); }
diffuseColor.rgb = col;
`,fragPars:`float metal;
`,rough:`roughnessFactor = vPart.x > 3.5 ? 0.06 : mix(0.42, 0.24, metal);`,translucency:`(vPart.x > 0.5 && vPart.x < 3.5) ? 0.5 : 0.0`,reflect:!1,refract:!0});r=u0(5512);hull={x:0,z:0,d:0};s=Array.from({length:l2},(e,t)=>({x:1e9,y:0,z:0,h:t,R:1.4+t%3*.7,on:0,seed:t*13.7,scan:t*.12,v:.6}));x=new Float32Array(d2);y=new Float32Array(d2);z=new Float32Array(d2);h=new Float32Array(d2);v=new Float32Array(d2);ph=new Float32Array(d2);sd=new Float32Array(d2);sz=new Float32Array(d2);pt=new Float32Array(d2);constructor(){for(let e=0;e<d2;e++){let t=c2[Math.floor(e/u2)];this.sd[e]=this.r(),this.sz[e]=t[1]+this.r()*(t[2]-t[1]),this.ph[e]=this.r()*6.28,this.v[e]=.5}}drop(e,t,n,r){let i=this.s[e];i.x=t,i.y=n,i.z=r,i.on=1,i.h=this.r()*6.28;for(let a=0;a<u2;a++){let o=e*u2+a;this.x[o]=t+(this.r()-.5)*i.R*2,this.y[o]=n+(this.r()-.5)*i.R,this.z[o]=r+(this.r()-.5)*i.R*2,this.h[o]=i.h}}summon(e){for(let t=0;t<l2;t++){let n=t/l2*6.28;this.drop(t,e.camera.position.x+Math.cos(n)*(3+t%3),Math.min(e.camera.position.y,-1.5)-t%4*.3,e.camera.position.z+Math.sin(n)*(3+t%3))}}roam(e,t,n,r){let i=this.s[e],a=n.camera.position,o=c2[e][0]===f2,s=n.underwater?o?19:26:38,c=Math.hypot(i.x-a.x,i.z-a.z);if(c>s*1.7||!i.on||!r){if(i.on=0,i.scan-=t,!r||i.scan>0)return!1;i.scan=.35;let c=this.r()*6.28,l=s*(.8+this.r()*.6),u=a.x+Math.cos(c)*l,d=a.z+Math.sin(c)*l,f=n.seaFloor(u,d),p=f<-1.6&&f>-20,m=o&&n.underwater&&f<=-20;if(!p&&!m)return!1;this.drop(e,u,p?Math.max(f+.9+this.r()*1.2,f*.92):K(a.y-1+this.r()*2,-14,-1.5),d)}let l=n.time*.11+i.seed;i.h+=(Math.sin(l*2.3)*.55+Math.sin(l*5.1+1.7)*.4)*t;let u=Math.atan2(a.x-i.x,-(a.z-i.z));c>s*(n.underwater?.36:.55)&&(i.h+=l0(u-i.h)*.5*t);let d=i.x+Math.sin(i.h)*3,f=i.z-Math.cos(i.h)*3,p=n.seaFloor(d,f);p>-1.3&&(i.h+=1.6*t),i.v=Y(i.v,.42+.3*Math.sin(l*3.3)**2,1,t),i.x+=Math.sin(i.h)*i.v*t,i.z-=Math.cos(i.h)*i.v*t;let m=n.waterHeight(i.x,i.z)-.7,h=n.underwater&&o&&p<-7?K(a.y-.3+1.3*Math.sin(l),Math.max(p+1,-14),m):K(p+1+.6*Math.sin(l*1.7),p+.5,Math.max(m,p+.5));return i.y=Y(i.y,h,.5,t),!0}shelter(e,t,n){let r=this.s[0],i=t.camera.position,a=t.time*.09,o=Math.hypot(r.x-i.x,r.z-i.z)>24,s=2.9+.5*Math.sin(a*2.1),c=4.6+2.4*Math.sin(a),l=Math.sin(t.boatHeading),u=Math.cos(t.boatHeading),d=t.boatPos.x+u*s-l*c,f=t.boatPos.z+l*s+u*c,p=n&&Math.hypot(t.boatVel.x,t.boatVel.z)<1.3&&t.seaFloor(d,f)<-3.4;if(!p&&((o||!t.underwater)&&(r.on=0),!r.on))return!1;if(!r.on){if(t.underwater&&!o&&Math.hypot(d-i.x,f-i.z)<24)return!1;r.R=1.5,this.drop(0,d,-1.7,f)}let m=p?.6:.05;return r.h+=l0(t.boatHeading+.7*Math.sin(a*2.7)-r.h)*.4*e,r.x=Y(r.x,d,m,e),r.z=Y(r.z,f,m,e),r.y=Y(r.y,t.waterHeight(r.x,r.z)-1.75+.3*Math.sin(a*3.1),.8,e),r.v=.35,!0}update(e,t){let n=t.camera.position,r=0,i=Math.ceil(l2*t.abundance);for(let a=0;a<l2;a++){if(!(a?this.roam(a,e,t,a<i):this.shelter(e,t,i>0)))continue;let o=this.s[a],s=c2[a];for(let i=0;i<u2;i++){let c=a*u2+i,l=this.sd[c],u=l*40+t.time*(.1+l*.09),d=l*91+t.time*.13,f=o.R*(.35+.65*(l*7.31%1)),p=Math.cos(u)*f,m=Math.sin(u)*f*1.5,h=Math.sin(d)*f*.42,g=Math.cos(o.h),_=Math.sin(o.h),v=o.x+p*g-m*_-this.x[c],y=o.y+h-this.y[c],b=o.z+p*_+m*g-this.z[c],x=this.x[c]-n.x,S=this.y[c]-n.y,C=this.z[c]-n.z,w=x*x+S*S+C*C,T=0;if(w<5.5){T=1-Math.sqrt(w)/2.35;let e=T*7/(Math.sqrt(w)+.05);v+=x*e,y+=S*e*.5,b+=C*e}if(this.y[c]>-2.7){let e=hy(t,this.x[c],this.z[c],this.hull),n=6*J(3,1.7,e.d)/(e.d+.05);v+=e.x*n,b+=e.z*n}let E=Math.hypot(v,b),D=E>.12?Math.atan2(v,-b):o.h,O=J(.1,.9,E),k=K(l0(o.h+l0(D-o.h)*O-this.h[c])*3.5,-4-T*6,4+T*6);this.h[c]+=k*e,this.v[c]=Y(this.v[c],K(o.v+E*.5*Math.cos(l0(D-this.h[c])),.12,1.5)+T*3,3+T*8,e),this.x[c]+=Math.sin(this.h[c])*this.v[c]*e,this.z[c]-=Math.cos(this.h[c])*this.v[c]*e;let A=K(y*.9,-.5-T,.5+T);this.y[c]+=A*e,this.pt[c]=Y(this.pt[c],Math.atan2(A,this.v[c]+.3)*.7,4,e),this.ph[c]+=e*(5+this.v[c]*9/(this.sz[c]*4));let ee=this.sz[c];xy(this.creature,r,this.x[c],this.y[c],this.z[c],this.h[c],this.pt[c],-k*.06,ee*s[4],ee*s[3],ee),this.creature.a.setXYZW(r,this.ph[c],.055+Math.min(this.v[c],2)*.035,K(-k*.35,-.9,.9),s[0]),this.creature.b.setXYZW(r,l,0,0,0),r++}}this.creature.commit(r)}shift(e,t){for(let n of this.s)n.x-=e,n.z-=t;for(let n=0;n<d2;n++)this.x[n]-=e,this.z[n]-=t}};function g2(){let e=new Ty;e.loft({rows:[[0,.01,.008,-.014],[.05,.03,.034,-.036],[.16,.05,.058,-.06],[.4,.056,.064,-.07],[.7,.036,.046,-.05],[.92,.012,.022,-.022],[1,.004,.018,-.018]],z0:-.5,z1:.36,rings:18,segs:12,part:0,pack:1.2});for(let t of[-1,1])e.sheet({origin:[t*.045,.03,-.2],span:[t,.1,.22],chord:[0,-.05,1],len:.62,nS:18,nC:6,part:1,side:t,round:.4,tipPack:2,lead:e=>-.03+.1*e*e,trail:e=>.07+.3*Math.sin(Math.min(1,e*1.2+.1)*1.75)-.06*e,bend:(e,n)=>t*.035*Math.sin(n*Math.PI)*(1-e*.5)}),e.sheet({origin:[t*.035,-.04,.1],span:[t,-.02,.45],chord:[0,0,1],len:.24,nS:7,nC:3,part:1,side:t,round:.4,lead:e=>.04*e,trail:e=>.06+.1*Math.sin(e*2)}),e.ball([t*.036,.012,-.415],[.012,.022,.022],4,t,5);return e.sheet({origin:[0,0,.33],span:[0,1,.75],chord:[0,-.4,1],len:.15,nS:6,nC:2,part:2,lead:e=>.03*e,trail:e=>.075-.02*e}),e.sheet({origin:[0,0,.33],span:[0,-1,.85],chord:[0,.4,1],len:.24,nS:7,nC:2,part:2,lead:e=>.03*e,trail:e=>.075-.02*e}),e.build()}var _2=`
vec2 spine(float z) { float u = clamp(z + 0.2, 0.0, 1.0); return vec2(iA.y * u * u * sin(iA.x - z * 3.0), 0.0); }
${dy}
void deform(inout vec3 p, inout vec3 n) {
  if (aPart.x > 0.5 && aPart.x < 1.5) {
    float side = aPart.w, s = aPart.y, fold = iA.z * 1.35;
    p.x = p.x * side - 0.04; p.z += 0.18;
    p.xz = rot2(fold) * p.xz;
    p.y += s * s * 0.06 + 0.012 * s * sin(iA.w * 9.0 + s * 4.0);
    p.x = (p.x + 0.04) * side; p.z -= 0.18;
  }
  bendSpine(p, n, 0.02);
}`,v2=class{spray;emit;creature=new py({geometry:g2(),max:9,deform:_2,color:`
float part = vPart.x;
vec3 col;
if (part < 0.5) {
  float h = vPart.z;
  col = mix(vec3(0.58, 0.62, 0.64), vec3(0.018, 0.060, 0.13), smoothstep(-0.12, 0.42, h));
  vec2 q = vec2(vObj.z * 60.0, vPart.z * 7.0); q.x += 0.5 * mod(floor(q.y), 2.0);
  col *= 0.88 + 0.2 * smoothstep(0.5, 0.2, length(fract(q) - 0.5));
} else if (part < 1.5) {
  float ray = abs(fract(vPart.z * 9.0 + vPart.y * 1.5) - 0.5) * 2.0;
  col = mix(vec3(0.16, 0.22, 0.27), vec3(0.42, 0.48, 0.50), ray * 0.7);
  col = mix(col, vec3(0.05, 0.08, 0.12), smoothstep(0.35, 0.7, lnoise(vec3(vObj.xz * 14.0, 2.0))) * 0.5);
} else if (part < 3.5) col = vec3(0.16, 0.20, 0.23);
else col = mix(vec3(0.005), vec3(0.6), smoothstep(0.012, 0.0145, length(vec2(vObj.y - 0.012, vObj.z + 0.415))));
diffuseColor.rgb = col;
`,material:{color:0xffffff,roughness:.3,clearcoat:1,clearcoatRoughness:.12,side:2},rough:`if (vPart.x > 3.5) roughnessFactor = 0.06;`,translucency:`(vPart.x > 0.5 && vPart.x < 3.5) ? 0.75 : 0.0`,reflect:!0,refract:!0});r=u0(6060);wait=18;f=Array.from({length:9},()=>({x:0,y:0,z:0,vy:0,h:0,v:0,t:0,delay:0,dur:2,on:!1,size:.3,seed:this.r(),pitch:0,top:.8}));constructor(e,t){this.spray=e,this.emit=t}summon(e){let t=this.r()>.5?1:-1,n=4+Math.floor(this.r()*5.99),r=Math.sin(e.boatHeading),i=-Math.cos(e.boatHeading);for(let a=0;a<n;a++){let n=this.f[a],o=5+this.r()*5,s=t*(2.5+this.r()*3.5);n.x=e.boatPos.x+r*o-i*s,n.z=e.boatPos.z+i*o+r*s,n.y=e.waterHeight(n.x,n.z)-.4,n.vy=2.6,n.h=e.boatHeading+t*(.25+this.r()*.7),n.v=9+this.r()*3,n.t=0,n.delay=this.r()*.9,n.dur=1.5+this.r()*2.6,n.on=!0,n.size=.26+this.r()*.1,n.top=.45+this.r()*.75}}update(e,t){this.wait-=e*t.abundance,this.wait<0&&(this.wait=25+this.r()*45,Math.hypot(t.boatVel.x,t.boatVel.z)>2.5&&t.night<.7&&t.seaFloor(t.boatPos.x,t.boatPos.z)<-15&&this.summon(t));let n=0;for(let r of this.f){if(!r.on)continue;if(r.delay>0){r.delay-=e;continue}let i=r.t===0;r.t+=e;let a=t.waterHeight(r.x,r.z);i&&(this.spray.splash(r.x,a,r.z,Math.sin(r.h)*4,-Math.cos(r.h)*4,.1),this.emit(`splash`,r.x,a,r.z,.06));let o=r.t/r.dur,s=a+(o<.82?r.top*J(0,.25,o):-1.2);if(r.vy=Y(r.vy,K((s-r.y)*3.2,-2.2,2.6),5,e),r.y+=r.vy*e,r.v=Y(r.v,7.5,.25,e),r.h+=Math.sin(t.time*1.1+r.seed*30)*.12*e,r.x+=Math.sin(r.h)*r.v*e,r.z-=Math.cos(r.h)*r.v*e,o>.8&&r.y<a-.1){r.on=!1,this.spray.splash(r.x,a,r.z,Math.sin(r.h)*5,-Math.cos(r.h)*5,.16),this.emit(`splash`,r.x,a,r.z,.1);continue}r.pitch=Y(r.pitch,Math.atan2(r.vy,r.v)+.1,8,e);let c=J(.3,.1,o);xy(this.creature,n,r.x,r.y,r.z,r.h,r.pitch,Math.sin(t.time*2.1+r.seed*20)*.12,r.size),this.creature.a.setXYZW(n,r.t*45,.015+.1*c,J(.12,0,r.t)+J(.9,1,o)*.6,r.t+r.seed*5),n++}this.creature.commit(n)}shift(e,t){for(let n of this.f)n.x-=e,n.z-=t}};function y2(){let e=new Ty;e.loft({rows:[[0,.03,.055,.03],[.04,.13,.08,.005],[.12,.235,.118,-.022],[.25,.33,.162,-.052],[.42,.372,.188,-.068],[.58,.35,.178,-.066],[.74,.272,.138,-.052],[.88,.16,.085,-.025],[.96,.075,.046,.002],[1,.018,.026,.016]],z0:-.46,z1:.54,rings:40,segs:44,part:0,bump:(e,t)=>.018*Math.exp(-((Math.sin(t)+.12)**2)*60)*Math.sin(Math.PI*e)**.4}),e.loft({rows:[[0,.01,.012,-.03],[.05,.026,.034,-.042],[.16,.052,.064,-.054],[.32,.068,.078,-.06],[.48,.067,.074,-.06],[.64,.056,.058,-.06],[.82,.066,.06,-.068],[1,.09,.07,-.075]],z0:-.8,z1:-.36,rings:24,segs:20,part:1});for(let t of[-1,1])e.ball([t*.054,.024,-.708],[.012,.016,.018],4,t,6),e.fin({origin:[t*.2,0,-.33],span:[t,-.05,.1],chord:[0,0,1],len:.66,nS:24,nC:7,part:2,side:t,tipPack:1.2,lead:e=>-.1-.09*Math.sin(Math.min(1,e*1.6)*Math.PI*.5)+.4*e**2.1,trail:e=>.1-.055*J(0,.3,e)+.3*e**1.7,thick:e=>.062*(1-e)**.8+.008,round:.16}),e.fin({origin:[t*.17,-.01,.34],span:[t*.72,-.05,.7],chord:[-t*.55,0,.8],len:.3,nS:14,nC:5,part:3,side:t,lead:e=>-.07+.02*e,trail:e=>.075+.035*Math.sin(e*2.6),thick:e=>.04*(1-e)+.007,round:.35});return e.build()}function b2(){let e=new Ty;e.loft({rows:[[0,.3,.026,-.03,.85],[.05,.42,.06,-.072,1.2],[.16,.56,.12,-.122,1.6],[.36,.64,.168,-.145,1.65],[.6,.5,.135,-.105,1.6],[.8,.25,.08,-.052,1.35],[.93,.08,.042,-.026,1.05],[1,.022,.018,-.012,1]],z0:-.78,z1:1.02,rings:34,segs:30,part:0});for(let t of[-1,1])e.fin({origin:[t*.16,.008,0],span:[t,0,0],chord:[0,0,1],len:1.86,nS:40,nC:9,part:1,side:t,tipPack:1.25,lead:e=>-.74+.1*e+.86*e**1.75,trail:e=>.66-.76*e**.85+.44*e**2.3,thick:e=>.26*(1-e)**1.25+.01,round:.05}),e.fin({origin:[t*.29,-.005,-.7],span:[t*.1,-.12,-1],chord:[t*.2,-1,0],len:.36,nS:14,nC:5,part:2,side:t,lead:e=>-.055+.03*e,trail:e=>.075+.035*Math.sin(e*2.8),thick:e=>.05*(1-e)+.012,bend:e=>-t*.1*e*e,round:.4}),e.ball([t*.392,0,-.6],[.018,.026,.028],4,t,6);return e.loft({rows:[[0,.022,.018,-.012],[.3,.011,.01,-.006],[1,.0025,.003,-.002]],z0:.98,z1:2.45,rings:20,segs:8,part:3}),e.fin({origin:[0,.03,.9],span:[0,1,.35],chord:[0,0,1],len:.09,nS:6,nC:4,part:0,lead:e=>.05*e,trail:e=>.11-.02*e,thick:()=>.012}),e.build()}function x2(){let e=new Ty,t=e=>{if(e<.6){let t=e/.6*Math.PI*.53;return{r:Math.sin(t),y:.62*Math.cos(t)}}let t=(1-(e-.6)/.4)*Math.PI*.5;return{r:.94*Math.sin(t),y:.36*Math.cos(t)-.06}};e.loft({rows:[[0,1,1,-1],[1,1,1,-1]],z0:0,z1:1,rings:26,segs:40,part:0});for(let t=0;t<4;t++){let n=t/4*Math.PI*2+.4;e.sheet({origin:[Math.cos(n)*.12,.2,Math.sin(n)*.12],span:[Math.cos(n)*.1,-1,Math.sin(n)*.1],chord:[-Math.sin(n),0,Math.cos(n)],len:1.5,nS:22,nC:3,part:2,side:t,lead:e=>-(.1+.045*Math.sin(e*31))*(1-e)**.6,trail:e=>(.1+.045*Math.cos(e*27))*(1-e)**.6,bend:(e,t)=>.06*Math.sin(e*23+t*4)*e})}for(let t=0;t<28;t++){let n=t/28*Math.PI*2;e.sheet({origin:[Math.cos(n)*.97,-.02,Math.sin(n)*.97],span:[0,-1,0],chord:[-Math.sin(n),0,Math.cos(n)],len:.55+.35*(t*7%5)/5,nS:8,nC:1,part:3,side:t,lead:e=>-.007*(1-e*.6),trail:e=>.007*(1-e*.6)})}let n=e.build(),r=n.getAttribute(`position`),i=n.getAttribute(`aPart`);for(let e=0;e<r.count;e++){if(i.getX(e)>.5)continue;let n=K(r.getZ(e)),a=Math.atan2(r.getY(e),r.getX(e)),o=t(n),s=1+.012*Math.cos(a*8)*J(.4,.6,n)*J(.8,.6,n),c=Math.hypot(r.getX(e),r.getY(e))<.5?0:o.r*s;r.setXYZ(e,Math.cos(a)*c,o.y,Math.sin(a)*c)}return n.computeVertexNormals(),n}var S2=(e,t)=>({x:0,y:0,z:0,h:e*6.28,w:0,pitch:0,bank:0,phase:e*6,seed:e,on:!1,size:t,t:e*3}),C2=14,w2=class{turtle=new py({geometry:y2(),max:2,deform:`
mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
void deform(inout vec3 p, inout vec3 n) {
  if (aPart.x > 1.5 && aPart.x < 2.5) {
    float side = aPart.w, s = aPart.y;
    float w = sin(iA.x), w2 = sin(iA.x - 0.9 * s);
    float lift = iA.y * (0.62 * w2 + 0.10) * smoothstep(0.0, 0.25, s);
    float twist = -iA.y * 0.75 * cos(iA.x - 0.5 * s) * smoothstep(0.0, 0.5, s);
    vec3 o = vec3(side * 0.20, 0.0, -0.33);
    p -= o; p.x *= side; n.x *= side;
    p.yz = rot2(twist) * p.yz; n.yz = rot2(twist) * n.yz;
    p.xy = rot2(lift) * p.xy; n.xy = rot2(lift) * n.xy;
    float sweep = 0.20 * iA.y * cos(iA.x) * s;
    p.xz = rot2(sweep) * p.xz; n.xz = rot2(sweep) * n.xz;
    p.x *= side; n.x *= side; p += o;
  } else if (aPart.x > 2.5 && aPart.x < 3.5) {
    float s = aPart.y; p.y += s * 0.07 * sin(iA.x * 0.5 + aPart.w * 1.2); p.x += aPart.w * s * 0.03 * cos(iA.x * 0.5);
  } else if (aPart.x > 0.5) {
    float h = smoothstep(-0.36, -0.75, p.z);
    p.x += h * 0.07 * iA.z; p.y += h * 0.03 * sin(iA.x * 0.5) + h * 0.02;
  }
}`,color:`
float part = vPart.x; float seed = vB.x;
vec3 col;
float n = lfbm(vObj * 13.0 + seed * 9.0), f = lnoise(vObj * 90.0);
bump = 0.0;
if (part < 0.5 && vPart.z > -0.20) {
  // Scutes: five vertebral plates down the spine, costals beside them, marginals round the rim.
  float r = length(vec2(vObj.x / 0.372, (vObj.z - 0.0) / 0.52));
  float z = (vObj.z + 0.44) / 0.186;
  float ax = abs(vObj.x);
  float row = floor(z), u = fract(z) - 0.5;
  float hw = 0.105 - 0.030 * cos(u * 6.283);
  vec2 cell; float seam; vec2 c; // c: position inside the scute from its growth centre
  if (r > 0.86) { float a = atan(vObj.x, vObj.z) * 24.0 / 6.283; u = fract(a) - 0.5; cell = vec2(floor(a), 9.0); seam = min((0.5 - abs(u)) * 0.10, (r - 0.86) * 0.36); c = vec2(u * 0.09, (r - 1.05) * 0.4); }
  else if (ax < hw) { cell = vec2(row, 0.0); seam = min((0.5 - abs(u)) * 0.186, hw - ax); c = vec2(vObj.x, (u - 0.32) * 0.186); }
  else { float zc = z + 0.5 - (ax - 0.1) * 0.9 * sign(vObj.z + 0.02); u = fract(zc) - 0.5; cell = vec2(floor(zc), sign(vObj.x) * 2.0); seam = min(min((0.5 - abs(u)) * 0.186, ax - hw), (0.86 - r) * 0.36); c = vec2((ax - 0.15) * 0.8, (u - 0.34) * 0.186); }
  float id = lhash(vec3(cell, seed * 7.0 + 1.0));
  // Radiating sunburst streaks inside every scute, broken up by blotches.
  float rad = length(c), ang = atan(c.x, c.y);
  vec2 dir = c / max(rad, 1e-4);
  float streak = lnoise(vec3(dir * 4.5 + id * 30.0, rad * 7.0)) * 0.62 + lnoise(vec3(dir * 11.0 + id * 50.0, rad * 11.0)) * 0.38;
  streak += (n - 0.5) * 0.30;
  col = mix(vec3(0.034, 0.021, 0.011), vec3(0.235, 0.135, 0.050), smoothstep(0.34, 0.74, streak + (id - 0.5) * 0.14));
  col = mix(col, vec3(0.085, 0.088, 0.040), 0.45 * n);
  col = mix(col, vec3(0.20, 0.155, 0.080), smoothstep(0.0055, 0.0015, seam) * 0.5);
  bump = -0.0035 * smoothstep(0.014, 0.0, seam) + 0.0007 * streak;
  col = mix(col, vec3(0.075, 0.095, 0.042), smoothstep(0.55, 0.78, lfbm(vObj * 6.0 + 4.0)) * 0.65); // algae film
} else if (part < 0.5) {
  col = vec3(0.60, 0.50, 0.29) * (0.82 + 0.25 * n);
  col *= 1.0 - 0.3 * smoothstep(0.008, 0.002, min(abs(vObj.x), abs(fract(vObj.z * 5.0) - 0.5) * 0.2));
} else if (part < 3.5) {
  // Skin plates with pale edges.
  float neck = smoothstep(-0.60, -0.52, vObj.z);
  vec2 q = part < 1.5 ? vec2(atan(vObj.x, vObj.y + 0.01) * mix(3.0, 6.0, neck), vObj.z * mix(23.0, 46.0, neck)) : vec2(vPart.y * (part < 2.5 ? 25.0 : 11.0), vPart.z * 7.5);
  vec3 cl = lcell(q);
  float under = part < 1.5 ? smoothstep(0.0, -0.045, vObj.y) : smoothstep(0.1, -0.2, vRN.y);
  vec3 plate = mix(vec3(0.055, 0.040, 0.024), vec3(0.120, 0.082, 0.040), cl.z) * (0.8 + 0.4 * n);
  float wide = part < 1.5 ? mix(1.0, 1.7, neck) : 1.2;
  col = mix(vec3(0.27, 0.225, 0.135), plate, smoothstep(0.02, 0.15 * wide, cl.y));
  col = mix(col, vec3(0.50, 0.43, 0.27) * (0.85 + 0.2 * n), under * 0.85);
  bump = 0.0022 * smoothstep(0.0, 0.22, cl.y) * (1.0 - under * 0.7);
  if (part < 1.5) {
    float beak = smoothstep(-0.755, -0.775, vObj.z);
    col = mix(col, vec3(0.46, 0.36, 0.18), beak * 0.8);
    float my = -0.018 + (vObj.z + 0.80) * 0.12;
    col *= 1.0 - 0.75 * smoothstep(0.0045, 0.001, abs(vObj.y - my)) * smoothstep(-0.665, -0.69, vObj.z);
    col *= 1.0 - 0.6 * smoothstep(0.030, 0.018, length(vec2(vObj.y - 0.024, vObj.z + 0.708)));
  }
} else col = vec3(0.012, 0.009, 0.007);
diffuseColor.rgb = col * (0.92 + 0.14 * f);
`,fragPars:`float bump;
`,material:{color:0xffffff,roughness:.52,clearcoat:.55,clearcoatRoughness:.28},rough:`if (vPart.x > 3.5) roughnessFactor = 0.05;`,normal:`normal = lifeBump(normal, bump + lnoise(vObj * 70.0) * 0.0008, 1.0);`,castShadow:!0,reflect:!1,refract:!0});manta=new py({geometry:b2(),max:2,deform:`
float wingY(float x, float z) {
  float a = abs(x) / 2.0;
  return iA.y * (pow(a, 1.55) * 0.95 * sin(iA.x - a * 1.35 - z * 0.55) - 0.06 * sin(iA.x)) + 0.10 * a * a;
}
void deform(inout vec3 p, inout vec3 n) {
  if (aPart.x > 2.5 && aPart.x < 3.5) {
    float t = aPart.y; p.x += 0.16 * t * t * sin(iA.x * 0.5 - t * 2.5) - iA.z * 0.4 * t * t; p.y += 0.08 * t * sin(iA.x - 1.2 - t * 2.0) + wingY(0.0, 1.0);
    return;
  }
  float e = 0.03;
  float y = wingY(p.x, p.z);
  float dx = (wingY(p.x + e, p.z) - wingY(p.x - e, p.z)) / (2.0 * e);
  float dz = (wingY(p.x, p.z + e) - wingY(p.x, p.z - e)) / (2.0 * e);
  float th = p.y;
  vec3 T = normalize(vec3(-dx, 1.0, -dz));
  float a = abs(p.x) / 2.0;
  p = vec3(p.x * (1.0 - 0.18 * min(dx * dx, 1.2) * a), y, p.z) + T * th;
  n = normalize(vec3(n.x, 0.0, n.z) + T * n.y - vec3(0.0, 1.0, 0.0) * (-(n.x * dx + n.z * dz)));
}`,color:`
float part = vPart.x; float seed = vB.x;
float n = lfbm(vObj * vec3(3.2, 8.0, 3.2) + seed * 11.0), f = lnoise(vObj * 60.0);
bool top = vRN.y > 0.0 || part > 1.5;
vec3 dark = vec3(0.016, 0.018, 0.023), pale = vec3(0.62, 0.62, 0.60);
vec3 col = dark * (0.8 + 0.7 * n);
if (top) {
  // Chevron shoulder patches.
  float ax = abs(vObj.x);
  float edge = -0.40 + ax * 0.10 + 0.05 * sin(ax * 9.0) + (n - 0.5) * 0.30;
  float sh = smoothstep(edge + 0.02, edge + 0.07, vObj.z) * smoothstep(edge + 0.42 + 0.10 * ax, edge + 0.12, vObj.z) * smoothstep(0.10, 0.22, ax) * smoothstep(1.05, 0.62, ax);
  col = mix(col, vec3(0.42, 0.43, 0.43), sh * 0.85);
  col = mix(col, vec3(0.30), smoothstep(1.72, 1.98, ax) * 0.5);
} else {
  col = pale * (0.88 + 0.16 * n);
  float ax = abs(vObj.x);
  // Dusky wing margins and tips.
  col = mix(col, dark * 2.4, smoothstep(0.60, 0.98, vPart.z) * step(0.5, part) * step(part, 1.5) * 0.85);
  col = mix(col, dark * 2.0, smoothstep(1.55, 1.95, ax));
  // Five gill slits a side.
  for (int i = 0; i < 5; i++) {
    vec2 g = vec2(ax - 0.20 + float(i) * 0.018, vObj.z + 0.34 - float(i) * 0.105);
    float s = abs(g.y - g.x * g.x * 4.0 - g.x * 0.30);
    col *= 1.0 - 0.85 * smoothstep(0.013, 0.005, s) * smoothstep(0.095, 0.075, abs(g.x));
  }
  // Belly spots, unique to each animal.
  vec3 c = lcell(vec2(vObj.x, vObj.z) * 8.0 + seed * 31.0);
  float zone = smoothstep(0.42, 0.25, length(vec2(vObj.x * 0.9, vObj.z - 0.32)));
  col = mix(col, dark, smoothstep(0.24, 0.17, c.x + 0.10 * (1.0 - c.z)) * step(0.45, c.z) * zone);
  // Mouth shadow.
  col *= 1.0 - 0.8 * smoothstep(-0.70, -0.765, vObj.z) * smoothstep(0.32, 0.26, ax);
}
if (part > 3.5) col = vec3(0.006);
diffuseColor.rgb = col * (0.94 + 0.10 * f);
`,material:{color:0xffffff,roughness:.55,clearcoat:.4,clearcoatRoughness:.35},normal:`normal = lifeBump(normal, lnoise(vObj * 120.0) * 0.0010 + lnoise(vObj * 14.0) * 0.003, 1.0);`,castShadow:!0,reflect:!1,refract:!0});jelly=new py({geometry:x2(),max:C2,deform:`
void deform(inout vec3 p, inout vec3 n) {
  float beat = sin(iA.x);
  float sq = 1.0 - 0.13 * (0.5 + 0.5 * beat) * smoothstep(0.5, -0.05, p.y);
  if (aPart.x < 0.5) { p.xz *= sq; p.y += 0.09 * beat * (1.0 - length(p.xz)); }
  else {
    float s = aPart.y;
    float ph = iA.x - s * 2.6 + aPart.w * 0.4;
    if (aPart.x > 2.5) p.xz *= sq * (1.0 - 0.10 * s);
    p.xz += vec2(sin(ph), cos(ph * 0.8 + iB.x * 7.0)) * 0.10 * s + iA.yz * s * 0.5;
  }
}`,material:{color:0xffffff,roughness:.25,transparent:!0,depthWrite:!0,side:2,emissive:0xffffff},color:``,normal:`
      float r = length(vObj.xz); float a = atan(vObj.z, vObj.x);
      float rim = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 1.6);
      float canals = smoothstep(0.35, 0.0, abs(fract(a * 16.0 / 6.283) - 0.5)) * smoothstep(0.35, 0.7, r);
      // Four horseshoe gonads around the centre.
      float fa = mod(a, 1.5708) - 0.7854;
      float gon = smoothstep(0.045, 0.015, abs(length(vec2(r * cos(fa) - 0.33, r * sin(fa))) - 0.115)) * smoothstep(0.17, 0.24, r);
      float body = vPart.x < 0.5 ? 0.10 + 0.55 * rim + 0.10 * canals + 0.45 * gon * step(0.1, vObj.y) : (vPart.x < 2.5 ? 0.30 : 0.22) * (1.0 - vPart.y * 0.8);
      diffuseColor = vec4(mix(vec3(0.55, 0.62, 0.72), vec3(0.72, 0.50, 0.62), 0.5 * step(0.55, vB.x) + 0.5 * gon), clamp(body, 0.0, 0.85) * vB.y);
      glowC = mix(vec3(0.05, 0.42, 0.75), vec3(0.30, 0.20, 0.85), vB.x) * (0.25 + 1.6 * rim + 1.3 * gon * step(vPart.x, 0.5) + 0.6 * step(0.5, vPart.x)) * vA.w;`,fragPars:`vec3 glowC;
`,light:`totalEmissiveRadiance = glowC;`,reflect:!1,refract:!0});turtles=[S2(.13,1),S2(.71,.82)];mantas=[S2(.37,1),S2(.88,.85)];jellies=[];r=u0(808);scan=0;hull={x:0,z:0,d:0};constructor(){for(let e=0;e<C2;e++){let e=S2(this.r(),.13+this.r()*.15);e.x=this.r()*34,e.z=this.r()*34,this.jellies.push(e)}}summon(e,t){(e===`turtle`?this.turtles:this.mantas).forEach((e,n)=>{e.on=!0,e.x=t.boatPos.x+5+n*3,e.z=t.boatPos.z-4+n*5,e.y=-1.6-n*.6,e.h=1+n})}update(e,t){this.scan-=e;let n=this.scan<0;n&&(this.scan=.7);let r=t.underwater;this.group(this.turtles,this.turtle,e,t,n,.55,r?22:45,-2,r?-1e4:-26,.62),this.group(this.mantas,this.manta,e,t,n,1.15,r?28:60,-6,r?-1e4:-45,.3);let i=0,a=J(.35,.9,t.night)*t.abundance;if(a>.01||r&&t.abundance>.02){let n=t.camera.position,r=Math.ceil(C2*Math.max(+(a>.01),t.abundance*.75));for(let o of this.jellies){if(i>=r)break;if(Math.abs(o.x-n.x)>17&&(o.x=n.x+((((o.x-n.x)/34+.5)%1+1)%1-.5)*34),Math.abs(o.z-n.z)>17&&(o.z=n.z+((((o.z-n.z)/34+.5)%1+1)%1-.5)*34),o.phase+=e*(1.5+o.seed),o.y=-1.3-o.seed*3.6+.5*Math.sin(t.time*.13+o.seed*40),o.x+=Math.sin(t.time*.05+o.seed*30)*.08*e,o.z+=Math.cos(t.time*.06+o.seed*20)*.08*e,t.seaFloor(o.x,o.z)>o.y-.6)continue;let s=J(17,13,Math.max(Math.abs(o.x-n.x),Math.abs(o.z-n.z)));xy(this.jelly,i,o.x,o.y,o.z,o.h,.2*Math.sin(t.time*.2+o.seed*9),.2*Math.cos(t.time*.17+o.seed*5),o.size),this.jelly.a.setXYZW(i,o.phase,0,0,a*s*.5),this.jelly.b.setXYZW(i,o.seed,s,0,0),i++}}this.jelly.commit(i)}group(e,t,n,r,i,a,o,s,c,l){let u=0,d=t===this.manta,f=r.camera.position;for(let p=0;p<e.length;p++){let m=e[p],h=Math.hypot(m.x-f.x,m.z-f.z);if(m.on&&(h>o*2.2||r.abundance<=(p?.5:.05)&&h>30)&&(m.on=!1),!m.on){if(!i||r.abundance<=(p?.5:.05))continue;let e=this.r()*6.28,t=o*(.8+this.r()*.5),n=f.x+Math.cos(e)*t,a=f.z+Math.sin(e)*t,l=r.seaFloor(n,a);if(l>s||l<c)continue;m.on=!0,m.x=n,m.z=a,m.y=Math.max(l*.5,r.underwater?-4:-7),m.h=Math.atan2(f.x-n,-(f.z-a))}m.t+=n;let g=m.t*.17+m.seed*20,_=(Math.sin(g)+.6*Math.sin(g*2.7+1))*(d?.16:.14),v=l0(Math.atan2(f.x-m.x,-(f.z-m.z))-m.h);h>o*.5&&(_+=K(v,-1,1)*.35),h<3.2&&(_-=Math.sign(v||1)*.7);let y=m.x+Math.sin(m.h)*5,b=m.z-Math.cos(m.h)*5,x=r.seaFloor(y,b);x>(d?-2.6:-1.1)&&(_+=.9),m.w=Y(m.w,_,1.2,n),m.h+=m.w*n,m.phase+=n*(d?1.55:2.1);let S=a*(1+.25*Math.cos(m.phase));m.x+=Math.sin(m.h)*S*n,m.z-=Math.cos(m.h)*S*n;let C=d?0:J(.93,1,Math.sin(m.t*.075+m.seed*20)),w=Math.max(x+(d?1.3:.6),d?-6.5:-5),T=d?K(-3.4+1.6*Math.sin(g*.8),w,-1.4):K(-2.1+1.4*Math.sin(g*.9),w,-.6),E=J(11,5,hy(r,m.x,m.z,this.hull).d),D=Math.max(Math.min(T,d?-4.6:-3.5),w),O=K((q(T+(r.waterHeight(m.x,m.z)-.16-T)*C,D,E)-m.y)*.5,-.4,.4);m.y+=O*n,m.pitch=Y(m.pitch,Math.atan2(O,S)*.9,1.5,n),m.bank=Y(m.bank,m.w*(d?1.5:.8),1.5,n),xy(t,u,m.x,m.y+Math.sin(m.phase)*-.03,m.z,m.h,m.pitch,m.bank,m.size),t.a.setXYZW(u,m.phase,d?l*1.5:l*(.75+.25*Math.sin(g*1.3))*1.5,m.w,0),t.b.setXYZW(u,m.seed,0,0,0),u++}t.commit(u)}shift(e,t){for(let n of[this.turtles,this.mantas,this.jellies])for(let r of n)r.x-=e,r.z-=t}},T2=20,E2=7,e4=.66;function t4(){let e=new Ty;e.loft({rows:[[0,.007,.03,.014],[.025,.02,.044,.002],[.07,.03,.056,-.009],[.13,.034,.059,-.014],[.19,.034,.053,-.022],[.27,.043,.05,-.038],[.39,.058,.052,-.058],[.52,.062,.05,-.064],[.66,.054,.043,-.054],[.8,.039,.032,-.031],[.92,.024,.02,-.01],[1,.008,.012,.004]],z0:-.27,z1:.21,rings:34,segs:20,part:0}),e.loft({rows:[[0,.0012,.006,.003],[.12,.0035,.016,.004],[.45,.0062,.0245,.0085],[1,.0105,.031,.011]],z0:-.322,z1:-.258,rings:8,segs:10,part:5});for(let t of[-1,1])e.ball([t*.0265,.036,-.232],[.0052,.0062,.0066],4,t,5);e.fin({origin:[0,.008,.1],span:[0,0,1],chord:[1,0,0],len:.185,nS:12,nC:8,part:3,tipPack:1.25,round:.12,lead:e=>-(.022+.03*e**1.3),trail:e=>.022+.03*e**1.3,thick:e=>.012*(1-e)+.0024,bend:(e,t)=>-.006*(2*t-1)**2});for(let t of[-1,1])e.fin({origin:[t*.022,.03,-.075],span:[t,0,0],chord:[0,0,1],len:e4,nS:30,nC:7,part:1,side:t,tipPack:1.2,round:.16,lead:e=>-.03*J(0,.1,e)-.055*J(.05,.42,e)+.165*Math.max(0,e-.45)**1.5/.408,trail:e=>q(q(.168,.128,J(0,.45,e)),.124,J(.5,1,e))-.02*J(.62,.9,e)*(1-e)*3,thick:e=>.026*(1-e)**1.1+.0022,bend:(e,t)=>.013*(1-e*.5)*Math.sin(Math.min(1,t*1.1)*Math.PI)-.012*t*t*(1-e)});return e.build()}var n4=class{emit;creature=new py({geometry:t4(),max:T2,material:{color:0xffffff,roughness:.72,sheen:.35,sheenRoughness:.6,sheenColor:0xffffff},deform:`
mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
void deform(inout vec3 p, inout vec3 n) {
  if (aPart.x > 0.5 && aPart.x < 1.5) {
    float side = aPart.w;
    float root = 0.026;
    float d = max(abs(p.x) - root, 0.0);
    float e = 0.255, k = 0.05;
    float o = 0.5 * ((d - e) + sqrt((d - e) * (d - e) + k * k)) - 0.5 * (sqrt(e * e + k * k) - e); // smooth part beyond the wrist
    float i = d - o;
    float w = smoothstep(e - 0.07, e + 0.09, d);
    float a1 = iA.x * smoothstep(0.0, 0.05, d), a2 = iA.x + iA.y;
    float ang = mix(a1, a2, w);
    vec2 c = vec2(cos(iA.x), sin(iA.x)) * i + vec2(cos(a2), sin(a2)) * o;
    // Twist: the hand washes out on the down stroke.
    float tw = iA.w * smoothstep(0.1, 0.6, d);
    vec2 yz = rot2(tw) * vec2(p.y - 0.03, p.z + 0.03);
    float th = yz.x;
    p = vec3(side * (min(abs(p.x), root) + c.x - sin(ang) * th),
             0.03 + c.y + cos(ang) * th, yz.y - 0.03 + iA.z * o + iA.z * -0.35 * i);
    n.yz = rot2(tw) * n.yz;
    n = vec3(side * (side * n.x * cos(ang) - n.y * sin(ang)), side * n.x * sin(ang) + n.y * cos(ang), n.z);
  } else if (aPart.x > 2.5 && aPart.x < 3.5) {
    p.x *= iB.z;
  } else {
    float h = smoothstep(-0.10, -0.24, p.z);
    vec2 r = rot2(-iB.y * h) * vec2(p.x, p.z + 0.13);
    p.xz = r - vec2(0.0, 0.13);
    n.xz = rot2(-iB.y * h) * n.xz;
  }
}`,color:`
float part = vPart.x;
vec3 white = vec3(0.80, 0.80, 0.79), grey = vec3(0.30, 0.325, 0.355), black = vec3(0.018, 0.018, 0.020);
vec3 col = white;
if (part < 0.5) {
  float mantle = smoothstep(0.012, 0.030, vObj.y) * smoothstep(-0.135, -0.085, vObj.z) * smoothstep(0.165, 0.12, vObj.z);
  col = mix(white, grey, mantle);
  float f = lnoise(vObj * vec3(190.0, 190.0, 70.0));
  col *= 0.90 + 0.13 * f;
  float ring = length(vec2(vObj.y - 0.036, vObj.z + 0.232));
  col = mix(col, vec3(0.35, 0.05, 0.02), smoothstep(0.0094, 0.0078, ring) * 0.7);
} else if (part < 1.5) {
  float s = vPart.y, c = vPart.z;
  bool top = vRN.y > 0.0;
  // Flight feathers fan from across the arm to along the hand.
  float hand = smoothstep(0.42, 0.95, s);
  float f = s * 26.0 + hand * (1.0 - c) * -4.0;
  float id = floor(f), u = fract(f);
  float quill = smoothstep(0.06, 0.0, abs(u - 0.5));
  float edge = smoothstep(0.78, 1.0, u) * smoothstep(0.36, 0.46, c);
  float cov = c * 13.0; float row = floor(cov);
  float scal = fract(s * 34.0 + row * 0.5) - 0.5;
  float cedge = smoothstep(0.55, 1.0, fract(cov) + scal * scal * 1.6);
  float isCov = smoothstep(0.46, 0.40, c);
  col = top ? grey : white * 0.92;
  col *= 1.0 - 0.18 * mix(edge, cedge, isCov) - 0.10 * quill * (1.0 - isCov);
  col *= 0.95 + 0.10 * lhash(vec3(id, 3.0, 1.0));
  col = mix(col, white, smoothstep(0.86, 0.94, c) * smoothstep(0.72, 0.6, s));   // white trailing edge
  col = mix(col, white, smoothstep(0.05, 0.02, c) * 0.8);                          // white leading edge
  float tip = smoothstep(0.735, 0.80, s + (c - 0.5) * 0.10);
  col = mix(col, black * (1.0 + 0.6 * edge), tip * (top ? 1.0 : 0.88));
  float spot = smoothstep(0.35, 0.2, abs(u - 0.5)) * smoothstep(0.90, 0.95, c) * smoothstep(0.82, 0.86, s);
  float mirror = smoothstep(0.030, 0.018, length(vec2((s - 0.93) * 0.8, (c - 0.62) * 0.12)));
  col = mix(col, white, max(spot, mirror));
  // Feather tips notch the trailing edge.
  float notch = 0.018 + 0.05 * smoothstep(0.55, 0.9, s);
  if (c > 1.0 - notch * smoothstep(0.30, 0.5, abs(u - 0.5)) && s > 0.08 && s < 0.93) discard;
} else if (part < 3.5) {
  float u = fract((vPart.z - 0.5) * 11.0 + 0.5);
  col = white * (0.97 - 0.16 * smoothstep(0.8, 1.0, u) - 0.07 * smoothstep(0.08, 0.0, abs(u - 0.5)));
} else if (part < 4.5) {
  float r = length(vec2(vObj.y - 0.036, vObj.z + 0.232));
  col = mix(vec3(0.010), vec3(0.62, 0.50, 0.12), smoothstep(0.0024, 0.0030, r));
} else {
  col = vec3(0.78, 0.43, 0.045);
  col = mix(col, vec3(0.55, 0.05, 0.02), smoothstep(0.0065, 0.0040, length(vec2(vObj.y - 0.012, vObj.z + 0.302))));
  col *= 1.0 - 0.55 * smoothstep(0.0011, 0.0004, abs(vObj.y - 0.0168 - (vObj.z + 0.29) * 0.06));
}
diffuseColor.rgb = col;
`,rough:`if (vPart.x > 3.5) roughnessFactor = vPart.x > 4.5 ? 0.35 : 0.06;`,normal:`{
      float hgt = 0.0;
      if (vPart.x > 0.5 && vPart.x < 1.5) { float ff = abs(fract(vPart.y * 26.0 - smoothstep(0.42, 0.95, vPart.y) * (1.0 - vPart.z) * 4.0) - 0.5) * 2.0; hgt = ff * ff * 0.0011 * smoothstep(0.38, 0.5, vPart.z); }
      else if (vPart.x < 0.5) hgt = lnoise(vObj * vec3(330.0, 330.0, 90.0)) * 0.00026;
      normal = lifeBump(normal, hgt, smoothstep(9.0, 3.0, length(vViewPosition)));
    }`,translucency:`(vPart.x > 0.5 && vPart.x < 3.5) ? 0.42 : 0.0`,castShadow:!0,reflect:!0,refract:!1});g=[];r=u0(90210);call=5;constructor(e){this.emit=e;for(let e=0;e<T2;e++)this.g.push({x:0,y:20,z:0,heading:0,omega:0,climb:0,speed:9,bank:0,pitch:0,phase:this.r()*6,flap:0,flapping:!1,timer:this.r()*4,orbit:this.r()*6.28,dir:this.r()>.5?1:-1,R:14+this.r()*16,H:7+this.r()*13,home:-1,seed:this.r(),head:0,size:.92+this.r()*.2,live:!1})}summon(e){for(let t=0;t<E2;t++){let n=this.g[t];n.live=!0,n.R=11+t*1.6,n.H=5+t*1.2,n.x=e.boatPos.x+Math.cos(n.orbit)*n.R,n.z=e.boatPos.z+Math.sin(n.orbit)*n.R,n.y=e.boatPos.y+n.H,n.heading=n.orbit}}update(e,t){let n=-1,r=9e9,i=-1,a=9e9;for(let e=0;e<t.islands.length;e++){let o=t.islands[e],s=Math.hypot(o.x-t.boatPos.x,o.z-t.boatPos.z)-o.radius;s<r?(a=r,i=n,r=s,n=e):s<a&&(a=s,i=e)}let o=+(t.night<.55),s=J(7e3,1200,r),c=Math.round(E2*t.abundance*(.45+.55*s))*o,l=Math.round(6.5*t.abundance)*o,u=0,d=null,f=60;for(let o=0;o<T2;o++){o===E2&&(this.creature.shadowCount=u);let s=this.g[o],p=0,m=0,h=0,g,_=s.R;if(o<E2)g=o<c,p=t.boatPos.x-Math.sin(t.boatHeading)*5,m=t.boatPos.z+Math.cos(t.boatHeading)*5,h=t.boatPos.y;else{let e=(o-E2)%2==1,c=e?i:n;if(g=c>=0&&(e?a:r)<1600&&o-E2>>1<l,c>=0){let e=t.islands[c],n=Math.atan2(t.boatPos.z-e.z,t.boatPos.x-e.x)+(s.seed-.5)*1.5;p=e.x+Math.cos(n)*e.radius*.95,m=e.z+Math.sin(n)*e.radius*.95,h=8,_=s.R*2.6}}if(!s.live){if(!g)continue;let e=this.r()*6.28,t=o<E2?190:_;s.x=p+Math.cos(e)*t,s.z=m+Math.sin(e)*t,s.y=26+this.r()*10,s.live=!0,s.heading=Math.atan2(p-s.x,-(m-s.z))}let v=s.x-p,y=s.z-m,b=Math.hypot(v,y);if(!g&&b>260||b>2600){s.live=!1;continue}let x=Math.atan2(y,v)+s.dir*K(9/Math.max(_,6),.15,.9),S=p+Math.cos(x)*_,C=m+Math.sin(x)*_,w=h+s.H+Math.sin(t.time*.23+s.seed*40)*2.5;g||(S=s.x+v,C=s.z+y,w=40);let T=l0(Math.atan2(S-s.x,-(C-s.z))-s.heading),E=o<E2?K(8.2+(b-_)*.12,7.5,16):8.5;s.omega=Y(s.omega,K(T*1.5,-.95,.95)+Math.sin(t.time*.7+s.seed*77)*.1,2.2,e),s.heading+=s.omega*e,s.speed=Y(s.speed,E-s.climb*.5,.8,e);let D=w-s.y;s.timer-=e,s.timer<0&&(s.flapping=!s.flapping,s.timer=s.flapping?.9+this.r()*1.8:2.2+this.r()*5),(D>3.5||s.speed>11)&&(s.flapping=!0),s.flap=Y(s.flap,+!!s.flapping,3.2,e);let O=s.flapping?K(D*.5,-.8,1.8):K(D*.3,-1.3,-.12);s.climb=Y(s.climb,O,1.4,e),s.x+=Math.sin(s.heading)*s.speed*e,s.z-=Math.cos(s.heading)*s.speed*e,s.y+=s.climb*e,s.y=Math.max(s.y,t.waterHeight(s.x,s.z)+1.6),s.bank=Y(s.bank,Math.atan(s.speed*s.omega/9.8)*1.15,4,e),s.pitch=Y(s.pitch,Math.atan2(s.climb,s.speed)+.05,3,e),s.phase+=e*(17.5+3*s.seed)*(.35+.65*s.flap),s.head=Y(s.head,K(s.omega*.5,-.4,.4)+Math.sin(t.time*.31+s.seed*50)*.35,3,e);let k=Math.sin(s.phase),A=Math.max(0,Math.cos(s.phase)),ee=q(.17+.03*Math.sin(t.time*1.3+s.seed*30),.12+.62*k,s.flap),j=q(-.27,-.2-.62*A-.12*k+.3*Math.max(0,-Math.cos(s.phase)),s.flap),te=q(.28,.12+.52*A,s.flap),M=s.flap*-.022*Math.sin(s.phase-.35);xy(this.creature,u,s.x,s.y+M,s.z,s.heading,s.pitch,s.bank,s.size),this.creature.a.setXYZW(u,ee,j,te,s.flap*.3*Math.cos(s.phase)),this.creature.b.setXYZW(u,s.seed,s.head,1+.6*Math.min(1,Math.abs(s.omega)),0),u++;let ne=s.x-t.camera.position.x,N=s.z-t.camera.position.z,re=Math.hypot(ne,N);re<f&&(f=re,d=s)}this.creature.commit(u),this.call-=e,this.call<0&&(this.call=4+this.r()*13,d&&this.emit(`gull`,d.x,d.y,d.z,K(1-f/60,.1,1)))}shift(e,t){for(let n of this.g)n.x-=e,n.z-=t}},r4=`
uniform vec3 uLight, uWaterExt; uniform float uSurface, uTorch;
/** Daylight reaching this depth plus the dive light, for a speck at view-space position v. */
vec3 speckLight(float y, vec3 v) {
  float d = length(v);
  float cone = smoothstep(0.72, 0.98, -v.z / d);
  return uLight * exp(-uWaterExt * max(uSurface - y, 0.0) * 0.8) + uTorch * 0.55 * cone / (1.0 + 0.25 * d * d);
}`,i4=3600,a4=`
attribute vec4 iMote; // position in the box 0..1, size
uniform float uTime, uPixel; uniform vec2 uOrigin;
varying vec3 vCol; varying float vA;
${r4}
void main() {
  float s = iMote.w;
  vec3 home = iMote.xyz * ${15 .toFixed(1)} - vec3(uOrigin.x, 0.0, uOrigin.y);
  // Specks sink slowly and sway with the swell.
  home += vec3(sin(uTime * 0.31 + s * 60.0) * 0.16, -uTime * (0.012 + 0.03 * s), cos(uTime * 0.27 + s * 90.0) * 0.16);
  vec3 p = mod(home - cameraPosition, ${15 .toFixed(1)}) - ${7.5.toFixed(1)} + cameraPosition;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  float d = length(mv.xyz), px = (0.0018 + 0.0052 * s * s * s) / (uPixel * max(-mv.z, 0.05));
  // Specks smaller than a pixel and a half dim instead of flickering.
  gl_PointSize = clamp(px * 2.0, 1.5, 9.0);
  vA = min(px * px * 1.8, 1.0) * smoothstep(${7.5.toFixed(1)}, ${5 .toFixed(1)}, d) * smoothstep(0.25, 0.7, d);
  vCol = speckLight(p.y, mv.xyz) * vec3(0.105, 0.120, 0.112) * (0.5 + s);
  gl_Position = projectionMatrix * mv;
  if (p.y > uSurface - 0.12 || vA < 0.02) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`,o4=`
varying vec3 vCol; varying float vA;
void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0;
  float a = vA * smoothstep(1.0, 0.35, r);
  if (a < 0.03) discard;
  gl_FragColor = vec4(vCol, a);
}`,s4=220,c4=`
attribute vec3 iFrom; attribute vec4 iRise; // birth, radius, seed, sideways push
uniform float uTime, uPixel;
varying vec3 vCol; varying float vSeed;
${r4}
void main() {
  float age = uTime - iRise.x, s = iRise.z;
  vec3 p = iFrom;
  // Big bubbles outrun small ones; all of them wobble on the way up and swell a little.
  p.y += age * (0.45 + 22.0 * iRise.y);
  p.xz += vec2(sin(age * 7.0 + s * 40.0), cos(age * 6.1 + s * 70.0)) * 0.022 * min(age, 1.0) + vec2(cos(s * 6.283), sin(s * 6.283)) * iRise.w * (1.0 - exp(-2.0 * age));
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_PointSize = 2.0 * iRise.y * (1.0 + 0.10 * age) / (uPixel * max(-mv.z, 0.05));
  vCol = speckLight(p.y, mv.xyz); vSeed = s;
  gl_Position = projectionMatrix * mv;
  if (age < 0.0 || age > 14.0 || p.y > uSurface - 0.03 || -mv.z < 0.2) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`,l4=`
varying vec3 vCol; varying float vSeed;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0; q.y = -q.y;
  q *= 1.0 + 0.10 * sin(vSeed * 30.0 + atan(q.y, q.x) * 2.0);
  float r = length(q);
  if (r > 1.0) discard;
  // A bubble mirrors the bright surface round its rim and lets the water show through its middle.
  float rim = smoothstep(0.62, 0.95, r) * smoothstep(1.0, 0.95, r);
  float top = smoothstep(0.1, 0.9, q.y) * smoothstep(0.5, 0.9, r);
  float glint = smoothstep(0.16, 0.05, length(q - vec2(-0.32, 0.46))) + 0.5 * smoothstep(0.10, 0.03, length(q - vec2(0.38, -0.42)));
  float a = clamp(0.06 + 0.34 * rim + 0.45 * top + glint, 0.0, 1.0);
  gl_FragColor = vec4(vCol * (0.075 + 0.10 * top + 0.32 * glint), a);
}`,u4=class{group=new _i;snow;bubbles;u={uTime:X.uTime,uPixel:X.uPixel,uOrigin:X.uOrigin,uWaterExt:X.uWaterExt,uTorch:X.uTorch,uLight:{value:new W},uSurface:{value:0}};from=new Float32Array(660);rise=new Float32Array(880).fill(-1e4);next=0;until=-1;breath=3;dry=10;r=u0(90210);at=new V;constructor(){let e=(e,t)=>new vu({vertexShader:e,fragmentShader:t,uniforms:this.u,transparent:!0,depthWrite:!0,toneMapped:!1}),t=(e,t,n)=>{let r=new Co;r.setAttribute(`position`,new ao(new Float32Array(e*3),3));for(let[e,[n,i]]of Object.entries(t))r.setAttribute(e,new ao(n,i));let i=new el(r,n);return i.frustumCulled=!1,i.visible=!1,i.renderOrder=80,this.group.add(i),i},n=new Float32Array(i4*4).map(()=>this.r());this.snow=t(i4,{iMote:[n,4]},e(a4,o4)),this.bubbles=t(s4,{iFrom:[this.from,3],iRise:[this.rise,4]},e(c4,l4))}bubble(e,t,n,r,i,a){let o=this.next,s=X.uTime.value+r;this.next=(o+1)%s4,this.from.set([e,t,n],o*3),this.rise.set([s,i,this.r(),a],o*4),this.until=Math.max(this.until,s+14),this.sync()}sync(){for(let e of[`iFrom`,`iRise`])this.bubbles.geometry.getAttribute(e).needsUpdate=!0}update(e,t){let n=t.underwater,r=t.camera.position,i=this.r;if(this.snow.visible=n,this.bubbles.visible=n&&X.uTime.value<this.until,n){if(this.u.uLight.value.copy(t.light),this.u.uSurface.value=t.waterHeight(r.x,r.z),this.dry>2){for(let e=0;e<90;e++){let e=i()*6.283,t=.35+i()*1.5;this.bubble(r.x+Math.cos(e)*t,r.y-.2-i()*1.6,r.z+Math.sin(e)*t,i()*.35,.003+.012*i()**3,.2*i())}this.breath=4}if(this.breath-=e,this.breath<0){this.breath=5.5+i()*2.5;let e=this.at.set(.1,-.24,-.42).applyMatrix4(t.camera.matrixWorld);for(let t=0;t<22;t++)this.bubble(e.x+(i()-.5)*.1,e.y,e.z+(i()-.5)*.1,i()*1.1,.002+.007*i()**2,.16*i())}}this.dry=n?0:this.dry+e}shift(e,t){for(let n=0;n<s4;n++)this.from[n*3]-=e,this.from[n*3+2]-=t;this.sync()}};function d4(e){let t=new Ty;t.loft({rows:e.rows.map(e=>[...e]),z0:-.5,z1:.34,rings:e.rings,segs:e.segs,part:0,pack:1.15});for(let n of[-1,1])t.sheet({origin:[0,0,.315],span:[0,n,.55],chord:[0,-n*.15,1],len:e.fork,nS:4,nC:1,part:2,side:n,round:.2,tipPack:1,lead:e=>.03*e,trail:e=>.075-.035*e});for(let n of[-1,1])t.sheet({origin:[0,n*e.back,n>0?-.06:.02],span:[0,n,.6],chord:[0,0,1],len:e.dorsal,nS:3,nC:1,part:1,tipPack:1,lead:e=>.02*e,trail:e=>.2*(1-e)**1.8+.02});for(let n of[-1,1])t.sheet({origin:[n*.045,-.02,-.24],span:[n*.4,-.35,1],chord:[0,-1,.2],len:e.pectoral,nS:3,nC:1,part:3,side:n,tipPack:1,lead:e=>-.014+.03*e*e,trail:e=>.03*(1-e)+.03*e*e});return t.build()}var f4=[[0,.004,.004,-.01],[.06,.022,.03,-.034],[.2,.04,.062,-.072],[.4,.045,.074,-.09],[.6,.036,.06,-.074],[.8,.018,.034,-.04],[.93,.008,.02,-.022],[1,.004,.018,-.018]],p4=[[0,.006,0,-.034],[.05,.03,.052,-.066],[.14,.052,.112,-.104],[.28,.066,.156,-.14],[.42,.066,.162,-.15],[.58,.054,.13,-.124],[.74,.034,.076,-.074],[.88,.017,.03,-.03],[1,.01,.018,-.018]],m4=`
uniform vec4 uMill;    // radius, half height, swimming speed, space left round the viewer
uniform vec2 uCore;    // radius of the empty middle (fraction), roll of a flash
uniform float uClock;
uniform vec3 uViewer, uDrift, uGiantA, uGiantB, uHullA, uHullB;
varying float vFlash;
vec3 berth(vec3 p, vec3 c, float room) {
  vec3 d = p - c; float l = length(d) + 1e-3;
  return c + d * (pow(l * l * l + room * room * room, 1.0 / 3.0) / l);
}
/** The same round everything between a and b. */
vec3 berthLine(vec3 p, vec3 a, vec3 b, float room) {
  vec3 g = b - a;
  return berth(p, a + g * clamp(dot(p - a, g) / max(dot(g, g), 1e-3), 0.0, 1.0), room);
}
vec3 lane(float t) {
  float r = mix(uCore.x, 1.0, sqrt(iA.y)) * uMill.x;
  float a = iA.x + t * uMill.z * iB.y / r;
  float y = uMill.y * (iA.z * sqrt(1.0 - 0.72 * iA.y) + 0.30 * sin(a + 0.19 * t) + 0.05 * sin(1.3 * t + iA.w * 40.0));
  r *= 1.0 + 0.20 * sin(2.0 * a + 0.23 * t + iA.z * 1.3) + 0.09 * sin(3.0 * a - 0.31 * t + 2.0) + 0.04 * sin(0.9 * t + iA.w * 60.0);
  vec3 p = vec3(cos(a) * r, y, sin(a) * r);
  p.xz += y * 0.40 * vec2(sin(0.17 * t), cos(0.13 * t));
  // Room for a large animal passing through, for the swimmer, and for the hull and keel.
  p = berthLine(p, uGiantA, uGiantB, 2.3);
  p = berth(p, uViewer, uMill.w);
  return berthLine(p, uHullA, uHullB, 2.9);
}
void deform(inout vec3 p, inout vec3 n) {
  vec3 at = lane(uClock);
  vec3 f = (lane(uClock + 0.05) - lane(uClock - 0.05)) / 0.1 + uDrift + vec3(1e-4, 0.0, 0.0);
  // Fish slip sideways and up rather than stand on their heads.
  f.y = clamp(f.y, -0.45, 0.45) * 0.8;
  f = normalize(f);
  vec3 X = normalize(cross(f, vec3(0.0, 1.0, 0.0))), Y = cross(X, f);
  // Tail beat, stronger towards the tail.
  float ph = uClock * (7.0 + 5.0 * iB.y) / (0.35 + iB.x) + iA.w * 40.0, u = clamp(p.z + 0.35, 0.0, 1.0);
  p.x += 0.075 * u * u * sin(ph - p.z * 4.0);
  n.z -= n.x * 0.15 * u * sin(ph - p.z * 4.0);
  // Waves of flashing sides sweep through the shoal as neighbours roll together.
  float w = sin(atan(at.z, at.x) * 2.0 - uClock * 1.5 + at.y * 0.9 + iA.w * 0.8);
  vFlash = uCore.y * smoothstep(0.90, 1.0, w);
  float roll = vFlash + 0.12 * sin(iA.w * 90.0 + uClock), c = cos(roll), s = sin(roll);
  p.xy = mat2(c, s, -s, c) * p.xy; n.xy = mat2(c, s, -s, c) * n.xy;
  p = at + (X * p.x + Y * p.y - f * p.z) * iB.x;
  n = X * n.x + Y * n.y - f * n.z;
}`,h4=`
float part = vPart.x, z = vObj.z + 0.5, y = vObj.y, seed = vA.w;
float n = lnoise(vObj * 30.0 + seed * 20.0);
vec3 col;`,g4=`${h4}
col = mix(vec3(0.60, 0.66, 0.68), vec3(0.030, 0.090, 0.115), smoothstep(0.018, 0.042, y));
col = mix(col, vec3(0.20, 0.36, 0.38), smoothstep(0.012, 0.004, abs(y - 0.024)) * 0.6);
// A row of dark dots behind the gills.
col *= 1.0 - 0.75 * smoothstep(0.012, 0.007, length(vec2((fract(z * 13.0) - 0.5) / 13.0, y - 0.012))) * step(0.24, z) * step(z, 0.72);
col *= 1.0 - 0.35 * smoothstep(0.006, 0.002, abs(z - 0.185 - y * y * 6.0));
if (part > 0.5) col = vec3(0.24, 0.29, 0.30);
else { float r = length(vec2(z - 0.085, y - 0.006)); col = mix(col, vec3(0.75, 0.74, 0.66), smoothstep(0.024, 0.020, r)); col = mix(col, vec3(0.006), smoothstep(0.014, 0.011, r)); }
diffuseColor.rgb = col * (0.86 + 0.24 * n);`,_4=`${h4}
float blot = lnoise(vec3(z * 7.0, y * 11.0, seed * 30.0));
col = mix(vec3(0.245, 0.270, 0.275), vec3(0.034, 0.052, 0.062), smoothstep(-0.015, 0.125, y + 0.03 * (blot - 0.5)));
col = mix(col, vec3(0.36, 0.37, 0.355), smoothstep(-0.03, -0.13, y) * 0.75);
// Brassy sheen along the shoulder, fine scale rows, and the row of keeled plates before the tail.
col = mix(col, vec3(0.30, 0.26, 0.13), smoothstep(0.05, 0.0, abs(y - 0.045)) * smoothstep(0.15, 0.4, z) * 0.22);
vec2 q = vec2(z * 64.0, y * 74.0); q.x += 0.5 * mod(floor(q.y), 2.0);
col *= 0.86 + 0.22 * smoothstep(0.55, 0.15, length(fract(q) - vec2(0.38, 0.5)));
col *= 1.0 - 0.30 * smoothstep(0.012, 0.0, abs(y - 0.004)) * smoothstep(0.52, 0.66, z);
// Gill cover with its small dark spot, and the mouth.
col *= 1.0 - 0.30 * smoothstep(0.016, 0.0, abs(z - 0.215 + y * y * 1.6)) * smoothstep(0.11, 0.07, abs(y));
col *= 1.0 - 0.65 * smoothstep(0.015, 0.006, length(vec2(z - 0.232, y - 0.046)));
col *= 1.0 - 0.5 * smoothstep(0.006, 0.001, abs(y + 0.026 + z * 0.12)) * smoothstep(0.07, 0.05, z);
if (part > 2.5) col = vec3(0.25, 0.265, 0.25);
else if (part > 0.5) col = part > 1.5 ? vec3(0.055, 0.060, 0.055) : vec3(0.085, 0.092, 0.090);
else { float r = length(vec2(z - 0.098, y - 0.026)); col = mix(col, vec3(0.30, 0.28, 0.20), smoothstep(0.030, 0.024, r)); col = mix(col, vec3(0.004), smoothstep(0.021, 0.017, r)); }
diffuseColor.rgb = col * (0.86 + 0.26 * n);`,v4=`
if (vPart.x < 0.5) {
  vec3 rw = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
  reflectedLight.indirectDiffuse *= 1.0 + 1.7 * smoothstep(0.0, 0.9, rw.y) + 2.2 * vFlash;
  reflectedLight.directDiffuse *= 1.0 + 0.9 * vFlash;
}`,y4=[{kind:`sardine`,count:2400,length:[.15,.22],radius:3.5,halfHeight:2.2,speed:1.05,core:.12,berth:1.5,hold:6.6,first:0,stay:130,away:35,seed:71},{kind:`jack`,count:64,length:[.52,.72],radius:5.6,halfHeight:1.9,speed:1.25,core:.55,berth:2.2,hold:5.2,first:28,stay:95,away:50,seed:72}],b4=class{s;creature;pos=new V(0,-6,0);on=!1;vel=new V;u={uMill:{value:new U},uCore:{value:new B},uClock:{value:0},uViewer:{value:new V},uDrift:{value:new V},uGiantA:{value:new V(0,1e4,0)},uGiantB:{value:new V(0,1e4,1)},uHullA:{value:new V},uHullB:{value:new V}};hull={x:0,z:0,d:0};r;wait;age=0;constructor(e){this.s=e;let t=this.r=u0(e.seed),n=e.kind===`sardine`;this.wait=e.first,this.creature=new py({geometry:d4(n?{rows:f4,rings:8,segs:6,fork:.12,dorsal:.05,back:.055,pectoral:.08}:{rows:p4,rings:20,segs:12,fork:.235,dorsal:.11,back:.125,pectoral:.21}),max:e.count,deform:m4,color:n?g4:_4,fragPars:`varying float vFlash;
`,material:{color:0xffffff,roughness:.32,side:2},light:v4,uniforms:this.u,reflect:!1,refract:!0}),this.u.uMill.value.set(e.radius,e.halfHeight,e.speed,e.berth),this.u.uCore.value.set(e.core,n?.95:.22);let r=new mr,{a:i,b:a,mesh:o}=this.creature;for(let n=0;n<e.count;n++)o.setMatrixAt(n,r),i.setXYZW(n,t()*Math.PI*2,t(),t()*2-1,t()),a.setXYZW(n,e.length[0]+t()*(e.length[1]-e.length[0]),.88+.24*t(),0,0)}place(e,t,n){let r=e.camera.position;this.pos.set(r.x+Math.sin(t)*n,this.level(e,0),r.z-Math.cos(t)*n),this.vel.set(0,0,0),this.on=!0,this.age=0}level(e,t){let n=this.s.halfHeight*1.35;return K(e.camera.position.y-.7+t,e.seaFloor(this.pos.x,this.pos.z)+n+.8,-n-.9)}update(e,t,n,r,i){let{s:a,pos:o,vel:s,u:c}=this,l=t.camera.position,u=a.halfHeight*2.7+2.5,d=t.abundance>.03;if(!this.on){t.swimming&&(this.wait-=e*(.4+t.abundance));let r=n+(this.r()-.5)*1.1;if(this.wait<0&&t.swimming&&d&&t.seaFloor(l.x+Math.sin(r)*24,l.z-Math.cos(r)*24)<-u&&this.place(t,r,24),!this.on){this.creature.mesh.count=0,this.creature.mesh.visible=!1;return}}this.age+=e;let f=o.x-l.x,p=o.z-l.z,m=Math.hypot(f,p)+.001,h=this.age>a.stay||!d||!t.swimming;(m>(t.underwater?52:75)||!t.swimming&&!t.underwater&&m>30)&&(this.on=!1,this.wait=a.away);let g=Math.atan2(f,-p)+.35,_=h?90:a.hold+1.6*Math.sin(this.age*.09+a.seed);f=l.x+Math.sin(g)*_-o.x,p=l.z-Math.cos(g)*_-o.z;let v=Math.hypot(f,p)+.001,y=(m>14&&!h?1.9:.75)*J(0,3,v),b=f/v*y,x=p/v*y,S=(e,t,n)=>{let r=Math.hypot(e,t)+.001,i=2.2*J(n,n*.6,r);b+=e/r*i,x+=t/r*i},C=hy(t,o.x,o.z,this.hull);o.y+a.halfHeight*1.3>-2.6&&S(C.x,C.z,a.radius+2.6);for(let e of r)e!==this&&e.on&&S(o.x-e.pos.x,o.z-e.pos.z,a.radius+e.s.radius+1.5);let w=t.seaFloor(o.x,o.z);if(w>-u-3){let e=t.seaFloor(o.x+6,o.z)-w,n=t.seaFloor(o.x,o.z+6)-w,r=Math.hypot(e,n)+.001,i=2.4*J(-u-3,-u+1,w);b-=e/r*i,x-=n/r*i}s.x=Y(s.x,b,.9,e),s.z=Y(s.z,x,.9,e),s.y=Y(s.y,K((this.level(t,.8*Math.sin(this.age*.11))-o.y)*.5,-.8,.8),1.2,e),o.addScaledVector(s,e),c.uClock.value=this.age+a.seed,c.uDrift.value.copy(s),c.uViewer.value.copy(l).sub(o),i?(c.uGiantA.value.copy(i.nose).sub(o),c.uGiantB.value.copy(i.tail).sub(o)):(c.uGiantA.value.set(0,1e4,0),c.uGiantB.value.set(0,1e4,1));let T=Math.sin(t.boatHeading)*my,E=-Math.cos(t.boatHeading)*my;c.uHullA.value.set(t.boatPos.x+T,-.55,t.boatPos.z+E).sub(o),c.uHullB.value.set(t.boatPos.x-T,-.55,t.boatPos.z-E).sub(o);let{mesh:D}=this.creature;D.position.copy(o),D.count=Math.round(a.count*K(.35+t.abundance)),D.visible=this.on}shift(e,t){this.pos.x-=e,this.pos.z-=t}};function x4(e){let t=e.matrixWorld.elements;return l0(Math.atan2(-t[8],t[10]))}var S4=700,C4=`
attribute vec3 iPos;
attribute vec3 iVel;
attribute vec4 iLife; // birth, duration, size, kind (0 droplet, 1 mist)
uniform float uTime;
uniform vec2 uWind;
varying vec2 vQ; varying float vK; varying float vAge; varying float vSeed; varying float vY;
void main() {
  float age = uTime - iLife.x;
  float k = age / iLife.y;
  if (k < 0.0 || k >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float drag = mix(0.35, 2.2, iLife.w);
  float g = mix(9.8, 0.9, iLife.w);
  float e = (1.0 - exp(-drag * age)) / drag;
  vec3 wind = vec3(uWind.x, 0.0, uWind.y) * mix(0.15, 0.8, iLife.w);
  vec3 p = iPos + (iVel - wind) * e + wind * age;
  p.y -= g * (age - e) / drag;
  float size = iLife.z * mix(1.0 + k * 1.3, 1.0 + 4.0 * sqrt(k), iLife.w);
  vY = p.y;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  // Stretch droplets along their screen velocity.
  vec3 vel = iVel * exp(-drag * age); vel.y -= g * e;
  vec2 dir = (viewMatrix * vec4(vel, 0.0)).xy;
  float sp = length(dir);
  dir = sp > 0.01 ? dir / sp : vec2(0.0, 1.0);
  float stretch = mix(1.0 + min(sp * 0.16, 1.4), 1.0, iLife.w);
  vec2 q = position.xy;
  mv.xy += (dir * q.y * stretch + vec2(dir.y, -dir.x) * q.x) * size;
  vQ = q; vK = iLife.w; vAge = k; vSeed = fract(iLife.x * 7.13 + iPos.x * 3.7);
  gl_Position = projectionMatrix * mv;
}`,w4=`
uniform vec3 uSunColor; uniform vec3 uSunDir; uniform vec2 uClipY;
varying vec2 vQ; varying float vK; varying float vAge; varying float vSeed; varying float vY;
${ev}
float h(vec2 p) { return hash12(p); }
float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1,0)), f.x), mix(h(i + vec2(0,1)), h(i + vec2(1,1)), f.x), f.y); }
/** Jittered round droplets, sparser towards the edge of the sprite. */
float dots(vec2 p, float size, float r) {
  vec2 i = floor(p), f = fract(p);
  float k = h(i + 3.1), rad = size * (0.25 + 0.75 * k) * (1.0 - 0.45 * vAge);
  vec2 c = vec2(h(i + 11.7), h(i + 5.3)) * (1.0 - 2.0 * rad) + rad;
  return smoothstep(rad, rad * 0.35, length(f - c)) * step(0.25 + r * 0.6, h(i + 7.9));
}
void main() {
  float r = length(vQ);
  if (r > 1.0 || vY < uClipY.x || vY > uClipY.y) discard;
  vec2 s = vQ * 2.6 + vSeed * 40.0;
  float tex = n(s) * 0.55 + n(s * 2.3) * 0.3 + n(s * 5.1) * 0.15;
  // A torn sheet of water that breaks into round drops as it ages; mist stays soft.
  float edge = 0.40 + vAge * 0.75 + r * 0.45;
  float sheet = smoothstep(edge, edge + 0.22, tex) * 0.6;
  float drops = max(sheet, max(dots(s * 1.9, 0.30, r), dots(s * 4.3 + 9.0, 0.36, r) * 0.8));
  float mist = pow(1.0 - r, 1.5) * smoothstep(0.15, 0.8, tex + 0.15) * 0.34;
  float a = mix(drops, mist, vK) * smoothstep(0.0, 0.05, vAge) * (1.0 - vAge) * (1.0 - vAge * 0.4);
  if (a < 0.004) discard;
  float up = clamp(uSunDir.y, 0.0, 1.0);
  vec3 col = uSunColor * (0.22 + 0.06 * up) + dot(uSunColor, vec3(0.33)) * vec3(0.045, 0.06, 0.08);
  gl_FragColor = vec4(col, a);
}`,T4=class{mesh;pos=new Float32Array(S4*3);vel=new Float32Array(S4*3);life=new Float32Array(S4*4);geo=new sf;next=0;until=0;dirty=!1;constructor(){let e=new ou(2,2);this.geo.setAttribute(`position`,e.getAttribute(`position`)),this.geo.setIndex(e.getIndex());let t=(e,t,n)=>{this.geo.setAttribute(e,new sc(t,n).setUsage(vt))};t(`iPos`,this.pos,3),t(`iVel`,this.vel,3),t(`iLife`,this.life,4),this.geo.instanceCount=S4;let n=new vu({vertexShader:C4,fragmentShader:w4,transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{uTime:X.uTime,uWind:X.uWind,uSunColor:X.uSunColor,uSunDir:X.uSunDir,uClipY:X.uClipY}});this.mesh=new rc(this.geo,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20,this.mesh.visible=!1}emit(e,t,n,r,i,a,o,s,c){let l=this.next;this.next=(l+1)%S4;let u=l*3,d=l*4;this.pos[u]=e,this.pos[u+1]=t,this.pos[u+2]=n,this.vel[u]=r,this.vel[u+1]=i,this.vel[u+2]=a,this.life[d]=X.uTime.value,this.life[d+1]=o,this.life[d+2]=s,this.life[d+3]=c,this.until=Math.max(this.until,X.uTime.value+o),this.dirty=!0}splash(e,t,n,r,i,a){let o=Math.round(14+a*16),s=Math.sqrt(a);for(let a=0;a<o;a++){let o=Math.random()*Math.PI*2,c=(.5+Math.random()*1.3)*s,l=(1.4+Math.random()*2.6)*s;this.emit(e+Math.cos(o)*.22*s,t-.05,n+Math.sin(o)*.22*s,r*.35+Math.cos(o)*c,l,i*.35+Math.sin(o)*c,.5+Math.random()*.55*s,(.1+Math.random()*.16)*s,+(a%5==0))}}blow(e,t,n,r,i,a,o){for(let s=0;s<o;s++){let o=Math.random(),s=a*(.2+.4*o);this.emit(e+(Math.random()-.5)*.1*a,t,n+(Math.random()-.5)*.1*a,r+(Math.random()-.5)*s,a*(1+1.7*o),i+(Math.random()-.5)*s,.8+Math.random()*.9*Math.sqrt(a),.045*a+Math.random()*.05*a,+(o>.2))}}update(){if(this.mesh.visible=X.uTime.value<this.until,this.dirty){this.dirty=!1;for(let e of[`iPos`,`iVel`,`iLife`])this.geo.getAttribute(e).needsUpdate=!0}}shift(e,t){for(let n=0;n<S4;n++)this.pos[n*3]-=e,this.pos[n*3+2]-=t;this.dirty=!0}},E4=13,e3=-5.6,t3=[];for(let e=0;e<9;e++){let t=.022+e*.0165;t3.push([t,Math.PI/2,.1,.045]);for(let n of[-1,1])t3.push([t+.006,Math.PI/2+n*(.62+.05*e),.1,.05],[t,Math.PI/2+n*(1.12+.02*e),.09,.045])}function n3(){let e=new Ty;e.loft({rows:[[0,.1,.02,-.24,1],[.012,.38,.13,-.46,.9],[.04,.62,.28,-.74,.86],[.08,.82,.44,-1,.86],[.13,1.02,.64,-1.22,.9],[.2,1.25,.88,-1.42,.95],[.28,1.42,1.05,-1.52,1],[.38,1.45,1.12,-1.46,1],[.48,1.32,1.08,-1.26,1],[.58,1.08,1,-1,1],[.68,.76,.84,-.76,1.03],[.78,.47,.66,-.54,1.06],[.87,.26,.45,-.35,1.06],[.94,.14,.24,-.19,1],[1,.05,.05,-.04,1]],z0:e3,z1:7.4,rings:120,segs:56,pack:1.45,part:0,bump:(e,t)=>{let n=0;if(e<.19)for(let r of t3){let i=(e-r[0])*E4,a=(t-r[1])*(.5+e*4);n+=r[3]*Math.exp(-(i*i+a*a)/(r[2]*r[2])*1.6)}let r=Math.exp(-((t-Math.PI/2)**2)*14);return n+=.1*Math.exp(-(((e-.185)*E4)**2)*5)*r,n+=.16*Math.exp(-(((e-.62)*E4)**2)*.8)*r}}),e.fin({origin:[0,.86,2.5250000000000004],span:[0,1,.25],chord:[0,0,1],len:.36,nS:12,nC:6,part:1,lead:e=>-.1+.62*e,trail:e=>1.05-.3*Math.sin(e*2)-.1*e,thick:e=>.18*(1-e)+.04,round:.3});for(let t of[-1,1])e.fin({origin:[t*1.05,-.62,-2.2849999999999997],span:[t*.8,-.32,.55],chord:[-t*.4,0,.9],len:4.1,nS:54,nC:8,part:2,side:t,tipPack:1.1,lead:e=>-.42+.1*e+.55*e**3-.055*Math.abs(Math.sin(e*Math.PI*7.5))*J(.08,.25,e)*(1-e*.4),trail:e=>.52-.12*e+.06*Math.sin(e*5)-.1*e**4+.018*Math.sin(e*50),thick:e=>.28*(1-e)**.8+.03,bend:e=>-.35*e*e*t});for(let t of[-1,1])e.fin({origin:[0,0,6.6850000000000005],span:[t,0,0],chord:[0,0,1],len:2.15,nS:60,nC:8,part:3,side:t,tipPack:1.15,lead:e=>-.55+.35*e+1.15*e**1.6-.35*J(.16,0,e),trail:e=>.62+.42*J(0,.13,e)-.38*Math.sin(e*Math.PI)**1.2+.02*e+.035*Math.abs(Math.sin(e*46+3*Math.sin(e*19)))*(1-e*.5),thick:e=>.2*(1-e)**.8+.022});for(let t of[-1,1])e.ball([t*1.1,-.36,-3.2339999999999995],[.055,.055,.07],4,t,7);return e.build()}var r3=`
vec2 spine(float z) {
  float u = clamp((z + 2.0) / 9.4, 0.0, 1.0);
  float bz = z - 0.0;
  // Constant-curvature arch, gentler at the head.
  float y = iA.y * u * u * sin(iA.x - z * 0.24) - 0.5 * iA.z * bz * bz * (bz < 0.0 ? 0.55 : 1.0);
  return vec2(0.0, y);
}
${dy}
void deform(inout vec3 p, inout vec3 n) {
  if (aPart.x > 1.5 && aPart.x < 2.5) {
    float s = aPart.y, side = aPart.w;
    vec3 o = vec3(side * 1.05, -0.62, ${(-2.2849999999999997).toFixed(3)});
    float a = iA.w * (0.35 + 0.65 * s) + 0.10 * sin(iA.x * 0.7 - s * 1.5);
    p -= o; p.x *= side; n.x *= side;
    p.xy = rot2(a) * p.xy; n.xy = rot2(a) * n.xy;
    p.x *= side; n.x *= side; p += o;
  }
  if (aPart.x > 2.5 && aPart.x < 3.5) p.y -= (0.10 * cos(iA.x - 2.2) * iA.y + 0.035) * p.x * p.x;
  bendSpine(p, n, 0.1);
}`,i3=`
float part = vPart.x; float seed = vB.x;
float bt = (vObj.z - ${e3.toFixed(3)}) / ${E4.toFixed(3)};
float n = lfbm(vObj * vec3(1.6, 1.6, 0.8) + seed * 7.0), f = lfbm(vObj * 7.0), g = lnoise(vObj * 38.0);
vec3 dark = vec3(0.024, 0.027, 0.031), pale = vec3(0.50, 0.49, 0.46);
vec3 col = dark * (0.75 + 0.8 * n);
bump = 0.0;
if (part < 0.5) {
  float h = vPart.z;
  float under = smoothstep(-0.52, -0.86, h + (n - 0.5) * 0.9) * smoothstep(0.62, 0.42, bt);
  col = mix(col, pale * (0.7 + 0.5 * f), under * 0.85);
  // Ventral pleats from the chin to the navel.
  float zone = smoothstep(-0.18, -0.40, h) * smoothstep(0.50, 0.44, bt) * smoothstep(0.015, 0.05, bt);
  float ang = atan(vPart.w, -vPart.z);
  float pl = abs(fract(ang * 8.5) - 0.5) * 2.0;
  bump = -0.045 * smoothstep(0.55, 0.0, pl) * zone * smoothstep(0.22, 0.07, fwidth(ang) * 8.5);
  col *= 1.0 - 0.60 * smoothstep(0.30, 0.02, pl) * zone;
  // Jaw line.
  float jy = mix(-0.14, -0.56, smoothstep(0.0, 0.17, bt)) + 0.10 * smoothstep(0.15, 0.19, bt);
  col *= 1.0 - 0.75 * smoothstep(0.035, 0.008, abs(vObj.y - jy)) * smoothstep(0.195, 0.185, bt);
  // Barnacle rosettes and scars on jaw and head.
  vec3 c = lcell(vec2(ang * 5.0, vObj.z * 3.2) + seed * 9.0);
  float barn = smoothstep(0.30 * (0.4 + g), 0.08, c.x) * step(0.80, c.z) * smoothstep(0.24, 0.10, bt) * smoothstep(0.35, -0.2, h);
  col = mix(col, vec3(0.42, 0.40, 0.34) * (0.6 + 0.8 * g), barn);
  bump += 0.025 * barn * (0.6 + 0.8 * g);
  // Paired blowholes.
  vec2 bh = vec2(abs(vObj.x) - 0.09 - (vObj.z - ${(-3.1039999999999996).toFixed(3)}) * 0.12, vObj.z - ${(-3.1039999999999996).toFixed(3)});
  col *= 1.0 - 0.9 * smoothstep(0.035, 0.012, abs(bh.x)) * smoothstep(0.24, 0.18, abs(bh.y)) * step(0.0, h);
  col *= 1.0 - 0.6 * smoothstep(0.16, 0.08, length(vec2(vObj.y + 0.36, (vObj.z - ${(-3.2339999999999995).toFixed(3)}) * 0.7))) * step(0.5, abs(vPart.w));
} else if (part < 1.5) col *= 0.9;
else if (part < 2.5) {
  float patchy = smoothstep(0.40, 0.62, n + (vRN.y < 0.0 ? 0.30 : -0.06) + 0.12 * smoothstep(0.25, 0.0, vPart.z));
  col = mix(col, pale * (0.8 + 0.4 * f), patchy);
  vec3 c = lcell(vec2(vPart.y * 34.0, vPart.z * 7.0)); float barn = smoothstep(0.3, 0.15, c.x) * step(0.75, c.z) * smoothstep(0.22, 0.05, vPart.z);
  col = mix(col, vec3(0.40, 0.38, 0.32), barn); bump = 0.02 * barn;
} else if (part < 3.5) {
  if (vRN.y < 0.0) {
    // White fluke underside with ragged black margins.
    float m = smoothstep(0.30, 0.62, vPart.z + (f - 0.5) * 0.7) + smoothstep(0.16, 0.05, vPart.z) + smoothstep(0.80, 0.98, vPart.y) + smoothstep(0.16, 0.02, vPart.y + (n - 0.5) * 0.2);
    col = mix(pale * (0.85 + 0.35 * f), col, clamp(m, 0.0, 1.0));
    float scr = lnoise(vec3(vObj.x * 1.5 + vObj.z * 14.0, vObj.z * 2.0, seed * 5.0));
    col = mix(col, dark, smoothstep(0.80, 0.9, scr) * 0.7);
  }
} else col = vec3(0.01);
float scar = lnoise(vec3(vObj.z * 1.3 + 5.0, vObj.y * 16.0 + vObj.z * 9.0, vObj.x * 5.0));
col = mix(col, vec3(0.20, 0.205, 0.21), smoothstep(0.88, 0.96, scar) * 0.4);
bump += 0.004 * f + 0.0016 * g;
diffuseColor.rgb = col * (0.88 + 0.2 * g);
`,a3=class{spray;emit;creature=new py({geometry:n3(),max:1,deform:r3,color:i3,fragPars:`float bump;
`,material:{color:0xffffff,roughness:.44,clearcoat:1,clearcoatRoughness:.16,ior:1.38},rough:`if (vPart.x > 3.5) roughnessFactor = 0.05;`,normal:`normal = lifeBump(normal, bump, 1.0);`,castShadow:!0,reflect:!0,refract:!0});r=u0(31337);st=0;t=0;wait=55;x=0;y=-12;z=0;h=0;pitch=0;roll=0;arch=0;lift=0;v=2.2;vy=0;phase=0;amp=.35;left=3;fired=0;out=!1;breath=0;puff=0;constructor(e,t){this.spray=e,this.emit=t}summon(e,t,n=`roll`){let r=e.boatHeading+(this.r()-.5)*1.9;this.x=e.boatPos.x+Math.sin(r)*t,this.z=e.boatPos.z-Math.cos(r)*t,this.h=r+(this.r()>.5?1:-1)*(1.2+this.r()*.5),this.y=-6,this.vy=0,this.pitch=0,this.roll=0,this.arch=0,this.v=2.6,this.lift=0,this.left=n===`roll`?2+Math.floor(this.r()*3):0,this.go(n===`roll`?1:n===`dive`?3:4)}go(e){this.st=e,this.t=0,this.fired=0,this.out=!1}update(e,t){if(this.st===0){if(this.wait-=e*(.3+t.abundance),this.wait<0&&t.abundance>.02){this.wait=20;let e=t.boatHeading,n=120+this.r()*140;t.seaFloor(t.boatPos.x+Math.sin(e)*n,t.boatPos.z-Math.cos(e)*n)<-35&&this.summon(t,n,this.r()<.14?`breach`:`roll`)}if(this.st===0){this.creature.commit(0);return}}this.t+=e;let n=Math.sin(this.h),r=-Math.cos(this.h),i=t.waterHeight(this.x,this.z),a=this.pitch,o=0,s=0;if(this.st===1)this.y=Y(this.y,i-4.2,.6,e),a=.03,this.t>5&&this.go(2);else if(this.st===2){let t=this.t/8.5,s=J(0,.3,t)*J(1,.6,t);this.y=Y(this.y,q(i-4.2,i-.42,s),1.9,e),a=q(.16,-.17,J(.12,.72,t))*(1-J(.85,1,t)),o=.036*J(.3,.6,t)*J(1,.8,t),!this.fired&&t>.27&&(this.fired=1,this.breath=.75,this.emit(`whale`,this.x+n*3,i+1,this.z+r*3,.8)),t>=1&&(--this.left>0?this.go(1):this.go(3))}else if(this.st===3){let t=this.t/11;a=q(.1,-1.16,J(.14,.58,t));let s=t<.18?q(-3.6,-.35,J(0,.18,t)):q(-.35,-3.1,J(.2,.55,t))-9*J(.58,1,t)**1.4;if(this.y=Y(this.y,i+s,4,e),o=.105*J(.12,.34,t)*J(.66,.44,t),this.v=Y(this.v,1.3,1,e),!this.fired&&t>.14&&(this.fired=1,this.breath=.75,this.emit(`whale`,this.x,i,this.z,1)),this.fired===1&&t>.88&&(this.fired=2,this.spray.splash(this.x-n*1.5,i,this.z-r*1.5,0,0,1.6),this.emit(`splash`,this.x,i,this.z,.8)),t>.62&&t<.8&&this.r()<e*40){let e=(this.r()-.5)*3.8,t=this.y+Math.sin(-this.pitch)*6.6;this.spray.emit(this.x-n*2.6-r*e,t,this.z-r*2.6+n*e,0,-.6,0,.8,.16,0)}t>=1.05&&(this.st=0,this.wait=60+this.r()*130)}else{if(!this.out)this.vy=Math.min(this.vy+e*7,10.8),this.v=4.2,a=1.12,s=.2,this.t<.05&&(this.y=i-12,this.vy=3,this.pitch=.9),this.y>i-3.2&&(this.out=!0,this.spray.splash(this.x+n,i,this.z+r,n,r,4),this.emit(`splash`,this.x,i,this.z,1.2));else{this.vy-=7.4*e;let t=J(2.5,-9,this.vy);if(a=q(1.12,-.05,t),this.roll=q(0,1.9,J(0,.8,t)),s=1.1*Math.sin(t*3),this.v=2.6,!this.fired&&this.y<i+.6&&this.vy<0){this.fired=1;for(let e of[-3.5,0,3.2])this.spray.splash(this.x+n*e,i,this.z+r*e,n*2,r*2,7);this.emit(`splash`,this.x,i,this.z,4),this.emit(`whale`,this.x,i,this.z,1)}this.vy<-5&&this.fired&&(this.vy=Y(this.vy,-1.2,5,e)),this.y<i-9&&(this.roll=0,this.left=2,this.go(1))}this.y+=this.vy*e}if(this.breath>0){this.breath-=e,this.puff+=e*95;let t=Math.floor(this.puff);this.puff-=t;let a=.45+.55*J(0,.35,this.breath);this.spray.blow(this.x+n*3.05,i+.75,this.z+r*3.05,n*1.4,r*1.4,4.2*a,t)}this.st!==4&&(this.roll=Y(this.roll,0,2,e)),this.pitch=Y(this.pitch,a,this.st===4?4:1.8,e),this.arch=Y(this.arch,o,2,e),this.lift=Y(this.lift,s,2,e),this.v=this.st===3?this.v:Y(this.v,2.5,.6,e);let c=this.st===4?1:Math.max(.35,Math.cos(this.pitch)),l=this.x-t.boatPos.x,u=this.z-t.boatPos.z,d=Math.hypot(l,u);if(d<60&&this.st!==4){let t=Math.sin(Math.atan2(l,-u)-this.h);this.h+=Math.sign(t||1)*.16*J(60,28,d)*e,d<20&&(this.y=Math.min(this.y,i-9*J(20,11,d)))}this.x+=n*this.v*c*e,this.z+=r*this.v*c*e,this.phase+=e*(this.st===4&&!this.out?5:1.25),this.amp=Y(this.amp,this.st===3&&this.t>4?.12:.42,1,e),Math.hypot(this.x-t.boatPos.x,this.z-t.boatPos.z)>700&&(this.st=0,this.wait=K(this.wait,30,90)),xy(this.creature,0,this.x,this.y,this.z,this.h,this.pitch,this.roll,1),this.creature.a.setXYZW(0,this.phase,this.amp,this.arch,this.lift),this.creature.b.setXYZW(0,.37,0,0,0),this.creature.commit(1)}shift(e,t){this.x-=e,this.z-=t}},o3=-3.9;function s3(){let e=new Ty;e.loft({rows:[[0,.46,.05,-.12,.62],[.008,.58,.12,-.2,.66],[.03,.7,.22,-.32,.72],[.08,.8,.36,-.46,.8],[.15,.84,.5,-.57,.88],[.24,.82,.63,-.64,.95],[.34,.76,.71,-.66,1],[.45,.66,.7,-.6,1],[.57,.51,.58,-.47,1],[.69,.36,.44,-.33,1],[.8,.25,.3,-.21,1],[.9,.17,.19,-.12,1],[.97,.08,.12,-.06,1],[1,.03,.06,-.02,1]],z0:o3,z1:3.3000000000000003,rings:90,segs:56,part:0,pack:1.3,bump:(e,t)=>{let n=0,r=Math.abs(l0(t-Math.PI/2));for(let[t,i,a]of[[.55,.16,.72],[.95,.15,.86],[1.35,.17,.99]])n+=Math.exp(-((r-t)**2)*190)*J(i,i+.1,e)*J(a,a-.12,e);return .032*n}}),e.fin({origin:[0,.6,-.2999999999999998],span:[0,1,.42],chord:[0,0,1],len:.86,nS:20,nC:6,part:1,tipPack:1.2,lead:e=>-.42+.3*e,trail:e=>.44-.38*e+.24*(1-e)**6-.1*Math.sin(e*Math.PI),thick:e=>.13*(1-e)+.02,round:.16}),e.fin({origin:[0,.36,1.392],span:[0,1,.5],chord:[0,0,1],len:.36,nS:12,nC:5,part:1,tipPack:1.2,lead:e=>-.2+.12*e,trail:e=>.2-.14*e+.12*(1-e)**6,thick:e=>.07*(1-e)+.012,round:.2}),e.fin({origin:[0,-.26,1.536],span:[0,-1,.6],chord:[0,0,1],len:.32,nS:10,nC:5,part:1,tipPack:1.2,lead:e=>-.16+.1*e,trail:e=>.17-.12*e,thick:e=>.06*(1-e)+.012,round:.2});for(let t of[-1,1])e.fin({origin:[t*.62,-.36,-1.9199999999999997],span:[t,-.26,.62],chord:[-t*.18,0,1],len:1.62,nS:36,nC:8,part:2,side:t,tipPack:1.15,lead:e=>-.42+.2*e+.26*e*e,trail:e=>.4-.28*e-.1*Math.sin(e*Math.PI)+.1*(1-e)**5,thick:e=>.16*(1-e)**.8+.018,round:.14,bend:e=>-.1*e*e*t}),e.fin({origin:[t*.26,-.38,.4200000000000004],span:[t,-.55,.7],chord:[0,0,1],len:.42,nS:12,nC:5,part:1,side:t,lead:e=>-.18+.12*e,trail:e=>.19-.12*e,thick:e=>.06*(1-e)+.012,round:.2}),e.ball([t*.755,-.055,-3.4248],[.022,.035,.035],4,t,7);return e.fin({origin:[0,.02,3.0479999999999996],span:[0,1,.8],chord:[0,-.25,1],len:1.95,nS:34,nC:6,part:3,tipPack:1.15,lead:e=>-.26+.1*e,trail:e=>.34-.22*e-.1*Math.sin(e*Math.PI)+.05*J(.86,.92,e),thick:e=>.11*(1-e)+.018,round:.08}),e.fin({origin:[0,.03,3.0479999999999996],span:[0,-1,.62],chord:[0,.2,1],len:.98,nS:22,nC:6,part:3,tipPack:1.15,lead:e=>-.24+.12*e,trail:e=>.3-.22*e-.06*Math.sin(e*Math.PI),thick:e=>.1*(1-e)+.016,round:.12}),e.build()}var c3=`
vec2 spine(float z) {
  float u = clamp((z + 1.6) / 5.6, 0.0, 1.4);
  return vec2(iA.y * u * u * sin(iA.x - z * 0.62) - 0.5 * iA.z * z * abs(z) * 0.16 - 0.03 * iA.y * sin(iA.x), 0.0);
}
${dy}
void deform(inout vec3 p, inout vec3 n) {
  if (aPart.x > 1.5 && aPart.x < 2.5) p.y += aPart.y * aPart.y * (0.10 * sin(iA.x * 0.5) + 0.28 * iA.z * aPart.w);
  // The tail blade lags behind the stroke.
  if (aPart.x > 2.5 && aPart.x < 3.5) p.x += 0.22 * iA.y * aPart.y * sin(iA.x - 3.4);
  bendSpine(p, n, 0.08);
}`,l3=`
float part = vPart.x, seed = vB.x;
float z = vObj.z - ${o3.toFixed(2)};
float n = lfbm(vObj * 2.2 + seed * 9.0), f = lnoise(vObj * 26.0), g = lfbm(vObj * 9.0);
// Distance from the spine measured round the flank, 0 on the back and 1.57 at the widest point.
float side = part < 0.5 ? atan(abs(vPart.w), vPart.z) : 0.75;
vec3 skin = mix(vec3(0.036, 0.062, 0.088), vec3(0.078, 0.112, 0.138), n);
skin = mix(skin, vec3(0.10, 0.125, 0.125), 0.35 * g);
vec3 pale = vec3(0.56, 0.60, 0.56);
vec3 col = skin;
bump = 0.0;
// Rows of spots between pale bars: a chequerboard on the back, a fine dusting on the head.
vec2 q; float head = 0.0;
if (part < 0.5) { head = smoothstep(1.55, 1.05, z); q = vec2(z / 0.30, side * 3.3 + 0.5); }
else if (part < 1.5) q = vec2(vObj.z / 0.20, vObj.y / 0.17);
else if (part < 2.5) q = vec2(vPart.y * 7.5, vPart.z * 3.6);
else q = vec2(vObj.y / 0.19, vObj.z / 0.19);
vec2 fine = part < 0.5 ? vec2(z / 0.115, side * 7.5) : q * 1.4;
vec2 c0 = floor(q);
float odd = mod(c0.x, 2.0) * 0.5;
vec2 qs = vec2(q.x, q.y + odd); vec2 cell = floor(qs);
vec2 jit = (vec2(lhash(vec3(cell, seed + 1.0)), lhash(vec3(cell, seed + 5.0))) - 0.5) * 0.30;
float rad = 0.16 + 0.10 * lhash(vec3(cell, seed + 9.0));
float aa = 0.05 + fwidth(qs.y) * 0.8;
float spot = smoothstep(rad + aa, rad - aa, length(fract(qs) - 0.5 - jit));
vec2 fc = floor(fine);
vec2 fj = (vec2(lhash(vec3(fc, seed + 2.0)), lhash(vec3(fc, seed + 6.0))) - 0.5) * 0.45;
float fa = 0.07 + fwidth(fine.y) * 0.8;
float dust = smoothstep(0.24 + fa, 0.24 - fa, length(fract(fine) - 0.5 - fj)) * step(0.15, lhash(vec3(fc, seed + 3.0)));
float marks = mix(spot, dust, part < 0.5 ? head : 0.35);
if (part < 0.5) {
  float bar = smoothstep(0.10, 0.045, abs(fract(z / 0.60 + 0.03 * sin(side * 9.0)) - 0.5) * 1.0) * (1.0 - head);
  float line = smoothstep(0.09, 0.03, abs(fract(side * 1.65 + 0.03 * n) - 0.5)) * (1.0 - head) * smoothstep(0.1, 0.3, side);
  marks = max(marks, max(bar * 0.42, line * 0.34));
  marks *= smoothstep(6.9, 6.2, z);
}
col = mix(col, pale * (0.80 + 0.3 * g), marks * 0.78);
if (part < 0.5) {
  // White belly with an uneven edge.
  float belly = smoothstep(1.72, 2.02, side + (g - 0.5) * 0.35);
  col = mix(col, vec3(0.60, 0.61, 0.57) * (0.82 + 0.25 * g), belly);
  // Five long gill slits over the pectorals.
  for (int i = 0; i < 5; i++) {
    float gz = z - 1.42 - float(i) * 0.135 - 0.10 * (vObj.y + 0.1) * (vObj.y + 0.1);
    float s = 0.75 * smoothstep(0.024, 0.002, abs(gz + 0.012 * sin(vObj.y * 14.0 + float(i) * 2.0))) * smoothstep(0.36, 0.28, abs(vObj.y + 0.06)) * step(0.4, abs(vPart.w));
    col *= 1.0 - 0.82 * s; bump -= 0.02 * s;
  }
  // The wide mouth across the very front of the head.
  float lip = abs(vObj.y + 0.045 - 0.05 * vObj.x * vObj.x);
  float mouth = smoothstep(0.034, 0.014, lip) * smoothstep(0.30, 0.12, z) * smoothstep(0.62, 0.56, abs(vObj.x));
  col *= 1.0 - 0.92 * mouth; bump -= 0.03 * mouth;
  col = mix(col, pale * 0.55, smoothstep(0.075, 0.045, lip) * (1.0 - mouth) * smoothstep(0.22, 0.06, z) * 0.6);
  col *= 1.0 - 0.55 * smoothstep(0.075, 0.04, length(vec2(z - 0.475, vObj.y + 0.055))) * step(0.6, abs(vObj.x));
} else if (part < 2.5 && part > 1.5 && vRN.y < 0.0) col = mix(col, vec3(0.50, 0.52, 0.50) * (0.8 + 0.3 * g), 0.75);
if (part > 3.5) col = vec3(0.008);
bump += 0.0035 * g + 0.0010 * f;
diffuseColor.rgb = col * (0.90 + 0.16 * f);
`,u3=1.25,d3=class{creature=new py({geometry:s3(),max:1,deform:c3,color:l3,fragPars:`float bump;
`,material:{color:0xffffff,roughness:.5,clearcoat:.35,clearcoatRoughness:.4},rough:`if (vPart.x > 3.5) roughnessFactor = 0.05;`,normal:`normal = lifeBump(normal, bump, 1.0);`,castShadow:!0,reflect:!1,refract:!0});span={nose:new V,tail:new V};on=!1;r=u0(4411);wait=16;age=0;side=1;hull={x:0,z:0,d:0};x=0;y=-8;z=0;h=0;w=0;pitch=0;bank=0;phase=0;place(e,t,n){let r=e.camera.position;this.x=r.x+Math.sin(t)*n,this.z=r.z-Math.cos(t)*n,this.y=Math.max(-7,e.seaFloor(this.x,this.z)+2),this.side=this.r()>.5?1:-1,this.h=t+Math.PI-this.side*.35,this.w=this.pitch=this.bank=this.age=0,this.on=!0}update(e,t,n){let r=t.camera.position;if(!this.on){t.swimming&&(this.wait-=e*(.3+t.abundance));let i=n+(this.r()-.5)*1.6;if(this.wait<0&&t.swimming&&t.abundance>.1&&t.seaFloor(r.x+Math.sin(i)*38,r.z-Math.cos(i)*38)<-9&&t.seaFloor(r.x,r.z)<-8&&this.place(t,i,38),!this.on){this.creature.commit(0);return}}this.age+=e;let i=r.x-this.x,a=r.z-this.z,o=Math.hypot(i,a),s=this.age>85||!t.swimming||t.abundance<=.1;(o>58||!t.swimming&&!t.underwater&&o>22)&&(this.on=!1,this.wait=80+this.r()*80);let c=Math.atan2(i,-a),l=K((o-(6.5+1.5*Math.sin(this.age*.05)))/9,-1,1),u=s?c+Math.PI-this.side*.5:c-this.side*(Math.PI/2-1.25*l),d=this.x+Math.sin(this.h)*9,f=this.z-Math.cos(this.h)*9,p=t.seaFloor(this.x,this.z);t.seaFloor(d,f)>-6.5&&(u=this.h+1.6*this.side),this.w=Y(this.w,K(l0(u-this.h)*.6,-.24,.24),.9,e),this.h+=this.w*e,this.phase+=e*1.45;let m=u3*(1+.08*Math.sin(this.phase*2));this.x+=Math.sin(this.h)*m*e,this.z-=Math.cos(this.h)*m*e;let h=-3.4-2.2*J(13,7,hy(t,this.x,this.z,this.hull).d),g=K((Math.max(Math.min(r.y-.9+.8*Math.sin(this.age*.12),h),p+1.5)-this.y)*.35,-.45,.45);this.y+=g*e,this.pitch=Y(this.pitch,Math.atan2(g,m)*.8,1.2,e),this.bank=Y(this.bank,this.w*.9,1,e),xy(this.creature,0,this.x,this.y,this.z,this.h,this.pitch,this.bank,1.08),this.creature.a.setXYZW(0,this.phase,.36,this.w*.9,0),this.creature.b.setXYZW(0,.37,0,0,0),this.creature.commit(+!!this.on);let _=Math.sin(this.h),v=-Math.cos(this.h),y=Math.sin(this.pitch);this.span.nose.set(this.x+_*4.2,this.y+y*4.2,this.z+v*4.2),this.span.tail.set(this.x-_*4,this.y-y*4,this.z-v*4)}shift(e,t){this.x-=e,this.z-=t}},f3=32,p3=class{group=new _i;events=[];pool=Array.from({length:f3},()=>({kind:`splash`,pos:new V,strength:0}));cursor=0;spray=new T4;dolphins;gulls;fish=new h2;gliders=new w2;whale;flyers;shoals=y4.map(e=>new b4(e));shark=new d3;motes=new u4;ctx=null;constructor(){let e=(e,t,n,r,i)=>{if(this.events.length>=f3)return;let a=this.pool[this.cursor++%f3];a.kind=e,a.pos.set(t,n,r),a.strength=i,this.events.push(a)};this.dolphins=new o2(this.spray,e),this.gulls=new n4(e),this.whale=new a3(this.spray,e),this.flyers=new v2(this.spray,e),this.group.name=`wildlife`,this.group.add(this.flyers.creature.mesh,this.dolphins.creature.mesh,this.gulls.creature.mesh,this.fish.creature.mesh,this.whale.creature.mesh,this.gliders.turtle.mesh,this.gliders.manta.mesh,this.gliders.jelly.mesh,this.spray.mesh,...this.shoals.map(e=>e.creature.mesh),this.shark.creature.mesh,this.motes.group)}update(e,t){this.ctx=t,e=Math.min(e,.05),this.dolphins.update(e,t),this.gulls.update(e,t),this.fish.update(e,t),this.gliders.update(e,t),this.whale.update(e,t),this.flyers.update(e,t);let n=x4(t.camera);this.shark.update(e,t,n);for(let r of this.shoals)r.update(e,t,n,this.shoals,this.shark.on?this.shark.span:null);this.motes.update(e,t),this.spray.update()}shift(e,t){for(let n of[this.dolphins,this.gulls,this.fish,this.gliders,this.whale,this.flyers,this.spray,...this.shoals,this.shark,this.motes])n.shift(e,t)}debugShow(e){let t=this.ctx;t&&(e===`dolphin`?this.dolphins.summon(t,!0):e===`gull`?this.gulls.summon(t):e===`fish`?this.fish.summon(t):e===`turtle`||e===`manta`?this.gliders.summon(e,t):e===`flyingfish`?this.flyers.summon(t):e===`whale`?this.whale.summon(t,45):e===`dive`||e===`breach`?this.whale.summon(t,40,e):e===`whaleshark`?this.shark.place(t,x4(t.camera)+.5,14):y4.forEach((n,r)=>{n.kind===e&&this.shoals[r].place(t,x4(t.camera),9)}))}},m3=256,h3=[731,151,37,8.7],g3=9.81,_3=`
precision highp float; precision highp int;
const int N = ${m3};
ivec2 cell(ivec2 p) { return ivec2(p.x / N, p.y / N); }
int cascadeOf(ivec2 p) { ivec2 c = cell(p); return c.x + c.y * 2; }
`,v3=class t{dispU={value:null};dispA;dispB;deriv;h0;fft;h0Mat;specMat;fftMat;dispMat;derivMat;last=``;choppiness=1;roughness={value:0};amplitude=1;constructor(){let t=m3*2,n=u0(90210),i=new Float32Array(t*t*4);for(let e=0;e<i.length;e+=2){let t=Math.sqrt(-2*Math.log(1-n()*.999999)),r=s0*n();i[e]=t*Math.cos(r),i[e+1]=t*Math.sin(r)}let a=new oc(i,t,t,w,h);a.needsUpdate=!0;let s={type:h,minFilter:r,magFilter:r};this.h0=T0(t,t,s),this.fft=new E0(()=>T0(t,t,{...s,count:2}));let l=t=>{let n=new dr(m3,m3,4,{depthBuffer:!1,type:g,format:t});return n.texture.wrapS=n.texture.wrapT=e,n.texture.minFilter=c,n.texture.magFilter=o,n.texture.anisotropy=8,n};this.dispA=l(w),this.dispB=l(w),this.dispU.value=this.dispA.texture,this.deriv=l(w);let u={value:h3},d={glslVersion:yt};this.h0Mat=y0(`
      ${_3}
      layout(location = 0) out vec4 o0;
      uniform sampler2D tNoise; uniform float uL[4];
      uniform vec4 uWindSea;  // alpha, peak omega, gamma, spread
      uniform vec4 uSwell;
      uniform vec2 uDirs;     // wind sea heading, swell heading
      uniform float uRipple;
      const float G = 9.81;
      float omega(float k) { return sqrt(G * k + 7.4e-5 * k * k * k); }
      float jonswap(float w, vec4 p) {
        float s = w <= p.y ? 0.07 : 0.09;
        float r = exp(-(w - p.y) * (w - p.y) / (2.0 * s * s * p.y * p.y));
        float ro = p.y / w;
        return p.x * G * G / (w * w * w * w * w) * exp(-1.25 * ro * ro * ro * ro) * pow(p.z, r);
      }
      float spread(float th, float s) {
        float s2 = s * s, s3 = s2 * s, s4 = s3 * s;
        float q = s < 5.0 ? -0.000564 * s4 + 0.00776 * s3 - 0.044 * s2 + 0.192 * s + 0.163
                          : -4.80e-08 * s4 + 1.07e-05 * s3 - 9.53e-04 * s2 + 5.90e-02 * s + 3.93e-01;
        return q * pow(abs(cos(th * 0.5)), 2.0 * s);
      }
      float amp(vec2 k, int c) {
        float kl = length(k);
        float lo = c == 0 ? 1e-4 : 6.2831853 / uL[c] * 5.0;
        float hi = c == 3 ? 1e4 : 6.2831853 / uL[c + 1] * 5.0;
        if (kl < lo || kl >= hi) return 0.0;
        float w = omega(kl);
        float dwdk = (G + 3.0 * 7.4e-5 * kl * kl) / (2.0 * w);
        float th = atan(k.x, -k.y);
        float r1 = w / uWindSea.y;
        float s1 = uWindSea.w * (r1 < 1.0 ? pow(r1, 5.0) : pow(r1, -2.5));
        float S = jonswap(w, uWindSea) * mix(1.0, uRipple, smoothstep(1.2, 6.0, kl)) * mix(spread(th - uDirs.x, max(s1, 0.4)), 0.159, 0.12);
        float r2 = w / uSwell.y;
        float s2 = min(uSwell.w * (r2 < 1.0 ? pow(r2, 5.0) : pow(r2, -2.5)), 60.0);
        S += jonswap(w, uSwell) * spread(th - uDirs.y, max(s2, 0.6)) * exp(-pow(max(r2 - 1.6, 0.0), 2.0) * 1.5);
        S *= exp(-kl * kl * 0.00016);
        float dk = 6.2831853 / uL[c];
        return 0.5 * sqrt(max(S * dwdk / kl, 0.0)) * dk;
      }
      void main() {
        ivec2 p = ivec2(gl_FragCoord.xy); int c = cascadeOf(p); ivec2 base = cell(p) * N; ivec2 n = p - base;
        ivec2 f = ivec2(n.x < N / 2 ? n.x : n.x - N, n.y < N / 2 ? n.y : n.y - N);
        if (f == ivec2(0)) { o0 = vec4(0.0); return; }
        vec2 k = vec2(f) * 6.2831853 / uL[c];
        ivec2 m = (ivec2(N) - n) % N;
        vec2 a = texelFetch(tNoise, p, 0).xy * amp(k, c);
        vec2 b = texelFetch(tNoise, base + m, 0).xy * amp(-k, c);
        o0 = vec4(a, b.x, -b.y);
      }`,{tNoise:{value:a},uL:u,uWindSea:{value:new U},uSwell:{value:new U},uDirs:{value:new B},uRipple:{value:1}},d),this.specMat=y0(`
      ${_3}
      layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
      uniform highp sampler2D tH0; uniform float uL[4]; uniform float uT;
      vec2 mul(vec2 a, vec2 b) { return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x); }
      void main() {
        ivec2 p = ivec2(gl_FragCoord.xy); int c = cascadeOf(p); ivec2 n = p - cell(p) * N;
        ivec2 f = ivec2(n.x < N / 2 ? n.x : n.x - N, n.y < N / 2 ? n.y : n.y - N);
        vec2 k = vec2(f) * 6.2831853 / uL[c];
        float kl = max(length(k), 1e-5);
        const float W0 = 6.2831853 / 600.0; // the sea repeats exactly after ten minutes
        float w = floor(sqrt(9.81 * kl + 7.4e-5 * kl * kl * kl) / W0 + 0.5) * W0;
        float ph = mod(w * uT, 6.2831853);
        vec2 e = vec2(cos(ph), sin(ph));
        vec4 h0 = texelFetch(tH0, p, 0);
        vec2 h = mul(h0.xy, vec2(e.x, -e.y)) + mul(h0.zw, e);
        vec2 ih = vec2(-h.y, h.x);
        vec2 kn = k / kl;
        vec2 dx = ih * kn.x, dz = ih * kn.y;
        vec2 sx = ih * k.x, sz = ih * k.y;
        vec2 dxx = -h * k.x * kn.x, dzz = -h * k.y * kn.y, dxz = -h * k.x * kn.y;
        // Two real signals per complex channel: a + i b.
        o0 = vec4(dx + vec2(-dz.y, dz.x), h + vec2(-dxz.y, dxz.x));
        o1 = vec4(sx + vec2(-sz.y, sz.x), dxx + vec2(-dzz.y, dzz.x));
      }`,{tH0:{value:this.h0.texture},uL:u,uT:{value:0}},d),this.fftMat=y0(`
      ${_3}
      layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
      uniform highp sampler2D tA, tB; uniform int uNs; uniform bool uVert;
      vec4 tw(vec4 v, vec2 e) { return vec4(v.x * e.x - v.y * e.y, v.x * e.y + v.y * e.x, v.z * e.x - v.w * e.y, v.z * e.y + v.w * e.x); }
      void main() {
        ivec2 p = ivec2(gl_FragCoord.xy); ivec2 base = cell(p) * N; ivec2 n = p - base;
        int j = uVert ? n.y : n.x;
        int k4 = j % (4 * uNs);
        int i = (j / (4 * uNs)) * uNs + k4 % uNs;
        float a = 6.2831853 * float(k4) / float(4 * uNs);
        vec4 r0 = vec4(0.0), r1 = vec4(0.0);
        for (int m = 0; m < 4; m++) {
          int s = i + m * (N / 4);
          ivec2 q = base + (uVert ? ivec2(n.x, s) : ivec2(s, n.y));
          vec2 e = vec2(cos(a * float(m)), sin(a * float(m)));
          r0 += tw(texelFetch(tA, q, 0), e);
          r1 += tw(texelFetch(tB, q, 0), e);
        }
        o0 = r0; o1 = r1;
      }`,{tA:{value:null},tB:{value:null},uNs:{value:1},uVert:{value:!1}},d);let f={tA:{value:null},tB:{value:null},uLayer:{value:0},uLam:{value:1}},p=`${_3}
      layout(location = 0) out vec4 o0; uniform highp sampler2D tA, tB; uniform int uLayer; uniform float uLam;
      ivec2 at() { return ivec2(gl_FragCoord.xy) + ivec2(uLayer % 2, uLayer / 2) * N; }`;this.dispMat=y0(`${p} uniform highp sampler2DArray tPrev; uniform float uDt, uThr;
      void main() {
        ivec2 p = ivec2(gl_FragCoord.xy);
        vec4 a = texelFetch(tA, at(), 0), b = texelFetch(tB, at(), 0);
        float J = (1.0 + uLam * b.z) * (1.0 + uLam * b.w) - uLam * uLam * a.w * a.w;
        float prev = 0.0;
        for (int i = 0; i < 4; i++) { ivec2 o = ivec2(i % 2, i / 2) * 2 - 1; prev += texelFetch(tPrev, ivec3((p + o + N) % N, uLayer), 0).w; }
        prev = mix(texelFetch(tPrev, ivec3(p, uLayer), 0).w, prev * 0.25, 0.12);
        float gen = clamp((uThr - J) * 2.6, 0.0, 1.4);
        float foam = clamp(max(prev * exp(-uDt * 0.34) - uDt * 0.012, 0.0) + gen * min(uDt * 7.0, 1.0), 0.0, 1.6);
        o0 = vec4(a.x * uLam, a.z, a.y * uLam, foam); }`,{...f,tPrev:{value:null},uDt:{value:0},uThr:{value:.5}},d),this.derivMat=y0(`${p} void main() {
      vec4 b = texelFetch(tB, at(), 0);
      vec2 s = b.xy / max(vec2(1.0) + uLam * b.zw, vec2(0.35));
      o0 = vec4(s, s * s); }`,f,d)}get disp(){return this.dispU}static fit(e,t,n,r,i){let a=s0/t,o=0,s=a/40;for(let e=a*.4;e<a*8;e+=s){let t=e<=a?.07:.09,r=Math.exp(-((e-a)**2)/(2*t*t*a*a));o+=g3*g3/e**5*Math.exp(-1.25*(a/e)**4)*n**r*s}i.set(e*e/16/o,a,n,r)}update(e,n,r,i){let a=`${i.height.toFixed(3)}|${i.chop.toFixed(3)}|${i.windSpeed.toFixed(2)}|${i.windDir.toFixed(3)}`;if(a!==this.last){this.last=a;let n=Math.max(i.height,0),r=this.h0Mat.uniforms,o=Math.sqrt(n);t.fit(n*.8,(2.1+2.75*o)*(1.18-.34*i.chop),2.6,9,r.uWindSea.value),t.fit(n*.6,4.6+4.1*o,5,34,r.uSwell.value),r.uDirs.value.set(i.windDir,i.windDir+.62);let s=Math.min(i.windSpeed/7.5,1.9)**1.3*(.45+.9*i.chop);r.uRipple.value=.04+s*2.6,this.roughness.value=.0021*Math.min(s,1.6)*Math.min(n/.25,1),this.choppiness=.55+.65*i.chop,this.amplitude=n*1.25,w0(e,this.h0Mat,this.h0)}this.specMat.uniforms.uT.value=n,w0(e,this.specMat,this.fft.write),this.fft.swap();let o=this.fftMat.uniforms;for(let t=0;t<2;t++){o.uVert.value=t===1;for(let t=1;t<m3;t*=4)o.uNs.value=t,o.tA.value=this.fft.a.textures[0],o.tB.value=this.fft.a.textures[1],w0(e,this.fftMat,this.fft.write),this.fft.swap()}let s=this.dispMat.uniforms;s.tA.value=this.fft.a.textures[0],s.tB.value=this.fft.a.textures[1],s.uLam.value=this.choppiness;let c=(t,n)=>{for(let r=0;r<4;r++)s.uLayer.value=r,n.texture.generateMipmaps=r===3,w0(e,t,n,r);n.texture.generateMipmaps=!1};s.tPrev.value=this.dispA.texture,s.uDt.value=Math.min(r,.1),s.uThr.value=.36+.22*i.chop+Math.min(i.windSpeed,18)*.008+K(i.windSpeed-6,0,10)*.034,c(this.dispMat,this.dispB),[this.dispA,this.dispB]=[this.dispB,this.dispA],this.dispU.value=this.dispA.texture,c(this.derivMat,this.deriv)}},y3=`
const float CASC[4] = float[4](${h3.map(e=>e.toFixed(2)).join(`, `)});
/** How strongly each cascade survives in shallow water of the given depth. */
vec4 shoal(float depth) { return 1.0 - exp(-max(depth, 0.0) * vec4(0.10, 0.22, 0.75, 2.6)); }
`,b3=96,x3=class{target=T0(b3,1,{type:h,minFilter:r,magFilter:r});mat;pts=Array.from({length:b3},()=>new U(0,0,70,0));inflight=0;pool=Array.from({length:3},()=>new Float32Array(384));out=new Float32Array(384);latest=0;serial=0;constructor(e){this.mat=y0(`
      precision highp float; precision highp sampler2DArray;
      layout(location = 0) out vec4 o0;
      uniform vec4 uP[${b3}]; uniform sampler2DArray tDisp, tDeriv;
      ${y3}
      vec3 D(vec2 x, vec4 w) { vec3 s = vec3(0.0); for (int c = 0; c < 4; c++) s += textureLod(tDisp, vec3(x / CASC[c], float(c)), 0.0).xyz * w[c]; return s; }
      void main() {
        vec4 q = uP[int(gl_FragCoord.x)];
        vec4 w = shoal(q.z);
        vec2 x = q.xy; vec3 d = vec3(0.0);
        for (int i = 0; i < 4; i++) { d = D(x, w); x = q.xy - d.xz; }
        d = D(x, w);
        vec2 s = vec2(0.0);
        for (int c = 0; c < 3; c++) s += textureLod(tDeriv, vec3(x / CASC[c], float(c)), 1.0).xy * w[c];
        o0 = vec4(d.y, s, 1.0);
      }`,{uP:{value:this.pts},tDisp:e.disp,tDeriv:{value:e.deriv.texture}},{glslVersion:yt})}set(e,t,n,r){let i=this.pts[e];i.x=t,i.y=n,i.z=r}update(e){if(w0(e,this.mat,this.target),this.inflight>=3)return;let t=this.pool.pop();if(!t)return;this.inflight++;let n=++this.serial;e.readRenderTargetPixelsAsync(this.target,0,0,b3,1,t).then(()=>{n>this.latest&&(this.out.set(t),this.latest=n)}).catch(()=>{}).finally(()=>{this.pool.push(t),this.inflight--})}},S3=512,C3=1600,w3=.2;function T3(t){let n=1.4,r=(C3/(n*S3))**2,i=new vu({vertexShader:`
      varying vec2 vP;
      ${ev}
      void main() {
        vec2 s = (vec2(float(gl_VertexID % ${C3}), float(gl_VertexID / ${C3})) + 0.5) * ${(n/C3).toFixed(9)} - ${w3.toFixed(3)};
        // Slope of the water: whole numbers of waves per tile, so the pattern repeats without a seam.
        vec2 g = vec2(0.0);
        for (int i = 0; i < 26; i++) {
          vec3 h = hash33(vec3(float(i), 3.0, 8.0));
          vec2 k = floor(vec2(cos(h.x * 6.2831853), sin(h.x * 6.2831853)) * (2.0 + h.y * h.y * 11.0) + 0.5) * 6.2831853;
          g -= sin(dot(k, s) + h.z * 6.2831853) * k * (0.5 / max(dot(k, k), 1.0));
        }
        s += 0.46 * g;
        vP = s * ${S3.toFixed(1)};
        gl_PointSize = 3.0;
        gl_Position = vec4(s * 2.0 - 1.0, 0.0, 1.0);
      }`,fragmentShader:`
      varying vec2 vP;
      void main() {
        vec2 d = max(1.0 - abs(gl_FragCoord.xy - vP), 0.0);
        gl_FragColor = vec4(d.x * d.y * ${(1/r).toFixed(6)});
      }`,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:201}),a=new Co;a.setDrawRange(0,C3*C3);let o=new el(a,i);o.frustumCulled=!1;let s=new Ti;s.add(o);let u=T0(S3,S3);S0(i,()=>{t.setRenderTarget(u),t.setClearColor(0,0),t.clear(),t.render(s,new of),a.dispose()});let d=T0(S3,S3,{type:l,wrapS:e,wrapT:e,minFilter:c,generateMipmaps:!0,anisotropy:8}),f=y0(`varying vec2 vUv; uniform sampler2D tL; void main() { gl_FragColor = vec4(vec3(clamp(texture2D(tL, vUv).r * 0.2, 0.0, 1.0)), 1.0); }`,{tL:{value:u.texture}});return S0(f,()=>{w0(t,f,d),u.dispose()}),d}var E3=new mr,e6=new mr,t6=new V,n6=new V,r6=new V,i6=[new V,new V,new V,new V],a6=[new V,new V,new V,new V],o6=[new V,new V,new V,new V,new V,new V,new V,new V],s6=2,c6=.1,l6=class extends xd{constructor(){super(new of(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=[,,,].fill(0),this._cascadeData=[],this._viewportCount=s6,this._frameExtents.set(2,1);for(let e=0;e<s6;e++)this._cameras.push(new of),this._matrices.push(new mr),this._frustums.push(new yc),this._cascadeData.push(new U);for(;this._viewports.length<s6;)this._viewports.push(new U)}getCamera(e=0){return this._cameras[e]}getMatrix(e=0){return this._matrices[e]}getFrustum(e=0){return this._frustums[e]}updateMatrices(e,t){if(t===void 0)return;let n=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),r=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let e=0;e<s6;e++)this._viewports[e].set(e+n,r,1-2*n,1-2*r);let i=this.mapSize.x*(1-2*n),a=this.mapSize.y*(1-2*r),o=Math.min(i,a),s=this.camera,c=t.near,l=Math.max(c+1e-6,Math.min(s.far,t.far)),u=this._cascadeSplits;u[0]=c;for(let e=1;e<s6;e++){let t=e/s6,n=c+(l-c)*t,r=c>0?c*(l/c)**+t:n;u[e]=(n+r)*.5}u[s6]=l,t6.setFromMatrixPosition(e.matrixWorld).negate().normalize(),n6.set(0,1,0),Math.abs(n6.dot(t6))>.99&&n6.set(0,0,1),E3.lookAt(r6.set(0,0,0),t6,n6),e6.copy(E3).transpose().multiply(t.matrixWorld);let d=t.reversedDepth?1:t.coordinateSystem===2001?0:-1,f=t.projectionMatrixInverse,p=-1/0;for(let e=0;e<4;e++){let n=e===0||e===1?1:-1,r=e===0||e===3?1:-1,i=i6[e].set(n,r,d).applyMatrix4(f),a=a6[e];t.isPerspectiveCamera===!0?a.copy(i).multiplyScalar(l/c):a.set(i.x,i.y,-l),i.applyMatrix4(e6),a.applyMatrix4(e6),p=Math.max(p,i.z,a.z)}p+=l;let m=s.near;for(let e=0;e<s6;e++){let t=e===0?u[0]:this._cascadeData[e-1].z,n=u[e+1],r=n-c6*(n-u[e]);this._cascadeData[e].set(e===0?-1e10:t,n,r,0);let d=(t-c)/(l-c),f=(n-c)/(l-c);r6.set(0,0,0);for(let e=0;e<4;e++)o6[e*2].lerpVectors(i6[e],a6[e],d),o6[e*2+1].lerpVectors(i6[e],a6[e],f),r6.add(o6[e*2]).add(o6[e*2+1]);r6.multiplyScalar(1/8);let h=0,g=1/0;for(let e=0;e<8;e++)h=Math.max(h,o6[e].distanceToSquared(r6)),g=Math.min(g,o6[e].z);let _=Math.sqrt(h);if(o>1){_/=1-1/o;let e=2*_/i,t=2*_/a;r6.x=Math.round(r6.x/e)*e,r6.y=Math.round(r6.y/t)*t}r6.z=p+m,r6.applyMatrix4(E3);let v=this._cameras[e];v.position.copy(r6),v.quaternion.setFromRotationMatrix(E3),v.left=-_,v.right=_,v.top=_,v.bottom=-_,v.near=m,v.far=p-g+2*m,v.coordinateSystem=s.coordinateSystem,v._reversedDepth=s.reversedDepth,v.updateProjectionMatrix(),v.updateMatrixWorld(),this._updateMatrix(v,this._matrices[e],this._frustums[e],this._viewports[e])}}},u6=class extends _d{constructor(e,t){super(e,t),this.isSunLight=!0,this.type=`SunLight`,this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.shadow=new l6}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t}},d6=[.005802,.013558,.0331],f6=[65e-5,.001881,85e-6],p6=6360,m6=6460,h6=`
#define RG 6360.0
#define RT 6460.0
const vec3 RAY_S = vec3(5.802e-3, 13.558e-3, 33.1e-3);
const vec3 OZO_A = vec3(0.65e-3, 1.881e-3, 0.085e-3);
const float MIE_S = 3.996e-3;
const float MIE_A = 0.44e-3;

float raySphere(vec3 o, vec3 d, float r) {
  float b = dot(o, d);
  float c = dot(o, o) - r * r;
  float h = b * b - c;
  if (h < 0.0) return -1.0;
  h = sqrt(h);
  float n = -b - h;
  return n > 0.0 ? n : -b + h;
}
void medium(float r, float haze, out vec3 rayS, out float mieS, out vec3 ext) {
  float h = max(r - RG, 0.0);
  float dr = exp(-h / 8.0);
  float dm = exp(-h / 1.2) * haze;
  float doz = max(0.0, 1.0 - abs(h - 25.0) / 15.0);
  rayS = RAY_S * dr;
  mieS = MIE_S * dm;
  ext = rayS + (MIE_S + MIE_A) * dm + OZO_A * doz;
}
vec2 transUv(float r, float mu) {
  float H = sqrt(RT * RT - RG * RG);
  float rho = sqrt(max(r * r - RG * RG, 0.0));
  float d = max(-r * mu + sqrt(max(r * r * (mu * mu - 1.0) + RT * RT, 0.0)), 0.0);
  float dMin = RT - r;
  float dMax = rho + H;
  return vec2((d - dMin) / (dMax - dMin), rho / H);
}
`,g6=`
vec2 domeUv(vec3 d) {
  return vec2(atan(d.x, -d.z) * 0.15915494309 + 0.5, sqrt(max(asin(clamp(d.y, 0.0, 1.0)), 0.0) * 0.63661977236));
}
vec3 domeDir(vec2 uv) {
  float az = (uv.x - 0.5) * 6.28318530718;
  float el = uv.y * uv.y * 1.57079632679;
  float c = cos(el);
  return vec3(sin(az) * c, sin(el), -cos(az) * c);
}
`,_6=class{transLut=T0(256,64,{type:g,depthBuffer:!1});msLut=T0(32,32);skyLut=T0(512,192,{wrapS:e});transMat;msMat;skyMat;uniforms={uHaze:{value:1},uSunDirT:{value:new V(0,1,0)},uMoonDirT:{value:new V(0,-1,0)},uSunE:{value:14},uMoonE:{value:.1},tTrans:{value:null},tMs:{value:null}};constructor(){let e=this.uniforms;this.transMat=y0(`
      varying vec2 vUv; uniform float uHaze; ${h6}
      void main() {
        vec2 uv = vUv;
        float H = sqrt(RT * RT - RG * RG);
        float rho = H * uv.y;
        float r = sqrt(rho * rho + RG * RG);
        float dMin = RT - r, dMax = rho + H;
        float d = dMin + uv.x * (dMax - dMin);
        float mu = d == 0.0 ? 1.0 : clamp((H * H - rho * rho - d * d) / (2.0 * r * d), -1.0, 1.0);
        vec3 o = vec3(0.0, r, 0.0), dir = vec3(sqrt(1.0 - mu * mu), mu, 0.0);
        vec3 od = vec3(0.0);
        const int N = 40;
        float dt = d / float(N);
        for (int i = 0; i < N; i++) {
          vec3 p = o + dir * (float(i) + 0.5) * dt;
          vec3 rs, ext; float ms;
          medium(length(p), uHaze, rs, ms, ext);
          od += ext * dt;
        }
        gl_FragColor = vec4(exp(-od), 1.0);
      }`,{uHaze:e.uHaze}),this.msMat=y0(`
      varying vec2 vUv; uniform float uHaze; uniform sampler2D tTrans; ${h6}
      void main() {
        float muS = vUv.x * 2.0 - 1.0;
        float r = RG + 0.01 + vUv.y * (RT - RG - 0.02);
        vec3 o = vec3(0.0, r, 0.0);
        vec3 sun = vec3(sqrt(1.0 - muS * muS), muS, 0.0);
        vec3 L = vec3(0.0), F = vec3(0.0);
        const int SQ = 6;
        for (int i = 0; i < SQ; i++) for (int j = 0; j < SQ; j++) {
          float th = 6.2831853 * (float(i) + 0.5) / float(SQ);
          float cp = 1.0 - 2.0 * (float(j) + 0.5) / float(SQ);
          float sp = sqrt(1.0 - cp * cp);
          vec3 d = vec3(cos(th) * sp, cp, sin(th) * sp);
          float tg = raySphere(o, d, RG);
          bool ground = tg > 0.0 && cp < 0.0;
          float t = ground ? tg : raySphere(o, d, RT);
          vec3 T = vec3(1.0);
          const int N = 14;
          float dt = t / float(N);
          for (int k = 0; k < N; k++) {
            vec3 p = o + d * (float(k) + 0.4) * dt;
            float pr = length(p);
            vec3 rs, ext; float ms;
            medium(pr, uHaze, rs, ms, ext);
            float ps = dot(p, sun) / pr;
            vec3 sT = textureLod(tTrans, transUv(pr, ps), 0.0).rgb * step(0.0, ps + sqrt(max(1.0 - (RG / pr) * (RG / pr), 0.0)));
            vec3 stepT = exp(-ext * dt);
            vec3 S = (rs + ms);
            L += T * (S * sT - S * sT * stepT) / max(ext, 1e-7) / 12.5663706;
            F += T * (S - S * stepT) / max(ext, 1e-7) / 12.5663706 ;
            T *= stepT;
          }
          if (ground) {
            vec3 p = o + d * t;
            float ps = dot(normalize(p), sun);
            L += T * textureLod(tTrans, transUv(RG, max(ps, 0.0)), 0.0).rgb * max(ps, 0.0) * 0.06 / 3.14159;
          }
        }
        float w = 12.5663706 / float(SQ * SQ);
        L *= w; F *= w;
        gl_FragColor = vec4(L / (1.0 - F), 1.0);
      }`,{uHaze:e.uHaze,tTrans:e.tTrans}),this.skyMat=y0(`
      varying vec2 vUv; uniform float uHaze, uSunE, uMoonE; uniform vec3 uSunDirT, uMoonDirT;
      uniform sampler2D tTrans, tMs; ${h6} ${g6}
      float phaseM(float c, float g) {
        float k = 3.0 / (8.0 * 3.14159265) * (1.0 - g * g) / (2.0 + g * g);
        return k * (1.0 + c * c) / pow(1.0 + g * g - 2.0 * g * c, 1.5);
      }
      vec3 lightAt(vec3 p, float pr, vec3 L, vec3 rs, float ms, float cosT) {
        float mu = dot(p, L) / pr;
        vec3 T = texture2D(tTrans, transUv(pr, mu)).rgb;
        float hz = -sqrt(max(1.0 - (RG / pr) * (RG / pr), 0.0));
        T *= smoothstep(hz - 0.006, hz + 0.006, mu);
        vec3 M = texture2D(tMs, vec2(mu * 0.5 + 0.5, (pr - RG) / (RT - RG))).rgb;
        float pr_ = 3.0 / (16.0 * 3.14159265) * (1.0 + cosT * cosT);
        return T * (rs * pr_ + ms * phaseM(cosT, 0.8)) + M * (rs + ms);
      }
      void main() {
        vec3 d = domeDir(vUv);
        d = normalize(vec3(d.x, max(d.y, 0.0006), d.z));
        vec3 o = vec3(0.0, RG + 0.03, 0.0);
        float t = raySphere(o, d, RT);
        float cS = dot(d, uSunDirT), cM = dot(d, uMoonDirT);
        vec3 L = vec3(0.0), T = vec3(1.0);
        const int N = 36;
        float prev = 0.0;
        for (int i = 0; i < N; i++) {
          float f = (float(i) + 1.0) / float(N);
          float tt = t * f * f;
          float dt = tt - prev;
          vec3 p = o + d * (prev + dt * 0.45);
          prev = tt;
          float pr = length(p);
          vec3 rs, ext; float ms;
          medium(pr, uHaze, rs, ms, ext);
          vec3 S = uSunE * lightAt(p, pr, uSunDirT, rs, ms, cS) + uMoonE * vec3(0.75, 0.87, 1.0) * lightAt(p, pr, uMoonDirT, rs, ms, cM);
          vec3 sT = exp(-ext * dt);
          L += T * (S - S * sT) / max(ext, 1e-7);
          T *= sT;
        }
        // Faint airglow keeps moonless nights from going fully black.
        L += vec3(0.0015, 0.0033, 0.0078) * (1.0 + 1.0 * (1.0 - vUv.y));
        gl_FragColor = vec4(L, dot(T, vec3(0.333)));
      }`,e),e.tTrans.value=this.transLut.texture,e.tMs.value=this.msLut.texture}update(e){w0(e,this.transMat,this.transLut),w0(e,this.msMat,this.msLut),w0(e,this.skyMat,this.skyLut)}transmittance(e,t,n,r=.01){let i=p6+r,a=i*i*(e*e-1)+m6*m6,o=-i*e+Math.sqrt(a),s=[0,0,0],c=0;for(let n=0;n<32;n++){let r=(n+1)/32,a=o*r*r,l=a-c,u=c+l*.5;c=a;let d=Math.sqrt(i*i+u*u+2*i*u*e),f=Math.max(d-p6,0),p=Math.exp(-f/8),m=Math.exp(-f/1.2)*t,h=Math.max(0,1-Math.abs(f-25)/15);for(let e=0;e<3;e++)s[e]+=(d6[e]*p+.004436000000000001*m+f6[e]*h)*l}return n.setRGB(Math.exp(-s[0]),Math.exp(-s[1]),Math.exp(-s[2]))}},v6=`
${ev}
float worleyT(vec3 p, float f) {
  p *= f; vec3 id = floor(p), q = fract(p); float d = 1e9;
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
    vec3 o = vec3(x, y, z);
    vec3 h = hash33(mod(id + o, f) + f * 7.13) + o - q;
    d = min(d, dot(h, h));
  }
  return 1.0 - clamp(sqrt(d), 0.0, 1.0);
}
vec3 gradT(vec3 p, float f) { return hash33(mod(p, f) + f * 3.7) * 2.0 - 1.0; }
float perlinT(vec3 p, float f) {
  p *= f; vec3 i = floor(p), w = fract(p); vec3 u = w * w * w * (w * (w * 6.0 - 15.0) + 10.0);
  float a = dot(gradT(i, f), w), b = dot(gradT(i + vec3(1,0,0), f), w - vec3(1,0,0));
  float c = dot(gradT(i + vec3(0,1,0), f), w - vec3(0,1,0)), d = dot(gradT(i + vec3(1,1,0), f), w - vec3(1,1,0));
  float e = dot(gradT(i + vec3(0,0,1), f), w - vec3(0,0,1)), g = dot(gradT(i + vec3(1,0,1), f), w - vec3(1,0,1));
  float h = dot(gradT(i + vec3(0,1,1), f), w - vec3(0,1,1)), k = dot(gradT(i + vec3(1,1,1), f), w - vec3(1,1,1));
  return mix(mix(mix(a, b, u.x), mix(c, d, u.x), u.y), mix(mix(e, g, u.x), mix(h, k, u.x), u.y), u.z);
}
float perlinFbm(vec3 p, float f, int oct) {
  float s = 0.0, a = 1.0, n = 0.0;
  for (int i = 0; i < oct; i++) { s += a * perlinT(p, f); n += a; f *= 2.0; a *= 0.55; }
  return s / n;
}
float worleyFbm(vec3 p, float f) { return worleyT(p, f) * 0.625 + worleyT(p, f * 2.0) * 0.25 + worleyT(p, f * 4.0) * 0.125; }
`,y6=`
uniform highp sampler3D tShape, tDetail;
uniform sampler2D tWeather;
uniform vec3 uCloudOff;     // drift of the cloud field, km
uniform float uCover;
const float C_BASE = 1.15, C_TOP = 3.7;
float remap(float v, float a, float b, float c, float d) { return c + (v - a) / (b - a) * (d - c); }
float coverageAt(vec2 xz) {
  vec4 w = textureLod(tWeather, (xz + uCloudOff.xz) / 46.0, 0.0);
  vec4 w2 = textureLod(tWeather, (xz + uCloudOff.xz * 1.1) / 13.7 + 0.37, 0.0);
  float n = w.r * 0.62 + w2.g * 0.38;
  float c = 1.0 - uCover;
  return smoothstep(c - 0.10, c + 0.30, n * 0.92 + uCover * 0.12) * smoothstep(0.0, 0.06, uCover);
}
float cloudDensity(vec3 p, float alt, float cov, bool detail, float lod) {
  float h = (alt - C_BASE) / (C_TOP - C_BASE);
  if (h <= 0.0 || h >= 1.0 || cov <= 0.001) return 0.0;
  float topH = mix(0.28, 1.0, cov * cov);
  float hn = h / topH;
  if (hn >= 1.0) return 0.0;
  float profile = smoothstep(0.0, 0.10, hn) * (1.0 - smoothstep(0.45, 1.0, hn));
  vec3 q = p + uCloudOff + vec3(h * 0.35, 0.0, h * 0.12);
  vec4 s = textureLod(tShape, q / 5.3, lod);
  float fb = s.g * 0.625 + s.b * 0.25 + s.a * 0.125;
  float shape = remap(s.r, fb - 1.0, 1.0, 0.0, 1.0);
  float need = 1.0 - cov * mix(0.98, 0.82, h);
  float d = clamp(remap(shape * profile, need * 0.92, 1.0, 0.0, 1.0), 0.0, 1.0);
  if (detail && d > 0.0) {
    vec3 dn = textureLod(tDetail, q / 0.71 + vec3(0.0, uCloudOff.y * 2.0, 0.0), lod).rgb;
    float df = dn.r * 0.625 + dn.g * 0.25 + dn.b * 0.125;
    df = smoothstep(0.15, 0.85, mix(1.0 - df, df, clamp(hn * 4.0, 0.0, 1.0)));
    d = clamp(remap(d, df * 0.62 * (1.0 - d * 0.6), 1.0, 0.0, 1.0), 0.0, 1.0);
  }
  return d * mix(0.55, 1.35, h);
}
`,b6=class{q;shape;detail;weather;panos=[];shadowRt=T0(512,512,{format:D,type:g});mat;shadowMat;row=0;frame=0;write=2;cyclesDone=0;off=new V(3.1,0,7.7);camKm=new V;uniforms={tCloudA:{value:null},tCloudB:{value:null},uCloudMix:{value:1}};constructor(e,t){this.q=t;for(let e=0;e<3;e++)this.panos.push(this.makePano());let n={tShape:{value:null},tDetail:{value:null},tWeather:{value:null},uCloudOff:{value:new V},uCover:{value:.4}};this.mat=y0(`
      precision highp sampler3D;
      varying vec2 vUv;
      uniform sampler2D tTrans, tSky;
      uniform vec3 uSunDirC, uMoonDirC, uCamKm;
      uniform float uSunE, uMoonE, uHaze, uSeed, uCirrus;
      ${ev} ${h6} ${g6} ${y6}
      float hg(float c, float g) { return (1.0 - g * g) / (4.0 * 3.14159265 * pow(max(1.0 + g * g - 2.0 * g * c, 1e-3), 1.5)); }
      float phaseC(float c, float k) { return mix(hg(c, 0.78 * k), hg(c, -0.22 * k), 0.32); }
      float lightOd(vec3 p, vec3 L) {
        float od = 0.0, t = 0.0, dt = 0.055;
        for (int i = 0; i < 6; i++) {
          vec3 q = p + L * (t + dt * 0.5);
          float alt = length(q) - RG;
          od += cloudDensity(q - vec3(0.0, RG, 0.0), alt, coverageAt(q.xz), i < 2, float(i) * 0.6) * dt;
          t += dt; dt *= 1.85;
        }
        return od;
      }
      vec3 sunAt(vec3 p, vec3 L) {
        float r = length(p); float mu = dot(p, L) / r;
        float hz = -sqrt(max(1.0 - (RG / r) * (RG / r), 0.0));
        return textureLod(tTrans, transUv(r, mu), 0.0).rgb * smoothstep(hz - 0.012, hz + 0.008, mu);
      }
      void main() {
        vec3 d = domeDir(vUv);
        vec3 o = vec3(uCamKm.x, RG + uCamKm.y, uCamKm.z);
        vec3 oc = vec3(0.0, RG + uCamKm.y, 0.0);
        float t0 = raySphere(oc, d, RG + C_BASE), t1 = raySphere(oc, d, RG + C_TOP);
        vec3 sky = texture2D(tSky, vUv).rgb;
        vec3 ambTop = texture2D(tSky, vec2(vUv.x, 0.85)).rgb;
        vec3 ambHor = (texture2D(tSky, vec2(vUv.x, 0.12)).rgb + texture2D(tSky, vec2(vUv.x + 0.5, 0.2)).rgb) * 0.5;
        float cS = dot(d, uSunDirC), cM = dot(d, uMoonDirC);
        vec3 col = vec3(0.0); float T = 1.0;
        float wDist = 0.0, wSum = 0.0;
        int N = STEPS;
        float len = min(t1 - t0, 34.0);
        float dt = len / float(N);
        // Stride through clear air, then back up and take fine steps inside cloud.
        float fine = max(dt * 0.22, 0.035);
        float stp = dt;
        int empty = 0;
        float jit = hash12(gl_FragCoord.xy + uSeed * 17.31);
        float t = t0 + dt * jit * 0.8;
        float tEnd = t0 + len;
        float lod = clamp(log2(t0 / 16.0), 0.0, 1.6);
        const float SIG = 26.0;
        for (int i = 0; i < N * 3; i++) {
          if (t > tEnd) break;
          vec3 p = oc + d * t;
          float alt = length(p) - RG;
          vec3 q = vec3(p.x + uCamKm.x, p.y - RG, p.z + uCamKm.z);
          float cov = coverageAt(q.xz);
          float den = cloudDensity(q, alt, cov, true, lod);
          if (den > 0.0 && stp > fine) { t -= stp - fine * jit; stp = fine; empty = 0; continue; }
          // Shorter strides where the weather allows cloud, or small ones would be hit and missed.
          if (den <= 0.0) { if (++empty > 7 || stp > fine) stp = cov > 0.02 ? max(dt * 0.4, fine * 1.01) : dt; } else empty = 0;
          if (den > 0.0) {
            float h = (alt - C_BASE) / (C_TOP - C_BASE);
            vec3 pw = vec3(q.x, p.y, q.z);
            float odS = 0.0, odM = 0.0;
            vec3 Ls = uSunE * sunAt(p, uSunDirC);
            vec3 Lm = uMoonE * vec3(0.75, 0.87, 1.0) * sunAt(p, uMoonDirC);
            bool useSun = dot(Ls, vec3(1.0)) > dot(Lm, vec3(1.0));
            vec3 L = useSun ? uSunDirC : uMoonDirC;
            vec3 E = useSun ? Ls : Lm;
            float c = useSun ? cS : cM;
            float od = lightOd(pw, L) * SIG;
            float a = 1.0, b = 1.0, k = 1.0; vec3 S = vec3(0.0);
            // Successive octaves stand in for multiple scattering, which keeps thick cloud white.
            for (int o_ = 0; o_ < 5; o_++) { S += E * a * exp(-od * b) * phaseC(c, k); a *= 0.80; b *= 0.34; k *= 0.50; }
            float powder = 1.0 - exp(-den * SIG * 0.22);
            S *= mix(1.0, powder * 1.35, 0.5 * clamp(0.6 - c * 0.6, 0.0, 1.0));
            vec3 amb = mix(ambHor * 0.42, ambTop * 0.95 + ambHor * 0.25, clamp(h * 1.3, 0.0, 1.0));
            amb += E * max(L.y, 0.0) * 0.014 * (1.0 - h);      // light bounced off the sea
            S += amb * (0.35 + 0.65 * exp(-den * 2.2)) * 0.9;
            float sT = exp(-den * SIG * stp);
            col += T * S * (1.0 - sT);
            wDist += T * (1.0 - sT) * t; wSum += T * (1.0 - sT);
            T *= sT;
            if (T < 0.004) { T = 0.0; break; }
          }
          t += stp;
        }
        // High cirrus sheet: thin, wind-combed ice cloud above the cumulus.
        float tc = raySphere(oc, d, RG + 8.6);
        vec3 pc = oc + d * tc;
        vec2 cx = (pc.xz + uCamKm.xz + uCloudOff.xz * 2.2);
        vec2 cr = vec2(cx.x * 0.86 + cx.y * 0.5, -cx.x * 0.5 + cx.y * 0.86);
        float w1 = textureLod(tWeather, cr * vec2(0.012, 0.0045), 0.0).b;
        float w2 = textureLod(tWeather, cr * vec2(0.061, 0.014) + w1 * 0.13, 0.0).b;
        float w3 = textureLod(tWeather, cr * vec2(0.23, 0.052) + w2 * 0.09, 0.0).a;
        float ci = smoothstep(0.48, 0.95, w1 * 0.62 + w2 * 0.38) * (0.35 + 0.9 * w3 * w2);
        ci *= uCirrus;
        float ciOd = ci * 0.75 / max(d.y + 0.12, 0.16);
        float ciT = exp(-ciOd);
        vec3 ciS = uSunE * sunAt(pc, uSunDirC) * (phaseC(cS, 0.9) * 1.1 + 0.055) + uMoonE * sunAt(pc, uMoonDirC) * (phaseC(cM, 0.9) + 0.05) + ambTop * 0.45;
        float apC = exp(-tc * 0.006 * (0.6 + uHaze * 0.4));
        vec3 ciCol = mix(sky, ciS, apC) * (1.0 - ciT);

        // Aerial perspective: distant cumulus dissolve into the horizon sky.
        float ad = wSum > 0.0 ? wDist / wSum : t0;
        float ap = exp(-ad * 0.0125 * (0.55 + uHaze * 0.45));
        col = mix(sky * (1.0 - T), col, ap);
        col += T * ciCol;
        T *= ciT;
        gl_FragColor = vec4(max(col, 0.0), T);
      }`,{...n,tTrans:e.uniforms.tTrans,tSky:{value:e.skyLut.texture},uSunDirC:{value:new V},uMoonDirC:{value:new V},uCamKm:{value:new V},uSunE:{value:14},uMoonE:{value:.1},uHaze:{value:1},uSeed:{value:0},uCirrus:{value:.5}},{defines:{STEPS:t.steps}}),this.shadowMat=y0(`
      precision highp sampler3D;
      varying vec2 vUv; uniform vec3 uSunDir; uniform vec4 uXfKm;
      ${y6}
      void main() {
        vec2 g = (vUv - 0.5) / uXfKm.z + uXfKm.xy;
        vec3 L = normalize(vec3(uSunDir.x, max(uSunDir.y, 0.12), uSunDir.z));
        float od = 0.0; const int N = 9;
        float dt = (C_TOP - C_BASE) / float(N);
        for (int i = 0; i < N; i++) {
          float alt = C_BASE + (float(i) + 0.5) * dt;
          vec2 xz = g + L.xz / L.y * alt;
          od += cloudDensity(vec3(xz.x, alt, xz.y), alt, coverageAt(xz), false, 1.0) * dt;
        }
        gl_FragColor = vec4(mix(0.10, 1.0, exp(-od * 5.0)), 0.0, 0.0, 1.0);
      }`,{...n,uSunDir:X.uSunDir,uXfKm:{value:new U}}),this.shadowMat.uniforms.uCloudOff={value:new V},this.shadowMat.uniforms.uCover={value:.4}}makePano(){return T0(this.q.width,this.q.height,{wrapS:e,wrapT:t,minFilter:c})}init(t){let n=t=>{let n=new pr(t,t,t,{depthBuffer:!1,type:l,format:w});return n.texture.wrapS=n.texture.wrapT=n.texture.wrapR=e,n.texture.minFilter=c,n.texture.magFilter=o,n},r=(e,n,r)=>{let i={value:0},a=y0(`varying vec2 vUv; uniform float uZ; ${v6} void main() { vec3 p = vec3(vUv, uZ); ${r} }`,{uZ:i});S0(a,()=>{for(let r=0;r<n;r++)i.value=(r+.5)/n,e.texture.generateMipmaps=r===n-1,w0(t,a,e,r);e.texture.generateMipmaps=!1})};this.shape=n(128),r(this.shape,128,`
      float pf = perlinFbm(p, 4.0, 5) * 1.35 * 0.5 + 0.5;
      float w0 = worleyFbm(p, 4.0), w1 = worleyFbm(p, 8.0), w2 = worleyFbm(p, 14.0);
      float pw = clamp((pf - (w0 - 1.0)) / (1.0 - (w0 - 1.0)), 0.0, 1.0);
      gl_FragColor = vec4(pw, w0, w1, w2);`),this.detail=n(32),r(this.detail,32,`
      gl_FragColor = vec4(worleyFbm(p, 3.0), worleyFbm(p, 6.0), worleyFbm(p, 9.0), 1.0);`),this.weather=T0(512,512,{type:l,wrapS:e,wrapT:e,minFilter:c,generateMipmaps:!0});let i=y0(`varying vec2 vUv; ${v6} void main() {
      vec3 p = vec3(vUv, 0.31);
      float a = perlinFbm(p, 5.0, 5) * 1.1 + 0.5;
      float b = perlinFbm(p + 0.41, 7.0, 5) * 1.1 + 0.5;
      float c = perlinFbm(p + 0.77, 4.0, 7) * 1.2 + 0.5;
      float d = worleyFbm(p + 0.13, 9.0);
      a = mix(a, worleyFbm(p, 6.0), 0.35);
      gl_FragColor = vec4(a, b, c, d); }`,{});S0(i,()=>w0(t,i,this.weather));for(let e of[this.mat,this.shadowMat])e.uniforms.tShape.value=this.shape.texture,e.uniforms.tDetail.value=this.detail.texture,e.uniforms.tWeather.value=this.weather.texture;X.uCloudShadowMap.value=this.shadowRt.texture}beginCycle(e){let t=this.mat.uniforms;t.uCloudOff.value.copy(this.off),t.uCamKm.value.copy(this.camKm),t.uSunDirC.value.copy(e.sunDir),t.uMoonDirC.value.copy(e.moonDir),t.uSunE.value=e.sunE,t.uMoonE.value=e.moonE,t.uHaze.value=e.haze,t.uCover.value=e.cover,t.uCirrus.value=e.cirrus,t.uSeed.value=(t.uSeed.value+1)%64}renderFull(e,t,n){for(this.camKm.set((n.x+X.uOrigin.value.x)/1e3,Math.max(n.y,2)/1e3,(n.z+X.uOrigin.value.y)/1e3),this.beginCycle(t),this.row=0;this.row<this.q.height;)this.renderRows(e,64);this.finishCycle(),this.beginCycle(t),this.uniforms.tCloudA.value=this.uniforms.tCloudB.value,this.uniforms.uCloudMix.value=1}renderRows(e,t){let n=this.panos[this.write],r=Math.min(t,this.q.height-this.row);n.scissor.set(0,this.row,this.q.width,r),n.scissorTest=!0,this.row+=r,n.texture.generateMipmaps=this.row>=this.q.height,w0(e,this.mat,n),n.texture.generateMipmaps=!1}finishCycle(){let e=this.uniforms;e.tCloudA.value=e.tCloudB.value??this.panos[this.write].texture,e.tCloudB.value=this.panos[this.write].texture,e.uCloudMix.value=0,this.row=0,this.cyclesDone++,this.write=this.panos.findIndex(t=>t.texture!==e.tCloudA.value&&t.texture!==e.tCloudB.value)}update(e,t,n,r){this.off.x-=n.windX*1.6*t/1e3,this.off.z-=n.windZ*1.6*t/1e3,this.off.y+=t*.0012,this.camKm.set((r.x+X.uOrigin.value.x)/1e3,Math.max(r.y,2)/1e3,(r.z+X.uOrigin.value.y)/1e3);let i=Math.max(12,Math.round(this.q.cycle*n.urgency));if(this.renderRows(e,Math.ceil(this.q.height/i)),this.row>=this.q.height?(this.finishCycle(),this.beginCycle(n)):this.uniforms.uCloudMix.value=this.row/this.q.height,this.frame++%2==0){let t=this.shadowMat.uniforms;t.uCloudOff.value.copy(this.off),t.uCover.value=n.cover;let r=24/512,i=Math.round(this.camKm.x/r)*r,a=Math.round(this.camKm.z/r)*r;t.uXfKm.value.set(i,a,1/24,0),w0(e,this.shadowMat,this.shadowRt),X.uCloudShadowXf.value.set(i*1e3-X.uOrigin.value.x,a*1e3-X.uOrigin.value.y,1/24e3,n.shadowStrength)}}},x6=`
${g6}
uniform sampler2D tSkyLut, tCloudA, tCloudB;
uniform float uCloudMix;
vec4 cloudsAt(vec2 uv, float lod) { return mix(textureLod(tCloudA, uv, lod), textureLod(tCloudB, uv, lod), uCloudMix); }
vec3 skyRadiance(vec3 d, float lod) {
  vec2 uv = domeUv(d);
  vec4 c = cloudsAt(uv, lod);
  return textureLod(tSkyLut, uv, 0.0).rgb * c.a + c.rgb;
}
`,S6=17*c0,C6=9*c0,w6=-4*c0,T6=14,E6=.11,eb=class extends nm{px;constructor(e,t){super(e),this.px=t}_setSize(){this._cubeSize=this.px}},tb=class e{r;scene;atmo=new _6;clouds;light=new u6(0xffffff,1);dome;sunDir=new V(0,1,0);moonDir=new V(0,-1,0);night=0;sunSin=1;exposure=1;glare=0;sample;domeMat;envScene=new Ti;envMat;envCube;envCam;pmrem;envOut=null;frame=0;sunT=new W;moonT=new W;needFull=!0;lastHours=-1;view=new V;constructor(e,t,n,r){this.r=e,this.scene=t,this.clouds=new b6(this.atmo,n),this.clouds.init(e),this.sample={tSkyLut:{value:this.atmo.skyLut.texture},...this.clouds.uniforms},this.domeMat=y0(`
      varying vec3 vDir;
      uniform vec3 uSunD, uMoonD, uSunDisc, uMoonTint;
      uniform mat3 uStarRot; uniform float uNight, uTime, uMirror;
      ${ev} ${x6}
      float vnoise(vec3 p) {
        vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(hash13(i), hash13(i + vec3(1,0,0)), f.x), mix(hash13(i + vec3(0,1,0)), hash13(i + vec3(1,1,0)), f.x), f.y),
                   mix(mix(hash13(i + vec3(0,0,1)), hash13(i + vec3(1,0,1)), f.x), mix(hash13(i + vec3(0,1,1)), hash13(i + vec3(1,1,1)), f.x), f.y), f.z);
      }
      float fbm3(vec3 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + 11.7; a *= 0.5; } return s; }
      // One jittered star per cell of a cube-mapped grid.
      vec3 starLayer(vec3 d, float grid, float thresh, float px) {
        vec3 a = abs(d); vec2 uv; float face;
        if (a.x > a.y && a.x > a.z) { uv = d.yz / a.x; face = d.x > 0.0 ? 1.0 : 2.0; }
        else if (a.y > a.z) { uv = d.xz / a.y; face = d.y > 0.0 ? 3.0 : 4.0; }
        else { uv = d.xy / a.z; face = d.z > 0.0 ? 5.0 : 6.0; }
        vec2 g = uv * grid; vec2 id = floor(g);
        vec3 h = hash33(vec3(id, face * 17.0 + grid));
        if (h.z < thresh) return vec3(0.0);
        vec2 q = g - id - (0.2 + 0.6 * h.xy);
        float m = (h.z - thresh) / (1.0 - thresh);
        float mag = 0.05 + pow(m, 9.0) * 1.7;
        float rad = max(px * grid * 0.62, 0.012 + 0.02 * m * m);
        float tw = 0.82 + 0.18 * sin(uTime * (2.0 + h.x * 5.0) + h.y * 40.0) * (1.0 - clamp(d.y, 0.0, 1.0) * 0.5);
        float i = exp(-dot(q, q) / (rad * rad)) * mag * tw;
        vec3 tint = mix(vec3(1.0, 0.78, 0.58), vec3(0.68, 0.8, 1.0), h.x);
        return i * mix(vec3(1.0), tint, 0.6);
      }
      void main() {
        vec3 d = normalize(vDir);
        float px = length(fwidth(d));
        vec3 dd = vec3(d.x, abs(d.y), d.z);
        if (uMirror > 0.5) dd = d;
        vec2 uv = domeUv(dd);
        vec4 c = cloudsAt(uv, 0.0);
        vec4 sky = textureLod(tSkyLut, uv, 0.0);
        vec3 col = sky.rgb;
        float up = smoothstep(-0.002, 0.004, d.y);
        float ext = exp(-0.22 / max(d.y + 0.03, 0.03));
        if (uNight > 0.01 && d.y > -0.01) {
          vec3 s = uStarRot * d;
          vec3 st = starLayer(s, 46.0, 0.86, px) * 1.5 + starLayer(s, 110.0, 0.80, px) * 0.6 + starLayer(s, 230.0, 0.72, px) * 0.24;
          vec3 gp = normalize(vec3(0.45, 0.32, -0.83));
          float lat = dot(s, gp);
          float band = exp(-lat * lat * 13.0);
          if (band > 0.01) {
            float n = fbm3(s * 4.2), n2 = fbm3(s * 11.0 + 4.0);
            float dust = smoothstep(0.42, 0.72, fbm3(s * 6.5 + 9.0)) * exp(-lat * lat * 60.0);
            float core = exp(-pow(distance(s, normalize(cross(gp, vec3(0.2, 1.0, 0.1)))), 2.0) * 1.6);
            vec3 mw = mix(vec3(0.42, 0.52, 0.8), vec3(1.0, 0.8, 0.58), core * 0.75) * (0.35 + 1.1 * core);
            col += mw * band * pow(n * 1.55, 2.6) * (0.55 + 0.9 * n2) * (1.0 - dust * 0.85) * 0.15 * uNight * ext;
          }
          col += st * (0.17 + 0.16 * band) * uNight * ext;
        }
        // Moon: a shaded sphere with procedural maria and craters.
        float mc = dot(d, uMoonD);
        const float MR = 0.0125;
        if (mc > 0.999 ) {
          vec3 mx = normalize(cross(vec3(0.0, 1.0, 0.0), uMoonD)), my = cross(uMoonD, mx);
          vec2 q = vec2(dot(d, mx), dot(d, my)) / MR;
          float r2 = dot(q, q);
          float aa = px / MR;
          float disc = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, sqrt(r2));
          if (disc > 0.0) {
            vec3 n = vec3(q, sqrt(max(1.0 - r2, 0.0)));
            vec3 wn = normalize(mx * n.x + my * n.y - uMoonD * n.z);
            float maria = smoothstep(0.42, 0.62, fbm3(n * 2.1 + 3.0));
            float cr = fbm3(n * 9.0 + 7.0);
            float lit = smoothstep(-0.03, 0.35, dot(wn, uSunD));
            vec3 mcol = uMoonTint * mix(0.92, 0.42, maria) * (0.72 + 0.55 * cr) * (lit + 0.012);
            col = mix(col, col + mcol, disc * up);
          }
        }
        float halo = exp(-(1.0 - mc) * 900.0) * 0.05 + exp(-(1.0 - mc) * 90.0) * 0.008;
        col += uMoonTint * halo * up;
        // Sun disc with limb darkening.
        float sc = dot(d, uSunD);
        float ang = acos(clamp(sc, -1.0, 1.0));
        const float SR = 0.0060;
        float sd = 1.0 - smoothstep(SR - px, SR + px, ang);
        float limb = sqrt(max(1.0 - ang * ang / (SR * SR), 0.0));
        col += uSunDisc * sd * (0.35 + 0.65 * limb) * up;
        col = col * c.a + c.rgb;
        // Thin cloud in front of the sun glows.
        col += uSunDisc * 0.0016 * exp(-ang * 26.0) * c.a * up;
        gl_FragColor = vec4(min(col, vec3(900.0)), 1.0);
      }`,{...this.sample,uSunD:{value:this.sunDir},uMoonD:{value:this.moonDir},uSunDisc:{value:new W},uMoonTint:{value:new W},uStarRot:{value:new H},uNight:{value:0},uTime:X.uTime,uMirror:{value:0},uInvVP:{value:new mr},uCamW:{value:new V}},{vertexShader:`
        varying vec3 vDir;
        void main() {
          // Unproject a view ray per corner; the direction is linear across the triangle.
          vec4 v = vec4(position.xy, 0.5, 1.0);
          vec3 vd = vec3((v.x + projectionMatrix[2][0]) / projectionMatrix[0][0], (v.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
          vDir = (vec4(vd, 0.0) * viewMatrix).xyz;
          #ifdef USE_REVERSED_DEPTH_BUFFER
            gl_Position = vec4(position.xy, 0.0, 1.0);
          #else
            gl_Position = vec4(position.xy, 1.0, 1.0);
          #endif
        }`,depthTest:!0});let i=new Co;i.setAttribute(`position`,new ao(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.dome=new rc(i,this.domeMat),this.dome.frustumCulled=!1,this.dome.renderOrder=50,this.dome.castShadow=!1,this.envMat=new vu({side:1,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{...this.sample,uWater:{value:new W}},vertexShader:`varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        varying vec3 vD; uniform vec3 uWater; ${x6}
        void main() {
          vec3 d = normalize(vD);
          vec3 up = skyRadiance(vec3(d.x, abs(d.y), d.z), 2.5);
          float f = 0.02 + 0.98 * pow(1.0 - clamp(abs(d.y) * 0.85 + 0.12, 0.0, 1.0), 5.0);
          vec3 sea = mix(uWater, up, f);
          gl_FragColor = vec4(mix(sea, up, smoothstep(-0.02, 0.02, d.y)), 1.0);
        }`}),this.envScene.add(new rc(new ol(2,2,2),this.envMat)),this.envCube=new tp(128,{type:g,generateMipmaps:!1}),this.envCam=new df(.1,10,this.envCube),this.pmrem=new eb(e,128),this.light.castShadow=!0,this.light.shadow.mapSize.set(r,r),this.light.shadow.camera.near=.5,this.light.shadow.camera.far=130,this.light.shadow.bias=-3e-4,this.light.shadow.normalBias=.085,this.light.shadow.radius=1.6,t.add(this.light,this.dome)}static direction(e,t,n){let r=Math.cos(t),i=Math.sin(t),a=Math.cos(e),o=Math.sin(e),s=Math.cos(S6),c=Math.sin(S6);return n.set(-r*o,i*c+r*s*a,-(i*s-r*a*c)).normalize()}update(t,n,r){let i=(n.hours-12)*15*c0;e.direction(i,C6,this.sunDir),e.direction(i-148*c0,w6,this.moonDir);let a=this.sunSin=this.sunDir.y;this.night=1-J(-.22,-.05,a);let o=this.atmo.uniforms;o.uHaze.value=n.haze,o.uSunDirT.value.copy(this.sunDir),o.uMoonDirT.value.copy(this.moonDir),o.uSunE.value=T6;let s=J(-.03,-.16,a)*J(-.02,.12,this.moonDir.y);o.uMoonE.value=E6*s,this.atmo.update(this.r),this.atmo.transmittance(a,n.haze,this.sunT),this.atmo.transmittance(this.moonDir.y,n.haze,this.moonT);let c=J(-.012,.01,a),l=E6*s,u=T6*c*Math.max(this.sunT.r,this.sunT.g,this.sunT.b)>=l*.8,d=X.uSunColor.value;u?d.copy(this.sunT).multiplyScalar(T6*c):(d.copy(this.moonT).multiplyScalar(l),d.r*=.75,d.g*=.87);let f=u?this.sunDir:this.moonDir;X.uSunDir.value.copy(f),this.light.position.copy(f),this.light.position.y<.035&&this.light.position.setY(.035).normalize(),this.light.updateMatrixWorld();let p=Math.max(d.r,d.g,d.b,1e-5);this.light.color.setRGB(d.r/p,d.g/p,d.b/p),this.light.intensity=p;let m=this.domeMat.uniforms;m.uSunDisc.value.copy(this.sunT).multiplyScalar(1500*J(-.03,0,a)),m.uMoonTint.value.setRGB(1,.97,.9).multiply(this.moonT).multiplyScalar(.55*(1-.62*this.night)),m.uNight.value=1-J(-.2,-.08,a);let h=new mr().makeRotationAxis(new V(0,Math.sin(S6),-Math.cos(S6)),i);m.uStarRot.value.setFromMatrix4(h);let g=Math.abs(n.hoursPerSecond)*15,_={sunDir:this.sunDir,moonDir:this.moonDir,sunE:T6,moonE:o.uMoonE.value,haze:n.haze,cover:n.cover,cirrus:.35+.5*J(0,.6,n.cover),windX:n.windX,windZ:n.windZ,urgency:K(1/(1+g*.9),.22,1),shadowStrength:.92*J(.02,.2,f.y)},v=Math.abs(n.hours-this.lastHours);(this.needFull||Math.min(v,24-v)>.75)&&(this.clouds.renderFull(this.r,_,r.position),this.needFull=!1,this.frame=0),this.lastHours=n.hours,this.clouds.update(this.r,t,_,r.position),this.frame++%6==0&&this.updateEnv(n.waterColor);let y=J(.3,.92,this.view.set(0,0,-1).transformDirection(r.matrixWorld).dot(this.sunDir));this.glare=Y(this.glare,y*J(-.12,0,a)*(1-J(.1,.3,a)),1.6,t),this.exposure=e.exposureFor(a)*(1-.52*this.glare)*(1+.4*J(.5,.66,n.cover)*J(-.05,.15,a))*(1+.9*J(-.12,-.3,a)*(1-J(-.02,.25,this.moonDir.y)))}shadowRange(e){let t=this.light.shadow;t.camera.far=e,t.normalBias=.022+e*9e-4}invalidate(){this.needFull=!0}updateEnv(e){this.envMat.uniforms.uWater.value.copy(e),this.envCam.update(this.r,this.envScene),this.envOut=this.pmrem.fromCubemap(this.envCube.texture,this.envOut),this.scene.environment=this.envOut.texture}static exposureFor(e){let t=[[-.34,6.6],[-.2,9],[-.12,9],[-.06,4.4],[0,1.4],[.08,.72],[.25,.42],[.6,.31],[1,.27]];if(e<=t[0][0])return t[0][1];for(let n=1;n<t.length;n++)if(e<=t[n][0]){let[r,i]=t[n-1],[a,o]=t[n],s=J(0,1,(e-r)/(a-r));return Math.exp(Math.log(i)+(Math.log(o)-Math.log(i))*s)}return t[t.length-1][1]}},nb=32,rb=7,ib=13,ab=1400,ob=6371e3;function sb(t){let n=T0(1024,1024,{type:l,wrapS:e,wrapT:e,minFilter:c,generateMipmaps:!0,anisotropy:8}),r=y0(`
    varying vec2 vUv;
    ${ev}
    vec2 h2(vec2 p) { return hash22(p); }
    vec2 cellD(vec2 p, float f) {
      p *= f; vec2 i = floor(p), q = fract(p); float a = 9.0, b = 9.0;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec2 o = vec2(x, y); vec2 h = h2(mod(i + o, f) + f) ; float d = length(o + h - q);
        if (d < a) { b = a; a = d; } else if (d < b) b = d;
      }
      return vec2(a, b);
    }
    float vn(vec2 p, float f) { p *= f; vec2 i = floor(p), q = fract(p); q = q * q * (3.0 - 2.0 * q);
      float a = h2(mod(i, f) + 3.0).x, b = h2(mod(i + vec2(1,0), f) + 3.0).x, c = h2(mod(i + vec2(0,1), f) + 3.0).x, d = h2(mod(i + vec2(1,1), f) + 3.0).x;
      return mix(mix(a, b, q.x), mix(c, d, q.x), q.y); }
    float fb(vec2 p, float f) { float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vn(p, f); f *= 2.0; a *= 0.5; } return s; }
    void main() {
      vec2 warp = vec2(fb(vUv, 6.0), fb(vUv + 0.37, 6.0)) - 0.48;
      vec2 p = vUv + warp * 0.075;
      vec2 c1 = cellD(p, 9.0), c2 = cellD(p + warp * 0.02, 21.0), c3 = cellD(p, 48.0), c4 = cellD(vUv, 120.0);
      float w1 = 1.0 - smoothstep(0.0, 0.34, c1.y - c1.x);
      float w2 = 1.0 - smoothstep(0.0, 0.36, c2.y - c2.x);
      float w3 = 1.0 - smoothstep(0.0, 0.42, c3.y - c3.x);
      float bub = 1.0 - smoothstep(0.05, 0.5, c4.x);
      float cl = fb(vUv + 0.71, 5.0);
      float lace = max(w1 * 0.95, max(w2 * 0.72, w3 * 0.46));
      lace = lace * (0.55 + 0.75 * cl) + bub * 0.13;
      gl_FragColor = vec4(clamp(lace, 0.0, 1.0), cl, w3, 1.0);
    }`,{});return S0(r,()=>w0(t,r,n)),n}var cb=class{mesh;mat;inst;geo;frustum=new yc;box=new pa;mtx=new mr;ranges=[];count=0;cam=new V;amp=1;u;constructor(e,t,n,r,i){let a=this.geo=new sf,o=nb,s=[],c=[];for(let e=0;e<=o;e++)for(let t=0;t<=o;t++)s.push(t/o,0,e/o);for(let e=0;e<o;e++)for(let t=0;t<o;t++){let n=e*33+t,r=n+1,i=n+o+1,a=i+1;t+e&1?c.push(n,i,r,r,i,a):c.push(n,i,a,n,a,r)}a.setAttribute(`position`,new co(s,3)),a.setIndex(c),this.inst=new sc(new Float32Array(ab*4),4),this.inst.setUsage(vt),a.setAttribute(`aPatch`,this.inst),a.boundingSphere=new po(new V,1e9);for(let e=0;e<ib;e++)this.ranges.push(rb*2**e*2.9*i);this.u={...hu.clone(G.lights),...r.sky,...X,tDisp:e.disp,tDeriv:{value:e.deriv.texture},tFoamTex:{value:n},tWake:t.tex,uWakeXf:t.xf,tIsl0:{value:null},tIsl1:{value:null},tIsl2:{value:null},uIsl:{value:r.islands.map(e=>e.xf)},tRefr:{value:null},tRefrDepth:{value:null},tRefl:{value:null},uReflM:{value:new mr},uReflY:{value:0},tHull:{value:r.hullMask},uBoatInv:{value:new mr},uHullBox:{value:new U},uRes:{value:new B(1,1)},uNF:{value:new B(.1,6e4)},uMorph:{value:this.ranges.slice()},uScatter:{value:new W(.01,.08,.11)},uAmbient:{value:new W(.3,.45,.7)},uAmp:{value:1},uFoamGain:{value:1},uRough:e.roughness,uUnder:{value:0},uCamXZ:{value:new V},uInvProj:{value:new mr}},this.mat=new vu({glslVersion:yt,lights:!0,side:2,toneMapped:!1,uniforms:this.u,vertexShader:lb,fragmentShader:db}),this.mesh=new rc(a,this.mat),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.mesh.castShadow=!1,this.mesh.renderOrder=60}update(e,t){this.amp=t*1.6+.6,this.cam.setFromMatrixPosition(e.matrixWorld),this.mtx.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.mtx,e.coordinateSystem,e.reversedDepth),this.count=0;let n=rb*4096,r=Math.floor(this.cam.x/n)*n,i=Math.floor(this.cam.z/n)*n;for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++)this.visit(r+t*n,i+e*n,12,!1);this.geo.instanceCount=this.count,this.inst.clearUpdateRanges(),this.inst.addUpdateRange(0,this.count*4),this.inst.needsUpdate=!0,this.u.uCamXZ.value.copy(this.cam)}get patches(){return this.count}visit(e,t,n,r){let i=rb*2**n,a=Math.max(e-this.cam.x,0,this.cam.x-e-i),o=Math.max(t-this.cam.z,0,this.cam.z-t-i),s=Math.hypot(a,o,this.cam.y*.8);if(!r){let n=Math.min(s*s/(2*ob),400),r=s+i*1.5;if(this.box.min.set(e-this.amp,-this.amp-r*r/(2*ob),t-this.amp),this.box.max.set(e+i+this.amp,this.amp-n*0,t+i+this.amp),!this.frustum.intersectsBox(this.box))return}if(n>0&&s<this.ranges[n-1]){let r=i/2;this.visit(e,t,n-1,!1),this.visit(e+r,t,n-1,!1),this.visit(e,t+r,n-1,!1),this.visit(e+r,t+r,n-1,!1)}else this.count>=ab||this.inst.setXYZW(this.count++,e,t,i,n)}},lb=`
#include <common>
#include <shadowmap_pars_vertex>
in vec4 aPatch;
precision highp sampler2DArray;
uniform sampler2DArray tDisp;
uniform sampler2D tWake; uniform vec4 uWakeXf;
uniform vec2 uOrigin; uniform vec3 uCamXZ; uniform float uMorph[${ib}]; uniform float uTime, uAmp;
uniform mat4 uReflM; uniform float uReflY;
${y3}

uniform sampler2D tIsl0, tIsl1, tIsl2; uniform vec4 uIsl[3];
float islH(sampler2D t, vec4 f, vec2 p) {
  if (f.w < 0.5) return -70.0;
  vec2 uv = (p - f.xy) * f.z + 0.5;
  vec2 e = abs(uv - 0.5);
  if (max(e.x, e.y) > 0.498) return -70.0;
  return mix(textureLod(t, uv, 0.0).r, -70.0, smoothstep(0.44, 0.498, max(e.x, e.y)));
}
float seaFloor(vec2 p) { return max(islH(tIsl0, uIsl[0], p), max(islH(tIsl1, uIsl[1], p), islH(tIsl2, uIsl[2], p))); }

out vec3 vWorld; out vec2 vXZ; out vec4 vShoal; out float vDepth; out vec4 vRefl; out float vCrest; out float vView;
void main() {
  float s = aPatch.z; int lvl = int(aPatch.w + 0.5);
  vec2 g = position.xz;
  vec2 xz = aPatch.xy + g * s;
  float dist = length(vec3(xz.x - uCamXZ.x, uCamXZ.y * 0.8, xz.y - uCamXZ.z));
  float r1 = uMorph[lvl], r0 = lvl > 0 ? uMorph[lvl - 1] : 0.0;
  float k = clamp((dist - mix(r0, r1, 0.62)) / ((r1 - r0) * 0.34), 0.0, 1.0);
  vec2 gi = g * ${nb}.0;
  vec2 odd = fract(gi * 0.5) * 2.0;
  xz -= odd * (s / ${nb}.0) * k;
  float cellSize = s / ${nb}.0 * (1.0 + k);

  vec2 a = xz + uOrigin;
  float depth = -seaFloor(xz);
  vec4 w = shoal(depth);
  vec3 d = vec3(0.0);
  for (int c = 0; c < 4; c++) {
    float lod = log2(cellSize * 256.0 / CASC[c]) + 0.3;
    if (lod > 7.0) continue;
    d += textureLod(tDisp, vec3(a / CASC[c], float(c)), max(lod, 0.0)).xyz * w[c];
  }
  // Swash: small sets of waves run up the beach.
  float sh = smoothstep(5.0, 0.6, depth) * smoothstep(-1.2, 0.2, depth);
  float ph = depth * 1.9 + uTime * 0.85 + sin(a.x * 0.021 + a.y * 0.017) * 2.2;
  d.y += sh * min(uAmp, 1.6) * 0.17 * (pow(0.5 + 0.5 * sin(ph), 3.0) * 1.6 - 0.35);
  vec3 p = vec3(xz.x, 0.0, xz.y) + d;
  vec2 wu = (p.xz - uWakeXf.xy) * uWakeXf.z + 0.5;
  if (all(lessThan(abs(wu - 0.5), vec2(0.495)))) p.y += textureLod(tWake, wu, 0.0).r * 0.75;
  vCrest = d.y;
  vec2 q = p.xz - uCamXZ.xz;
  p.y -= dot(q, q) / ${(2*ob).toFixed(1)};
  vWorld = p; vXZ = xz; vShoal = w; vDepth = depth;
  vRefl = uReflM * vec4(p.x, mix(p.y, uReflY, 0.85), p.z, 1.0);
  vec4 worldPosition = vec4(p, 1.0);
  vec4 mvPosition = viewMatrix * worldPosition;
  vView = -mvPosition.z;
  vec3 transformedNormal = (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz;
  gl_Position = projectionMatrix * mvPosition;
  #if defined(USE_SHADOWMAP) && NUM_SUN_LIGHT_SHADOWS > 0
    vSunShadowWorldPosition = vec4(p, vView);
    vSunShadowWorldNormal = vec3(0.0, 1.0, 0.0);
  #endif
}
`,ub=`
float linearDepth(float z, vec2 nf) {
  #ifdef USE_REVERSED_DEPTH_BUFFER
    return nf.x * nf.y / (nf.x + z * (nf.y - nf.x));
  #else
    return nf.x * nf.y / (nf.y - z * (nf.y - nf.x));
  #endif
}
`,db=`
#include <common>
precision highp sampler2DArray;
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
layout(location = 0) out vec4 outColor;
in vec3 vWorld; in vec2 vXZ; in vec4 vShoal; in float vDepth; in vec4 vRefl; in float vCrest; in float vView;
uniform sampler2DArray tDeriv, tDisp;
uniform sampler2D tFoamTex, tWake, tRefr, tRefrDepth, tRefl, tHull, uCloudShadowMap;
uniform vec4 uWakeXf, uCloudShadowXf, uHullBox;
uniform mat4 uBoatInv, uReflM;
uniform vec2 uOrigin, uRes, uNF, uWind; uniform vec3 uCamXZ, uSunDir, uSunColor, uWaterExt, uScatter, uAmbient;
uniform float uTime, uAmp, uFoamGain, uUnder, uRough;
${y3}
${x6}
${ub}

float cloudSh(vec3 p) {
  vec2 q = p.xz - uSunDir.xz / max(uSunDir.y, 0.12) * p.y;
  vec2 uv = (q - uCloudShadowXf.xy) * uCloudShadowXf.z + 0.5;
  vec2 e = smoothstep(vec2(0.5), vec2(0.42), abs(uv - 0.5));
  return mix(1.0, textureLod(uCloudShadowMap, uv, 0.0).r, uCloudShadowXf.w * e.x * e.y);
}
float meanFresnel(float c, float sig2) { return 0.02 + 0.98 * pow(1.0 - c, 5.0 * exp(-2.69 * sqrt(sig2))) / (1.0 + 22.7 * pow(sig2, 0.75)); }
float lam(float c, float s2) { float v = min(c / sqrt(max((1.0 - c * c) * s2 * 2.0, 1e-6)), 8.0); return max(0.0, (exp(-v * v) - v * 1.7724539 * 0.5 * (1.0 - tanh(v * 1.25))) / (2.0 * v * 1.7724539)); }

void main() {
  // Keep the sea out of the hull interior.
  vec3 bl = (uBoatInv * vec4(vWorld, 1.0)).xyz;
  vec2 hu = vec2((bl.z - uHullBox.x) * uHullBox.y, (bl.y - uHullBox.z) * uHullBox.w);
  if (hu.x > 0.0 && hu.x < 1.0 && hu.y > 0.0 && hu.y < 1.0 && abs(bl.x) < textureLod(tHull, hu, 0.0).r - 0.03) discard;

  vec3 toCam = cameraPosition - vWorld;
  float dist = length(toCam);
  vec3 V = toCam / dist;
  vec2 a = vXZ + uOrigin;
  bool back = V.y < 0.0 || uUnder > 0.5;

  // Slopes, plus the variance hidden below pixel size, summed over the cascades.
  vec2 s = vec2(0.0), var = vec2(1e-5); float foam = 0.0;
  for (int c = 0; c < 4; c++) {
    vec3 uvw = vec3(a / CASC[c], float(c));
    vec4 d = texture(tDeriv, uvw);
    float w = vShoal[c];
    s += d.xy * w;
    var += max(d.zw - d.xy * d.xy, 0.0) * w * w;
    if (c < 3) foam += texture(tDisp, uvw).w * w * (c == 0 ? 0.8 : c == 1 ? 1.0 : 0.55);
  }
  vec2 wu = (vWorld.xz - uWakeXf.xy) * uWakeXf.z + 0.5;
  vec4 wake = vec4(0.0);
  if (all(lessThan(abs(wu - 0.5), vec2(0.495)))) {
    vec2 e = abs(wu - 0.5); float fade = 1.0 - smoothstep(0.40, 0.495, max(e.x, e.y));
    wake = texture(tWake, wu) * fade;
    float o = uWakeXf.z * uWakeXf.w;
    float hx = textureLod(tWake, wu + vec2(o, 0.0), 0.0).r - textureLod(tWake, wu - vec2(o, 0.0), 0.0).r;
    float hz = textureLod(tWake, wu + vec2(0.0, o), 0.0).r - textureLod(tWake, wu - vec2(0.0, o), 0.0).r;
    vec2 ws = vec2(hx, hz) / (2.0 * uWakeXf.w) * fade;
    s += ws * 0.9;
    // Churned water behind the hull is smoothed of fine ripples but broken by turbulence.
    foam += wake.b;
  }
  vec3 N = normalize(vec3(-s.x, 1.0, -s.y));
  // Capillary ripples finer than the smallest simulated wave roughen a wind-blown sea.
  var += uRough * (1.0 - 0.6 * clamp(wake.a, 0.0, 1.0));
  float sig2 = max(var.x + var.y, 1e-5);
  vec2 sv = max(var, vec2(6e-6));

  float sh = cloudSh(vWorld);
  float boatSh = 1.0;
  #if defined(USE_SHADOWMAP) && NUM_SUN_LIGHT_SHADOWS > 0
    if (vView < 130.0) boatSh = getSunShadow(sunShadowMap[0], sunLightShadows[0], 0);
  #endif
  vec3 sun = uSunColor * sh * boatSh;
  vec3 L = normalize(vec3(uSunDir.x, max(uSunDir.y, 0.012), uSunDir.z));
  vec2 suv = gl_FragCoord.xy / uRes;

  if (back) {
    // Seen from below: Snell's window above, mirror of the deep around it.
    vec3 Nd = -N;
    vec3 I = -V;
    vec3 T = refract(I, Nd, 1.333);
    float cosi = clamp(dot(V, Nd), 0.0, 1.0);
    vec3 deep = uScatter * (uSunColor * max(uSunDir.y, 0.0) * sh * 0.9 + uAmbient * 2.6);
    vec3 col = deep * 0.85;
    if (dot(T, T) > 0.0) {
      float f = 0.02 + 0.98 * pow(1.0 - clamp(dot(T, N), 0.0, 1.0), 5.0);
      vec3 sky = skyRadiance(normalize(vec3(T.x, max(T.y, 0.01), T.z)), 1.0);
      sky += uSunColor * sh * pow(max(dot(T, uSunDir), 0.0), 900.0) * 60.0;
      vec4 above = texture(tRefl, suv + N.xz * 0.05);
      col = mix(mix(sky, above.rgb, above.a * 0.0), col, f);
    }
    col += uSunColor * sh * uScatter * 1.4 * pow(max(dot(-V, uSunDir), 0.0), 3.0);
    float fm = smoothstep(0.35, 1.0, foam);
    col = mix(col, (uSunColor * 0.10 + uAmbient * 0.35) * vec3(0.8, 0.95, 1.0), fm * 0.55);
    outColor = vec4(min(col, vec3(120.0)), 1.0);
    return;
  }

  float cosV = clamp(dot(N, V), 0.02, 1.0);
  float F = clamp(meanFresnel(cosV, sig2), 0.0, 1.0);

  // --- Light coming up through the surface -------------------------------------
  float zw = vView;
  vec3 nv = (viewMatrix * vec4(N, 0.0)).xyz;
  vec2 bend =(nv.xy - (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xy) * 0.22 * clamp(1.6 / (1.0 + dist * 0.18), 0.02, 1.0);
  float zs0 = linearDepth(textureLod(tRefrDepth, suv, 0.0).r, uNF);
  // The bend eases off towards the edge of the screen, beyond which nothing was drawn.
  vec2 edge = smoothstep(vec2(0.0), vec2(0.12), min(suv, 1.0 - suv));
  vec2 ruv = clamp(suv + bend * edge.x * edge.y * clamp((zs0 - zw) * 0.6, 0.0, 1.0), 0.001, 0.999);
  float zs = linearDepth(textureLod(tRefrDepth, ruv, 0.0).r, uNF);
  if (zs < zw) { zs = zs0; ruv = suv; }
  float path = max(zs - zw, 0.0) * dist / max(zw, 0.01);
  bool hasFloor = zs < uNF.y * 0.5;
  // Refraction steepens the ray, so grazing views do not travel unrealistically far.
  float steep = max(V.y, 0.05), rcos = sqrt(1.0 - (1.0 - steep * steep) / 1.777);
  path *= mix(1.0, steep / rcos, 0.55);
  if (!hasFloor) path = 400.0;
  vec3 trans = exp(-uWaterExt * path);
  float aer = clamp(wake.a, 0.0, 1.0);
  float shallowMilk = smoothstep(2.6, 0.2, vDepth) * smoothstep(-0.5, 0.3, vDepth);
  vec3 scat = mix(uScatter, uScatter * 1.6 + vec3(0.05, 0.10, 0.10), aer * 0.55 + shallowMilk * 0.10);
  float sunIn = max(L.y, 0.0) * (1.0 - 0.02 - 0.5 * pow(1.0 - max(L.y, 0.0), 5.0));
  // Light wanders sideways under water, so shadows on the open sea are faint.
  vec3 E = uSunColor * sh * mix(0.62, 1.0, boatSh) * sunIn * 0.9 + uAmbient * 2.6;
  vec3 body = scat * E;
  // Sunlight glowing through thin wave crests.
  float back1 = pow(max(dot(L, -normalize(vec3(V.x, V.y * 0.35, V.z))), 0.0), 3.0);
  float crest = clamp(vCrest / max(uAmp, 0.35) + 0.25, 0.0, 1.6);
  float slopeF = pow(clamp(0.5 - 0.5 * dot(L, N), 0.0, 1.0), 2.0) * 2.2;
  float sss = back1 * crest * crest * slopeF * 1.6 + 0.10 * crest * pow(clamp(dot(V, N), 0.0, 1.0), 2.0);
  vec3 sssTint = normalize(uScatter + vec3(0.0, 0.03, 0.015)) * vec3(0.55, 1.0, 0.92);
  body += sun * sssTint * sss * 0.085 * min(uAmp, 2.0) * 0.8;
  vec3 refr = texture(tRefr, ruv).rgb;
  vec3 under = hasFloor ? refr * trans + body * (1.0 - trans) : body;

  // --- Reflection ---------------------------------------------------------------
  vec3 Rn = normalize(mix(vec3(0.0, 1.0, 0.0), N, 1.0));
  vec3 R = reflect(-V, Rn);
  // Rough water mirrors a higher patch of sky than its mean plane suggests.
  R.y = abs(R.y) + sqrt(sig2) * 0.28 * (1.0 - cosV);
  R = normalize(R);
  float lod = clamp(log2(1.0 + sqrt(sig2) * 46.0), 0.0, 6.0);
  // Even small ripples blur a cloud's edge over several degrees; only a true calm mirrors it sharply.
  float ripple = smoothstep(0.01, 0.35, uAmp);
  vec3 refl = skyRadiance(R, min(lod + 5.4 * ripple, 6.4));
  // Follow the ray that really leaves this wavelet for a typical distance and look up where it ends.
  vec3 Rw = reflect(-V, N);
  vec4 rp = vRefl + uReflM * vec4(vec3(Rw.x, abs(Rw.y), Rw.z) * (4.0 + dist * 0.35), 0.0);
  vec2 pr = rp.xy / max(rp.w, 1e-3);
  if (pr.x > 0.0 && pr.x < 1.0 && pr.y > 0.0 && pr.y < 1.0) {
    // Wavelets too small to see draw a mirror image out vertically.
    float ml = clamp(lod - 1.2 + 1.8 * ripple, 0.0, 4.5);
    vec2 st = vec2(0.0, max(min(1.1 * sqrt(sig2), 0.05), 0.045 * sqrt(ripple) * smoothstep(20.0, 140.0, dist)));
    vec4 m = textureLod(tRefl, pr, ml) * 0.4 + (textureLod(tRefl, pr + st, ml) + textureLod(tRefl, pr - st, ml)) * 0.2
      + (textureLod(tRefl, pr + st * 0.5, ml) + textureLod(tRefl, pr - st * 0.5, ml)) * 0.1;
    vec2 rim = smoothstep(vec2(0.0), vec2(0.04), min(pr, 1.0 - pr));
    m *= rim.x * rim.y;
    refl = refl * (1.0 - m.a) + m.rgb;
  }

  // --- Sun glitter: anisotropic slope-space microfacets (Bruneton et al. 2010) ---
  vec3 H = normalize(L + V);
  vec2 hs = -H.xz / max(H.y, 1e-3) - s;
  float sx = sv.x + 0.00004, sz = sv.y + 0.00004;
  float p = exp(-0.5 * min(hs.x * hs.x / sx + hs.y * hs.y / sz, 60.0)) / (6.2831853 * sqrt(sx * sz));
  float FH = 0.02 + 0.98 * pow(1.0 - clamp(dot(V, H), 0.0, 1.0), 5.0);
  float shd = 1.0 / (1.0 + lam(max(L.y, 0.01), sx) + lam(max(cosV, 0.01), sx));
  float spec = p * FH * shd / (4.0 * max(cosV, 0.05) * pow(max(H.y, 0.05), 4.0));
  vec3 glint = sun * min(spec, 160.0) * smoothstep(-0.02, 0.02, uSunDir.y);

  vec3 col = under * (1.0 - F) + refl * F + glint;

  // --- Foam ----------------------------------------------------------------------
  float shore = 0.0;
  // Vertical water depth under this pixel.
  float dv = hasFloor ? min(max(zs - zw, 0.0) * dist / max(zw, 0.01) * max(V.y, 0.02), 6.0) : 6.0;
  if (vDepth < 7.0) {
    float n = texture(tFoamTex, a * 0.011).g;
    float ph = vDepth * 1.9 + uTime * 0.85 + sin(a.x * 0.021 + a.y * 0.017) * 2.2 + n * 2.6;
    float band = pow(0.5 + 0.5 * sin(ph - 0.5), 5.0);
    float zone = smoothstep(1.9, 0.2, vDepth) * (0.55 + 0.75 * n);
    float g = 0.18 + min(uAmp, 1.5) * 0.62;
    shore = band * zone * g + smoothstep(0.30, 0.02, vDepth) * 0.42;
    shore += smoothstep(0.08, 0.0, dv) * 0.30;
  }
  foam = foam * uFoamGain + shore;
  vec2 fuv = a + s * 0.25;
  float lace = texture(tFoamTex, fuv * 0.19).r * 0.62 + texture(tFoamTex, fuv.yx * 0.053 + 0.3).r * 0.5;
  lace = mix(lace, texture(tFoamTex, fuv * 0.71).r, 0.22 * smoothstep(40.0, 4.0, dist));
  float fa = smoothstep(1.02 - foam * 0.92, 1.36 - foam * 0.62, lace + foam * 0.24);
  // Distant whitecaps shrink below a pixel; keep their average brightness.
  fa = mix(fa, clamp(foam * 0.55, 0.0, 1.0), smoothstep(60.0, 420.0, dist));
  fa = clamp(fa, 0.0, 1.0) * smoothstep(0.0, 0.16, foam);
  float ndl = clamp(dot(normalize(vec3(-s.x * 0.6, 1.0, -s.y * 0.6)), L), 0.0, 1.0);
  vec3 foamCol = 0.88 * RECIPROCAL_PI * (sun * (ndl * 0.85 + 0.15) + uAmbient * PI) * (0.72 + 0.36 * lace);
  col = mix(col, foamCol, fa * 0.93);

  // Water thins to nothing on the beach.
  if (hasFloor && vDepth < 5.0) col = mix(texture(tRefr, suv).rgb, col, smoothstep(0.0, 0.11, dv));
  outColor = vec4(min(max(col, 0.0), vec3(220.0)), 1.0);
}
`;function fb(e,t,n,r){let i=Math.max(e.r,e.g,e.b,1e-4),a=e.r/i,o=e.g/i,s=e.b/i,c=Math.exp(_n.lerp(Math.log(5.2),Math.log(.42),t)),l=e=>(.026+.19*(1-e)**1.7)*c;n.set(l(a)+.045*c,l(o),l(s));let u=.036*_n.lerp(1.9,.82,t);r.setRGB((a*.9+.012)*u,(o*.9+.04)*u,(s*.9+.05)*u)}var pb=12,mb=class{size;extent;pp;mat;splashes=Array.from({length:pb},()=>new U(0,0,1,0));queued=0;acc=0;cx=0;cz=0;fresh=!0;xf={value:new U};tex={value:null};constructor(e,t){this.size=e,this.extent=t,this.pp=new E0(()=>T0(e,e,{minFilter:o,magFilter:o})),this.mat=y0(`
      precision highp float; precision highp int;
      layout(location = 0) out vec4 o0;
      uniform highp sampler2D tPrev; uniform ivec2 uShift; uniform vec2 uCentre; uniform float uDx, uC2, uDt, uTime;
      uniform vec4 uBoat;    // x, z, heading, speed
      uniform vec4 uHull;    // half length, half beam, turn, strength
      uniform vec4 uSpl[${pb}];
      ${ev}
      float hash(vec2 p) { return hash12(p); }
      float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1,0)), f.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y); }
      vec4 at(ivec2 p) { ivec2 s = textureSize(tPrev, 0); if (any(lessThan(p, ivec2(0))) || any(greaterThanEqual(p, s))) return vec4(0.0); return texelFetch(tPrev, p, 0); }
      void main() {
        ivec2 sz = textureSize(tPrev, 0);
        ivec2 p = ivec2(gl_FragCoord.xy); ivec2 q = p + uShift;
        vec4 c = at(q), l = at(q - ivec2(1,0)), r = at(q + ivec2(1,0)), d = at(q - ivec2(0,1)), u = at(q + ivec2(0,1));
        float lap = l.r + r.r + d.r + u.r - 4.0 * c.r;
        float h = c.r + (c.r - c.g) * (1.0 - 0.55 * uDt) + uC2 * lap;
        h *= 1.0 - 0.32 * uDt;
        vec2 e = abs(vec2(p) / vec2(sz) - 0.5);
        h *= 1.0 - smoothstep(0.44, 0.5, max(e.x, e.y));
        vec4 n4 = (l + r + d + u) * 0.25;
        float foam = mix(c.b, n4.b, 0.05), aer = mix(c.a, n4.a, 0.09);
        foam *= exp(-uDt * mix(0.075, 0.30, exp(-foam * 2.2)));
        aer *= exp(-uDt * 0.115);

        vec2 w = uCentre + (vec2(p) + 0.5 - vec2(sz) * 0.5) * uDx;
        // Boat-local frame: x to starboard, y forward.
        vec2 rel = w - uBoat.xy; float ch = cos(uBoat.z), sh = sin(uBoat.z);
        vec2 b = vec2(rel.x * ch + rel.y * sh, rel.x * sh - rel.y * ch);
        float spd = uBoat.w, a = clamp(spd / 7.0, 0.0, 1.4) * uHull.w;
        float t = b.y / uHull.x;                       // -1 stern .. +1 bow
        float hb = uHull.y * (t > -0.15 ? sqrt(max(1.0 - pow((t + 0.15) / 1.15, 2.0), 0.0)) : 1.0 - 0.18 * pow((-0.15 - t) / 0.85, 2.0));
        hb = abs(t) < 1.0 ? hb : 0.0;
        float side = abs(b.x) - hb;                    // distance outside the waterline
        if (a > 0.001) {
          float bow = exp(-pow((t - 0.80) * uHull.x / 1.5, 2.0)) * exp(-pow(side / 0.55, 2.0));
          float quarter = exp(-pow((t + 0.93) * uHull.x / 1.3, 2.0)) * exp(-pow((abs(b.x) - uHull.y * 0.72) / 0.6, 2.0));
          float mid = exp(-pow((t - 0.05) * uHull.x / 3.0, 2.0)) * exp(-pow(side / 0.8, 2.0));
          h += uDt * a * (bow * 0.48 + quarter * 0.45 - mid * 0.25);
          float n = vn(w * 2.3 + uTime * 0.7), n2 = vn(w * 5.1 - uTime);
          float edge = exp(-pow(max(side, 0.0) / 0.20, 2.0)) * step(-0.5, side) * step(abs(t), 0.99);
          float bowF = edge * smoothstep(0.1, 0.9, t) * smoothstep(0.12, 0.6, a);
          float sideF = edge * smoothstep(0.95, 0.2, t) * 0.32 * smoothstep(0.25, 0.8, a);
          float sternD = (-1.0 - t) * uHull.x;
          float stern = smoothstep(-0.6, 0.1, sternD) * smoothstep(2.4, 0.4, sternD) * exp(-pow(b.x / (uHull.y * (0.62 + abs(uHull.z) * 0.6)), 4.0));
          foam += uDt * (bowF * 4.2 * n + sideF * 2.4 * n2 + stern * a * 4.2 * smoothstep(0.30, 0.80, n * 0.6 + n2 * 0.5));
          aer += uDt * stern * a * 4.0;
        }
        for (int i = 0; i < ${pb}; i++) {
          vec4 s = uSpl[i]; if (s.w == 0.0) continue;
          float dd = distance(w, s.xy) / s.z;
          h += s.w * 0.30 * exp(-dd * dd) * (1.0 - 1.6 * dd * dd);
          foam += abs(s.w) * 0.9 * exp(-dd * dd * 0.8) * smoothstep(0.2, 0.8, vn(w * 3.0 + s.xy));
          aer += abs(s.w) * 0.35 * exp(-dd * dd * 0.7);
        }
        o0 = vec4(clamp(h, -1.2, 1.2), c.r, clamp(foam, 0.0, 1.5), clamp(aer, 0.0, 1.0));
      }`,{tPrev:{value:null},uShift:{value:new B},uCentre:{value:new B},uDx:{value:1},uC2:{value:.1},uDt:{value:0},uTime:{value:0},uBoat:{value:new U},uHull:{value:new U},uSpl:{value:this.splashes}},{glslVersion:yt})}splash(e,t,n,r){this.queued<pb&&this.splashes[this.queued++].set(e,t,n,r)}shift(e,t){this.cx-=e,this.cz-=t;for(let n=0;n<this.queued;n++)this.splashes[n].x-=e,this.splashes[n].y-=t}update(e,t,n,r,i,a){let o=1/60;this.acc=Math.min(this.acc+t,o*3);let s=this.extent/this.size,c=this.mat.uniforms;for(this.fresh&&=(this.cx=i,this.cz=a,!1);this.acc>=o;){this.acc-=o;let t=Math.round((i-this.cx)/s),l=Math.round((a-this.cz)/s);this.cx+=t*s,this.cz+=l*s,c.uShift.value.set(t,l),c.uCentre.value.set(this.cx,this.cz),c.uDx.value=s;let u=Math.min(Math.max(r.speed*.36,1.3),3.6);c.uC2.value=Math.min((u*o/s)**2,.45),c.uDt.value=o,c.uTime.value=n,c.uBoat.value.set(r.x,r.z,r.heading,r.speed),c.uHull.value.set(r.length*.5,r.beam*.5,r.turn,r.strength),c.tPrev.value=this.pp.read,w0(e,this.mat,this.pp.write),this.pp.swap();for(let e=0;e<this.queued;e++)this.splashes[e].w=0;this.queued=0}this.tex.value=this.pp.read,this.xf.value.set(this.cx,this.cz,1/this.extent,s)}},hb=6,gb=`
vec3 waterBody(vec3 dir, float depth0) {
  // A low sun hardly enters the sea, but the light that does lingers in it.
  vec3 E = uSunColor * max(uSunDir.y, 0.05) * 0.9 + uAmbient * 2.6;
  float ph = 0.55 + 0.75 * pow(max(dot(dir, uSunDir), 0.0), 4.0) + 0.42 * dir.y;
  return uScatter * E * exp(-uWaterExt * depth0 * 0.8) * max(ph, 0.12);
}
`,_b=class{main;comp;ldr;shaft;shaft2;bloom=[];u;backdrop;compMat;downMat;upMat;shaftMat;finalMat;fxaaMat;width=1;height=1;constructor(e){this.u={...e,uSunDir:X.uSunDir,uSunColor:X.uSunColor,uTime:X.uTime,uOrigin:X.uOrigin,uWaterExt:X.uWaterExt,uCausticsMap:X.uCausticsMap,uTorch:X.uTorch,uCloudShadowMap:X.uCloudShadowMap,uCloudShadowXf:X.uCloudShadowXf,tColor:{value:null},tDepth:{value:null},uNF:{value:new B},uInvVP:{value:new mr},uCam:{value:new V},uCamFwd:{value:new V},uVis:{value:4e4},uFog:{value:0},uFogH:{value:90},uScatter:{value:new W},uAmbient:{value:new W},uWaterPlane:{value:new U(0,0,0,0)},uShafts:{value:1}},this.compMat=y0(`
      varying vec2 vUv;
      uniform sampler2D tColor, tDepth, uCausticsMap; uniform vec2 uNF, uOrigin; uniform mat4 uInvVP;
      uniform vec3 uCam, uCamFwd, uSunDir, uSunColor, uWaterExt, uScatter, uAmbient; uniform vec4 uWaterPlane;
      uniform float uVis, uFog, uFogH, uTime, uTorch;
      ${ev} ${x6} ${ub} ${gb}
      void main() {
        vec3 col = texture2D(tColor, vUv).rgb;
        float dz = texture2D(tDepth, vUv).r;
        #ifdef USE_REVERSED_DEPTH_BUFFER
          vec4 fp = uInvVP * vec4(vUv * 2.0 - 1.0, 0.5, 1.0); bool sky = dz <= 0.0;
        #else
          vec4 fp = uInvVP * vec4(vUv * 2.0 - 1.0, 0.0, 1.0); bool sky = dz >= 1.0;
        #endif
        vec3 dir = normalize(fp.xyz / fp.w - uCam);
        float ez = linearDepth(dz, uNF);
        float dist = sky ? 1.0e6 : ez / max(dot(dir, uCamFwd), 1e-3);

        // Which side of the surface is this pixel's lens element on?
        vec3 lens = uCam + dir * 0.16;
        float wl = uWaterPlane.x + dot(lens.xz - uCam.xz, uWaterPlane.yz);
        float under = lens.y - wl;
        float uw = uWaterPlane.w * (1.0 - smoothstep(-0.002, 0.002, under));

        vec3 air = col;
        if (uw < 1.0) {
          vec3 hd = normalize(vec3(dir.x, max(dir.y, 0.0) * 0.6 + 0.035, dir.z));
          vec3 hor = skyRadiance(hd, 5.0);
          float c = dot(dir, uSunDir);
          float ext = 3.0 / uVis;
          vec3 bs = vec3(0.62, 0.86, 1.35);
          if (!sky) {
            // Air thins with altitude, so looking down from height stays clear.
            float od = ext * dist;
            vec3 T = exp(-od * bs);
            air = air * T + hor * (1.0 - T);
          }
          if (uFog > 0.0005) {
            float k = max(abs(dir.y), 1e-4) * sign(dir.y + 1e-6) / uFogH;
            float od = uFog * 0.028 * exp(-max(uCam.y, 0.0) / uFogH) * (1.0 - exp(-min(dist, 6.0e4) * k)) / k;
            float T = exp(-max(od, 0.0));
            vec3 fc = mix(hor, uAmbient * 0.95, 0.55) + uSunColor * (0.010 + 0.12 * pow(max(c, 0.0), 14.0) + 0.05 * pow(max(c, 0.0), 3.0)) * smoothstep(-0.05, 0.1, uSunDir.y);
            air = air * T + fc * (1.0 - T);
          }
        }
        if (uw > 0.0) {
          float d = min(dist, 400.0);
          // A diver's eyes adapt to the missing red; suspended matter closes the view after some sixty metres.
          vec3 T = exp(-(uWaterExt * vec3(0.55, 0.85, 1.0) + 0.030) * d);
          float depth0 = max(wl - uCam.y, 0.0);
          float mu = dot(dir, uSunDir);
          vec3 kd = uWaterExt * (0.75 - dir.y * 0.45);
          vec3 body = waterBody(dir, depth0);
          vec3 inS = body * (1.0 - exp(-(uWaterExt + max(kd, 0.0) * 0.4 + 0.030) * d));
          // Light shafts: march the caustic pattern along the view ray.
          float s = 0.0, sw = 0.0; float jit = hash12(gl_FragCoord.xy + fract(uTime) * 61.0);
          vec3 L = normalize(vec3(uSunDir.x, max(uSunDir.y, 0.35), uSunDir.z));
          for (int i = 0; i < 10; i++) {
            float t = (float(i) + jit) * 1.9;
            if (t > d) break;
            vec3 p = uCam + dir * t;
            float dy = max(wl - p.y, 0.0);
            vec2 q = p.xz + uOrigin + L.xz / L.y * dy;
            float ca = textureLod(uCausticsMap, q * 0.037 + vec2(uTime * 0.012, uTime * 0.007), 1.5).r;
            float w = exp(-uWaterExt.g * (t + dy) * 1.1);
            s += ca * w; sw += 1.0;
          }
          if (sw > 0.0) inS += uSunColor * uScatter * (s / 10.0) * 7.0 * (0.35 + pow(max(mu, 0.0), 2.0) * 1.3) * smoothstep(-0.06, 0.3, uSunDir.y);
          // The dive light brightens the water it passes through.
          inS += uScatter * uTorch * 0.10 * exp(-22.0 * (1.0 - dot(dir, uCamFwd))) * (1.0 - exp(-0.35 * d));
          vec3 wcol = col * T + inS;
          air = mix(air, wcol, uw);
          // Meniscus: a thin bright-dark lens where the surface meets the camera.
          float m = exp(-pow(under / 0.0045, 2.0)) * uWaterPlane.w;
          air = mix(air, air * 0.45 + uAmbient * 0.25, m * 0.8);
        }
        gl_FragColor = vec4(min(air, vec3(260.0)), 1.0);
      }`,this.u);let t=new Co;t.setAttribute(`position`,new ao(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.backdrop=new rc(t,y0(`
      varying vec4 vFar;
      uniform vec3 uSunDir, uSunColor, uWaterExt, uScatter, uAmbient; uniform vec4 uWaterPlane;
      ${gb}
      void main() {
        vec3 dir = normalize(vFar.xyz / vFar.w - cameraPosition);
        // Leave the sky alone where the lens is above the waterline.
        if (dir.y * 0.16 + cameraPosition.y - uWaterPlane.x - dot(dir.xz * 0.16, uWaterPlane.yz) > 0.0) discard;
        gl_FragColor = vec4(waterBody(dir, max(uWaterPlane.x - cameraPosition.y, 0.0)), 1.0);
      }`,this.u,{vertexShader:`
        varying vec4 vFar;
        void main() {
          vFar = inverse(projectionMatrix * viewMatrix) * vec4(position.xy, 0.5, 1.0);
          #ifdef USE_REVERSED_DEPTH_BUFFER
            gl_Position = vec4(position.xy, 0.0, 1.0);
          #else
            gl_Position = vec4(position.xy, 1.0, 1.0);
          #endif
        }`,depthTest:!0})),this.backdrop.frustumCulled=!1,this.backdrop.renderOrder=55,this.backdrop.visible=!1,this.downMat=y0(`
      varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uFirst;
      vec3 s(vec2 o) { return texture2D(tSrc, vUv + o * uTexel).rgb; }
      float w(vec3 c) { return mix(1.0, 1.0 / (1.0 + max(c.r, max(c.g, c.b)) * 0.25), uFirst); }
      void main() {
        vec3 a = s(vec2(-2, 2)), b = s(vec2(0, 2)), c = s(vec2(2, 2)), d = s(vec2(-2, 0)), e = s(vec2(0)), f = s(vec2(2, 0));
        vec3 g = s(vec2(-2, -2)), h = s(vec2(0, -2)), i = s(vec2(2, -2)), j = s(vec2(-1, 1)), k = s(vec2(1, 1)), l = s(vec2(-1, -1)), m = s(vec2(1, -1));
        vec3 g0 = (j + k + l + m) * 0.25, g1 = (a + b + d + e) * 0.25, g2 = (b + c + e + f) * 0.25, g3 = (d + e + g + h) * 0.25, g4 = (e + f + h + i) * 0.25;
        float w0 = w(g0) * 0.5, w1 = w(g1) * 0.125, w2 = w(g2) * 0.125, w3 = w(g3) * 0.125, w4 = w(g4) * 0.125;
        gl_FragColor = vec4((g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / (w0 + w1 + w2 + w3 + w4), 1.0);
      }`,{tSrc:{value:null},uTexel:{value:new B},uFirst:{value:0}}),this.upMat=y0(`
      varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uMix;
      vec3 s(float x, float y) { return texture2D(tSrc, vUv + vec2(x, y) * uTexel).rgb; }
      void main() {
        vec3 c = s(0., 0.) * 4.0 + (s(-1., 0.) + s(1., 0.) + s(0., -1.) + s(0., 1.)) * 2.0 + s(-1., -1.) + s(1., -1.) + s(-1., 1.) + s(1., 1.);
        gl_FragColor = vec4(c / 16.0, uMix);
      }`,{tSrc:{value:null},uTexel:{value:new B},uMix:{value:.6}},{blending:5,blendSrc:204,blendDst:205,blendEquation:100,transparent:!0}),this.shaftMat=y0(`
      varying vec2 vUv; uniform sampler2D tSrc, tDepth; uniform vec2 uSun; uniform float uStep, uFirst, uAspect;
      ${ev}
      void main() {
        vec2 d = (uSun - vUv) * uStep; vec2 uv = vUv; float j = uFirst > 0.5 ? hash12(gl_FragCoord.xy) : 0.5; uv += d * j;
        vec3 s = vec3(0.0); float w = 1.0, ws = 0.0;
        for (int i = 0; i < 10; i++) {
          vec3 c = texture2D(tSrc, uv).rgb;
          if (uFirst > 0.5) {
            float z = texture2D(tDepth, uv).r;
            #ifdef USE_REVERSED_DEPTH_BUFFER
              float sky = step(z, 0.0);
            #else
              float sky = step(1.0, z);
            #endif
            vec2 q = (uv - uSun) * vec2(uAspect, 1.0);
            c = min(c, vec3(14.0)) * sky * exp(-dot(q, q) * 14.0);
          }
          s += c * w; ws += w; w *= 0.965; uv += d;
        }
        gl_FragColor = vec4(s / ws, 1.0);
      }`,{tSrc:{value:null},tDepth:{value:null},uSun:{value:new B},uStep:{value:.1},uFirst:{value:1},uAspect:{value:1.7}}),this.finalMat=y0(`
      varying vec2 vUv; uniform sampler2D tSrc, tBloom, tShaft; uniform float uExposure, uTime, uBloom, uShaftK, uVig, uNight, uSat; uniform vec2 uRes;
      ${ev}
      // Filmic response: soft toe, straight middle, long shoulder. Blending a per-channel
      // curve (natural highlight roll-off) with a luminance curve (stable hue) keeps sea
      // and sky blues clean instead of drifting to violet.
      vec3 curve(vec3 x) { return (x * (2.36 * x + 0.055)) / (x * (2.30 * x + 0.70) + 0.155); }
      vec3 tone(vec3 v) {
        v = max(v, 0.0);
        float l = max(dot(v, vec3(0.2126, 0.7152, 0.0722)), 1e-5);
        vec3 pc = curve(v);
        vec3 hp = v * (curve(vec3(l)).r / l);
        float over = max(hp.r, max(hp.g, hp.b));
        hp = mix(hp, vec3(1.0), clamp((over - 0.85) * 0.55, 0.0, 1.0));
        v = mix(pc, min(hp, 1.0), 0.38);
        l = dot(v, vec3(0.2126, 0.7152, 0.0722));
        v = clamp(l + (v - l) * uSat, 0.0, 1.0);
        return mix(v * 12.92, 1.055 * pow(v, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, v));
      }
      void main() {
        vec3 c = texture2D(tSrc, vUv).rgb;
        vec3 b = texture2D(tBloom, vUv).rgb;
        c = mix(c, b, uBloom);
        c += texture2D(tShaft, vUv).rgb * uShaftK;
        c *= uExposure * vec3(1.075, 1.0, 0.90); // daylight white balance
        // Scotopic vision: dim light loses colour and drifts blue.
        float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
        c = mix(c, lum * vec3(0.72, 0.92, 1.35), uNight * 0.35 * (1.0 - smoothstep(0.02, 0.5, lum)));
        vec2 q = vUv - 0.5; float v = dot(q, q);
        c *= 1.0 - v * uVig;
        c = tone(c);
        // Dither to hide banding in smooth skies.
        c += (hash12(gl_FragCoord.xy + fract(uTime) * 113.0) + hash12(gl_FragCoord.yx + fract(uTime * 1.3) * 71.0) - 1.0) * (1.4 / 255.0);
        gl_FragColor = vec4(c, dot(c, vec3(0.299, 0.587, 0.114)));
      }`,{tSrc:{value:null},tBloom:{value:null},tShaft:{value:null},uExposure:{value:1},uTime:X.uTime,uBloom:{value:.045},uShaftK:{value:0},uVig:{value:.42},uNight:{value:0},uSat:{value:.97},uRes:{value:new B}}),this.fxaaMat=y0(`
      varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uFade;
      void main() {
        // Smooth along the isophote where contrast is high, sharpen softly where it is low.
        vec4 m = texture2D(tSrc, vUv);
        vec4 n = texture2D(tSrc, vUv + vec2(0.0, uTexel.y)), s = texture2D(tSrc, vUv - vec2(0.0, uTexel.y));
        vec4 e = texture2D(tSrc, vUv + vec2(uTexel.x, 0.0)), w = texture2D(tSrc, vUv - vec2(uTexel.x, 0.0));
        vec2 grad = vec2(e.a - w.a, n.a - s.a);
        float g = length(grad);
        // Sharpening may not leave the range of its neighbours, or thin rigging breaks into dots.
        vec3 lo = min(m.rgb, min(min(n.rgb, s.rgb), min(e.rgb, w.rgb))), hi = max(m.rgb, max(max(n.rgb, s.rgb), max(e.rgb, w.rgb)));
        vec3 sharp = clamp(m.rgb + (m.rgb - (n.rgb + s.rgb + e.rgb + w.rgb) * 0.25) * 0.24, lo, hi);
        vec2 t = vec2(-grad.y, grad.x) / max(g, 1e-4) * uTexel;
        vec3 along = (m.rgb * 1.4 + texture2D(tSrc, vUv + t * 0.8).rgb + texture2D(tSrc, vUv - t * 0.8).rgb
                    + 0.6 * (texture2D(tSrc, vUv + t * 1.9).rgb + texture2D(tSrc, vUv - t * 1.9).rgb)) / 4.6;
        vec3 c = mix(sharp, along, smoothstep(0.10, 0.30, g));
        gl_FragColor = vec4(c * uFade, 1.0);
      }`,{tSrc:{value:null},uTexel:{value:new B},uFade:{value:1}})}resize(e,t,n){this.dispose(),this.width=e,this.height=t;let r=()=>{let n=new rl(e,t,h);return n.format=T,n};this.main=T0(e,t,{depthBuffer:!0,samples:n,depthTexture:r()}),this.comp=T0(e,t),this.ldr=T0(e,t,{type:l}),this.shaft=T0(e>>2,t>>2),this.shaft2=T0(e>>2,t>>2),this.bloom=[];let i=e,a=t;for(let e=0;e<hb;e++)i=Math.max(i>>1,2),a=Math.max(a>>1,2),this.bloom.push(T0(i,a))}dispose(){for(let e of[this.main,this.comp,this.ldr,this.shaft,this.shaft2,...this.bloom])e?.depthTexture?.dispose(),e?.dispose()}render(e,t,n){let r=this.u;r.tColor.value=this.main.texture,r.tDepth.value=this.main.depthTexture,r.uNF.value.set(t.near,t.far),r.uInvVP.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).invert(),r.uCam.value.setFromMatrixPosition(t.matrixWorld),r.uCamFwd.value.set(0,0,-1).transformDirection(t.matrixWorld),w0(e,this.compMat,this.comp);let i=new V().copy(X.uSunDir.value).multiplyScalar(1e4).add(r.uCam.value),a=r.uCamFwd.value.dot(X.uSunDir.value);i.project(t);let o=a>.1?Math.max(0,1-Math.max(Math.abs(i.x),Math.abs(i.y))/1.8)*n.sunVisible:0;if(this.finalMat.uniforms.uShaftK.value=o*.22,o>0){let t=this.shaftMat.uniforms;t.uSun.value.set(i.x*.5+.5,i.y*.5+.5),t.uAspect.value=this.width/this.height,t.tDepth.value=this.main.depthTexture,t.tSrc.value=this.comp.texture,t.uFirst.value=1,t.uStep.value=.085,w0(e,this.shaftMat,this.shaft),t.tSrc.value=this.shaft.texture,t.uFirst.value=0,t.uStep.value=.012,w0(e,this.shaftMat,this.shaft2)}let s=this.comp.texture,c=this.width,l=this.height;for(let t=0;t<hb;t++){let n=this.downMat.uniforms;n.tSrc.value=s,n.uTexel.value.set(1/c,1/l),n.uFirst.value=+(t===0),w0(e,this.downMat,this.bloom[t]),s=this.bloom[t].texture,c=this.bloom[t].width,l=this.bloom[t].height}for(let t=5;t>0;t--){let n=this.upMat.uniforms;n.tSrc.value=this.bloom[t].texture,n.uTexel.value.set(1/this.bloom[t].width,1/this.bloom[t].height),n.uMix.value=.62,w0(e,this.upMat,this.bloom[t-1])}let u=this.finalMat.uniforms;u.tSrc.value=this.comp.texture,u.tBloom.value=this.bloom[0].texture,u.tShaft.value=this.shaft2.texture,u.uExposure.value=n.exposure,u.uSat.value=.97+.15*n.glare,u.uNight.value=n.night,u.uBloom.value=n.bloom,w0(e,this.finalMat,this.ldr);let d=this.fxaaMat.uniforms;d.tSrc.value=this.ldr.texture,d.uTexel.value.set(1/this.width,1/this.height),d.uFade.value=n.fade,w0(e,this.fxaaMat,null)}},vb={low:{pixelRatio:.7,samples:0,reflection:.3,refraction:.5,shadow:1024,clouds:{width:1536,height:384,cycle:64,steps:40},oceanDetail:.7,wake:512},medium:{pixelRatio:.85,samples:2,reflection:.4,refraction:.5,shadow:2048,clouds:{width:2048,height:512,cycle:64,steps:52},oceanDetail:.85,wake:768},high:{pixelRatio:1,samples:4,reflection:.5,refraction:.6,shadow:2048,clouds:{width:4096,height:1024,cycle:100,steps:68},oceanDetail:1,wake:1024},ultra:{pixelRatio:1.5,samples:4,reflection:.75,refraction:.75,shadow:4096,clouds:{width:5120,height:1280,cycle:110,steps:88},oceanDetail:1.25,wake:1024}},yb=class{r;scene;ocean;post;refr;refl;reflCam=new nf;reflM=new mr;probe=T0(1,1,{type:h});probeMat;probeBuf=new Float32Array(4);probeBusy=!1;probeAge=0;ambient=new W(.4,.55,.8);ambientT=new W(.4,.55,.8);ambientReady=!1;spec;scale=1;w=1;h=1;constructor(e,t,n,r,i){this.r=e,this.scene=t,this.ocean=r,this.spec=vb[i],this.post=new _b(n.sample),t.add(this.post.backdrop),this.probeMat=y0(`
      ${x6}
      void main() {
        vec3 s = vec3(0.0);
        for (int i = 0; i < 64; i++) {
          float u = (float(i) + 0.5) / 64.0, a = float(i) * 2.39996323;
          vec3 d = vec3(cos(a) * sqrt(u), sqrt(1.0 - u), sin(a) * sqrt(u));
          s += skyRadiance(d, 5.0);
        }
        gl_FragColor = vec4(s / 64.0, 1.0);
      }`,n.sample)}resize(e,t){let n=this.spec,r=Math.min(window.devicePixelRatio||1,2),i=Math.min(n.pixelRatio*r,r*1.5)*this.scale;this.w=Math.max(320,Math.round(e*i)),this.h=Math.max(180,Math.round(t*i)),this.r.setPixelRatio(1),this.r.setSize(this.w,this.h,!1),this.post.resize(this.w,this.h,n.samples),this.refr?.depthTexture?.dispose(),this.refr?.dispose(),this.refl?.dispose();let a=Math.round(this.w*n.refraction),o=Math.round(this.h*n.refraction),s=new rl(a,o,h);s.format=T,this.refr=T0(a,o,{depthBuffer:!0,depthTexture:s}),this.refl=T0(Math.round(this.w*n.reflection),Math.round(this.h*n.reflection),{depthBuffer:!0,generateMipmaps:!0,minFilter:c,samples:Math.min(n.samples,2)});let l=this.ocean.u;l.tRefr.value=this.refr.texture,l.tRefrDepth.value=s,l.tRefl.value=this.refl.texture,l.uRes.value.set(this.w,this.h)}get size(){return[this.w,this.h]}readAmbient(){this.probeBusy||this.probeAge++%12!=0&&this.ambientReady||(this.probeBusy=!0,w0(this.r,this.probeMat,this.probe),this.r.readRenderTargetPixelsAsync(this.probe,0,0,1,1,this.probeBuf).then(()=>{this.ambientT.setRGB(this.probeBuf[0],this.probeBuf[1],this.probeBuf[2]),this.ambientReady||this.ambient.copy(this.ambientT),this.ambientReady=!0}).catch(()=>{}).finally(()=>{this.probeBusy=!1})),this.ambient.lerp(this.ambientT,.15)}render(e,t){let n=this.r,r=this.ocean.u;this.readAmbient(),this.scene.matrixWorldAutoUpdate=!1,this.scene.updateMatrixWorld(),r.uNF.value.set(e.near,e.far),r.uAmbient.value.copy(this.ambient),r.uScatter.value.copy(t.scatter),r.uUnder.value=t.under;let i=this.post.u;i.uAmbient.value.copy(this.ambient),i.uScatter.value.copy(t.scatter),i.uWaterPlane.value.copy(t.plane),i.uVis.value=t.visibility,i.uFog.value=t.fog,X.uPixel.value=2*Math.tan(e.fov*Math.PI/360)/this.h,n.shadowMap.autoUpdate=!1;let a=e.layers.mask;if(n.setClearColor(0,0),this.post.backdrop.visible=t.under>.5,t.under<.5&&(e.layers.set(cy.REFRACT),X.uClipY.value.set(-1e9,t.waterY+1.6),n.setRenderTarget(this.refr),n.clear(),n.render(this.scene,e)),this.mirror(e,t.waterY),t.under<.5){X.uClipY.value.set(t.waterY-.05,1e9),this.reflCam.layers.set(cy.REFLECT),n.setRenderTarget(this.refl),n.clear(),X.uMirrorHaze.value=3/t.visibility+t.fog*.028;let e=(X.uMirrorFade.value=J(.02,.4,r.uAmp.value))>.98&&t.landDistance>450&&t.land.visible;e&&(t.land.visible=!1),n.render(this.scene,this.reflCam),e&&(t.land.visible=!0),X.uMirrorHaze.value=0}r.uReflM.value.copy(this.reflM),r.uReflY.value=t.waterY,X.uClipY.value.set(-1e9,1e9),e.layers.mask=a,n.shadowMap.needsUpdate=!0,n.setRenderTarget(this.post.main),n.clear(),n.render(this.scene,e),this.post.render(n,e,{exposure:t.exposure,glare:t.glare,night:t.night,fade:t.fade,bloom:t.bloom,sunVisible:t.under>.5?0:1})}mirror(e,t){let n=this.reflCam,r=new V().setFromMatrixPosition(e.matrixWorld),i=new V(0,0,-1).transformDirection(e.matrixWorld),a=new V(0,1,0).transformDirection(e.matrixWorld);r.y=2*t-r.y,i.y=-i.y,a.y=-a.y,n.position.copy(r),n.up.copy(a),n.lookAt(r.clone().add(i)),n.near=e.near,n.far=e.far,n.fov=e.fov,n.aspect=e.aspect,n.updateMatrixWorld(!0),n.projectionMatrix.copy(e.projectionMatrix),n.projectionMatrix.elements[0]/=1.12,n.projectionMatrix.elements[5]/=1.2,n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),n._reversedDepth=e.reversedDepth,this.reflM.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse)}};function Z(e,t={},...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))typeof n==`function`?r.addEventListener(e,n):n===!0?r.setAttribute(e,``):n!==!1&&r.setAttribute(e,String(n));return r.append(...n),r}var bb=(e,t=`0 0 24 24`)=>{let n=document.createElement(`template`);return n.innerHTML=`<svg viewBox="${t}" aria-hidden="true">${e}</svg>`,n.content.firstChild},xb={follow:`<path d="M12 3v12M12 4c3 3 5 6.500 5.500 11H12M10 7c-1.500 3-3 5.500-5 8h5"/><path d="M4 18.500c2.500 2 5 2 8 .5 3 1.500 5.500 1.500 8-.5"/>`,deck:`<circle cx="12" cy="5" r="2.200"/><path d="M12 8v6m0 0-3 6m3-6 3 6M8 11.500l4-2 4 2"/>`,cinema:`<rect x="3" y="7" width="12" height="10" rx="2"/><path d="m15 11 6-3v8l-6-3"/>`,swim:`<circle cx="16.500" cy="8" r="2"/><path d="m4 13 6-4 4 4M3 17c2-1.500 4-1.500 6 0s4 1.500 6 0 4-1.500 6 0"/>`,ashore:`<path d="M11 20c0-5 .5-8 2.500-11"/><path d="M13.500 9c-2-2.500-5-3-7.500-1M13.500 9c-1-3 .5-5 3-5.500M13.500 9c2.500-1.500 5-1 6.500 1.500M13.500 9c.5 1.500.5 3 0 4.500"/><path d="M3.500 20c2.500-2 5-2.500 8.500-2.500s6 .5 8.500 2.500"/>`,anchor:`<circle cx="12" cy="5" r="2"/><path d="M12 7v13M8 10h8M4 13c.5 4 3.500 7 8 7s7.500-3 8-7"/>`,auto:`<circle cx="12" cy="12" r="8.500"/><path d="m15.500 8.500-2 5-5 2 2-5z"/>`,photo:`<path d="M4 8h3.500L9 5.500h6L16.500 8H20v11H4z"/><circle cx="12" cy="13" r="3.200"/>`,full:`<path d="M4 9.500V6a2 2 0 0 1 2-2h3.500M14.500 4H18a2 2 0 0 1 2 2v3.500M20 14.500V18a2 2 0 0 1-2 2h-3.500M9.500 20H6a2 2 0 0 1-2-2v-3.500"/>`,keys:`<path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.8.400-1 .9-1 1.700"/><path d="M12 16.800v.1"/><circle cx="12" cy="12" r="8.500"/>`,tune:`<path d="M4 8h9m5 0h2M4 16h2m5 0h9"/><circle cx="15.500" cy="8" r="2.200"/><circle cx="8.500" cy="16" r="2.200"/>`},Sb=[`N`,`NE`,`E`,`SE`,`S`,`SW`,`W`,`NW`],Cb=e=>[`N`,`NNE`,`NE`,`ENE`,`E`,`ESE`,`SE`,`SSE`,`S`,`SSW`,`SW`,`WSW`,`W`,`WNW`,`NW`,`NNW`][Math.round((e%360+360)%360/22.5)%16],wb=e=>{let t=Math.floor(e*60)%1440;return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`},Tb=class{settings;root=document.getElementById(`ui`);title;loader;cover=Z(`div`,{class:`cover`});go;hud=Z(`div`,{class:`hud`});compass=Z(`canvas`,{class:`compass fades`});panel;keys;toastEl=Z(`div`,{class:`toast`,role:`status`});hint=Z(`div`,{class:`hint fades`});hintKey=``;rights=Z(`div`,{class:`rights`},`All Rights Reserved by Miles Q. Li 2026`);dock={};knots=document.createTextNode(`0.0`);head=document.createTextNode(`000`);clockT=document.createTextNode(`00:00`);windT=document.createTextNode(`0`);pilotT=document.createTextNode(``);arrow;sync=[];toastTimer=0;lastActive=performance.now();hidden=!1;panelOpen=!1;tick=0;constructor(e,t){this.settings=e,this.go=Z(`button`,{class:`set-sail`,click:()=>t.start()},`Set sail`),this.loader=Z(`div`,{class:`loader`},Z(`i`),Z(`span`,{},`Filling the ocean`)),this.title=Z(`div`,{class:`title`},Z(`h1`,{},`Miles Away`),Z(`p`,{},`An open ocean, a good boat, and nowhere you have to be.`),Z(`div`,{class:`row`},this.loader)),this.panel=this.buildPanel(),this.keys=this.buildKeys();let n=bb(`<circle cx="22" cy="22" r="20" fill="none" stroke="rgb(255 255 255 / .28)"/><path class="a" d="M22 6l5.500 9H24v20h-4V15h-3.500z" fill="#f2f6f7"/>`,`0 0 44 44`);this.arrow=n.querySelector(`.a`);let r=Z(`div`,{class:`log fades`},Z(`div`,{},Z(`b`,{},this.knots,Z(`em`,{},`kn`)),Z(`span`,{},this.pilotT)),Z(`div`,{},Z(`b`,{},this.head,Z(`em`,{},`°`)),Z(`span`,{},`Heading`)),Z(`div`,{},Z(`b`,{},this.clockT),Z(`span`,{},`Ship’s time`)),Z(`div`,{},n),Z(`div`,{},Z(`b`,{},this.windT,Z(`em`,{},`kn`)),Z(`span`,{},`Wind`))),i=(e,t,n,r)=>this.dock[e]=Z(`button`,{type:`button`,"data-tip":n,"aria-label":n,"aria-pressed":`false`,click:()=>{r(),this.wake()}},bb(xb[t])),a=Z(`div`,{class:`dock glass fades`},i(`orbit`,`follow`,`Follow the yacht (1)`,()=>t.mode(`orbit`)),i(`deck`,`deck`,`Walk the deck (2)`,()=>t.mode(`deck`)),i(`cinema`,`cinema`,`Cinematic (3)`,()=>t.mode(`cinema`)),i(`swim`,`swim`,`Swim and snorkel (F)`,()=>t.mode(`swim`)),i(`shore`,`ashore`,`Go ashore (L)`,()=>t.ashore()),Z(`hr`),i(`anchor`,`anchor`,`Anchor (X)`,()=>t.anchor()),i(`auto`,`auto`,`Autopilot (P)`,()=>t.autopilot()),Z(`hr`),i(`photo`,`photo`,`Save a photo (K)`,()=>t.photo()),i(`full`,`full`,`Full screen (G)`,()=>this.toggleFullscreen()),i(`keys`,`keys`,`Controls (?)`,()=>this.toggleKeys()),i(`tune`,`tune`,`Environment (Tab)`,()=>this.togglePanel()));this.hud.append(this.compass,r,this.hint,a,this.toastEl,this.panel,this.keys),this.root.append(this.cover,this.hud,this.title,this.rights),this.dock.full.hidden=!document.fullscreenEnabled,document.addEventListener(`fullscreenchange`,()=>this.dock.full.setAttribute(`aria-pressed`,String(!!document.fullscreenElement)));for(let e of[`pointermove`,`pointerdown`,`keydown`,`wheel`])window.addEventListener(e,()=>this.wake(),{passive:!0});e.onChange(e=>this.sync.forEach(t=>t(e))),this.sync.forEach(t=>t(e.target))}progress(e,t){this.loader.style.setProperty(`--p`,String(e)),t&&(this.loader.lastElementChild.textContent=t)}reveal(){this.cover.classList.add(`gone`),this.loader.replaceWith(this.go,Z(`small`,{},document.fullscreenEnabled?`Best with sound and in full screen (G)`:`Best with sound`)),this.go.focus({preventScroll:!0})}fail(e){this.loader.replaceChildren(Z(`span`,{},e))}begin(){this.title.classList.add(`gone`),this.hud.classList.add(`on`),this.go.disabled=!0,document.activeElement?.blur(),this.wake()}wake(){this.lastActive=performance.now()}get idleSeconds(){return(performance.now()-this.lastActive)/1e3}togglePanel(e=!this.panelOpen){this.panelOpen=e,this.panel.classList.toggle(`shut`,!e),this.dock.tune.setAttribute(`aria-pressed`,String(e)),e&&(this.keys.classList.add(`shut`),document.pointerLockElement&&document.exitPointerLock())}toggleKeys(e=this.keys.classList.contains(`shut`)){this.keys.classList.toggle(`shut`,!e),this.dock.keys.setAttribute(`aria-pressed`,String(e)),e&&document.pointerLockElement&&document.exitPointerLock()}toggleFullscreen(){document.fullscreenEnabled&&(this.dock.full.matches(`:focus:not(:focus-visible)`)&&this.dock.full.blur(),(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>this.toast(`The browser did not allow full screen.`)))}closeAll(){let e=this.panelOpen||!this.keys.classList.contains(`shut`);return this.togglePanel(!1),this.toggleKeys(!1),e}setHidden(e){this.hidden=e,this.hud.style.visibility=this.rights.style.visibility=e?`hidden`:``}toast(e,t=3800){this.toastEl.textContent=e,this.toastEl.classList.add(`on`),clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.remove(`on`),t)}update(e){if(this.tick++%3)return;this.hud.classList.toggle(`quiet`,this.idleSeconds>9&&!this.panelOpen);let t=(e,t)=>{e.data!==t&&(e.data=t)};t(this.knots,(e.speed*1.944).toFixed(1)),t(this.head,String(Math.round((e.heading/c0%360+360)%360)%360).padStart(3,`0`)),t(this.clockT,wb(e.time)),t(this.windT,String(Math.round(e.windSpeed*1.944))),t(this.pilotT,e.anchored?`At anchor`:e.autopilot===`explore`?`Autopilot, exploring`:e.autopilot===`hold`?`Autopilot, holding course`:e.electric?`Electric drive`:e.power<.05?`Drifting`:`Under sail`),this.arrow.setAttribute(`transform`,`rotate(${(e.windFrom+180-e.bearing/c0).toFixed(1)} 22 22)`);for(let t of[`orbit`,`deck`,`cinema`,`swim`,`shore`])this.dock[t].setAttribute(`aria-pressed`,String(t===e.mode));this.dock.shore.classList.toggle(`far`,!e.land),this.dock.anchor.setAttribute(`aria-pressed`,String(e.anchored)),this.dock.auto.setAttribute(`aria-pressed`,String(e.autopilot!==`off`));let n=e.hints.map(e=>e.join()).join(`|`);n!==this.hintKey&&(this.hintKey=n,this.hint.replaceChildren(...e.hints.map(([e,t])=>Z(`span`,{},...e.split(` `).map(e=>Z(`kbd`,{},e)),t)))),this.drawCompass(e),this.panelOpen&&this.sync.forEach(e=>e(this.settings.target))}drawCompass(e){let t=this.compass,n=Math.min(devicePixelRatio||1,2),r=t.clientWidth,i=t.clientHeight;if(!r)return;t.width!==Math.round(r*n)&&(t.width=Math.round(r*n),t.height=Math.round(i*n));let a=t.getContext(`2d`);a.setTransform(n,0,0,n,0,0),a.clearRect(0,0,r,i),a.shadowColor=`rgba(0,0,0,.55)`,a.shadowBlur=6,a.textAlign=`center`;let o=e=>r/2+e/130*r,s=e.bearing/c0;for(let e=Math.ceil((s-65)/15)*15;e<s+65;e+=15){let t=o(e-s),n=1-(Math.abs(t/r-.5)*2)**2.2,i=(e%360+360)%360;a.globalAlpha=n*.95,a.fillStyle=`#f2f6f7`,i%45==0?(a.font=i%90==0?`600 15px system-ui, sans-serif`:`400 12px system-ui, sans-serif`,a.fillText(Sb[i/45],t,17)):a.fillRect(t-.5,8,1,7)}let c=!1;for(let t of e.marks){let n=l0(t.bearing-e.bearing)/c0;if(Math.abs(n)>65)continue;let i=o(n);if(a.globalAlpha=1-(Math.abs(i/r-.5)*2)**3,a.fillStyle=`#a9e3e6`,a.beginPath(),a.moveTo(i,24),a.lineTo(i+3.5,29),a.lineTo(i-3.5,29),a.fill(),!c&&Math.abs(n)<20){c=!0;let n=e.mode===`shore`?10:50;a.font=`400 12px system-ui, sans-serif`,a.fillText(`${t.name}, ${t.distance<950?`${Math.round(t.distance/n)*n} m`:`${(t.distance/1852).toFixed(1)} nm`}`,K(i,70,r-70),44)}}a.globalAlpha=1,a.fillStyle=`#fff`,a.fillRect(r/2-.5,20,1,4),a.shadowBlur=0}slider(e,t,n,r,i,a,o={}){let s=o.curve??1,c=Z(`output`),l=Z(`input`,{type:`range`,min:0,max:1,step:`any`,"aria-label":e,class:o.cls??``}),u=()=>{let e=n+(r-n)*Number(l.value)**+s;return Math.round(e/i)*i},d=!1;return l.addEventListener(`pointerdown`,()=>{d=!0}),window.addEventListener(`pointerup`,()=>{d=!1}),l.addEventListener(`input`,()=>{let e=u();this.settings.set({[t]:e}),c.textContent=a(e),l.style.setProperty(`--v`,l.value)}),l.addEventListener(`keydown`,e=>{let t=e.code===`ArrowRight`||e.code===`ArrowUp`?.02:e.code===`ArrowLeft`||e.code===`ArrowDown`?-.02:0;t&&(e.preventDefault(),l.value=String(K(Number(l.value)+t)),l.dispatchEvent(new Event(`input`)))}),this.sync.push(e=>{if(d)return;let i=e[t],o=K((i-n)/(r-n))**(1/s);l.value=String(o),l.style.setProperty(`--v`,String(o)),c.textContent=a(i),l.setAttribute(`aria-valuetext`,a(i))}),Z(`div`,{class:`field`},Z(`span`,{},e,c),l)}toggle(e,t){let n=Z(`input`,{type:`checkbox`,change:()=>this.settings.set({[t]:n.checked})});return this.sync.push(e=>{n.checked=e[t]}),Z(`label`,{class:`toggle`},e,n)}section(e,t,...n){return Z(`details`,{open:t},Z(`summary`,{},e),Z(`div`,{class:`fields`},...n))}buildPanel(){let e=e=>`${Math.round(e*100)}%`,t=this.settings,n=Z(`div`,{class:`swatches`,role:`group`,"aria-label":`Ocean colour`});for(let e of nv){let r=Z(`button`,{type:`button`,title:e.name,"aria-label":e.name,style:`background:${e.hex}`,click:()=>t.set({waterColor:e.hex})});this.sync.push(t=>r.setAttribute(`aria-pressed`,String(t.waterColor.toLowerCase()===e.hex))),n.append(r)}let r=Z(`input`,{type:`color`,"aria-label":`Custom ocean colour`,input:()=>t.set({waterColor:r.value})});this.sync.push(e=>{document.activeElement!==r&&(r.value=e.waterColor)}),n.append(Z(`label`,{title:`Any colour you like`},r));let i=Z(`div`,{class:`seg`,role:`group`,"aria-label":`Quality`});for(let e of[`low`,`medium`,`high`,`ultra`]){let n=Z(`button`,{type:`button`,click:()=>t.set({quality:e})},e[0].toUpperCase()+e.slice(1));this.sync.push(t=>n.setAttribute(`aria-pressed`,String(t.quality===e))),i.append(n)}return Z(`section`,{class:`panel glass shut`,"aria-label":`Environment settings`},Z(`header`,{},Z(`h2`,{},`Environment`),Z(`button`,{type:`button`,click:()=>this.togglePanel(!1)},`Close`)),Z(`div`,{class:`scroll`},Z(`div`,{class:`moments`},...rv.map(e=>Z(`button`,{type:`button`,title:e.hint,click:()=>{t.set(e.p),this.toast(e.name,2200)}},e.name))),this.section(`Sky`,!0,this.slider(`Time of day`,`time`,0,23.999,1/60,wb,{cls:`day`}),this.toggle(`Freeze time`,`freeze`),this.toggle(`Automatic day and night`,`cycle`),this.slider(`Length of a day`,`cycleMinutes`,1,180,1,e=>e<60?`${Math.round(e)} min`:`${(e/60).toFixed(1)} h`,{curve:2}),this.slider(`Clouds`,`clouds`,0,1,.01,e)),this.section(`Sea`,!0,this.slider(`Wave height`,`waveHeight`,0,5,.05,e=>e<.03?`Perfectly calm`:`${e.toFixed(2)} m`,{curve:1.7}),this.slider(`Wave intensity`,`chop`,0,1,.01,e),Z(`div`,{class:`field`},Z(`span`,{},`Ocean colour`),n),this.slider(`Transparency`,`clarity`,0,1,.01,e)),this.section(`Wind`,!1,this.buildWind()),this.section(`Air`,!1,this.slider(`Visibility`,`visibility`,1,100,.5,e=>`${e<10?e.toFixed(1):Math.round(e)} km`,{curve:2}),this.slider(`Atmospheric haze`,`haze`,0,1,.01,e),this.slider(`Fog`,`fog`,0,1,.01,e)),this.section(`Life`,!1,this.slider(`Islands`,`islands`,0,1,.01,e),this.slider(`Marine wildlife`,`wildlife`,0,1,.01,e)),this.section(`Sound`,!1,this.slider(`Ocean and wind`,`volume`,0,1,.01,e),this.slider(`Music`,`music`,0,1,.01,e)),this.section(`Display`,!1,Z(`div`,{class:`field`},Z(`span`,{},`Quality`),i,Z(`p`,{class:`note`},`Cloud and mesh detail follow after a reload.`)),this.toggle(`Cinematic view when idle`,`idleCinema`),Z(`button`,{type:`button`,class:`reset`,click:()=>t.set({...tv})},`Reset everything`))))}buildWind(){let e=bb(`<circle cx="42" cy="42" r="40" fill="rgb(255 255 255 / .06)" stroke="rgb(255 255 255 / .2)"/>
      <g fill="rgb(226 238 242 / .7)" font-size="9" text-anchor="middle" font-family="system-ui"><text x="42" y="13">N</text><text x="75" y="45.500">E</text><text x="42" y="78">S</text><text x="9" y="45.500">W</text></g>
      <g class="n"><path d="M42 58V24" stroke="#a9e3e6" stroke-width="2.500" stroke-linecap="round"/><path d="M42 64l-6-9h12z" fill="#a9e3e6"/><circle cx="42" cy="22" r="4" fill="#fff"/></g>`,`0 0 84 84`);e.classList.add(`dial`),e.removeAttribute(`aria-hidden`),e.setAttribute(`role`,`slider`),e.setAttribute(`tabindex`,`0`),e.setAttribute(`aria-label`,`Wind direction`),e.setAttribute(`aria-valuemin`,`0`),e.setAttribute(`aria-valuemax`,`359`);let t=e.querySelector(`.n`),n=t=>{let n=e.getBoundingClientRect(),r=Math.atan2(t.clientX-n.left-n.width/2,-(t.clientY-n.top-n.height/2))/c0;this.settings.set({windFrom:Math.round((r+360)%360)})};e.addEventListener(`pointerdown`,t=>{e.setPointerCapture(t.pointerId),n(t)}),e.addEventListener(`pointermove`,t=>{e.hasPointerCapture(t.pointerId)&&n(t)}),e.addEventListener(`keydown`,e=>{let t=e.code===`ArrowRight`||e.code===`ArrowUp`?5:e.code===`ArrowLeft`||e.code===`ArrowDown`?-5:0;t&&(e.preventDefault(),e.stopPropagation(),this.settings.set({windFrom:(this.settings.target.windFrom+t+360)%360}))});let r=Z(`output`);this.sync.push(n=>{t.setAttribute(`transform`,`rotate(${n.windFrom} 42 42)`),r.textContent=`from ${Cb(n.windFrom)}`,e.setAttribute(`aria-valuenow`,String(Math.round(n.windFrom)))});let i=this.slider(`Wind speed`,`windSpeed`,0,20,.1,e=>`${Math.round(e*1.944)} kn`);return i.style.flex=`1`,i.append(Z(`span`,{},`Direction`,r)),Z(`div`,{class:`wind`},e,i)}buildKeys(){return Z(`section`,{class:`keys glass shut`,"aria-label":`Controls`},Z(`h2`,{},`Controls`),Z(`dl`,{},...[[`Steer`,`A D`],[`More or less sail`,`W S`],[`Look around`,`Drag`],[`Zoom`,`Wheel`],[`Follow the yacht`,`1`],[`Walk the deck`,`2`],[`Cinematic view`,`3`],[`Next camera angle`,`N`],[`Sit, stand, take the wheel`,`E`],[`Swim, or climb aboard`,`F`],[`Go ashore, or return`,`L`],[`Rise and dive`,`Space Q`],[`Move faster`,`Shift`],[`Steer from anywhere on deck`,`← →`],[`Anchor`,`X`],[`Autopilot`,`P`],[`Spyglass`,`Z`],[`Environment`,`Tab`],[`Hide everything`,`H`],[`Save a photo`,`K`],[`Mute`,`M`],[`Full screen`,`G`]].map(([e,t])=>Z(`div`,{},Z(`dt`,{},e),Z(`dd`,{},...t.split(` `).map(e=>Z(`kbd`,{},e)))))))}},Eb={heading:264*c0,home:{bearing:474*c0,distance:680},clear:{distance:6e3,angle:75*c0}},Q=(e=0,t=0,n=0)=>new V(e,t,n),e8=class{p=[];n=[];uv=[];c=[];v=[];idx=[];get count(){return this.p.length/3}vert(e,t,n,r,i,a,o,s){return this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.uv.push(n,r),this.c.push(...i),this.v.push(a,o,s),this.count-1}grid(e,t,n){let r=[];for(let i=0;i<=e;i++)for(let e=0;e<=t;e++)r.push(n(i,e));let i=t+1;for(let n=0;n<e;n++)for(let e=0;e<t;e++){let t=r[n*i+e],a=r[n*i+e+1],o=r[(n+1)*i+e],s=r[(n+1)*i+e+1];this.idx.push(t,a,o,a,s,o)}}tube(e,t,n,r,i,a=1){let o=Q(.13,.2,.97);this.grid(e.length-1,n,(s,c)=>{let l=s/(e.length-1),u=e[Math.min(s+1,e.length-1)].clone().sub(e[Math.max(s-1,0)]).normalize(),d=Q().crossVectors(o,u).normalize(),f=Q().crossVectors(u,d),p=c/n*Math.PI*2,m=d.multiplyScalar(Math.cos(p)).addScaledVector(f,Math.sin(p)),h=e[s].clone().addScaledVector(m,t(l));return this.vert(h,m,c/n,l*a,r(l),i?i(l):h.y,0,0)})}card(e,t,n,r,i,a,o,s=[1,1,1]){let c=Q().crossVectors(Math.abs(t.y)>.95?Q(1,0,0):Q(0,1,0),t).normalize(),l=Q().crossVectors(t,c),u=Math.cos(r),d=Math.sin(r),f=c.clone().multiplyScalar(u).addScaledVector(l,d),p=l.multiplyScalar(u).addScaledVector(c,-d);this.grid(1,1,(t,r)=>{let c=e.clone().addScaledVector(f,(r-.5)*n).addScaledVector(p,(t-.5)*n),l=i(c);return this.vert(c,l.n,r,t,[s[0]*l.ao,s[1]*l.ao,s[2]*l.ao],c.y,a,o)})}done(){let e=new Co;return e.setAttribute(`position`,new co(this.p,3)),e.setAttribute(`normal`,new co(this.n,3)),e.setAttribute(`uv`,new co(this.uv,2)),e.setAttribute(`aCol`,new co(this.c,3)),e.setAttribute(`aV`,new co(this.v,3)),e.setIndex(this.idx),e}};function t8(e){let t=new e8,n=[11,5,2][e],r=[9,5,3][e],i=Array.from({length:n+1},(e,t)=>{let r=t/n;return Q(.25*Math.sin(r*3.1),r*9,.12*Math.sin(r*4.4))});if(t.tube(i,e=>.115+.09*(1-e)**2+.16*Math.exp(-e*26),r,e=>{let t=q(.62,1,J(0,.12,e))*q(1,.55,J(.88,1,e));return[t,t*.95,t*.86]},void 0,1),!e){let e=u0(3);for(let n=0;n<6;n++){let r=n/6*Math.PI*2+e(),i=.24+e()*.08,a=Q(Math.cos(r)*i,8.84-e()*.24,Math.sin(r)*i),o=.12+e()*.03,s=e()<.6;t.grid(4,6,(e,n)=>{let r=e/4*Math.PI,i=n/6*Math.PI*2,c=Q(Math.sin(r)*Math.cos(i),Math.cos(r),Math.sin(r)*Math.sin(i)),l=.65+.35*c.y;return t.vert(a.clone().addScaledVector(c.clone().multiply(Q(1,1.2,1)),o),c,.5,.95,s?[.72*l,1.05*l,.32*l]:[.95*l,.62*l,.32*l],9,0,0)})}}return t.done()}function n8(e){let t=new e8,n=u0(17),r=[23,19,16,10][e],i=[8,5,3,2][e],a=e===0?4:2,o=[1,1.15,1.3,1.7][e];for(let e=0;e<r;e++){let s=(e+.5)/r,c=e*2.39996+(n()-.5)*.35,l=q(1.38,-.35,s**.85)+(n()-.5)*.2,u=q(1,1.55,s)+n()*.35,d=q(3.3,4.7,Math.sin(Math.PI*K(s*.8+.15)))*(.92+n()*.16),f=1.45*o*(.9+n()*.2),p=(n()-.5)*.7,m=s>.93,h=Q(-Math.sin(c),0,Math.cos(c)),g=[],_=[],v=Q(Math.cos(c)*.1,8.95+(1-s)*.25,Math.sin(c)*.1);for(let e=0;e<=i;e++){let t=e/i,n=Math.max(-1.45,l-u*t**1.25*(m?1.5:1)),r=Q(Math.cos(c)*Math.cos(n),Math.sin(n),Math.sin(c)*Math.cos(n));g.push(v.clone()),_.push(r),v.addScaledVector(r,d/i)}let y=n()*6.28;t.grid(i,a,(e,n)=>{let r=e/i,o=n/a,c=(o-.5)*2,l=Q().crossVectors(h,_[e]).normalize();l.y<0&&l.negate();let u=h.clone().applyAxisAngle(_[e],p*r),d=l.clone().applyAxisAngle(_[e],p*r),v=q(.35,.95,r)*(.7+.6*s),b=Math.abs(c),x=g[e].clone().addScaledVector(u,c*f*.5*Math.cos(v*b)).addScaledVector(d,-b*f*.5*Math.sin(v)*(.45+.55*b)),S=d.clone().addScaledVector(u,c*.45).add(Q(0,.35,0)).normalize(),C=q(.45,1.05,J(0,.45,r))*q(1,.72,s),w=m?[1.35*C,.78*C,.5*C]:[C*q(1.08,.92,s),C,C*.95];return t.vert(x,S,o,K(r,.004,.996),w,9,r*r,y)})}return t.done()}var r8={height:10,radius:4.6,flat:.86,lobes:8,seed:41},i8={height:12.5,radius:5.3,flat:.66,lobes:9,seed:59};function a8(e,t){let n=[];for(let r=0;r<e.lobes;r++){let i=r*2.39996+t()*.6,a=e.radius*.62*Math.sqrt((r+.35)/e.lobes),o=1-(a/(e.radius*.7))**2*.55;n.push({c:Q(Math.cos(i)*a,e.height-e.radius*e.flat+o*e.radius*e.flat*.8+(t()-.5)*.9,Math.sin(i)*a),r:e.radius*(.36+t()*.16)})}return n}function o8(e,t){let n=new e8,r=u0(e.seed),i=a8(e,r),a=Q(0,e.height-e.radius*e.flat*.9,0),o=t=>n=>{let r=n.clone().sub(a),i=Math.hypot(r.x/e.radius,r.y/(e.radius*e.flat*1.25),r.z/e.radius),o=Q(r.x,r.y*1.7+e.radius*.45,r.z).normalize(),s=K((n.y-(e.height-e.radius*e.flat*2))/(e.radius*e.flat*2.4));return{n:o,ao:q(t,1.12,K(i*.55+s*.5))*q(.62,1.05,s)}};if(t===2){for(let t=0;t<3;t++){let r=t/3*Math.PI+.3;n.card(a.clone().add(Q(0,-.5,0)),Q(Math.cos(r),.12,Math.sin(r)).normalize(),e.radius*2.95,0,o(.62),0,0)}return n.card(a.clone().add(Q(0,e.radius*.25,0)),Q(.15,1,.1).normalize(),e.radius*2.8,.5,o(.8),0,0),n.done()}if(t===1)for(let t=0;t<5;t++){let i=t*1.2566+.4,a=e.radius*.42;n.card(Q(Math.cos(i)*a,e.height*.34,Math.sin(i)*a),Q(Math.cos(i),.15,Math.sin(i)).normalize(),e.radius*1.05,r()*6.28,o(.4),.2,r()*6.28)}let s=[17,4,0][t]??52,c=e.radius*([.5,.88,0][t]??.29);for(let e of i)for(let t=0;t<s;t++){let i=1-(t+.5)/s*1.62,a=t*2.39996+r()*2,l=Math.sqrt(Math.max(0,1-i*i)),u=Q(Math.cos(a)*l,i,Math.sin(a)*l),d=e.c.clone().addScaledVector(Q(u.x,u.y*.78,u.z),e.r*(.72+r()*.34)),f=u.clone().add(Q(r()-.5,r()-.2,r()-.5).multiplyScalar(.95)).normalize(),p=.86+r()*.28;n.card(d,f,c*(.82+r()*.4),r()*6.28,o(.36),.35+r()*.4,r()*6.28,[p*(.94+r()*.14),p,p*.95])}return n.done()}function s8(e){let t=new e8,n=a8(e,u0(e.seed)),r=e.height*.42,i=e=>{let t=q(.8,.5,e);return[t,t*.92,t*.82]};t.tube([Q(0,-.8,0),Q(.05,r*.3,0),Q(-.1,r*.7,.08),Q(0,r,0)],e=>.17+.2*(1-e)**4,9,i);for(let e of n.slice(0,6)){let n=e.c.clone().multiplyScalar(.5).add(Q(0,r*.62,0));t.tube([Q(0,r-.25,0),n,e.c],e=>q(.115,.03,e),6,i)}return t.done()}function c8(e){let t=new e8,n=u0(71),r=[26,5][e]??84,i=e=>({n:Q(e.x,e.y*.9+.7,e.z).normalize(),ao:q(.42,1.08,K(e.y/1.35))});for(let a=0;a<r;a++){let o=(a+.5)/r,s=a*2.39996,c=Math.sqrt(1-o*o)*1.25,l=Q(Math.cos(s)*c,.2+o*.95,Math.sin(s)*c).multiplyScalar(.86+n()*.2),u=Q(Math.cos(s)*(1-o),o*.9+.2,Math.sin(s)*(1-o)).add(Q(n()-.5,n()-.5,n()-.5).multiplyScalar(.8)).normalize();t.card(l,u,([1.15,2.4][e]??.62)*(.8+n()*.4),n()*6.28,i,.3,n()*6.28)}return t.done()}function l8(){let e=new e8,t=u0(131);for(let n=0;n<11;n++){let r=n/10,i=n*2.39996+(t()-.5)*.4,a=q(1.42,.55,r)+(t()-.5)*.15,o=q(.95,.5,r)*(.85+t()*.3),s=q(1.15,1.45,t()),c=.46+t()*.16,l=t()*6.28,u=Q(-Math.sin(i),0,Math.cos(i)),d=(t()-.5)*.6,f=Q(Math.cos(i),0,Math.sin(i)),p=f.clone().multiplyScalar(.06),m=p.clone().addScaledVector(f,Math.cos(a)*o).add(Q(0,Math.sin(a)*o,0));e.grid(2,1,(t,n)=>{let r=t/2,i=p.clone().lerp(m,r).addScaledVector(u,(n-.5)*q(.045,.02,r)),a=q(.45,.9,r);return e.vert(i,Q(f.x*.3,.9,f.z*.3).normalize(),.487+n*.026,.02+r*.1,[a,a,a],i.y,r*.08,l)});let h=m.clone(),g=[];for(let e=0;e<=7;e++){let t=e/7,n=a-.35-q(1.5,1.95,r)*t*t-.35*t;g.push({p:h.clone(),e:n}),h.addScaledVector(f,Math.cos(n)*s/7).add(Q(0,Math.sin(n)*s/7,0))}e.grid(7,4,(t,n)=>{let i=t/7,a=n/4,o=(a-.5)*2,{p:s,e:p}=g[t],m=Q(-f.x*Math.sin(p),Math.cos(p),-f.z*Math.sin(p)),h=u.clone().multiplyScalar(Math.cos(d*i)).addScaledVector(m,Math.sin(d*i)),_=s.clone().addScaledVector(h,o*c*.5).addScaledVector(m,(.24*Math.abs(o)-.13*o*o+.03*Math.sin(i*17+o*2+l))*c),v=m.clone().addScaledVector(h,-o*.35).add(Q(0,.25,0)).normalize(),y=q(.62,1.06,i)*q(1.05,.78,r);return e.vert(_,v,a,.12+i*.875,[y*q(1.06,.94,r),y,y*.96],_.y,i*i*.4,l)})}return e.done()}function u8(){let e=new e8,t=u0(83);for(let n=0;n<13;n++){let r=n*2.39996,i=1.25-n/13*.75,a=1.05+t()*.5,o=t()*6.28,s=Q(-Math.sin(r),0,Math.cos(r));e.grid(4,2,(t,n)=>{let c=t/4,l=n/2,u=i-1.5*c*c,d=a*c,f=Q(Math.cos(r)*d*Math.cos(i-.5*c),.05+Math.max(0,d*Math.sin(i)*(1-.55*c)),Math.sin(r)*d*Math.cos(i-.5*c));f.addScaledVector(s,(l-.5)*.46),f.y-=Math.abs(l-.5)*.14;let p=Q(-Math.cos(r)*Math.sin(u),Math.cos(u),-Math.sin(r)*Math.sin(u)).add(Q(0,.6,0)).normalize(),m=q(.4,1.05,c);return e.vert(f,p,l,c,[m,m,m],f.y,c*.35,o)})}return e.done()}function d8(e,t,n,r){let i=new e8,a=u0(97);for(let o=0;o<n;o++){let s=o/n*Math.PI+a()*.5,c=Q((a()-.5)*.45,0,(a()-.5)*.45),l=Q(Math.cos(s),0,Math.sin(s)),u=e*(.75+a()*.4),d=a()*6.28,f=(a()-.5)*.35;i.grid(3,1,(e,n)=>{let a=e/3,o=c.clone().addScaledVector(l,(n-.5)*t).add(Q(-l.z*f*a*a,a*u,l.x*f*a*a)),s=q(.5,1.05,a);return i.vert(o,Q(.1*l.z,1,-.1*l.x).normalize(),n,K(a,.01,.99),[s,s,s],o.y,a*a*r,d)})}return i.done()}function f8(e,t,n){let r=new iu(1,e).getAttribute(`position`),i=new e8,a=new Map;for(let e=0;e<r.count;e++){let o=Q().fromBufferAttribute(r,e).normalize(),s=`${o.x.toFixed(4)},${o.y.toFixed(4)},${o.z.toFixed(4)}`,c=a.get(s);if(c===void 0){let e=Q().crossVectors(o,Math.abs(o.y)>.9?Q(1,0,0):Q(0,1,0)).normalize(),r=Q().crossVectors(o,e),l=.035,u=(n,i)=>t(o.clone().addScaledVector(e,n).addScaledVector(r,i).normalize()),d=Q().crossVectors(u(l,0).sub(u(-.035,0)),u(0,l).sub(u(0,-.035))).normalize();d.dot(o)<0&&d.negate();let f=t(o);c=i.vert(f,d,o.x,o.z,n(f,d),0,0,0),a.set(s,c)}i.idx.push(c)}return i.done()}function p8(e,t,n){let r=u0(t),i=new f0(t),a=Array.from({length:17},()=>{let e=r()*2-1,t=r()*6.28,n=Math.sqrt(1-e*e);return{n:Q(Math.cos(t)*n,e,Math.sin(t)*n),d:.66+r()*.34}});return f8(e,e=>{let t=1.25,r=1.25;for(let n of a){let i=e.dot(n.n);if(i>.05){let e=n.d/i;e<t?(r=t,t=e):e<r&&(r=e)}}t-=.07*(1-J(0,.22,r-t)),t+=.075*i.n3(e.x*2.1,e.y*2.1,e.z*2.1)+.035*i.n3(e.x*5.3,e.y*5.3,e.z*5.3)+.014*i.n3(e.x*12,e.y*12,e.z*12);let o=e.clone().multiplyScalar(t);if(n){o.y*=.58;let t=.17,n=o.y/t,r=n-Math.floor(n);o.y=(Math.floor(n)+J(.1,.9,r))*t;let a=1-.1*Math.abs(r-.5)*2+.05*i.n2(Math.floor(n)*7.3,e.x*2);o.x*=a*1.25,o.z*=a}else o.y*=.8;return o},(e,t)=>{let n=q(.45,1.05,K(e.y*.7+.6))*(.8+.2*t.y);return[n,n,n]})}function m8(){let e=new e8,t=()=>[1.5,1.42,1.3];return e.tube([Q(-1.6,.1,0),Q(-.8,.14,.12),Q(0,.12,-.02),Q(.8,.2,.1),Q(1.5,.38,.32)],e=>q(.15,.04,e*e),8,t,void 0,.3),e.tube([Q(.1,.14,0),Q(.5,.35,-.35),Q(.75,.62,-.62)],e=>q(.075,.018,e),6,t,void 0,.2),e.tube([Q(-.7,.14,.1),Q(-.5,.3,.5),Q(-.45,.34,.85)],e=>q(.07,.02,e),6,t,void 0,.2),e.done()}function h8(){let e=new f0(5);return f8(4,t=>{let n=Math.sin(9*e.n3(t.x*1.8,t.y*1.8,t.z*1.8)+t.y*4),r=.62+.12*e.n3(t.x*1.3+4,t.y*1.3,t.z*1.3)+.018*n,i=t.clone().multiplyScalar(r);return i.y=i.y*.8+.12,i},e=>{let t=q(.45,1.1,K(e.y*1.5+.3));return[t,t,t]})}function g8(){let e=new e8,t=u0(12),n=(r,i,a,o,s)=>{let c=r.clone().addScaledVector(i,a),l=K(.45+c.y*.75,0,1.25),u=K(.45+r.y*.75,0,1.2),d=s?[r,c]:[r,c,c.clone().addScaledVector(i,o*.6)];if(e.tube(d,e=>s?o*q(1,.78,e):e>.99?.001:o*q(1,.4,e),4,e=>{let t=q(u,l,e)+(s?0:.6*e*e);return[t,t,t]}),!s)return;let f=2+ +(t()<.55);for(let e=0;e<f;e++){let e=i.clone().add(Q((t()-.5)*1.5,.28,(t()-.5)*1.5)).normalize();n(c,e,a*(.72+t()*.22),o*.78,s-1)}};for(let e=0;e<5;e++){let r=e/5*6.28+t();n(Q(Math.cos(r)*.1,-.05,Math.sin(r)*.1),Q(Math.cos(r)*.75,.85,Math.sin(r)*.75).normalize(),.27+t()*.1,.05,2)}return e.done()}function _8(){let e=new e8,t=new f0(9);e.tube([Q(0,-.1,0),Q(.02,.2,0),Q(0,.42,0)],e=>.11+.14*e*e,8,()=>[.5,.5,.5]);for(let n of[0,1]){let r=.44+n*.2,i=n?.62:.95,a=n?.22:0;for(let o of[1,-1]){let s=o>0?6:2;e.grid(s,52,(c,l)=>{let u=c/s,d=l/52*Math.PI*2*o,f=i*u*(1+.22*t.n2(Math.cos(d)*1.6+n*5,Math.sin(d)*1.6)+(.05+.05*u)*t.n2(Math.cos(d)*7,Math.sin(d)*7+n*9)),p=.022*t.n2(Math.cos(d)*f*14,Math.sin(d)*f*14),m=Q(Math.cos(d)*f+a,r+.07*u*u+p*o-(o<0?.035*(1-u*.7):0),Math.sin(d)*f),h=o>0?.6+.4*u+.35*u**8:.25;return e.vert(m,Q(-Math.cos(d)*.12+p*9,o,-Math.sin(d)*.12).normalize(),u,l/52,[h,h,h],0,0,0)})}}return e.done()}function v8(){let e=new e8;for(let[t,n]of[[.2,0],[1.1,.25]]){let r=Q(Math.cos(t),0,Math.sin(t));e.grid(3,3,(i,a)=>{let o=a/3,s=i/3,c=.16*(o-.5)*(o-.5)*4,l=Q(n,-.03,0).addScaledVector(r,(o-.5)*1.25).add(Q(-r.z*c,s*1.25,r.x*c)),u=.55+.6*s;return e.vert(l,Q(-r.z,.45,r.x).normalize(),o,K(s,.01,.99),[u,u,u],l.y,s*s*.5,t)})}return e.done()}var y8={uIsle:{value:Array.from({length:64},()=>new U)},uHill:{value:null},uHillXf:{value:new U(0,0,1,0)},uNoise:{value:null},uLitter:{value:null},uLamp:{value:0}},b8=`
float hillMarch(sampler2D tex, vec2 local, float inv, float h, vec3 sun, float maxDist) {
  if (sun.y < 0.005) return 1.0;
  vec2 dir = sun.xz / max(length(sun.xz), 1e-3);
  float rise = sun.y / max(length(sun.xz), 1e-3);
  float lit = 1.0, t = 7.0;
  for (int i = 0; i < HILL_STEPS; i++) {
    vec2 q = local + dir * t;
    float hh = textureLod(tex, q * inv + 0.5, 0.0).r;
    lit = min(lit, 0.5 + (h + rise * t - hh) / (0.045 * t + 0.6));
    t *= HILL_GROW;
    if (t > maxDist) break;
  }
  return clamp(lit, 0.0, 1.0);
}`,x8=`
#define HILL_STEPS 7
#define HILL_GROW 1.75
attribute vec4 iA;
attribute vec4 iB;
attribute vec4 iC;
attribute vec3 aCol;
attribute vec3 aV;
uniform vec4 uIsle[64];
uniform vec2 uWind;
uniform float uTime;
uniform vec3 uSunDir;
uniform sampler2D uHill;
uniform vec4 uHillXf;
varying vec3 vCol;
varying vec4 vI;
varying vec3 vP;
varying vec3 vPN;
${b8}
vec3 yawBy(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z); }
vec3 tiltBy(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z); }
`;function S8(e){return`
  vP = transformed * iB.y + iB.z * 17.0;
  vPN = normal;
  ${e.tilt?`transformed = tiltBy(transformed, iB.w);`:``}
  ${e.lean?`
  float ay = aV.x / ${9 .toFixed(1)};
  transformed.x += iB.w * ${9 .toFixed(1)} * ay * (0.25 + 0.75 * ay);
  transformed.y *= 1.0 - iB.w * iB.w * 0.35 * ay;`:e.tilt||e.water?``:`transformed.y *= 0.84 + 0.34 * fract(iB.z * 7.3);`}
  transformed = yawBy(transformed * iB.y, iB.x);
  vec3 isle = uIsle[int(iA.w + 0.5)].xyz;
  vec3 root = iA.xyz + isle;
  float wl = length(uWind);
  vec2 wd = uWind / max(wl, 0.01);
  float gust = 0.55 + 0.45 * sin(uTime * 0.7 - dot(root.xz, wd) * 0.055 + sin(uTime * 0.23 + root.x * 0.01) * 2.0);
  float bendH = ${e.lean?`ay * ay`:`clamp(aV.x * 0.1, 0.0, 1.6)`};
  ${e.water?`
  float sw = sin(uTime * 0.9 + root.x * 0.35 + root.z * 0.2) * 0.22;
  transformed.xz += vec2(sw, sw * 0.6) * aV.y;`:`
  transformed.xz += wd * wl * gust * bendH * iB.y * ${e.bend.toFixed(4)};
  float fl = aV.y * (0.012 + 0.011 * wl) * ${e.flutter.toFixed(3)};
  transformed += fl * vec3(sin(uTime * 2.3 + aV.z + iB.z * 9.0), 1.3 * sin(uTime * 3.1 + aV.z * 2.0 + iB.z * 20.0), cos(uTime * 2.7 + aV.z)) * (0.5 + gust);
  transformed.xz += wd * aV.y * wl * 0.045 * gust * ${e.flutter.toFixed(3)};`}
  transformed += root;
  vCol = aCol;
  float hs = 1.0;
  if (uHillXf.w > 0.5) {
    vec2 lp = root.xz - uHillXf.xy;
    if (max(abs(lp.x), abs(lp.y)) * uHillXf.z < 0.48) hs = hillMarch(uHill, lp, uHillXf.z, iA.y + 4.0 * iB.y, uSunDir, 700.0);
  }
  vI = vec4(iC.z, iC.w, iB.z, hs);
  `}var C8=(e,t)=>`
  ${e?`objectNormal = tiltBy(objectNormal, iB.w);`:``}
  objectNormal = yawBy(objectNormal, iB.x);
  ${t>0?`objectNormal = normalize(objectNormal + ${t.toFixed(2)} * vec3(iC.x, sqrt(max(0.0, 1.0 - iC.x * iC.x - iC.y * iC.y)), iC.y));`:``}
`,w8=`
uniform sampler2D uNoise;
varying vec3 vCol;
varying vec4 vI;
varying vec3 vP;
varying vec3 vPN;
`;function T8(e,t){let n=t.tint??new W(1,1,1),r=(t.translucency??.75).toFixed(3);return oy({map:e,alphaTest:.45,side:2,roughness:.62,metalness:0},{key:`foliage-${t.key}`,uniforms:y8,vertexPars:x8,vertexNormal:C8(!1,t.ground??.5),vertexMain:S8({bend:t.bend,flutter:t.flutter,lean:!!t.lean,tilt:!1,water:t.water}),fragmentPars:w8,fragmentColor:`
        sceneMod *= vI.w;
        vec3 variety = mix(vec3(0.80, 0.96, 0.82), vec3(1.26, 1.08, 0.80), vI.y);
        variety = mix(variety, vec3(1.45, 1.02, 0.55), smoothstep(0.965, 0.99, vI.z) * 0.75);
        ${t.flowers?`
        float petal = smoothstep(0.04, 0.20, diffuseColor.r - diffuseColor.g);
        vec3 hue = vI.y < 0.42 ? vec3(0.62, 0.035, 0.045) : vI.y < 0.58 ? vec3(0.80, 0.24, 0.36) : vI.y < 0.72 ? vec3(0.78, 0.74, 0.66) : vec3(0.82, 0.36, 0.05);
        diffuseColor.rgb = mix(diffuseColor.rgb, hue * (0.55 + 0.75 * diffuseColor.r), petal);
        variety = mix(variety, vec3(1.0), petal);`:``}
        diffuseColor.rgb *= vCol * vI.x * variety * vec3(${n.r.toFixed(3)}, ${n.g.toFixed(3)}, ${n.b.toFixed(3)});`,fragmentNormal:`normal = normalize(vNormal);`,fragmentLight:`reflectedLight.indirectDiffuse *= 0.35 + 0.65 * min(1.0, dot(vCol, vec3(0.3333)));
        // Volume normals can face away from the viewer; fade the lobe there or it blows up at grazing angles.
        float facing = smoothstep(0.05, 0.55, dot(normal, normalize(vViewPosition)));
        reflectedLight.indirectSpecular *= 0.32 * vCol.g * facing; reflectedLight.directSpecular *= 0.2 * vCol.g * facing;`,translucency:`vec3(1.12, 1.0, 0.42) * ${r}`})}function E8(e,t){let n=new Su({side:2});return e&&(n.map=e,n.alphaTest=.45),n.onBeforeCompile=e=>{Object.assign(e.uniforms,X,y8),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${x8}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${S8({bend:t.bend,flutter:t.flutter,lean:!!t.lean,tilt:!!t.tilt})}`)},n.customProgramCacheKey=()=>`isle-depth-${t.key}`,n}function ex(e){return oy({color:0xffffff,roughness:.92},{key:`bark-${e.key}`,uniforms:y8,vertexPars:x8+`varying vec2 vBark;`,vertexNormal:C8(!1,0),vertexMain:`vBark = uv;
${S8({bend:e.bend,flutter:0,lean:e.lean,tilt:!1})}`,fragmentPars:w8+`varying vec2 vBark;`,fragmentColor:`
        sceneMod *= vI.w;
        vec4 bn = texture2D(uNoise, vec2(vBark.x * 0.5 + vI.z, vBark.y * 3.0));
        vec4 bf = texture2D(uNoise, vec2(vBark.x * 0.12 + vI.z * 3.0, vBark.y * 2.2));
        float ring = ${e.rings?`abs(fract(vBark.y * 46.0 + bn.r * 0.9) - 0.5) * 2.0`:`bf.a`};
        ring = smoothstep(0.0, 0.35, ring);
        float barkH = ring * 0.5 + bn.g * 0.7;
        vec3 bark = mix(vec3(0.10, 0.080, 0.060), ${e.rings?`vec3(0.285, 0.25, 0.205)`:`vec3(0.215, 0.178, 0.132)`}, clamp(0.12 + 0.30 * ring + 1.15 * (bn.r - 0.3) + 0.3 * (bn.g - 0.5), 0.0, 1.0));
        bark = mix(bark, vec3(0.10, 0.12, 0.055), smoothstep(0.55, 0.75, bf.r) * 0.45);
        diffuseColor.rgb = bark * vCol;`,fragmentNormal:`
        { vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
          float hx = dFdx(barkH), hy = dFdy(barkH);
          float det = dot(dx, cross(dy, normal));
          float amt = 0.016 * exp(-length(vViewPosition) * 0.05);
          vec3 g = sign(det) * (hx * cross(dy, normal) + hy * cross(normal, dx));
          normal = normalize(abs(det) * normal - amt * g); }`})}var tx=`
vec3 rockAlbedo(vec4 a, vec4 b, float strata, float up) {
  vec3 c = mix(vec3(0.085, 0.076, 0.068), vec3(0.27, 0.235, 0.195), clamp(a.r * 1.5 - 0.25, 0.0, 1.0));
  c = mix(c, vec3(0.33, 0.255, 0.175), smoothstep(0.55, 0.85, strata) * 0.4);
  c *= 0.62 + 0.55 * b.g + 0.35 * (b.a - 0.4);
  c = mix(c, vec3(0.42, 0.41, 0.34), smoothstep(0.62, 0.78, b.r) * 0.3 * up);
  return c;
}`;function nx(){return oy({color:0xffffff,roughness:.9},{key:`isle-rock`,uniforms:y8,vertexPars:x8,vertexNormal:C8(!0,0),vertexMain:S8({bend:0,flutter:0,lean:!1,tilt:!0}),fragmentPars:`uniform float uWetLevel;
${w8}
${tx}
        vec4 tri(vec3 p, vec3 w, float s) { return texture2D(uNoise, p.zy * s) * w.x + texture2D(uNoise, p.xz * s) * w.y + texture2D(uNoise, p.xy * s) * w.z; }
        float rockRelief(vec3 p, vec3 w) { vec4 a = tri(p, w, 0.43), b = tri(p, w, 1.7); return a.a * 0.6 + b.r * 0.2 + b.g * 0.07; }`,fragmentColor:`
        sceneMod *= vI.w;
        vec3 tw = pow(abs(normalize(vPN)), vec3(4.0)); tw /= tw.x + tw.y + tw.z;
        vec4 ra = tri(vP, tw, 0.11), rb = tri(vP, tw, 0.43), rc = tri(vP, tw, 1.7);
        float strata = 0.5 + 0.5 * sin(vP.y * 7.0 + ra.r * 9.0);
        vec3 rk = rockAlbedo(ra, vec4(rb.r, rc.g, rb.b, rb.a), strata, clamp(vPN.y, 0.0, 1.0));
        rk = mix(rk, vec3(0.055, 0.075, 0.025), smoothstep(0.5, 0.75, ra.r + 0.35 * vPN.y) * 0.55 * smoothstep(2.5, 6.0, scenePos.y));
        float wetR = smoothstep(uWetLevel + 0.55 + ra.r * 0.5, uWetLevel - 0.15, scenePos.y);
        rk *= mix(1.0, 0.42, wetR);
        rk = mix(rk, vec3(0.055, 0.062, 0.03), wetR * 0.45);
        diffuseColor.rgb = rk * vCol * (0.85 + 0.35 * vI.z);`,fragmentRoughness:`roughnessFactor = mix(0.88, 0.34, wetR);`,fragmentNormal:`
        { vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
          float e = 0.02 + length(vViewPosition) * 0.001;
          vec3 gp = (vec3(rockRelief(vP + vec3(e, 0.0, 0.0), tw), rockRelief(vP + vec3(0.0, e, 0.0), tw), rockRelief(vP + vec3(0.0, 0.0, e), tw)) - rockRelief(vP, tw)) / e;
          float hx = dot(gp, dFdx(vP)), hy = dot(gp, dFdy(vP));
          float det = dot(dx, cross(dy, normal));
          float amt = 0.16;
          vec3 g = sign(det) * (hx * cross(dy, normal) + hy * cross(normal, dx));
          normal = normalize(abs(det) * normal - amt * g); }`})}var rx={brain:`float m = 0.5 + 0.5 * sin(ctri(p, w, 0.42).r * 62.0); return smoothstep(0.1, 0.75, m) * 0.030;`,stag:`return ctri(p, w, 2.6).b * 0.010 + ctri(p, w, 0.6).r * 0.02;`,table:`return ctri(p, w, 2.1).b * 0.016 + ctri(p, w, 0.5).a * 0.05;`,fan:`return 0.0;`};function ix(e,t){return oy({color:0xffffff,roughness:.78,side:e?2:0,...e?{map:e,alphaTest:.4}:{}},{key:`coral-${t}`,uniforms:y8,vertexPars:x8,vertexNormal:C8(!1,0),vertexMain:S8({bend:0,flutter:0,lean:!1,tilt:!1,water:!0}),fragmentPars:`${w8}
        vec4 ctri(vec3 p, vec3 w, float s) { return texture2D(uNoise, p.zy * s) * w.x + texture2D(uNoise, p.xz * s) * w.y + texture2D(uNoise, p.xy * s) * w.z; }
        float coralRelief(vec3 p, vec3 w) { ${rx[t]} }`,fragmentColor:`
        vec3 cw = pow(abs(normalize(vPN)), vec3(3.0)); cw /= cw.x + cw.y + cw.z;
        float relief0 = coralRelief(vP, cw);
        // Living reefs are mostly brown and olive, with a few rose and mauve colonies. Water shifts all of them towards blue.
        vec3 pal = vI.y < 0.24 ? vec3(0.62, 0.37, 0.15) : vI.y < 0.44 ? vec3(0.50, 0.40, 0.17) : vI.y < 0.56 ? vec3(0.72, 0.36, 0.28)
          : vI.y < 0.64 ? vec3(0.50, 0.31, 0.38) : vI.y < 0.84 ? vec3(0.68, 0.45, 0.15) : vec3(0.36, 0.38, 0.19);
        vec4 cn = ctri(vP, cw, 1.3), cm = ctri(vP, cw, 0.24);
        diffuseColor.rgb *= pal * vCol * (0.55 + 0.9 * cn.g) * (0.8 + 0.4 * vI.z) * (0.7 + 0.6 * cm.r);
        ${t===`brain`?`diffuseColor.rgb *= mix(vec3(0.60, 0.66, 0.56), vec3(1.10, 1.06, 1.0), relief0 / 0.030);`:``}
        // Algae and shade gather low on the colony, fresh growth at the tips is pale.
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.58, 0.50), smoothstep(1.1, 1.5, vCol.g) * 0.75);`,fragmentNormal:e?`normal = normalize(vNormal);`:`
        { vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
          float e = 0.006 + length(vViewPosition) * 0.0012;
          vec3 gp = (vec3(coralRelief(vP + vec3(e, 0.0, 0.0), cw), coralRelief(vP + vec3(0.0, e, 0.0), cw), coralRelief(vP + vec3(0.0, 0.0, e), cw)) - relief0) / e;
          float det = dot(dx, cross(dy, normal));
          vec3 g = sign(det) * (dot(gp, dFdx(vP)) * cross(dy, normal) + dot(gp, dFdy(vP)) * cross(normal, dx));
          normal = normalize(abs(det) * normal - 0.34 * g); }`,translucency:e?.55:void 0})}var ax=`vec3(1.0, 0.56, 0.22)`,ox={pars:`
    #define HILL_STEPS 9
    #define HILL_GROW 1.6
    uniform vec3 uSunDir;
    uniform sampler2D uHill;
    uniform vec4 uHillXf;
    varying float vHS;
    ${b8}`,main:`
    vHS = 1.0;
    vec3 wp = (modelMatrix * vec4(transformed, 1.0)).xyz;
    if (uHillXf.w > 0.5) {
      vec2 lp = wp.xz - uHillXf.xy;
      if (max(abs(lp.x), abs(lp.y)) * uHillXf.z < 0.48) vHS = hillMarch(uHill, lp, uHillXf.z, wp.y + 0.6, uSunDir, 700.0);
    }`};function sx(){return oy({color:0xffffff,roughness:.85},{key:`isle-timber`,uniforms:y8,vertexPars:`attribute vec4 aT; varying vec4 vT; varying vec2 vG;
${ox.pars}`,vertexMain:`vT = aT; vG = uv;
${ox.main}`,fragmentPars:`
        uniform sampler2D uNoise;
        uniform float uLamp;
        uniform float uWetLevel;
        varying vec4 vT;
        varying vec2 vG;
        varying float vHS;
        float timberH, timberAmt;`,fragmentColor:`
        sceneMod *= vHS;
        float kind = floor(vT.a * 255.0 + 0.5);
        vec3 tint = vT.rgb * 1.992;
        vec4 g0 = texture2D(uNoise, vG * vec2(0.16, 1.9)), g1 = texture2D(uNoise, vG * vec2(0.9, 9.0)), g2 = texture2D(uNoise, vG * 0.55 + 0.4);
        float grain = 0.5 * g0.r + 0.3 * g1.r + 0.2 * g1.g;
        // Fine cracks follow the grain.
        float crack = smoothstep(0.40, 0.30, g1.r) * smoothstep(0.42, 0.62, g0.g);
        vec3 col;
        float rough = 0.86;
        timberH = 0.0; timberAmt = 0.0;
        if (kind < 0.5) {
          col = mix(vec3(0.115, 0.082, 0.054), vec3(0.37, 0.305, 0.235), smoothstep(0.28, 0.72, grain));
          col = mix(col, vec3(dot(col, vec3(0.34))) * vec3(1.05, 1.02, 0.96), 0.35);
          col *= 1.0 - 0.62 * crack;
          col = mix(col, vec3(0.075, 0.09, 0.04), smoothstep(0.62, 0.8, g2.r) * 0.4);
          float wetT = smoothstep(uWetLevel + 0.35 + 0.3 * g2.r, uWetLevel - 0.2, scenePos.y);
          col *= mix(1.0, 0.36, wetT);
          col = mix(col, vec3(0.05, 0.062, 0.028), wetT * 0.5);
          rough = mix(0.86, 0.4, wetT);
          timberH = grain - crack * 0.5; timberAmt = 0.010;
        } else if (kind < 1.5) {
          col = vec3(0.085, 0.082, 0.078) * (0.7 + 0.6 * g2.g);
          rough = 0.5;
        } else if (kind < 2.5) {
          float s = texture2D(uNoise, vG * vec2(0.35, 6.5)).r;
          col = mix(vec3(0.13, 0.095, 0.05), vec3(0.47, 0.375, 0.215), smoothstep(0.25, 0.7, s)) * (0.8 + 0.3 * g2.r);
          rough = 0.95;
          timberH = s; timberAmt = 0.02;
        } else if (kind < 3.5) {
          col = vec3(0.5, 0.42, 0.3);
          rough = 0.12;
        } else {
          col = mix(vec3(0.060, 0.043, 0.030), vec3(0.125, 0.092, 0.064), smoothstep(0.3, 0.7, 0.7 * g0.r + 0.3 * g1.r));
          rough = 0.8;
        }
        diffuseColor.rgb = col * tint;`,fragmentRoughness:`roughnessFactor = rough;`,fragmentNormal:`
        if (timberAmt > 0.0) {
          vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
          float hx = dFdx(timberH), hy = dFdy(timberH), det = dot(dx, cross(dy, normal));
          vec3 g = sign(det) * (hx * cross(dy, normal) + hy * cross(normal, dx));
          normal = normalize(abs(det) * normal - timberAmt * exp(-length(vViewPosition) * 0.12) * g);
        }`,fragmentLight:`if (kind > 2.5 && kind < 3.5) reflectedLight.directDiffuse += ${ax} * uLamp * 1.6;`})}function cx(e){let t=oy({color:0xffffff,roughness:.7,transparent:!0,depthWrite:!1},{key:`isle-lettering`,uniforms:{...y8,uInk:{value:e}},vertexPars:`varying vec2 vInk;
${ox.pars}`,vertexMain:`vInk = uv;
${ox.main}`,fragmentPars:`uniform sampler2D uInk; varying vec2 vInk; varying float vHS;`,fragmentColor:`sceneMod *= vHS; diffuseColor = vec4(0.74, 0.68, 0.54, texture2D(uInk, vInk).r);`});return t.polygonOffset=!0,t.polygonOffsetFactor=t.polygonOffsetUnits=-1,t}function lx(e){return sy({color:0xffffff,roughness:1,specularIntensity:1},{key:`isle-terrain`,uniforms:{...y8,...e},vertexPars:`
        attribute vec4 iT;
        attribute vec2 aOdd;
        uniform sampler2D uH;
        uniform float uHx;
        varying vec2 vL;`,vertexNormal:`
        vec2 lp = iT.xy + position.xz * iT.z;
        vec3 camL = cameraPosition - modelMatrix[3].xyz;
        float dd = distance(vec3(lp.x, textureLod(uH, lp * uHx + 0.5, 0.0).r, lp.y), camL);
        lp -= aOdd * iT.z * smoothstep(iT.w * 0.72, iT.w * 0.97, dd);
        vec4 TT = textureLod(uH, lp * uHx + 0.5, 0.0);
        objectNormal = vec3(TT.g, sqrt(max(0.0, 1.0 - TT.g * TT.g - TT.b * TT.b)), TT.b);
        vL = lp;`,vertexMain:`transformed = vec3(lp.x, TT.r - position.y * iT.z * 0.06, lp.y);`,fragmentPars:`
        #define HILL_STEPS 13
        #define HILL_GROW 1.42
        #define TRAIL_REACH ${6 .toFixed(1)}
        #define LITTER_SCALE 0.93
        uniform sampler2D uH;
        uniform float uHx;
        uniform sampler2D uNoise;
        uniform sampler2D uLitter;
        uniform sampler2D uTrail;
        uniform vec4 uTrailXf;
        uniform float uLamp;
        uniform float uWetLevel;
        varying vec2 vL;
        ${b8}
        ${tx}
        float tHeight, tRough;
        float leafRelief(vec2 p) { return texture2D(uLitter, p * LITTER_SCALE).a; }
        vec3 tN;
        float sandRelief(vec2 p, float wave) {
          vec4 a = texture2D(uNoise, p * 0.23), b = texture2D(uNoise, p * 1.9);
          float w = texture2D(uNoise, p * 0.011).r * 26.0;
          float r = sin(p.x * 11.0 + p.y * 4.6 + w + a.r * 3.0) * smoothstep(0.40, 0.70, texture2D(uNoise, p * 0.029 + 0.5).r);
          return a.r * 0.062 + texture2D(uNoise, p * 0.71 + 0.3).r * 0.030 + b.r * 0.010 + b.g * 0.004 + r * 0.009 * wave;
        }
        float reefRelief(vec2 p) {
          return texture2D(uNoise, p * 0.21).b * 0.22 + texture2D(uNoise, p * 0.71 + 0.3).a * 0.13 + texture2D(uNoise, p * 1.31).b * 0.035;
        }
        float cliffRelief(vec2 p) {
          return texture2D(uNoise, p * vec2(0.041, 0.016)).a * 2.6 + texture2D(uNoise, p * vec2(0.05, 0.075) + 0.2).a * 0.8 + texture2D(uNoise, p * vec2(0.24, 0.33)).a * 0.34 + texture2D(uNoise, p * 1.1).r * 0.07;
        }
        float crownRelief(vec2 p) {
          return texture2D(uNoise, p * 0.0064).b * 5.2 + texture2D(uNoise, p * 0.021 + 0.37).b * 1.7;
        }`,fragmentColor:`
        vec4 T = texture2D(uH, vL * uHx + 0.5);
        tHeight = T.r;
        tN = normalize(vec3(T.g, sqrt(max(0.0, 1.0 - T.g * T.g - T.b * T.b)), T.b));
        float slope = 1.0 - tN.y, vd = length(vViewPosition);
        vec4 n0 = texture2D(uNoise, vL * 0.0051), n1 = texture2D(uNoise, vL * 0.037), n2 = texture2D(uNoise, vL * 0.21), n3 = texture2D(uNoise, vL * 1.31);
        float near1 = exp(-vd * 0.02), near2 = exp(-vd * 0.004);
        float cover = T.a;
        float under = step(tHeight, 0.0);

        // Sand: pale coral beach, darkened and smoothed by the last swash.
        float wetLine = uWetLevel + (n0.r - 0.5) * 0.34 + (n1.r - 0.5) * 0.10;
        float wet = smoothstep(wetLine + 0.16, wetLine - 0.10, tHeight);
        vec3 sand = mix(vec3(0.45, 0.355, 0.235), vec3(0.58, 0.485, 0.35), clamp(n0.r * 0.9 + n1.r * 0.5 - 0.2, 0.0, 1.0));
        vec4 n4 = texture2D(uNoise, vL.yx * 5.3), n5 = texture2D(uNoise, vL * 0.71 + 0.3);
        float grit = near1 * smoothstep(0.80, 0.90, n4.b) * smoothstep(0.52, 0.66, n5.r);
        sand *= 0.80 + 0.30 * n2.r + (0.34 * (n3.g - 0.5) + 0.42 * (n4.g - 0.5)) * near2 + 0.10 * (n5.r - 0.5);
        sand = mix(sand, mix(vec3(0.09, 0.065, 0.04), vec3(0.72, 0.68, 0.62), step(0.5, n5.g)), grit * 0.65);
        float strand = exp(-pow((tHeight - uWetLevel - 0.42 - (n1.r - 0.5) * 0.35) * 7.0, 2.0)) * smoothstep(0.50, 0.66, n5.r) * smoothstep(0.45, 0.7, n3.r + 0.25 * n4.g);
        sand = mix(sand, vec3(0.13, 0.095, 0.06), strand * 0.5);
        sand *= mix(vec3(1.0), vec3(0.47, 0.43, 0.39), wet);
        vec3 col = sand;
        tRough = mix(0.96, 0.30, wet * smoothstep(-0.05, 0.12, tHeight));

        // Jungle floor and grass.
        vec3 litter = mix(vec3(0.085, 0.066, 0.038), vec3(0.20, 0.155, 0.085), n2.r) * (0.7 + 0.6 * n3.g);
        vec3 grass = mix(vec3(0.052, 0.078, 0.021), vec3(0.135, 0.155, 0.045), n1.r * 0.7 + n2.r * 0.4);
        // Up close the forest floor is made of single leaves, thinned out where moss and low grass grow.
        float close = smoothstep(26.0, 7.0, vd);
        vec4 lf = texture2D(uLitter, vL * LITTER_SCALE);
        float mossy = smoothstep(0.40, 0.66, n1.r + 0.35 * (n2.r - 0.5));
        litter = mix(litter, (lf.rgb * lf.rgb * 1.05 + lf.rgb * 0.07) * (0.7 + 0.6 * n5.r), close * 0.85);
        grass = mix(grass, mix(grass * (0.55 + 0.9 * n5.g), litter, smoothstep(0.66, 0.80, lf.a + 0.4 * (n5.r - 0.5)) * 0.8), close * 0.8);
        vec3 floorC = mix(litter, grass, mossy);
        float crownB = texture2D(uNoise, vL * 0.0064).b, crownS = texture2D(uNoise, vL * 0.021 + 0.37).b;
        vec3 canopy = mix(vec3(0.022, 0.040, 0.012), vec3(0.082, 0.115, 0.032), clamp(crownB * 0.85 + crownS * 0.45 - 0.25 + (n0.r - 0.5) * 0.5, 0.0, 1.0));
        canopy = mix(canopy, canopy * vec3(1.35, 1.08, 0.7), smoothstep(0.5, 0.75, n0.g));
        // Sand only belongs near the shore; bare hillsides are soil and low scrub.
        float hill = smoothstep(3.2, 6.5, tHeight + (n1.r - 0.5) * 2.0);
        float farC = smoothstep(90.0, 420.0, vd) * smoothstep(0.4, 0.85, max(cover, hill * 0.8));
        vec3 green = mix(floorC * 0.8, canopy, farC);
        vec2 tq = (vL - uTrailXf.xy) * uTrailXf.z;
        vec2 trail = uTrailXf.w > 0.5 && min(tq.x, tq.y) > 0.0 && max(tq.x, tq.y) < 1.0 ? textureLod(uTrail, tq, 0.0).rg : vec2(1.0, 0.0);
        // Sand does not stay on steep ground: where the hill or a path cuts into the back of a beach, soil shows.
        float bank = smoothstep(0.035, 0.12, slope) * smoothstep(1.7, 2.6, tHeight);
        float greenM = smoothstep(0.12, 0.62, max(max(cover, hill), bank * 0.8) + (n1.r - 0.5) * 0.5 + (n2.r - 0.5) * 0.35) * (1.0 - under);
        col = mix(col, green, greenM);
        tRough = mix(tRough, 0.95, cover * (1.0 - under));

        // Bare rock on steep ground.
        vec3 aw = abs(tN); vec2 side = vec2(aw.x > aw.z ? vL.y : vL.x, tHeight);
        vec4 r1 = texture2D(uNoise, side * vec2(0.045, 0.07)), r2 = texture2D(uNoise, side * vec2(0.24, 0.33)), r3 = texture2D(uNoise, side * 1.1);
        float strata = 0.5 + 0.5 * sin(tHeight * 1.5 + r1.r * 9.0 + n0.r * 8.0);
        vec3 rock = rockAlbedo(r1, vec4(r2.r, r3.g, r2.b, r2.a), strata, tN.y);
        float shoreRock = smoothstep(14.0, 3.0, tHeight);
        float rockMask = smoothstep(mix(0.41, 0.24, shoreRock), mix(0.56, 0.36, shoreRock), slope + (n1.r - 0.5) * 0.22 + (n2.r - 0.5) * 0.12 + (r1.a - 0.5) * 0.12);
        rock = mix(rock, vec3(0.05, 0.072, 0.022), smoothstep(0.42, 0.7, n1.r + r2.r * 0.3) * 0.65 * smoothstep(3.0, 9.0, tHeight));
        rock *= mix(1.0, 0.45, smoothstep(uWetLevel + 1.0, uWetLevel - 0.2, tHeight));

        // Footpath: packed earth, bare and pale in the middle, with leaves gathering at its ragged edges.
        float pathM = 0.0, glow = trail.g * uLamp;
        if (trail.r < 0.6) {
          float pd = trail.r * TRAIL_REACH + (n2.r - 0.5) * 0.9 + (n5.r - 0.5) * 0.55 + (n3.r - 0.5) * 0.22;
          pathM = smoothstep(1.32, 0.86, pd) * (1.0 - farC * 0.85);
          vec3 earth = mix(vec3(0.135, 0.092, 0.056), vec3(0.285, 0.215, 0.145), clamp(0.9 * smoothstep(1.0, 0.1, pd) + 0.9 * (n5.r - 0.5) + 0.35 * (n3.g - 0.5) + 0.12, 0.0, 1.0));
          earth *= 0.80 + 0.42 * n4.g;
          float pebble = smoothstep(0.66, 0.84, n4.b) * smoothstep(0.46, 0.62, n5.b + 0.2 * n2.g);
          earth = mix(earth, vec3(0.30, 0.27, 0.23) * (0.7 + 0.7 * n5.g), pebble * 0.55 * close);
          earth = mix(earth, litter, smoothstep(0.62, 0.80, lf.a) * smoothstep(0.35, 1.0, pd) * close * greenM);
          // On the beach the path is only trodden sand.
          vec3 trodden = sand * mix(vec3(0.62, 0.57, 0.50), vec3(0.84, 0.81, 0.77), smoothstep(0.35, 0.65, n5.r + 0.4 * (n3.g - 0.5)));
          col = mix(col, mix(trodden, earth, greenM), pathM);
          rockMask *= 1.0 - pathM;
        }
        col = mix(col, rock, rockMask);
        tRough = mix(tRough, 0.88, rockMask);

        // Sea bed: rippled pale sand, patch reef, deep slope.
        float reefM = under * smoothstep(0.46, 0.72, cover + (n1.r - 0.5) * 0.9 + (n2.a - 0.5) * 0.45);
        vec3 reefC = mix(vec3(0.105, 0.085, 0.048), vec3(0.25, 0.20, 0.13), n2.b * 0.8 + n3.g * 0.3);
        reefC = mix(reefC, vec3(0.23, 0.125, 0.12), smoothstep(0.55, 0.72, n1.g + 0.2 * n2.r) * 0.6);
        reefC = mix(reefC, vec3(0.135, 0.13, 0.06), smoothstep(0.5, 0.75, n2.r) * 0.55);
        reefC *= 0.68 + 0.42 * n5.a + 0.35 * (n3.b - 0.4) + 0.4 * (n4.g - 0.5) * near2;
        reefC = mix(reefC, vec3(0.46, 0.42, 0.36), smoothstep(0.62, 0.8, n5.r) * 0.45);
        vec3 bed = mix(sand * vec3(1.9, 2.05, 2.25), reefC, reefM);
        bed = mix(bed, vec3(0.32, 0.31, 0.27), smoothstep(-6.0, -30.0, tHeight) * (1.0 - reefM));
        col = mix(col, bed, under * smoothstep(0.0, -0.35, tHeight));

        // Relief normals: central differences on procedural height fields.
        float sandy = (1.0 - rockMask) * (1.0 - smoothstep(0.2, 0.6, cover) * (1.0 - under));
        if (near2 > 0.02) {
          float e = 0.045 + vd * 0.0016;
          float wv = mix(0.25, 1.5, smoothstep(0.1, -0.8, tHeight)) * (1.0 - wet * (1.0 - under) * 0.8);
          float h0 = sandRelief(vL, wv), hx = sandRelief(vL + vec2(e, 0.0), wv), hz = sandRelief(vL + vec2(0.0, e), wv);
          vec2 g = vec2(hx - h0, hz - h0) / e;
          tN = normalize(tN - vec3(g.x, 0.0, g.y) * near2 * mix(0.35, 1.0, sandy) * mix(1.0, 0.25, wet * (1.0 - under)));
        }
        float leafy = close * greenM * (1.0 - rockMask) * (1.0 - pathM * 0.88) * (1.0 - 0.6 * mossy);
        if (leafy > 0.01) {
          float e = 0.012 + vd * 0.0012;
          vec2 g = vec2(leafRelief(vL + vec2(e, 0.0)), leafRelief(vL + vec2(0.0, e))) - lf.a;
          tN = normalize(tN - vec3(g.x, 0.0, g.y) / e * leafy * 0.011);
        }
        if (reefM > 0.01 && near2 > 0.05) {
          float e = 0.03 + vd * 0.0014;
          vec2 g = vec2(reefRelief(vL + vec2(e, 0.0)), reefRelief(vL + vec2(0.0, e))) - reefRelief(vL);
          tN = normalize(tN - vec3(g.x, 0.0, g.y) / e * reefM * near2 * 0.5);
        }
        float bumpF = max(farC, 0.0);
        if (bumpF > 0.01 || reefM > 0.01) {
          float e = 1.6;
          float s = mix(bumpF, 0.55, reefM);
          float h0 = crownRelief(vL), hx = crownRelief(vL + vec2(e, 0.0)), hz = crownRelief(vL + vec2(0.0, e));
          tN = normalize(tN - vec3(hx - h0, 0.0, hz - h0) / e * s * 0.9);
        }
        diffuseColor.rgb = col;
        if (tHeight > -3.0) sceneMod *= hillMarch(uH, vL, uHx, tHeight + 0.6, uSunDir, 1000.0);`,fragmentRoughness:`roughnessFactor = tRough;`,fragmentNormal:`
        normal = normalize((viewMatrix * vec4(tN, 0.0)).xyz);
        if (rockMask > 0.01) {
          float e = 0.08 + vd * 0.0012;
          vec2 g = vec2(cliffRelief(side + vec2(e, 0.0)), cliffRelief(side + vec2(0.0, e))) - cliffRelief(side);
          g *= rockMask / e;
          vec3 axis = aw.x > aw.z ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
          vec3 rn = normalize(tN - (axis * g.x + vec3(0.0, 1.0, 0.0) * g.y) * 0.85);
          normal = normalize((viewMatrix * vec4(rn, 0.0)).xyz);
        }`,fragmentLight:`{ float shadeC = 1.0 - 0.4 * smoothstep(0.55, 0.95, cover) * (1.0 - under) * (1.0 - farC);
        // What does get there has passed through leaves.
        reflectedLight.indirectDiffuse *= shadeC * mix(vec3(1.0), vec3(1.20, 1.12, 0.70), smoothstep(0.55, 0.95, cover) * (1.0 - under) * close); reflectedLight.indirectSpecular *= shadeC * mix(0.5, 1.0, wet);
        reflectedLight.directDiffuse += diffuseColor.rgb * RECIPROCAL_PI * ${ax} * glow * 0.9; }`})}var ux={palm:.24,treeA:.3,treeB:.3,rock:.78,slab:.95},dx=.55,fx=1500;function px(e,t){let n=new Co;return n.setAttribute(`position`,new ao(e.position,3)),n.setAttribute(`normal`,new ao(e.normal,3)),n.setAttribute(`uv`,new ao(e.uv,2)),n.setAttribute(`aT`,new ao(e.tint,4,!0)),n.setIndex(new ao(e.index,1)),n.boundingSphere=new po(new V(0,60,0),t),n}var mx=class{data;plants;group=new _i;trail;trailXf;ink;text;solids=new Map;constructor(e,t,n,r,i){this.data=e,this.plants=t;let{trails:a,built:s}=e;this.trail=new oc(a.field,a.fieldSize,a.fieldSize,k,l),this.trail.minFilter=this.trail.magFilter=o,this.trail.needsUpdate=!0,this.trailXf=new U(a.fieldX,a.fieldZ,1/a.fieldExtent,1),this.ink=new oc(s.text.pixels,s.text.width,s.text.height,D,l),this.ink.minFilter=c,this.ink.magFilter=o,this.ink.generateMipmaps=!0,this.ink.anisotropy=8,this.ink.needsUpdate=!0;let u=new rc(px(s.mesh,n*.6),r);u.castShadow=i,u.receiveShadow=!0,u.layers.enable(cy.REFLECT),u.layers.enable(cy.REFRACT),this.text=new rc(px(s.text,n*.6),cx(this.ink)),this.text.receiveShadow=!0,this.group.add(u,this.text)}show(e){this.group.visible=e<fx}floorAt(e,t,n){let r=this.data.built.floors,i=-1/0;for(let a=0;a<r.length;a+=7){let o=e-r[a],s=t-r[a+1],c=Math.sin(r[a+2]),l=Math.cos(r[a+2]);if(Math.abs(o*l+s*c)>r[a+3])continue;let u=o*c-s*l;if(Math.abs(u)>r[a+4])continue;let d=r[a+5]+(r[a+6]-r[a+5])*(u/r[a+4]+1)*.5;d<=n+dx&&d>i&&(i=d)}return i}onPath(e,t){let n=this.data.trails,r=n.fieldSize/n.fieldExtent,i=Math.floor((e-n.fieldX)*r),a=Math.floor((t-n.fieldZ)*r);return i>=0&&a>=0&&i<n.fieldSize&&a<n.fieldSize&&n.field[(a*n.fieldSize+i)*2]*6<408}push(e,t,n){let r=!1,i=(t,n,i)=>{let a=e.x-t,o=e.z-n,s=Math.hypot(a,o);s>=i||s<1e-4||(e.x=t+a/s*i,e.z=n+o/s*i,r=!0)},a=this.data.built.walls;for(let r=0;r<2;r++){for(let r=0;r<a.length;r+=7){if(t+1.5<a[r+5]||t+.3>a[r+6])continue;let o=a[r],s=a[r+1],c=a[r+2]-o,l=a[r+3]-s,u=a[r+4]+n;if(Math.abs(e.x-o)>u+Math.abs(c)||Math.abs(e.z-s)>u+Math.abs(l))continue;let d=c*c+l*l,f=d?K(((e.x-o)*c+(e.z-s)*l)/d):0;i(o+c*f,s+l*f,u)}this.near(e.x,e.z,1,(e,r)=>{Math.abs(e[r+2]-t)<3&&i(e[r],e[r+1],e[r+3]+n)})}return r}canopy(e,t,n){let r=0;return this.near(e,t,9,(i,a)=>{if(i[a+4]<=0||i[a+2]+i[a+4]*1.6<n)return;let o=Math.hypot(i[a]-e,i[a+1]-t)/i[a+4];o<1.25&&(r+=.75*(1-Math.max(0,o-.55)/.7))}),Math.min(1,r)}near(e,t,n,r){for(let i=Math.floor((t-n)/64);i<=Math.floor((t+n)/64);i++)for(let a=Math.floor((e-n)/64);a<=Math.floor((e+n)/64);a++){let o=this.cell(a,i);for(let i=0;i<o.length;i+=5)Math.abs(o[i]-e)<n+6&&Math.abs(o[i+1]-t)<n+6&&r(o,i)}}cell(e,t){let n=t*4096+e,r=this.solids.get(n);if(r)return r;let i=[],a=e*64,o=t*64;for(let e of this.plants){let t=ux[e.species];if(!t)continue;let n=e.species===`treeA`?4.6:e.species===`treeB`?5.3:0;for(let r=0;r<e.cells.length;r+=4)if(!(Math.abs(e.cells[r]-a-32)>64||Math.abs(e.cells[r+1]-o-32)>64))for(let s=e.cells[r+2];s<e.cells[r+2]+e.cells[r+3];s++){let r=s*12,c=e.inst[r],l=e.inst[r+2],u=e.inst[r+5];c<a||l<o||c>=a+64||l>=o+64||!n&&e.species!==`palm`&&u<.5||i.push(c,l,e.inst[r+1],t*u,n*u)}}return r=new Float32Array(i),this.solids.set(n,r),r}seat(e,t,n){let r=this.data.built.seats,i=2.3,a=-1;for(let o=0;o<r.length;o+=4){let s=Math.hypot(r[o]-e,r[o+2]-t);s<i&&Math.abs(r[o+1]-.46-n)<.8&&(i=s,a=o)}return a<0?null:{x:r[a],y:r[a+1],z:r[a+2],yaw:r[a+3]}}dispose(){for(let e of this.group.children)e.geometry.dispose();this.text.material.dispose(),this.ink.dispose(),this.trail.dispose(),this.group.removeFromParent()}},hx=3200,gx=14e3,_x=4200,vx=6500,yx=12742e3,bx={x:Math.sin(Eb.home.bearing)*Eb.home.distance,z:-Math.cos(Eb.home.bearing)*Eb.home.distance},xx=512,Sx=160,Cx=16,wx=[`Halcyon`,`Lantern`,`Driftwood`,`Saltwind`,`Morningtide`,`Pearlwater`,`Quiet`,`Amber`,`Seaglass`,`Windrose`,`Lullaby`,`Starfall`,`Coralmist`,`Farewell`,`Evenfall`,`Softshore`,`Heron`,`Moonwake`,`Palmshade`,`Idle`,`Tern`,`Longsummer`,`Blue Hour`,`Slow Water`],Tx=[`Cay`,`Key`,`Sands`,`Spit`],Ex=[`Island`,`Isle`,`Haven`,`Head`,`Rest`],e5=[[64,130],[32,520],[16,7e3],[8,1e9]],t5=null;function n5(e){return(t5??=e5.map(([e])=>{let t=[],n=[],r=[],i=e+1;for(let r=0;r<=e;r++)for(let i=0;i<=e;i++)t.push(i/e,0,r/e),n.push(i&1?1/e:0,r&1?1/e:0);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let e=t*i+n;r.push(e,e+i,e+1,e+1,e+i,e+i+1)}let a=(i,a)=>{let o=t.length/3;for(let r=0;r<=e;r++){let e=i(r);t.push(t[e*3],1,t[e*3+2]),n.push(n[e*2],n[e*2+1])}for(let t=0;t<e;t++){let e=i(t),n=i(t+1),s=o+t,c=o+t+1;a?r.push(e,n,s,n,c,s):r.push(e,s,n,n,s,c)}};a(e=>e,!1),a(t=>e*i+t,!0),a(e=>e*i,!0),a(t=>t*i+e,!1);let o=new Co;return o.setAttribute(`position`,new co(t,3)),o.setAttribute(`normal`,new co(new Float32Array(t.length),3)),o.setAttribute(`aOdd`,new co(n,2)),o.setIndex(r),o}))[e]}var r5=class{extent;root=new _i;uniforms;material;meshes;chunks=[];size;constructor(e,t){this.extent=e,this.uniforms={uH:{value:null},uHx:{value:1/e},uTrail:{value:null},uTrailXf:{value:new U}},this.material=lx(this.uniforms),this.size=e/Cx,this.meshes=e5.map((e,n)=>{let r=n5(n),i=new sf;i.index=r.index;for(let e of[`position`,`normal`,`aOdd`])i.setAttribute(e,r.getAttribute(e));let a=new sc(new Float32Array(1024),4);a.setUsage(vt),i.setAttribute(`iT`,a),i.instanceCount=0,i.boundingSphere=new po(new V(0,40,0),t);let o=new rc(i,this.material);return o.receiveShadow=!0,o.visible=!1,o.layers.enable(cy.REFLECT),o.layers.enable(cy.REFRACT),this.root.add(o),{mesh:o,attr:a}})}setData(e,t,n){this.uniforms.uH.value=e,this.chunks=[];let r=n/Cx;for(let e=0;e<Cx;e++)for(let i=0;i<Cx;i++){let a=-1e9;for(let o=0;o<=8;o++)for(let s=0;s<=8;s++){let c=Math.min(n-1,Math.floor((i+s/8)*r)),l=Math.min(n-1,Math.floor((e+o/8)*r));a=Math.max(a,t[(l*n+c)*4])}a>-42&&this.chunks.push({x:(i/Cx-.5)*this.extent,z:(e/Cx-.5)*this.extent,y:Math.max(0,a),sunk:a<-3})}}setTrail(e){this.uniforms.uTrail.value=e?.trail??null,e?this.uniforms.uTrailXf.value.copy(e.trailXf):this.uniforms.uTrailXf.value.set(0,0,1,0)}select(e,t,n,r){let i=e5.map(()=>0);for(let a of this.chunks){let o=Math.max(a.x-e,0,e-a.x-this.size),s=Math.max(a.z-n,0,n-a.z-this.size),c=Math.max(0,t-a.y),l=Math.sqrt(o*o+s*s+c*c);if(a.sunk&&l>2600)continue;let u=0;for(;u<e5.length-1&&l>e5[u][1]*r*.97;)u++;let d=this.meshes[u].attr.array,f=i[u]++*4;d[f]=a.x,d[f+1]=a.z,d[f+2]=this.size,d[f+3]=e5[u][1]*r}this.meshes.forEach((e,t)=>{e.mesh.visible=i[t]>0,e.mesh.geometry.instanceCount=i[t],e.attr.clearUpdateRanges(),e.attr.addUpdateRange(0,i[t]*4),e.attr.needsUpdate=!0})}dispose(){for(let e of this.meshes){let t=e.mesh.geometry;t.index=null;for(let e of[`position`,`normal`,`aOdd`])t.deleteAttribute(e);t.dispose()}this.material.dispose(),this.root.removeFromParent()}},i5=class{cap;mesh;array;buffer;warmed=!1;count=0;constructor(e,t,n,r,i,a){this.cap=n;let o=new sf;o.index=e.index;for(let[t,n]of Object.entries(e.attributes))o.setAttribute(t,n);this.array=new Float32Array(n*12),this.buffer=new cf(this.array,12),this.buffer.setUsage(vt),o.setAttribute(`iA`,new es(this.buffer,4,0)),o.setAttribute(`iB`,new es(this.buffer,4,4)),o.setAttribute(`iC`,new es(this.buffer,4,8)),o.instanceCount=0,this.mesh=new rc(o,t),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.mesh.visible=!1,r&&(this.mesh.castShadow=!0,this.mesh.customDepthMaterial=r),i&&this.mesh.layers.enable(cy.REFLECT),a&&this.mesh.layers.enable(cy.REFRACT)}flush(){let e=this.count;this.warmed||(this.warmed=!0,e||=(this.array.fill(0,0,12),1)),this.mesh.geometry.instanceCount=e,this.mesh.visible=e>0,e&&(this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,e*12),this.buffer.needsUpdate=!0)}},a5={low:{range:.55,density:.55,detail:.6,shadows:!1},medium:{range:.8,density:.8,detail:.85,shadows:!0},high:{range:1,density:1,detail:1,shadows:!0},ultra:{range:1.35,density:1.15,detail:1.3,shadows:!0}},o5=class{group=new _i;slots;list=[];q;workers=[];isles=new Map;inbox=[];running=new Map;nextJob=1;bands=[];plantGroup=new _i;texturesReady=!1;lastPlants=new V(1e9,0,0);plantsDirty=!0;filling=null;scanIn=0;lodIn=0;booting=!0;timber=sx();constructor(e){this.q=a5[e],this.group.name=`islands`,this.group.add(this.plantGroup);let t=new oc(new Float32Array([-70,0,0,0]),1,1,w,h);t.needsUpdate=!0,this.slots=[0,1,2].map(()=>({tex:t,xf:new U(1e6,1e6,5e-4,0)})),this.empty=t,y8.uHill.value=t;let n=K((navigator.hardwareConcurrency||4)-2,1,3);for(let e=0;e<n;e++){let e=new Worker(new URL(new URL(`terrain.worker-DwAAteFb.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),t={w:e,busy:!1};e.onmessage=e=>{t.busy=!1,e.data.type===`textures`?this.buildPools(e.data.textures):this.inbox.push(e.data)},e.onerror=e=>{t.busy=!1,console.error(`[ma] island worker failed`,e.message)},this.workers.push(t)}this.post(this.workers[0],{type:`textures`})}empty;get pending(){return this.running.size+this.inbox.length+ +!this.texturesReady}post(e,t){e.busy=!0,e.w.postMessage(t)}candidate(e,t){let n=e===0&&t===-1,r=n=>d0(e,t,9100+n),i=Math.floor(r(0)*1e9),a=n?0:r(1),o=a<.4?`volcanic`:a<.72?`hilly`:`cay`,s=n?400:o===`volcanic`?330+r(2)*270:o===`hilly`?210+r(2)*200:85+r(2)*110,c=n?215:o===`volcanic`?150+r(3)*190:o===`hilly`?40+r(3)*85:4,l=Math.min(2500,s*2.5+860),u=bx.x,d=bx.z,f=[-Math.sin(Eb.home.bearing),Math.cos(Eb.home.bearing)];if(!n){let n=Math.max(0,hx-l)*.5;u=(e+.5)*hx+(r(4)*2-1)*n,d=(t+.5)*hx+(r(5)*2-1)*n;let i=r(6)*Math.PI*2;f=[Math.cos(i),Math.sin(i)];let a=Math.hypot(u,d),o=Math.abs(l0(Math.atan2(u,-d)-Eb.heading));if(a<s*1.5+900||o<Eb.clear.angle&&a<Eb.clear.distance||Math.hypot(u-bx.x,d-bx.z)<1250+l/2)return null}let p=wx[Math.floor(r(7)*wx.length)],m=o===`cay`?Tx:Ex,h=n?`Lantern Island`:`${p} ${m[Math.floor(r(8)*m.length)]}`;return{key:`${e},${t}`,info:{x:u,z:d,radius:s,name:h},chance:n?.02:r(9),spec:{seed:n?20773:i,kind:o,radius:s,peak:c,extent:l,lee:f}}}scan(e,t,n){let r=n<=.001?0:.06+.68*n**1.15,i=new Set,a=Math.ceil(gx/hx),o=Math.floor(e/hx),s=Math.floor(t/hx),c=[];for(let n=-5;n<=a;n++)for(let l=-5;l<=a;l++){let a=this.candidate(o+l,s+n);if(!a||a.chance>=r)continue;let u=Math.hypot(a.info.x-e,a.info.z-t),d=this.isles.has(a.key);u>gx*(d?1.06:1)||!d&&!this.booting&&u<a.spec.radius+520||(i.add(a.key),d||c.push({c:a,d:u}))}for(let n of this.isles.values()){let r=Math.hypot(n.info.x-e,n.info.z-t);i.has(n.key)?n.leaving=!1:r>n.spec.radius+520&&(n.leaving=!0)}c.sort((e,t)=>e.d-t.d);for(let{c:e}of c){let t=this.freeIndex();if(t<0)break;this.isles.set(e.key,{...e,index:t,presence:+!!this.booting,leaving:!1,n:0,requested:0,data:null,tex:null,maxHeight:0,mesh:null,plants:null,walk:null}),this.refreshList()}this.booting=!1}refreshList(){this.list.length=0;for(let e of this.isles.values())e.leaving||this.list.push(e.info)}freeIndex(){let e=new Set([...this.isles.values()].map(e=>e.index));for(let t=0;t<64;t++)if(!e.has(t))return t;return-1}dispatch(e,t){let n=this.workers.find(e=>!e.busy);if(!n)return;let r=null,i=1e18,a=0;for(let n of this.isles.values()){if(n.leaving&&n.n)continue;let o=Math.hypot(n.info.x-e,n.info.z-t),s=o<(n.n===xx?vx:_x)?xx:Sx;if(n.requested===s)continue;let c=o+(n.n?3e3:0);c<i&&(r=n,i=c,a=s)}if(!r)return;r.requested=a;let o=this.nextJob++;this.running.set(o,{isle:r,n:a}),this.post(n,{type:`island`,id:o,index:r.index,name:r.info.name,spec:r.spec,n:a,plants:a===xx,density:this.q.density})}receive(){let e=this.inbox.shift();if(!e)return;let t=this.running.get(e.id);if(this.running.delete(e.id),!t||this.isles.get(t.isle.key)!==t.isle||t.isle.requested!==e.n)return;let n=t.isle;n.tex?.dispose();let r=new oc(e.data,e.n,e.n,w,h);r.minFilter=r.magFilter=o,r.needsUpdate=!0,n.tex=r,n.data=e.data,n.n=e.n,n.maxHeight=e.maxHeight,n.plants=e.plants,n.mesh||(n.mesh=new r5(n.spec.extent,n.spec.extent*.75),this.group.add(n.mesh.root)),n.mesh.setData(r,e.data,e.n),n.walk?.dispose(),n.walk=e.walk&&e.plants?new mx(e.walk,e.plants,n.spec.extent,this.timber,this.q.shadows):null,n.mesh.setTrail(n.walk),n.walk&&n.mesh.root.add(n.walk.group),this.lodIn=0,this.plantsDirty=!0}remove(e){e.walk?.dispose(),e.mesh?.dispose(),e.tex?.dispose(),this.isles.delete(e.key),this.plantsDirty=!0,this.refreshList()}buildPools(t){let n={};for(let r of t){let t=new oc(r.mips[0],r.width,r.height,w,l);r.name===`noise`||r.name===`litter`?(t.wrapS=t.wrapT=e,t.generateMipmaps=!0,t.anisotropy=8):(t.colorSpace=pt,t.mipmaps=r.mips.map((e,t)=>({data:e,width:Math.max(1,r.width>>t),height:Math.max(1,r.height>>t)})),t.generateMipmaps=!1,t.anisotropy=4),t.minFilter=c,t.magFilter=o,t.needsUpdate=!0,n[r.name]=t}y8.uNoise.value=n.noise,y8.uLitter.value=n.litter;let{range:r,shadows:i}=this.q,a=(e,t)=>{let n=T8(e,t);return n.alphaToCoverage=!0,n},s=(e,t)=>i?E8(e,t):null,u=(e,t,n,...i)=>{this.bands.push({species:e,from:t*r,to:n*r,pools:i});for(let e of i)this.plantGroup.add(e.mesh)},d={bend:.055,flutter:1.5,lean:!0},f=a(n.frond,{...d,ground:0,translucency:.8,key:`palm`}),p=ex({bend:d.bend,lean:!0,rings:!0,key:`palm`}),m=s(n.frond,{...d,key:`palm`}),h=s(null,{...d,flutter:0,key:`palmtrunk`});u(`palm`,0,56,new i5(n8(0),f,400,m,!0,!1),new i5(t8(0),p,400,h,!0,!1)),u(`palm`,56,140,new i5(n8(1),f,900,m,!0,!1),new i5(t8(1),p,900,h,!0,!1)),u(`palm`,140,360,new i5(n8(2),f,2600,null,!0,!1),new i5(t8(1),p,2600,null,!0,!1)),u(`palm`,360,2600,new i5(n8(3),f,4e3,null,!0,!1),new i5(t8(2),p,4e3,null,!1,!1));let g=ex({bend:.012,lean:!1,rings:!1,key:`tree`}),_={bend:.012,flutter:.75,ground:.55,translucency:.55},v=a(n.crown,{bend:0,flutter:0,ground:.85,translucency:.3,tint:new W(.74,.86,.8),key:`crown`});for(let[e,t,r]of[[`treeA`,r8,n.leafA],[`treeB`,i8,n.leafB]]){let n=a(r,{..._,key:e});u(e,0,26,new i5(o8(t,-1),n,90,s(r,{..._,key:e}),!0,!1),new i5(s8(t),g,90,s(null,{bend:.012,flutter:0,key:`treetrunk`}),!1,!1)),u(e,26,100,new i5(o8(t,0),n,500,s(r,{..._,key:e}),!0,!1),new i5(s8(t),g,500,s(null,{bend:.012,flutter:0,key:`treetrunk`}),!1,!1)),u(e,100,290,new i5(o8(t,1),n,3500,null,!0,!1)),u(e,290,5200,new i5(o8(t,2),v,13e3,null,!0,!1))}let y=a(n.leafB,{bend:.03,flutter:.7,ground:.4,translucency:.6,tint:new W(1.12,1.12,.95),key:`bush`}),b=s(n.leafB,{bend:.03,flutter:.7,key:`bush`});u(`bush`,0,20,new i5(c8(-1),y,260,b,!0,!1)),u(`bush`,20,115,new i5(c8(0),y,2600,b,!0,!1)),u(`bush`,115,1300,new i5(c8(1),y,11e3,null,!0,!1)),u(`fern`,0,68,new i5(u8(),a(n.fern,{bend:.04,flutter:.8,ground:.4,translucency:.7,key:`fern`}),4200,null,!1,!1)),u(`grass`,0,75,new i5(d8(.62,.95,5,1.2),a(n.grass,{bend:.05,flutter:.8,ground:.6,translucency:.5,tint:new W(1.05,1.1,.9),key:`grass`}),7500,null,!1,!1));let x={bend:.05,flutter:.7,key:`broadleaf`};u(`broadleaf`,0,95,new i5(l8(),a(n.blade,{...x,ground:.25,translucency:.85}),1500,s(n.blade,x),!0,!1));let S={bend:.03,flutter:.7,key:`bloom`};u(`bloom`,0,100,new i5(c8(-1),a(n.sprig,{...S,ground:.4,translucency:.6,flowers:!0}),700,s(n.sprig,S),!0,!1));let C=nx(),T={bend:0,flutter:0,tilt:!0};u(`rock`,0,170,new i5(p8(8,5,!1),C,900,s(null,{...T,key:`rock`}),!0,!0)),u(`rock`,170,1600,new i5(p8(2,5,!1),C,1800,null,!0,!1)),u(`slab`,0,220,new i5(p8(10,9,!0),C,500,s(null,{...T,key:`rock`}),!0,!0)),u(`slab`,220,2600,new i5(p8(3,9,!0),C,1200,null,!0,!1)),u(`driftwood`,0,260,new i5(m8(),g,200,s(null,{bend:.012,flutter:0,key:`treetrunk`}),!1,!1)),u(`coralBrain`,0,62,new i5(h8(),ix(null,`brain`),700,null,!1,!0)),u(`coralStag`,0,42,new i5(g8(),ix(null,`stag`),800,null,!1,!0)),u(`coralTable`,0,62,new i5(_8(),ix(null,`table`),500,null,!1,!0));let E=ix(n.fan,`fan`);E.alphaToCoverage=!0,u(`coralFan`,0,62,new i5(v8(),E,1400,null,!1,!0)),u(`seagrass`,0,48,new i5(d8(.62,.95,5,1.6),a(n.seagrass,{bend:0,flutter:0,ground:.5,translucency:.4,water:!0,tint:new W(.95,.72,.62),key:`seagrass`}),5e3,null,!1,!0)),this.texturesReady=!0,this.plantsDirty=!0}*fillPlants(e,t,n){for(let e of this.bands)for(let t of e.pools)t.count=0;for(let r of[...this.isles.values()]){if(!r.plants||r.presence<=0)continue;let i=e-r.info.x,a=n-r.info.z,o=t;if(!(Math.hypot(i,a)-r.spec.extent*.7>5200*this.q.range))for(let e of r.plants){let t=this.bands.filter(t=>t.species===e.species);if(t.length)for(let n=0;n<e.cells.length;n+=4){n%64==0&&(yield);let r=e.cells[n+2],s=e.cells[n+3],c=e.inst[r*12+1]-o,l=Math.hypot(e.cells[n]-i,e.cells[n+1]-a,c);for(let n of t){if(l+48<=n.from||l-48>=n.to)continue;let t=n.pools[0];if(l-48>=n.from&&l+48<n.to){let n=Math.min(s,t.cap-t.count);t.array.set(e.inst.subarray(r*12,(r+n)*12),t.count*12),t.count+=n}else{let c=n.from*n.from,l=n.to*n.to;for(let n=r;n<r+s&&t.count<t.cap;n++){let r=n*12,s=e.inst[r]-i,u=e.inst[r+1]-o,d=e.inst[r+2]-a,f=s*s+u*u+d*d;if(f<c||f>=l)continue;let p=t.count++*12;for(let n=0;n<12;n++)t.array[p+n]=e.inst[r+n]}}}}}}yield;for(let e of this.bands){let t=e.pools[0];for(let n of e.pools.slice(1))n.count=Math.min(n.cap,t.count),n.array.set(t.array.subarray(0,n.count*12));for(let t of e.pools)t.flush()}}update(e,t,n,r,i,a,o){this.scanIn-=e,this.scanIn<=0&&(this.scanIn=.5,this.scan(n,r,o));for(let e=0;e<this.workers.length;e++)this.dispatch(n,r);this.timed(`receive`,()=>this.receive());let s=t.position,c=s.x+i,l=s.z+a;this.lodIn-=e;let u=this.lodIn<=0;u&&(this.lodIn=.12);let d=[];for(let t of[...this.isles.values()]){if(t.leaving){if(t.presence-=e/9,t.presence<=0||!t.n){this.remove(t);continue}}else t.n&&(t.presence=Math.min(1,t.presence+e/9));let n=Math.hypot(t.info.x-c,t.info.z-l),r=Math.max(0,n-1500),o=J(0,1,t.presence),f=t.n?-(1-o)*(t.maxHeight+14)-r*r/yx:-1e4,p=y8.uIsle.value[t.index];p.set(t.info.x-i,f,t.info.z-a,0),t.mesh&&(t.mesh.root.position.set(p.x,p.y,p.z),t.walk?.show(n-t.spec.radius),u&&t.mesh.select(c-t.info.x,s.y,l-t.info.z,this.q.detail),d.push({i:t,d:n-t.spec.radius}))}if(d.sort((e,t)=>e.d-t.d),this.slots.forEach((e,t)=>{let n=d[t]?.i;e.tex=n?.tex??this.empty,n?e.xf.set(n.info.x-i,n.info.z-a,1/n.spec.extent,J(.75,1,n.presence)):e.xf.set(1e6,1e6,5e-4,0)}),y8.uHill.value=this.slots[0].tex,y8.uHillXf.value.copy(this.slots[0].xf),this.texturesReady){let e=Math.hypot(c-this.lastPlants.x,s.y-this.lastPlants.y,l-this.lastPlants.z);if(!this.filling&&(this.plantsDirty||e>4)&&(this.plantsDirty=!1,this.lastPlants.set(c,s.y,l),this.filling=this.fillPlants(c,s.y,l),e>60))for(;!this.filling.next().done;);this.timed(`plants`,()=>{let e=performance.now()+1.6;for(;this.filling&&performance.now()<e;)this.filling.next().done&&(this.filling=null)})}}heightAt(e,t){return this.sample(e,t,0,-70)}coverAt(e,t){return this.sample(e,t,3,0)}sample(e,t,n,r){let i=r;for(let r of this.isles.values()){if(!r.data||r.presence<1)continue;let a=(e-r.info.x)/r.spec.extent+.5,o=(t-r.info.z)/r.spec.extent+.5;if(a<=0||o<=0||a>=1||o>=1)continue;let s=r.n,c=K(a*s-.5,0,s-1.001),l=K(o*s-.5,0,s-1.001),u=Math.floor(c),d=Math.floor(l),f=c-u,p=l-d,m=(d*s+u)*4+n,h=r.data;i=Math.max(i,(h[m]*(1-f)+h[m+4]*f)*(1-p)+(h[m+s*4]*(1-f)+h[m+s*4+4]*f)*p)}return i}walkAt(e,t){let n=null,r=1/0;for(let i of this.isles.values()){if(!i.walk||i.presence<1)continue;let a=Math.hypot(e-i.info.x,t-i.info.z)-i.spec.radius;a<r&&(r=a,n=i)}return n?{i:n,w:n.walk,x:e-n.info.x,z:t-n.info.z}:null}standAt(e,t,n){let r=this.walkAt(e,t);return Math.max(this.heightAt(e,t),r?r.w.floorAt(r.x,r.z,n):-1/0)}pushOut(e,t,n){let r=this.walkAt(e.x,e.z);if(!r)return!1;let i={x:r.x,z:r.z};return r.w.push(i,t,n)?(e.x=i.x+r.i.info.x,e.z=i.z+r.i.info.z,!0):!1}canopyAt(e,t,n){let r=this.walkAt(e,t);return r?r.w.canopy(r.x,r.z,n):0}onPath(e,t){let n=this.walkAt(e,t);return!!n&&n.w.onPath(n.x,n.z)}hillShade(e,t,n,r){let i=Math.hypot(r.x,r.z)||.001,a=r.y/i,o=0;for(let s=12;s<900;s*=1.45)o=Math.max(o,(this.heightAt(e+r.x/i*s,t+r.z/i*s)-n-a*s)/(2+.06*s));return K(o)}seatAt(e,t,n){let r=this.walkAt(e,t),i=r?.w.seat(r.x,r.z,n);return i?{...i,x:i.x+r.i.info.x,z:i.z+r.i.info.z}:null}jetty(e,t){let n=this.walkAt(e,t);if(!n)return null;let r=n.w.data.trails.landing,i=n.i.info.x+r.x+Math.sin(r.yaw)*r.length,a=n.i.info.z+r.z-Math.cos(r.yaw)*r.length;return{name:n.i.info.name,x:i,y:r.y,z:a,yaw:l0(r.yaw+Math.PI),distance:Math.hypot(i-e,a-t),shore:Math.hypot(n.x,n.z)-n.i.spec.radius}}lookouts(e,t){let n=this.walkAt(e,t);return n?n.w.data.trails.lookouts.map(e=>{let t=2.4;return{name:e.name,height:Math.round(e.y),x:n.i.info.x+e.x+Math.sin(e.yaw)*t,z:n.i.info.z+e.z-Math.cos(e.yaw)*t}}):[]}dispose(){for(let e of this.workers)e.w.terminate();for(let e of[...this.isles.values()])this.remove(e);for(let e of this.bands)for(let t of e.pools)t.mesh.geometry.dispose(),t.mesh.material.dispose(),t.mesh.customDepthMaterial?.dispose();this.timber.dispose(),y8.uNoise.value?.dispose(),y8.uLitter.value?.dispose(),this.empty.dispose(),this.group.removeFromParent()}worst={};timed(e,t){let n=performance.now();t(),this.worst[e]=Math.max(this.worst[e]??0,performance.now()-n)}stats(){let e={isles:this.isles.size,pending:this.pending};for(let[t,n]of Object.entries(this.worst))e[`${t}WorstMs`]=+n.toFixed(2);this.worst={};for(let t of this.bands)t.pools[0].count&&(e[`${t.species}@${Math.round(t.to)}`]=t.pools[0].count);return e}};function s5(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Co;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=c5(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=c5(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function c5(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ao(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var l5=class{groups=new Map;add(e,t,n){let r=t.clone();if(!r.index){let e=r.getAttribute(`position`).count;r.setIndex(Array.from({length:e},(e,t)=>t))}n&&(r=r.applyMatrix4(n));for(let e of Object.keys(r.attributes))[`position`,`normal`,`uv`].includes(e)||r.deleteAttribute(e);r.getAttribute(`uv`)||r.setAttribute(`uv`,new ao(new Float32Array(r.getAttribute(`position`).count*2),2)),r.morphAttributes={};let i=this.groups.get(e)??[];return i.push(r),this.groups.set(e,i),r}build(e){let t=[];for(let[n,r]of this.groups){let i=new rc(s5(r,!1),n);i.castShadow=i.receiveShadow=!0,e.add(i),t.push(i)}return this.groups.clear(),t}},$=(e,t,n,r=0,i=0,a=0,o=1,s=o,c=o)=>new mr().compose(new V(e,t,n),new vn().setFromEuler(new wr(r,i,a,`YXZ`)),new V(o,s,c));function u5(e,t=!1){let n=e.getAttribute(`position`),r=e.getAttribute(`normal`),i=new Float32Array(n.count*2);for(let e=0;e<n.count;e++){let a=Math.abs(r.getX(e)),o=Math.abs(r.getY(e)),s=Math.abs(r.getZ(e)),c,l;o>=a&&o>=s?(c=n.getX(e),l=n.getZ(e)):a>=s?(c=n.getY(e),l=n.getZ(e)):(c=n.getY(e),l=n.getX(e)),i[e*2]=t?l:c,i[e*2+1]=t?c:l}return e.setAttribute(`uv`,new ao(i,2)),e}function d5(e,t,n,r=.02,i=3){r=Math.min(r,e/2-1e-4,t/2-1e-4,n/2-1e-4);let a=new ol(e,t,n,i*2+1,i*2+1,i*2+1),o=a.getAttribute(`position`),s=a.getAttribute(`normal`),c=[e/2,t/2,n/2],l=i*2+1,u=(e,t)=>{let n=Math.round((e/(2*t)+.5)*l);return n<=i?-t+r*n/i:t-r*(l-n)/i},d=new V,f=new V;for(let e=0;e<o.count;e++)d.set(u(o.getX(e),c[0]),u(o.getY(e),c[1]),u(o.getZ(e),c[2])),f.set(_n.clamp(d.x,-c[0]+r,c[0]-r),_n.clamp(d.y,-c[1]+r,c[1]-r),_n.clamp(d.z,-c[2]+r,c[2]-r)),d.sub(f),Math.max(Math.abs(d.x),Math.abs(d.y),Math.abs(d.z))>1e-6?d.normalize():d.set(s.getX(e),s.getY(e),s.getZ(e)),s.setXYZ(e,d.x,d.y,d.z),o.setXYZ(e,f.x+d.x*r,f.y+d.y*r,f.z+d.z*r);return a}function f5(e,t,n={}){let r=e.map(e=>new V(...e)),i;if(n.straight){let e=new ru;for(let t=1;t<r.length;t++)e.add(new El(r[t-1],r[t]));i=e}else i=new yl(r,n.closed??!1,`centripetal`,n.tension??.5);let a=n.seg??Math.max(8,r.length*8),o=new lu(i,a,t,n.sides??8,n.closed??!1),s=o.getAttribute(`uv`),c=i.getLength();for(let e=0;e<s.count;e++)s.setXY(e,s.getY(e),s.getX(e)*c/(t*14));return o}function p5(e,t,n,r=6,i=n){let a=new V(...e),o=new V(...t).clone().sub(a),s=new cl(i,n,o.length(),r,1);return s.applyQuaternion(new vn().setFromUnitVectors(new V(0,1,0),o.normalize())),s.translate((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2),s}function m5(e,t=28){return new au(e.map(([e,t])=>new B(e,t)),t)}function h5(e,t,n){let r=[],i=t*14;for(let t=0;t<=i;t++){let i=t/14*Math.PI*2,a=Math.floor(t/14),o=e+Math.sin(t*1.7)*.012+a%3*n*1.4;r.push([Math.cos(i)*o,n+Math.floor(a/3)*n*1.8+Math.sin(t*.9)*.004,Math.sin(i)*o])}return f5(r,n,{seg:i*2,sides:6})}var g5=13.6,_5=g5/2,v5=4.12,y5=e=>K((e+_5)/g5);function b5(e){let t=y5(e),n=K(t/.6),r=(1-(1-n)*(1-n))**.86,i=1-.13*J(.58,1.05,t);return .045+(v5/2-.045)*r*i}function x5(e){let t=y5(e);return 1.14+.32*(1-t)**2.1+.03*t}function S5(e){return-.64*Math.max(Math.sin(Math.PI*e**.82*.94+.03),0)**.95}function C5(e){let t=J(0,.5,e);return[q(1.22,2.35,t),q(1.12,2.7,t)]}function w5(e,t){let n=y5(e),r=x5(e),i=S5(n);if(t<=i)return 0;if(t>=r)return b5(e);let[a,o]=C5(n);return b5(e)*Math.max(1-((r-t)/(r-i))**+o,0)**(1/a)}function T5(e,t){let n=b5(t);return x5(t)-.035+.075*(1-Math.min((e/n)**2,1))}function E5(e,t){return J(.93,1,y5(e))*.34*(1-K(t/x5(e)))}function e7(e,t,n,r=!1){let i=new Float32Array((e+1)*(t+1)*3),a=new Float32Array((e+1)*(t+1)*2),o=new V,s=0;for(let r=0;r<=t;r++)for(let c=0;c<=e;c++)n(c/e,r/t,o),i[s*3]=o.x,i[s*3+1]=o.y,i[s*3+2]=o.z,a[s*2]=c/e,a[s*2+1]=r/t,s++;let c=[];for(let n=0;n<t;n++)for(let t=0;t<e;t++){let i=n*(e+1)+t,a=i+1,o=i+e+1,s=o+1;r?c.push(i,a,o,a,s,o):c.push(i,o,a,a,o,s)}let l=new Co;return l.setAttribute(`position`,new ao(i,3)),l.setAttribute(`uv`,new ao(a,2)),l.setIndex(c),l.computeVertexNormals(),l}var t7=e=>-6.8+g5*(e<.5?.5*(e*2)**1.45:e);function n7(){return e7(72,120,(e,t,n)=>{let r=t7(t),i=y5(r),a=e*2-1,o=Math.PI/2*Math.abs(a),[s,c]=C5(i),l=x5(r),u=S5(i),d=b5(r)*Math.max(Math.sin(o),0)**(2/s),f=l-(l-u)*Math.max(Math.cos(o),0)**(2/c);n.set(Math.sign(a)*d,f,r+E5(r,f))},!0)}function r7(){return e7(48,14,(e,t,n)=>{let r=e*2-1,i=S5(1),a=q(i,x5(_5),t),o=w5(_5,Math.max(a,i+.004));n.set(r*o,a,_5+E5(_5,a)+.05*(1-r*r))},!0)}function i7(e){let t=(e,t,n,r,i,a)=>e7(i,a,(i,a,o)=>{let s=q(e,t,a),c=q(n(s),r(s),i);o.set(c,T5(c,s),s)}),n=e=>b5(e)-.02;return[t(-6.78,e.z0,e=>-n(e),n,28,80),t(e.z0,e.z1,e=>-n(e),()=>e.x0,8,36),t(e.z0,e.z1,()=>e.x1,n,8,36),t(e.z1,_5,e=>-n(e),n,28,8)]}function a7(){let e=-.75,t=-6.8,n=new Float32Array(6144);for(let r=0;r<48;r++)for(let i=0;i<128;i++){let a=q(t,7.1,(i+.5)/128),o=q(e,1.75,(r+.5)/48),s=Math.min(a,_5);n[r*128+i]=a>6.8+E5(6.8,o)?0:w5(s,o)}let r=new oc(n,128,48,D,h);return r.minFilter=r.magFilter=o,r.needsUpdate=!0,{tex:r,box:new U(t,.07194244604316548,e,.4)}}var o7=3.02,s7=5.05,c7=15.5,l7=new V(0,1.72,-6.42),u7=new V(0,17.55,-1.2),d7=l7.clone().lerp(u7,.145),f7=.014,p7=`
varying vec2 vSail;
float lineAt(float x, float c, float w) { float a = fwidth(x) + 1e-5; return 1.0 - smoothstep(w, w + a, abs(x - c)); }
`;function m7(e,t){let n=t===`jib`?`float edge = max(smoothstep(0.945, 0.95, vSail.x), smoothstep(0.022, 0.018, vSail.y)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.018, 0.045, 0.10), edge);`:`for (int i = 0; i < 5; i++) { float c = 0.16 + float(i) * 0.175; float b = lineAt(vSail.y - (1.0 - vSail.x) * 0.012, c, 0.0024); diffuseColor.rgb *= 1.0 - 0.20 * b * step(0.03, vSail.x); }`;return sy({color:0xfaf6ea,roughness:.58,side:2,normalMap:e.canvas.normalMap,normalScale:new B(.1,.1)},{key:`sail-${t}`,translucency:.72,shadowLift:.55,vertexPars:`varying vec2 vSail; attribute vec2 aSail;`,vertexMain:`vSail = aSail;`,fragmentPars:p7,fragmentColor:`
      {
        // Radial panels, stitched seams and corner reinforcement patches.
        float rows = ${t===`main`?`15.0`:`13.0`};
        float y = vSail.y * rows + (vSail.x - 0.5) * ${t===`main`?`0.55`:`-0.8`};
        float a = fwidth(y);
        float d = abs(fract(y) - 0.5);
        float seam = smoothstep(0.478 - a, 0.486, d);
        float stitch = 0.5 + 0.5 * sin(vSail.x * 900.0);
        float tone = fract(floor(y) * 0.618034);
        diffuseColor.rgb *= 0.955 + 0.045 * tone;
        diffuseColor.rgb *= 1.0 - seam * (0.13 + 0.05 * stitch * step(a, 0.05));
        float c1 = length(vSail * vec2(1.0, 3.2)), c2 = length((vSail - vec2(1.0, 0.0)) * vec2(1.0, 3.2)), c3 = length((vSail - vec2(0.0, 1.0)) * vec2(0.5, 3.4));
        float patchR = min(c1, min(c2, c3));
        float ring = step(patchR, 0.24) * (0.5 + 0.5 * step(0.5, fract(patchR * 21.0)));
        diffuseColor.rgb *= 1.0 - 0.075 * ring - 0.05 * step(patchR, 0.24);
        ${n}
      }`})}var h7=class{nu;nv;geo=new Co;mesh;pos;constructor(e,t,n,r){this.nu=e,this.nv=t;let i=(e+1)*(t+1);this.pos=new Float32Array(i*3);let a=new Float32Array(i*2),o=new Float32Array(i*2),s=[];for(let n=0;n<=t;n++)for(let i=0;i<=e;i++){let c=n*(e+1)+i;if(o[c*2]=i/e,o[c*2+1]=n/t,a[c*2]=i/e*r,a[c*2+1]=n/t*r*3,i<e&&n<t){let t=c+1,n=c+e+1,r=n+1;s.push(c,t,n,t,r,n)}}this.geo.setAttribute(`position`,new ao(this.pos,3).setUsage(vt)),this.geo.setAttribute(`normal`,new ao(new Float32Array(i*3),3).setUsage(vt)),this.geo.setAttribute(`uv`,new ao(a,2)),this.geo.setAttribute(`aSail`,new ao(o,2)),this.geo.setIndex(s),this.geo.boundingSphere=new po(new V(0,9,0),14),this.mesh=new rc(this.geo,n),this.mesh.castShadow=this.mesh.receiveShadow=!0}commit(){this.geo.getAttribute(`position`).needsUpdate=!0,this.geo.computeVertexNormals()}},g7=class{group=new _i;clew=new V;main;jib;flag;furl;constructor(e){this.main=new h7(22,44,m7(e,`main`),34),this.jib=new h7(22,44,m7(e,`jib`),34);let t=sy({color:0xffffff,roughness:.75,side:2},{key:`flag`,translucency:.5,shadowLift:.3,vertexPars:`varying vec2 vSail; attribute vec2 aSail;`,vertexMain:`vSail = aSail;`,fragmentPars:`varying vec2 vSail;`,fragmentColor:`float wy = 0.5 + 0.13 * sin(vSail.x * 9.0 + 0.6); float wv = smoothstep(0.09, 0.075, abs(vSail.y - wy));
        diffuseColor.rgb = mix(vec3(0.012, 0.05, 0.12), vec3(0.85, 0.88, 0.86), wv);`});this.flag=new h7(18,7,t,3);let n=(e,t,n,r,i)=>{let a=t.clone().sub(e),o=new rc(new cl(r,1,1,14,1),i);return o.position.copy(e).addScaledVector(a,.5),o.scale.set(n,a.length(),n),o.quaternion.setFromUnitVectors(new V(0,1,0),a.normalize()),o.castShadow=!0,o};this.furl=n(d7,u7,f7,.55,sy({color:661030,roughness:.8,normalMap:e.canvas.normalMap}));let r=n(l7,d7,f7,1,sy({color:9279389,roughness:.4,metalness:.9}));this.group.add(this.main.mesh,this.jib.mesh,this.flag.mesh,this.furl,r)}turn=0;update(e){this.turn++%2?this.updateMain(e):(this.updateJib(e),this.updateFlag(e))}updateMain(e){let t=this.main,n=t.pos;if(t.mesh.visible=e.main>.02,!t.mesh.visible)return;let r=(1-e.fill)*.9+e.luff*.6,i=0;for(let a=0;a<=t.nv;a++){let o=a/t.nv,s=s7*(1-.9*o**1.6)*e.main,c=(.05+.17*Math.abs(e.boom))*o*e.fill*e.side,l=e.boom+c,u=Math.sin(l),d=Math.cos(l),f=.115*e.fill*(.75+.5*o)*e.side*J(0,.1,o+.03),p=.05*(1-o);for(let a=0;a<=t.nu;a++){let c=a/t.nu,l=3.55*c*(1-c)**1.28*f*s+(r*Math.min(e.wind/8,1.2)*c*s*.055*(Math.sin(c*9-e.time*9+o*7)+.6*Math.sin(c*17-e.time*15+o*13))+.012*c*c*Math.sin(e.time*11-o*40)*Math.min(e.wind/9,1));n[i++]=u*c*s+d*l,n[i++]=3.14+o*c7-p*c*(1-c)*2+(1-o)*c*.1,n[i++]=-.87+d*c*s-u*l}}t.commit()}updateJib(e){let t=this.jib,n=t.pos,r=e.jib;t.mesh.visible=r>.02;let i=f7+.112*Math.sqrt(1-K(r));this.furl.scale.x=this.furl.scale.z=i;let a=Math.abs(e.boom),o=e.side*q(1.25,2.3,K(a/1.2)),s=q(-.75,-1.9,K(a/1.3)),c=q(4.85,5.2,K(a));if(this.clew.set(q(d7.x,o,r),q(d7.y+.3,c,r),q(d7.z,s,r)),!t.mesh.visible)return;let l=(1-e.fill)*.9+e.luff,u=0;for(let i=0;i<=t.nv;i++){let d=i/t.nv,f=q(d7.x,u7.x,d),p=q(d7.y,u7.y,d),m=q(d7.z,u7.z,d),h=Math.sin(Math.PI*Math.min(d*.92,1))*(.55+.7*a)*e.fill*e.side,g=q(o,u7.x,d)+h,_=q(c,u7.y,d)+.02,v=q(s,u7.z+.06,d)-Math.sin(Math.PI*d)*.16,y=(g-f)*r,b=(_-p)*r,x=(v-m)*r,S=Math.hypot(y,x)||1,C=x/S*e.side,w=-y/S*e.side,T=.15*e.fill*S;for(let i=0;i<=t.nu;i++){let a=i/t.nu,o=3.7*a*(1-a)**1.35*T+(l*Math.min(e.wind/8,1.2)*a*S*.05*(Math.sin(a*8-e.time*10+d*8)+.5*Math.sin(a*15-e.time*17+d*15))+.01*a*a*Math.sin(e.time*12-d*46)*Math.min(e.wind/9,1));n[u++]=f+y*a+C*o,n[u++]=p+b*a-Math.sin(Math.PI*a)*.12*(1-d)*(1-d)*r,n[u++]=m+x*a+w*o}}t.commit()}flagWind=new B(0,5);updateFlag(e){let t=this.flag,n=t.pos,r=this.flagWind.length(),i=J(.5,5,r),a=this.flagWind.x/(r||1),o=this.flagWind.y/(r||1),s=0;for(let c=0;c<=t.nv;c++)for(let l=0;l<=t.nu;l++){let u=l/t.nu,d=c/t.nv,f=.78*u,p=u*8-e.time*(5+r*1.1),m=.075*u*(.4+.6*i),h=(Math.sin(p+d*.9)+.45*Math.sin(p*1.9+d*2.2))*m,g=1-.55*u;n[s++]=0+a*f*q(.2,1,i)+-o*h,n[s++]=2.42+(d-.5)*.46*g-(1-i)*f*.85-f*.08,n[s++]=6.62+o*f*q(.2,1,i)+a*h}t.commit()}},_7=`
${ev}
float vnT(vec2 p, vec2 per) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = hash12(mod(i, per) + 1.7), b = hash12(mod(i + vec2(1,0), per) + 1.7), c = hash12(mod(i + vec2(0,1), per) + 1.7), d = hash12(mod(i + vec2(1,1), per) + 1.7);
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbT(vec2 p, vec2 per) { float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vnT(p, per); p *= 2.0; per *= 2.0; a *= 0.5; } return s; }
`;function v7(t,n,r,i){let a={type:l,wrapS:e,wrapT:e,minFilter:c,generateMipmaps:!0,anisotropy:12},o=`${_7} varying vec2 vUv; ${i}`,s=e=>{let i=T0(n[0],n[1],a),s=y0(`${o} void main() { ${e} }`,{});return S0(s,()=>w0(t,s,i)),i.texture.repeat.set(1/r[0],1/r[1]),i.texture},u=`vec2(${(1/n[0]).toFixed(8)}, ${(1/n[1]).toFixed(8)})`;return{map:s(`vec3 c; float r, h; tex(vUv, c, r, h); gl_FragColor = vec4(c, 1.0);`),roughnessMap:s(`vec3 c; float r, h; tex(vUv, c, r, h); gl_FragColor = vec4(1.0, r, 0.0, 1.0);`),normalMap:s(`vec3 c; float r, a, b, d, f; vec2 e = ${u};
      tex(vUv + vec2(e.x, 0.0), c, r, a); tex(vUv - vec2(e.x, 0.0), c, r, b); tex(vUv + vec2(0.0, e.y), c, r, d); tex(vUv - vec2(0.0, e.y), c, r, f);
      vec3 n = normalize(vec3((b - a) / (2.0 * e.x * ${r[0].toFixed(4)}), (f - d) / (2.0 * e.y * ${r[1].toFixed(4)}), 1.0));
      gl_FragColor = vec4(n * 0.5 + 0.5, 1.0);`)}}function y7(e){return{teak:v7(e,[1024,2048],[.96,2.4],`
    void tex(vec2 uv, out vec3 col, out float rough, out float h) {
      const float PL = 16.0;                 // planks across 0.96 m -> 6 cm each
      float px = uv.x * PL; float id = floor(mod(px, PL)); float fx = fract(px);
      float shift = hash12(vec2(id, 4.0));
      float butt = fract(uv.y + shift);
      float seam = min(fx, 1.0 - fx) * 0.06;  // metres to the caulk centre
      float bseam = min(butt, 1.0 - butt) * 2.4;
      float caulk = 1.0 - smoothstep(0.0021, 0.0032, min(seam, bseam));
      float tone = hash12(vec2(id, floor(uv.y + shift) * 0.0 + 9.0));
      vec2 g = vec2(uv.x * 96.0, uv.y * 10.0);
      float warp = fbT(vec2(uv.x * 16.0, uv.y * 8.0) + id * 3.0, vec2(16.0, 8.0));
      float grain = fbT(vec2(g.x * 2.0 + warp * 5.0, g.y), vec2(192.0, 10.0));
      float fine = vnT(vec2(uv.x * 900.0, uv.y * 60.0), vec2(900.0, 60.0));
      float ring = 0.5 + 0.5 * sin((warp * 9.0 + uv.x * 60.0 + tone * 20.0));
      vec3 a = vec3(0.50, 0.335, 0.195), b = vec3(0.36, 0.225, 0.125), s = vec3(0.56, 0.46, 0.35);
      col = mix(a, b, smoothstep(0.32, 0.72, grain) * 0.75 + ring * 0.12);
      col = mix(col, s, 0.28 + 0.22 * tone);   // sun-silvered
      col *= 0.84 + 0.26 * tone; col *= 0.90 + 0.20 * fine;
      col = mix(col, vec3(0.022, 0.021, 0.020), caulk);
      col = pow(col, vec3(1.25));
      rough = mix(0.66 + 0.16 * grain, 0.5, caulk);
      h = -caulk * 0.0011 + (grain * 0.0004 + fine * 0.00016) * (1.0 - caulk);
    }`),canvas:v7(e,[512,512],[.25,.25],`
    void tex(vec2 uv, out vec3 col, out float rough, out float h) {
      vec2 p = uv * 128.0; vec2 f = fract(p) - 0.5; vec2 id = floor(p);
      float over = mod(id.x + id.y, 2.0);
      float w = over > 0.5 ? cos(f.x * 3.1416) * (0.75 + 0.25 * cos(f.y * 3.1416)) : cos(f.y * 3.1416) * (0.75 + 0.25 * cos(f.x * 3.1416));
      float v = fbT(uv * 16.0, vec2(16.0));
      col = vec3(0.86 + 0.14 * w) * (0.93 + 0.12 * v);
      rough = 0.86; h = w * 0.00022 + v * 0.0005;
    }`),nonskid:v7(e,[512,512],[.16,.16],`
    void tex(vec2 uv, out vec3 col, out float rough, out float h) {
      vec2 p = uv * 32.0; p.x += 0.5 * mod(floor(p.y), 2.0); vec2 f = fract(p) - 0.5;
      float d = max(abs(f.x) + abs(f.y) * 0.4, abs(f.y));
      float b = 1.0 - smoothstep(0.26, 0.42, d);
      float n = fbT(uv * 12.0, vec2(12.0));
      col = vec3(0.92 + 0.05 * n - 0.05 * (1.0 - b)); rough = 0.58 + 0.10 * n; h = b * 0.00035;
    }`),rope:v7(e,[256,256],[1,1],`
    void tex(vec2 uv, out vec3 col, out float rough, out float h) {
      vec2 p = vec2(uv.x * 8.0, uv.y * 8.0);
      float a = abs(fract(p.x + p.y) - 0.5), b = abs(fract(p.x - p.y) - 0.5);
      float s = max(smoothstep(0.5, 0.1, a), smoothstep(0.5, 0.1, b) * 0.9);
      float fleck = step(0.86, hash12(floor(vec2(p.x + p.y, p.x - p.y)) + 0.5));
      col = mix(vec3(0.86, 0.85, 0.80), vec3(0.10, 0.17, 0.32), fleck) * (0.62 + 0.38 * s); rough = 0.85; h = s * 0.02;
    }`)}}var b7={x0:-1.32,x1:1.32,z0:1.95,z1:5.85},x7=.62,S7=.62,C7=4.25,w7={z0:-3.45,z1:1.956},T7=4.92,E7=.84,e9=19.3,t9=1.3,n9=e=>{let t=K((e-w7.z0)/(w7.z1-w7.z0));return Math.min(q(.42,1.24,t**.55),b5(e)-.52)},r9=e=>{let t=K((e-w7.z0)/(w7.z1-w7.z0));return-.05+.51*J(-.06,.42,t)+.05*t},i9=(e,t)=>T5(0,t)+r9(t)-.1*(Math.abs(e)/n9(t))**2.4*Math.min(r9(t)*2.2,1),a9=class e{group=new _i;sails;hull=a7();lamps=[];wheels=[];boom=new _i;rudder=new _i;vane=new _i;glow;navRed;navGreen;navWhite;sheetMeshes=[];anchorRode;seats=[{pos:new V(-.98,1.86,3.3),yaw:.35,name:`cockpit, port side`},{pos:new V(.98,1.86,3.3),yaw:-.35,name:`cockpit, starboard side`},{pos:new V(0,2.02,-5.25),yaw:0,name:`foredeck`},{pos:new V(0,2.36,.2),yaw:0,name:`coachroof`},{pos:new V(0,2,6.15),yaw:Math.PI,name:`aft deck`}];constructor(e){let t=y7(e);this.sails=new g7(t);let n=this.materials(t);this.glow=n.glow,this.navRed=n.red,this.navGreen=n.green,this.navWhite=n.white;let r=new l5;this.buildHull(r,n),this.buildCabin(r,n),this.buildCockpit(r,n),this.buildDeckGear(r,n),this.buildRig(r,n),r.build(this.group),this.buildWheels(n),this.buildBoom(n),this.buildLines(n),this.group.add(this.sails.group);let i=f5([[0,0,0],[0,-1,0]],.011,{straight:!0,seg:1,sides:6});this.anchorRode=new rc(i,n.steelDull),this.anchorRode.visible=!1,this.group.add(this.anchorRode);for(let[e,t,n]of[[0,2.62,1.15],[0,1.62,5.95]]){let r=new af(0xffb469,0,16,1.9);r.position.set(e,t,n),r.layers.enableAll(),this.lamps.push(r),this.group.add(r)}let a=new pa,o=new V;this.group.updateMatrixWorld(!0),this.group.traverse(e=>{let t=e;t.isMesh&&(a.setFromObject(t).getSize(o),e.layers.enable(cy.REFLECT),a.min.y<.55&&e.layers.enable(cy.REFRACT),o.length()<.6&&(t.castShadow=!1))}),this.anchorRode.layers.enable(cy.REFRACT),this.sails.group.traverse(e=>e.layers.disable(cy.REFRACT))}materials(e){let t=`varying vec3 vBoat;`,n=`vBoat = position;`,r=`float sheerY(float z) { float t = clamp((z + ${_5.toFixed(2)}) / ${(_5*2).toFixed(2)}, 0.0, 1.0); return 1.14 + 0.32 * pow(1.0 - t, 2.1) + 0.03 * t; }
      float rr(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }`;return{hull:sy({color:0xf4f4f1,roughness:.24,clearcoat:1,clearcoatRoughness:.035,side:2},{key:`hull`,vertexPars:t,vertexMain:n,fragmentPars:`varying vec3 vBoat; ${r} float hullGlass;`,fragmentColor:`
          {
            float y = vBoat.y, a = fwidth(y) + 1e-4, s = sheerY(vBoat.z);
            float boot = 0.11 + 0.05 * pow(max(-vBoat.z, 0.0) / 6.8, 2.0);
            vec3 navy = vec3(0.010, 0.026, 0.065);
            vec3 anti = vec3(0.020, 0.040, 0.075);
            vec3 c = diffuseColor.rgb;
            c = mix(c, navy, smoothstep(-a, a, y - (s - 0.165)) * (1.0 - smoothstep(-a, a, y - (s - 0.115))));
            c = mix(navy, c, smoothstep(-a, a, y - boot));
            c = mix(vec3(0.72), c, smoothstep(-a, a, y - (boot - 0.045)) + (1.0 - smoothstep(-a, a, y - (boot - 0.075))));
            float grime = 0.5 + 0.5 * sin(vBoat.z * 3.1) * sin(vBoat.z * 7.7 + y * 9.0);
            c = mix(anti * (0.85 + 0.3 * grime), c, smoothstep(-a, a, y - (boot - 0.10)));
            // Flush hull windows.
            vec2 q = vec2(vBoat.z, y - (s - 0.42));
            float d = min(rr(q - vec2(-1.55, 0.0), vec2(0.78, 0.085), 0.06), min(rr(q - vec2(0.62, 0.0), vec2(0.78, 0.085), 0.06), rr(q - vec2(2.6, 0.0), vec2(0.62, 0.085), 0.06)));
            float aw = fwidth(d) + 1e-4;
            hullGlass = 1.0 - smoothstep(-aw, aw, d);
            c = mix(c, vec3(0.006, 0.008, 0.011), hullGlass);
            diffuseColor.rgb = c;
          }`,fragmentRoughness:`roughnessFactor = mix(roughnessFactor, 0.05, hullGlass); if (vBoat.y < 0.02) roughnessFactor = 0.62;`}),deck:sy({color:0xe9e7e0,map:e.nonskid.map,normalMap:e.nonskid.normalMap,roughnessMap:e.nonskid.roughnessMap,roughness:.95,normalScale:new B(.7,.7)}),gel:sy({color:0xf1f0eb,roughness:.3,clearcoat:.8,clearcoatRoughness:.08}),cabin:sy({color:0xf1f0eb,roughness:.3,clearcoat:.8,clearcoatRoughness:.08},{key:`cabin`,vertexPars:t,vertexMain:n,fragmentPars:`varying vec3 vBoat; ${r} float cabGlass;`,fragmentColor:`
          {
            float t = clamp((vBoat.z + 3.45) / 5.35, 0.0, 1.0);
            float base = sheerY(vBoat.z) + 0.04;
            float mid = base + 0.05 + (0.41 * smoothstep(0.0, 0.42, t) + 0.05 * t) * 0.52;
            vec2 q = vec2(vBoat.z + 0.15, vBoat.y - mid);
            float hgt = 0.105 * smoothstep(-2.4, -0.6, vBoat.z);
            float d = rr(q, vec2(1.72, hgt), 0.09);
            float mull = min(abs(vBoat.z + 0.55), abs(vBoat.z - 0.62)) - 0.022;
            float side = smoothstep(0.55, 0.66, abs(vBoat.x));
            float a = fwidth(d) + 1e-4;
            cabGlass = (1.0 - smoothstep(-a, a, d)) * side * smoothstep(0.0, 0.004, mull);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.007, 0.009, 0.012), cabGlass);
          }`,fragmentRoughness:`roughnessFactor = mix(roughnessFactor, 0.045, cabGlass);`}),teak:sy({color:0xffffff,map:e.teak.map,normalMap:e.teak.normalMap,roughnessMap:e.teak.roughnessMap,roughness:1}),varnish:sy({color:9062942,roughness:.42,clearcoat:1,clearcoatRoughness:.06,normalMap:e.teak.normalMap,normalScale:new B(.12,.12)}),steel:sy({color:0xd6d9dc,metalness:1,roughness:.14}),steelDull:sy({color:0xa9adb1,metalness:1,roughness:.38}),alu:sy({color:0xe8e9e8,metalness:.15,roughness:.32,clearcoat:.7,clearcoatRoughness:.12}),black:sy({color:723982,roughness:.5}),gloss:sy({color:526603,roughness:.06,clearcoat:1,clearcoatRoughness:.03}),cushion:sy({color:0xe6dfd0,map:e.canvas.map,normalMap:e.canvas.normalMap,roughness:.9,sheen:.4,sheenRoughness:.7,sheenColor:new W(0xfff4e2)}),navy:sy({color:1320511,map:e.canvas.map,normalMap:e.canvas.normalMap,roughness:.88,sheen:.3,sheenRoughness:.7,sheenColor:new W(9415120)}),rope:sy({color:0xffffff,map:e.rope.map,normalMap:e.rope.normalMap,roughness:.9,normalScale:new B(.5,.5)}),wire:sy({color:9409947,metalness:.55,roughness:.5},{...ny,key:`wire`}),sheet:sy({color:0xe4dfd2,roughness:.85},{...ny,key:`wire`}),glow:sy({color:0xfff2d8,roughness:.25,emissive:new W(0xffa24d),emissiveIntensity:0}),red:oy({color:7997962,roughness:.2,emissive:new W(0xff1a10),emissiveIntensity:0}),green:oy({color:413727,roughness:.2,emissive:new W(1245018),emissiveIntensity:0}),white:oy({color:0xeeeeee,roughness:.2,emissive:new W(0xfff3dc),emissiveIntensity:0})}}buildHull(e,t){e.add(t.hull,n7()),e.add(t.hull,r7());for(let n of i7(b7))e.add(t.teak,u5(n));for(let n of[-1,1]){let r=[];for(let e=0;e<=40;e++){let t=q(-_5+.05,_5-.02,e/40);r.push([n*(b5(t)-.028),x5(t)+.018,t])}let i=f5(r,.024,{seg:160,sides:8});i.scale(1,1,1),e.add(t.varnish,i);let a=r.map(([e,t,r])=>[e+n*.03,t-.06,r]);e.add(t.steelDull,f5(a,.009,{seg:160,sides:6}))}e.add(t.gel,d5(2.7,.1,.92,.04),$(0,.36,_5+.62)),e.add(t.teak,u5(new ol(2.52,.014,.78).translate(0,.418,_5+.63)));for(let n of[-.2,.2])e.add(t.steel,f5([[n+.7,.46,_5+.98],[n+.7,.44,_5+1.11],[n+.7,.1,_5+1.14],[n+.7,-.75,_5+1.16]],.016));for(let n=0;n<4;n++)e.add(t.teak,u5(d5(.4,.025,.08,.008).translate(.7,.12-n*.26,_5+1.145)));e.add(t.gel,d5(1.2,.36,.34,.04),$(0,.55,_5+.24)),e.add(t.teak,u5(new ol(1.08,.014,.28).translate(0,.737,_5+.24)));let n=e7(28,14,(e,t,n)=>{let r=e*s0,i=q(2,1.35,t),a=q(.13,.1,t),o=Math.cos(r);n.set(Math.sin(r)*a*(.62+.38*o*-1*-1)*Math.sqrt(Math.max((1-o)*.5+.12,0)),q(-.5,-2.15,t),.25-o*-i*.5+t*.35)});e.add(t.hull,n);let r=new su(1,40,20);r.scale(.24,.18,1.25).translate(0,-2.22,.65),e.add(t.hull,r),e.add(t.black,d5(.12,.42,.3,.05),$(0,-.75,2.6));for(let n=0;n<3;n++)e.add(t.steelDull,new su(1,12,8).scale(.045,.17,.012).rotateY(.5).translate(0,.16,0),$(0,-.88,2.79,0,0,n*s0/3));let i=new rc(e7(24,10,(e,t,n)=>{let r=e*s0,i=q(.62,.4,t);n.set(Math.sin(r)*.045*(1-t*.4),q(-.1,-1.75,t),.16-Math.cos(r)*i*.5)}),t.hull);this.rudder.add(i),this.rudder.position.set(0,0,5.35),this.group.add(this.rudder)}buildCabin(e,t){let{z0:n,z1:r}=w7;e.add(t.cabin,e7(48,56,(e,t,i)=>{let a=q(n,r,t),o=e*2-1,s=n9(a),c=r9(a),l=Math.abs(o),u=T5(s,a)-.03,d=i9(0,a),f=K((1-l)/.16),p,m;if(f<1){let e=f;p=s-.1*c*2*e**1-.055*e**7,m=q(u,d-.115*Math.min(c*2.2,1),e**.9),m+=0}else{let e=l/.84;p=(s-.1*c*2-.055)*e,m=d-.115*Math.min(c*2.2,1)*e**3.2}i.set(Math.sign(o)*p,m,a)}));let i=r,a=n9(i),o=i9(0,i);e.add(t.gel,e7(24,6,(e,t,n)=>{let r=q(-a,a,e)*(1-.09*t),s=o-.115*(Math.abs(r)/(a*.92))**3.2;n.set(r,q(.6,s,t),i)},!0)),e.add(t.gel,d5(.86,o-.82,.1,.03),$(0,(o+.82)/2+.03,i+.03)),e.add(t.gloss,d5(.66,o-.92,.03,.01),$(0,(o+.92)/2-.01,i+.085));for(let n of[-.165,.165]){e.add(t.varnish,d5(.31,o-.99,.022,.006),$(n,(o+.93)/2-.01,i+.105));for(let r=0;r<11;r++)e.add(t.varnish,d5(.235,.012,.03,.004),$(n,1.03+r*.058,i+.119,.55));e.add(t.steel,new su(.014,10,8),$(n*.24,1.32,i+.13))}e.add(t.gloss,d5(.78,.035,.86,.016),$(0,o+.035,i-.4));for(let n of[-.43,.43])e.add(t.varnish,d5(.045,.045,1.6,.012),$(n,o+.018,i-.8));for(let[n,r,i]of[[-.05,.56,.56],[-2,.5,.5]])this.hatch(e,t,0,i9(0,n),n,r,i);this.hatch(e,t,0,T5(0,-4.15),-4.15,.6,.6);for(let n of[-1,1]){let r=[];for(let e=0;e<=12;e++){let t=q(-1.9,1.3,e/12),i=n9(t)*.72;r.push([n*i,i9(i,t)+.062,t])}e.add(t.varnish,f5(r,.016,{seg:60}));for(let n=0;n<=12;n+=2)e.add(t.varnish,d5(.03,.062,.07,.01),$(r[n][0],r[n][1]-.032,r[n][2]))}for(let n of[-1,1]){let r=n*.62,i=-1.45,a=i9(.62,i);e.add(t.varnish,d5(.17,.085,.24,.015),$(r,a+.04,i)),e.add(t.steel,f5([[r,a+.08,-1.42],[r,a+.2,-1.42],[r,a+.255,-1.47],[r,a+.262,-1.54]],.038,{sides:16})),e.add(t.steel,m5([[.036,0],[.045,.02],[.072,.045],[.075,.05],[.066,.045],[.03,.01]],24),$(r,a+.262,-1.53,-Math.PI/2))}for(let n of[-1,1])e.add(t.gloss,d5(.34,.012,.9,.004),$(n*.66,i9(.66,.75)+.018,.75,0,0,-n*.12))}hatch(e,t,n,r,i,a,o){e.add(t.alu,d5(a+.07,.05,o+.07,.02),$(n,r+.016,i)),e.add(t.gloss,d5(a,.022,o,.01),$(n,r+.043,i));for(let s of[-1,1])e.add(t.steel,d5(.045,.014,.05,.005),$(n+s*a*.3,r+.05,i-o/2-.006))}buildCockpit(e,t){let n=b7,r=(n.z0+n.z1)/2,i=n.z1-n.z0;e.add(t.teak,u5(new ol(n.x1-n.x0,.02,i,1,1,1).translate(0,.61,r)));for(let r of[-1,1]){let i=e7(20,2,(e,t,i)=>{let a=q(n.z0,n.z1,e),o=r*n.x1;i.set(o,q(.6,T5(o,a)+.002,t),a)},r>0);e.add(t.gel,i)}e.add(t.gel,e7(12,2,(e,t,r)=>{let i=q(n.x0,n.x1,e);r.set(i,q(.6,T5(i,n.z1)+.002,t),n.z1)})),e.add(t.gel,e7(12,2,(e,t,r)=>{let i=q(n.x0,n.x1,e);r.set(i,q(.6,T5(i,n.z0)+.002,t),n.z0)},!0));let a=n.x1-S7,o=C7-n.z0-.02,s=(n.z0+C7)/2;for(let r of[-1,1]){let i=r*(S7+a/2);e.add(t.gel,d5(a,.44000000000000006,o,.035),$(i,.8280000000000001,s)),e.add(t.teak,u5(new ol(a-.05,.014,o-.06).translate(i,1.052,s)));for(let s=0;s<3;s++){let c=(o-.12)/3;e.add(t.cushion,u5(d5(a-.1,.085,c-.02,.034,4).translate(i-r*.01,1.102,n.z0+.08+c*(s+.5))))}for(let i=0;i<2;i++)e.add(t.navy,u5(d5(.13,.27,.98,.055,4)),$(r*(n.x1-.075),1.2750000000000001,n.z0+.62+i*1.08,0,0,r*-.1));e.add(r>0?t.navy:t.cushion,u5(d5(.4,.13,.4,.062,4)),$(r*1.05,1.31,n.z0+.32,.15,r*.3,r*1.1));let c=[];for(let e=0;e<=18;e++){let t=q(n.z0-.35,n.z1+.1,e/18);c.push([r*(n.x1+.1),T5(n.x1,t)+.085*J(0,.12,e/18),t])}let l=f5(c,.105,{seg:60,sides:14});e.add(t.gel,l),e.add(t.varnish,f5(c.slice(1,-1).map(([e,t,n])=>[e,t+.106,n]),.022,{seg:50})),this.winch(e,t,r*(n.x1+.11),T5(1.4,3.72)+.18,3.72,1.15),this.winch(e,t,r*(n.x1+.11),T5(1.4,2.55)+.18,2.55,.9);let u=r*E7;e.add(t.gel,m5([[.001,0],[.15,0],[.15,.02],[.105,.09],[.088,.4],[.098,.66],[.12,.74],[.12,.79],[.001,.8]],28),$(u,x7,4.74)),e.add(t.gloss,d5(.22,.17,.035,.015),$(u,1.55,4.72,-.5)),e.add(t.steel,f5([[u-.17,1.3399999999999999,4.68],[u-.17,1.67,4.64],[u+.17,1.67,4.64],[u+.17,1.3399999999999999,4.68]],.014,{seg:40,tension:.2})),e.add(t.steel,new cl(.066,.075,.045,24),$(u,1.42,4.75)),e.add(t.gloss,new su(.062,24,12,0,s0,0,Math.PI/2),$(u,1.44,4.75)),e.add(t.gel,d5(.86,.4700000000000001,.38,.04),$(r*.86,.8400000000000001,n.z1-.2)),e.add(t.cushion,u5(d5(.8,.075,.35,.03,4).translate(r*.86,1.11,n.z1-.2)))}e.add(t.gel,d5(.16,.62,.62,.03),$(0,.9299999999999999,3.02)),e.add(t.varnish,d5(.34,.035,1.06,.014),$(0,1.2650000000000001,3.02));for(let n of[-1,1])e.add(t.varnish,d5(.024,.34,1.02,.01),$(n*.182,1.0899999999999999,3.02));e.add(t.steel,f5([[-.13,1.28,2.46],[-.13,1.42,2.44],[.13,1.42,2.44],[.13,1.28,2.46]],.012,{seg:30,tension:.2})),this.lantern(e,t,0,1.284,3.22),e.add(t.gel,m5([[.001,0],[.036,0],[.04,.01],[.041,.088],[.037,.09],[.035,.014],[.001,.012]],24),$(.07,1.283,2.8)),e.add(t.rope,h5(.12,5,.007),$(-.42,x7,2.2)),e.add(t.rope,h5(.1,4,.007),$(.96,T5(.96,6.35),6.35))}lantern(e,t,n,r,i){e.add(t.steel,m5([[.001,0],[.062,0],[.062,.022],[.044,.034],[.001,.034]],24),$(n,r,i)),e.add(t.glow,m5([[.03,0],[.046,.03],[.046,.08],[.03,.112],[.001,.115]],24),$(n,r+.034,i)),e.add(t.steel,m5([[.046,0],[.05,.006],[.028,.035],[.012,.05],[.001,.05]],24),$(n,r+.146,i));for(let a=0;a<4;a++){let o=a*s0/4+.6;e.add(t.steel,p5([n+Math.cos(o)*.052,r+.02,i+Math.sin(o)*.052],[n+Math.cos(o)*.05,r+.152,i+Math.sin(o)*.05],.0028))}e.add(t.steel,f5([[n-.045,r+.16,i],[n-.04,r+.235,i],[n,r+.262,i],[n+.04,r+.235,i],[n+.045,r+.16,i]],.003,{sides:5}))}winch(e,t,n,r,i,a){e.add(t.steel,m5([[.001,0],[.08,0],[.08,.014],[.056,.03],[.044,.055],[.046,.088],[.06,.108],[.063,.118],[.05,.126],[.048,.134],[.022,.136],[.018,.128],[.001,.128]],36),$(n,r,i,0,0,0,a));for(let o=0;o<3;o++)e.add(t.rope,new cu(.05*a,.0065,8,40).rotateX(Math.PI/2),$(n,r+(.05+o*.013)*a,i))}cleat(e,t,n,r,i,a=0){let o=$(n,r,i,0,a);e.add(t.steel,f5([[0,.052,-.125],[0,.045,-.07],[0,.04,0],[0,.045,.07],[0,.052,.125]],.0115,{sides:10}),o);for(let n of[-1,1])e.add(t.steel,new cl(.011,.018,.042,12).translate(0,.02,n*.042),o)}buildDeckGear(e,t){let n=[-4.6,-3,-1.35,.35,2,3.6];for(let r of[-1,1]){let i=[],a=[],o=e=>[r*(b5(e)-.095),x5(e)-.02,e];for(let s of n){let[n,c]=o(s);e.add(t.steel,p5([n,c,s],[n+r*.03,c+.66,s],.0125,10)),e.add(t.steel,new cl(.022,.034,.05,14),$(n,c+.02,s)),e.add(t.steel,new su(.0155,10,8),$(n+r*.03,c+.662,s)),i.push([n+r*.03,c+.645,s]),a.push([n+r*.015,c+.34,s])}let s=-5.75,c=x5(s);i.unshift([r*(b5(s)-.05),c+.66,s]),a.unshift([r*(b5(s)-.06),c+.34,s]);let l=5.15,u=x5(l);i.push([r*(b5(l)-.06),u+.66,l]),a.push([r*(b5(l)-.07),u+.34,l]),e.add(t.wire,f5(i,.0045,{straight:!0,seg:64,sides:6})),e.add(t.wire,f5(a,.0045,{straight:!0,seg:64,sides:6}));let d=(e,t)=>[[r*(b5(s)-.05),c+e,s],[r*(b5(-6.3)-.02),x5(-6.3)+e,-6.3],[r*.17,x5(-_5)+e+.01,t]];e.add(t.steel,f5(d(.66,-6.93),.0145,{seg:40})),e.add(t.steel,f5(d(.34,-6.8),.0115,{seg:40}));for(let[n,i]of[[s,.05],[-6.35,.02]])e.add(t.steel,p5([r*(b5(n)-.1),x5(n)-.02,n],[r*(b5(n)-i),x5(n)+.66,n],.0145,10));e.add(t.steel,p5([r*.1,x5(-_5),-6.62],[r*.17,x5(-_5)+.67,-6.93],.0145,10)),e.add(r<0?t.red:t.green,new sl(.026,.035,6,14),$(r*.3,x5(-6.7)+.7,-6.72)),e.add(t.black,new cl(.032,.032,.014,14),$(r*.3,x5(-6.7)+.655,-6.72));let f=_5-.12;e.add(t.steel,f5([[r*(b5(l)-.06),u+.66,l],[r*(b5(6.2)-.06),x5(6.2)+.67,6.2],[r*(b5(f)-.16),x5(f)+.67,f],[r*.72,x5(f)+.67,f+.05]],.0145,{seg:48})),e.add(t.steel,f5([[r*(b5(l)-.07),u+.34,l],[r*(b5(6.2)-.07),x5(6.2)+.34,6.2],[r*(b5(f)-.17),x5(f)+.34,f],[r*.72,x5(f)+.34,f+.05]],.0115,{seg:48}));for(let[n,i]of[[b5(l)-.08,l],[b5(6.25)-.08,6.25],[.72,f+.05]])e.add(t.steel,p5([r*n,x5(i)-.02,i],[r*n,x5(i)+.67,i],.0145,10));for(let n of[-5.35,.9,6.05])this.cleat(e,t,r*(b5(n)-.17),T5(b5(n)-.17,n),n,r*.06);e.add(t.black,d5(.034,.018,2.3,.005),$(r*1.46,T5(1.46,.6)+.012,.6,0,r*-.012)),e.add(t.steel,d5(.055,.045,.12,.012),$(r*1.46,T5(1.46,t9)+.04,t9)),e.add(t.black,new cu(.03,.012,10,24).rotateY(Math.PI/2),$(r*1.46,T5(1.46,t9)+.092,t9)),e.add(t.steel,d5(.012,.1,.09,.004),$(r*1.7,T5(1.7,-.66)+.04,-.66))}let r=x5(-_5);for(let n of[-1,1])e.add(t.steel,d5(.012,.11,.62,.004),$(n*.055,r+.055,-6.72));e.add(t.black,new cl(.035,.035,.1,18).rotateZ(Math.PI/2),$(0,r+.05,-6.98)),e.add(t.steelDull,f5([[0,r+.095,-6.42],[0,r+.1,-6.9],[0,r+.05,-7.12],[0,r-.16,-7.18]],.019,{sides:8}));let i=e7(10,10,(e,t,n)=>{let r=e*2-1;n.set(r*.17*(1-t*.92),-.05*Math.abs(r)*(1-t)*1.6-t*.02,-t*.36)});e.add(t.steelDull,i,$(0,r-.12,-7.02,.95)),e.add(t.steelDull,i.clone().rotateZ(Math.PI),$(0,r-.125,-7.02,.95)),e.add(t.steel,m5([[.001,0],[.085,0],[.09,.05],[.055,.075],[.05,.115],[.07,.14],[.05,.155],[.001,.16]],28),$(0,T5(0,-5.55),-5.55));let a=new cu(.016,.0052,6,12).scale(1,1.35,1);for(let n=0;n<30;n++){let i=-5.63-n*.031;e.add(t.steelDull,a,$(0,q(T5(0,-5.6)+.05,r+.1,n/29),i,Math.PI/2,0,0).multiply(new mr().makeRotationY(n%2?Math.PI/2:0)))}e.add(t.gel,d5(.58,.24,.42,.1,5),$(0,T5(0,6.36)+.13,6.4));for(let n of[-1,1])e.add(t.black,d5(.03,.252,.432,.1,5),$(n*.16,T5(0,6.36)+.13,6.4));e.add(t.rope,h5(.15,6,.0085),$(.52,T5(.52,-4.75),-4.75)),e.add(t.navy,new cu(.21,.062,14,40,Math.PI*1.55).rotateZ(-Math.PI*.275+Math.PI/2+Math.PI),$(1.56,x5(6.1)+.42,6.02,0,Math.PI/2-.12)),e.add(t.varnish,p5([0,x5(6.6)+.02,6.62],[0,2.72,6.62],.013,10,.009)),e.add(t.steel,new su(.02,12,10),$(0,2.73,6.62))}buildRig(e,t){let n=i9(0,-1)-.02;e.add(t.alu,e7(28,24,(e,t,r)=>{let i=e*s0,a=1-.42*J(.62,1,t);r.set(Math.cos(i)*.072*a,q(n,e9,t),-1+Math.sin(i)*.115*a+.05*(1-a))})),e.add(t.steelDull,d5(.24,.03,.32,.01),$(0,n+.02,-1)),e.add(t.black,d5(.022,e9-o7-.4,.018,.004),$(0,(e9+o7)/2,-.882)),e.add(t.alu,d5(.1,.05,.3,.015),$(0,e9,-.96)),e.add(t.white,new sl(.028,.03,6,14),$(0,19.375,-1.03)),e.add(t.steelDull,p5([.03,19.32,-.87],[.03,20.35,-.85],.004,6,.0015));let r=new rc(f5([[0,0,0],[0,.18,0]],.004,{straight:!0,seg:1}),t.black),i=new rc(p5([0,.18,-.2],[0,.18,.2],.004),t.black),a=new rc(d5(.004,.07,.1,.001),t.red);a.position.set(0,.18,.19),this.vane.add(r,i,a),this.vane.position.set(0,19.330000000000002,-.98),this.group.add(this.vane),e.add(t.gel,m5([[.001,0],[.2,0],[.235,.045],[.235,.13],[.19,.185],[.001,.2]],36),$(0,6.35,-1-.36)),e.add(t.alu,d5(.07,.04,.34,.012),$(0,6.33,-1.22));let o=(n,r,i=.0058)=>{e.add(t.wire,p5(n,r,i,6))},s=(n,r)=>{let i=new V(...r).sub(new V(...n)).normalize();e.add(t.steel,p5(n,[n[0]+i.x*.3,n[1]+i.y*.3,n[2]+i.z*.3],.0125,10))},c=[[7.15,1.02],[12.6,.8]];for(let n of[-1,1]){let r=[n*1.7,T5(1.7,-.66)+.08,-.66],i=c.map(([e,t])=>[n*t,e+.05,-1+.27*t+.05]);c.forEach(([r],a)=>e.add(t.alu,p5([n*.05,r,-.96],i[a],.03,10,.017))),o(r,i[0],.0066),o(i[0],i[1],.0062),o(i[1],[n*.04,17.9,-1],.0058),s(r,i[0]);let a=[n*1.66,T5(1.66,-.5)+.06,-.48];o(a,[n*.05,7,-1]),s(a,[n*.05,7,-1]),o(i[0],[n*.05,12.45,-1],.005);let l=[n*1.42,x5(6.5)+.03,6.52];o(l,[0,4.6,5.35]),s(l,[0,4.6,5.35])}o([0,4.6,5.35],[0,19.28,-1+.18]),o([0,x5(-6.55)+.1,-6.52],[0,17.75,-1.1],.0075),e.add(t.black,m5([[.001,0],[.085,0],[.085,.02],[.035,.035],[.035,.1],[.085,.115],[.085,.135],[.001,.14]],28),$(0,x5(-6.5)+.14,-6.5,-.3));for(let r=0;r<4;r++){let i=(r-1.5)*.034;e.add(t.sheet,p5([i*1.3,n+.45,-1-.122],[i,17.2,-1.085],.0048,6)),e.add(t.sheet,f5([[i*1.3,n+.45,-1.125],[i*2,n+.14,-1.16],[i*3+.2,n+.055,-.8],[i*3+.36,i9(.4,.4)+.03,.5],[i*3+.38,i9(.4,1.35)+.035,1.35]],.0055,{seg:40})),e.add(t.black,d5(.03,.045,.13,.01),$(i*3+.38,i9(.4,1.38)+.035,1.38))}this.winch(e,t,.42,i9(.42,1.62)-.005,1.62,.8),this.winch(e,t,-.62,i9(.62,1.62)-.005,1.62,.8),e.add(t.steel,new cu(.05,.007,8,24),$(0,6.9,-1-.14))}buildBoom(e){let t=new l5;t.add(e.alu,e7(22,8,(e,t,n)=>{let r=e*s0,i=1-.18*t;n.set(Math.cos(r)*.058*i,Math.sin(r)*.095*i,q(.1,5.35,t))},!0)),t.add(e.alu,d5(.11,.18,.05,.02),$(0,0,5.36)),t.add(e.steel,d5(.09,.12,.12,.02),$(0,0,.07)),t.add(e.black,d5(.05,.08,.06,.012),$(0,-.13,3.3)),t.build(this.boom),this.boom.position.set(0,o7,-.95),this.group.add(this.boom)}buildWheels(e){for(let t of[-1,1]){let n=new _i,r=new l5;r.add(e.steel,new cu(.43,.0125,12,72)),r.add(e.navy,new cu(.43,.0165,12,72,Math.PI*.42).rotateZ(Math.PI*.29));for(let t=0;t<6;t++){let n=t*s0/6+Math.PI/6;r.add(e.steel,p5([0,0,-.012],[Math.cos(n)*.43,Math.sin(n)*.43,0],.0075,8))}r.add(e.steel,m5([[.001,0],[.045,0],[.045,.02],[.03,.035],[.001,.04]],24).rotateX(Math.PI/2),$(0,0,-.02)),r.add(e.steel,p5([0,0,-.16],[0,0,0],.02,14)),r.build(n),n.position.set(t*E7,1.28,T7),this.wheels.push(n),this.group.add(n)}}buildLines(e){let t=new cl(1,1,1,7,1),n=(n,r,i,a=e.sheet)=>{let o=new rc(t,a);o.scale.set(i,1,i),o.castShadow=!0,this.group.add(o),this.sheetMeshes.push({mesh:o,a:n,b:r})},r=(e,t)=>{let n=new V;return()=>n.set(Math.sin(this.boom.rotation.y)*e,o7+t,-.95+Math.cos(this.boom.rotation.y)*e)},i=(e,t,n)=>{let r=new V(e,t,n);return()=>r},a=i9(0,1.5)+.05;n(r(3.3,-.16),i(-.5,a-.02,1.72),.0058),n(r(3.3,-.16),i(.5,a-.02,1.72),.0058),n(r(1.55,-.09),i(0,i9(0,-1)+.12,-.86),.016,e.alu);let o=()=>this.sails.clew;for(let e of[-1,1]){let t=i(e*1.46,T5(1.46,t9)+.1,t9),r=new V(e*.12,i9(0,-1)+.42,-1.34),a=new V,s=()=>a.addVectors(o(),t()).multiplyScalar(.5).lerp(r,K(.5-.7*e*Math.sign(o().x)*Math.min(Math.abs(o().x),1)));n(o,s,.0062),n(s,t,.0062),n(t,i(e*1.45,T5(1.4,3.72)+.24,3.66),.0062)}}static UP=new V(0,1,0);tmp=new V;update(t,n,r,i,a){this.boom.rotation.y=t.boom;for(let e of this.wheels)e.rotation.z=-n*2.6;this.rudder.rotation.y=-n*.55,this.vane.rotation.y=Math.atan2(r.x,r.y),this.sails.flagWind.copy(r),this.sails.update(t);for(let t of this.sheetMeshes){let n=t.a(),r=t.b(),i=this.tmp.subVectors(r,n),a=i.length();t.mesh.position.copy(n).addScaledVector(i,.5),t.mesh.scale.y=a,t.mesh.quaternion.setFromUnitVectors(e.UP,i.multiplyScalar(1/Math.max(a,1e-4)))}let o=J(.05,.6,i);if(this.glow.emissiveIntensity=o*2.4,this.navRed.emissiveIntensity=this.navGreen.emissiveIntensity=o*1.6,this.navWhite.emissiveIntensity=o*2.2,this.lamps[0].intensity=o*.75,this.lamps[1].intensity=o*.35,this.anchorRode.visible=a>.01,this.anchorRode.visible){let e=a*22;this.anchorRode.position.set(0,x5(-_5)+.03,-7.03),this.anchorRode.scale.set(1,e,1)}}floorAt(e,t){return t<-6.25||t>6.62||Math.abs(e)>Math.max(b5(t)-.24,.1)?null:t>b7.z0&&t<b7.z1&&Math.abs(e)<b7.x1?t<C7&&Math.abs(e)>S7?1.145:t>b7.z1-.4&&Math.abs(e)>.42?1.1400000000000001:t>2.4&&t<3.6&&Math.abs(e)<.26||Math.hypot(Math.abs(e)-E7,t-4.8)<.26?null:x7:Math.hypot(e,t- -1)<.24?null:t>w7.z0&&t<w7.z1+.02&&Math.abs(e)<n9(t)-.03?Math.max(i9(e,t),T5(e,t)):T5(e,t)}static waterlineBeam(e){return w5(e,0)}},o9=0,s9=1,c9=2,l9=c9+lv.length,u9=8,d9=9,f9=11,p9=1800,m9=[[0,0],[5,0],[11,-4],[11,4],[19,0],[22,-9],[22,9]],h9=document.getElementById(`view`),g9=new sv,_9=new class{r;scene=new Ti;camera=new nf(55,innerWidth/innerHeight,.12,6e4);input=new mv(h9);audio=new p0;ui;boat=new pv;sky;sim;wake;ocean;pipe;yacht;islands;life;probes;player;time=40;frames=0;started=!1;speedup=1;last=0;scatter=new W;seaLight=new W;plane=new U(0,0,0,0);origin=X.uOrigin.value;level=0;shadowFar=60;diver=0;shade=0;gloom=0;atLookout=``;wantPhoto=!1;autoAnchored=!1;autoCinema=!1;muted=null;nearIsland=``;landDistance=0;env;penv;life_;bowWas=0;slow=0;fast=0;ceiling=1;lastScale=0;msBefore=0;scaleBefore=1;holdUntil=0;ms=16;constructor(){this.ui=new Tb(g9,{start:()=>this.start(),mode:e=>this.setMode(e),ashore:()=>this.goAshore(),anchor:()=>this.toggleAnchor(),autopilot:()=>this.cycleAutopilot(),photo:()=>{this.wantPhoto=!0}});let e=this.r=new o0({canvas:h9,reversedDepthBuffer:!0,powerPreference:`high-performance`,antialias:!1,stencil:!1});e.toneMapping=0,e.outputColorSpace=I,e.shadowMap.enabled=!0,e.info.autoReset=!1,h9.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.ui.toast(`The graphics driver restarted. Reload the page to continue.`,1e7)})}async load(){let{r:e,scene:t,ui:n}=this,r=(e,t)=>(n.progress(e,t),new Promise(e=>{requestAnimationFrame(()=>setTimeout(e,0))})),i=vb[g9.target.quality];await r(.08,`Mixing the sky`),this.sky=new tb(e,t,i.clouds,i.shadow),this.sky.light.layers.enableAll(),await r(.2,`Filling the ocean`),this.sim=new v3,this.wake=new mb(i.wake,256);let a=sb(e);X.uCausticsMap.value=T3(e).texture,this.probes=new x3(this.sim),await r(.35,`Rigging the yacht`),this.yacht=new a9(e),t.add(this.yacht.group),await r(.55,`Scattering islands`),this.islands=new o5(g9.target.quality),t.add(this.islands.group),await r(.65,`Calling the dolphins`),this.life=new p3,t.add(this.life.group),this.ocean=new cb(this.sim,this.wake,a.texture,{sky:this.sky.sample,islands:this.islands.slots,hullMask:this.yacht.hull.tex},i.oceanDetail),this.ocean.u.uHullBox.value.copy(this.yacht.hull.box),t.add(this.ocean.mesh),this.pipe=new yb(e,t,this.sky,this.ocean,g9.target.quality),this.player=new ey(this.camera,this.yacht,this.boat),this.player.mode=this.player.wanted=`deck`,this.boat.heading=Eb.heading,this.boat.speed=0,this.boat.waiting=g9.held=!0,this.boat.setAutopilot(`hold`),this.makeEnvironments(),this.bindKeys(),this.resize(),addEventListener(`resize`,()=>this.resize()),document.addEventListener(`visibilitychange`,()=>{this.last=performance.now(),this.audio.suspend(document.hidden)});let o=g9.target.quality;g9.onChange(e=>{e.quality!==o&&(o=e.quality,this.pipe.spec=vb[o],this.pipe.scale=1,this.ceiling=1,this.resize())}),await r(.7,`Polishing the brass`);let s=()=>this.islands.update(0,this.camera,this.boat.x,this.boat.z,X.uOrigin.value.x,X.uOrigin.value.y,g9.now.islands);s(),await C0(e),s(),this.sky.update(0,{hours:g9.now.time,haze:.3,cover:.4,windX:1,windZ:0,hoursPerSecond:0,waterColor:this.scatter},this.camera),await r(.76,`Polishing the brass`),this.camera.layers.enableAll(),await e.compileAsync(t,this.camera),this.camera.layers.set(0),await r(.8,`Waiting for the light`),this.last=performance.now();for(let e=0;e<4;e++)this.frame(1/60),await r(.82+e*.05,`Waiting for the light`);let c=performance.now();for(;this.islands.pending>0&&performance.now()-c<5e3;)this.frame(1/60),await r(.98,`Raising the islands`);e.setAnimationLoop(()=>this.tick()),n.reveal()}resize(){this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.pipe.resize(innerWidth,innerHeight)}start(){this.started||(this.started=!0,this.audio.start(),this.ui.begin(),this.boat.waiting=g9.held=!1,this.input.wantLock=!0,this.ui.toast(`Click to look around. Walk with W A S D, steer with the arrow keys, or press 1 to see the whole yacht.`,8e3))}setMode(e){let t=this.player.wanted;e!==t&&(this.autoCinema=!1,e===`swim`?this.leaveYacht():(t===`swim`||t===`shore`)&&this.autoAnchored&&(this.boat.anchored=!1,this.autoAnchored=!1),this.player.setMode(e),this.input.wantLock=e===`deck`||e===`swim`,!this.input.wantLock&&document.pointerLockElement&&document.exitPointerLock(),e===`swim`&&(this.ui.toast(`The yacht will wait for you.`),this.audio.splash(1,0,0)),e===`deck`&&this.ui.toast(`Click to look around with the mouse.`,2600))}leaveYacht(){this.boat.anchored||(this.boat.anchored=this.autoAnchored=!0,this.boat.speed*=.3)}landing(){let e=this.player.mode===`swim`,t=this.origin,n=this.player.swim,r=e?this.islands.jetty(n.x+t.x,n.z+t.y):this.islands.jetty(this.boat.x,this.boat.z);return r&&r.shore<340?r:null}goAshore(){let e=this.player;if(e.wanted===`shore`){this.setMode(`deck`);return}let t=this.landing();t?(this.autoCinema=!1,this.leaveYacht(),e.goAshore(t.x-this.origin.x,t.y,t.z-this.origin.y,t.yaw),this.input.wantLock=!0,this.ui.toast(`${t.name}. Follow the path from the end of the jetty.`,5e3)):this.ui.toast(`Sail closer to an island to go ashore.`)}yachtWaits(){return this.player.away?(this.ui.toast(`The yacht waits at anchor until you are back on board.`),!0):!1}toggleAnchor(){if(this.yachtWaits())return;let e=this.boat;!e.anchored&&e.speed>3?this.ui.toast(`Sails down, anchor away.`):this.ui.toast(e.anchored?`Anchor up.`:`At anchor. Stay as long as you like.`),e.anchored=!e.anchored,this.autoAnchored=!1,!e.anchored&&e.power<.2&&(e.power=.8)}cycleAutopilot(){if(this.yachtWaits())return;let e=this.boat,t=e.autopilot===`off`?`explore`:e.autopilot===`explore`?`hold`:`off`;e.setAutopilot(t),t!==`off`&&(e.anchored=!1,e.power<.3&&(e.power=1)),this.ui.toast(t===`explore`?`Autopilot: wandering from island to island.`:t===`hold`?`Autopilot: holding ${String(Math.round((e.heading/c0+360)%360)).padStart(3,`0`)}°.`:`You have the wheel.`)}bindKeys(){let e=(e,t)=>this.input.on(e,()=>{this.started&&t()});e(`Digit1`,()=>this.setMode(`orbit`)),e(`Digit2`,()=>this.setMode(`deck`)),e(`Digit3`,()=>this.setMode(`cinema`)),e(`KeyC`,()=>this.setMode(this.player.wanted===`orbit`?`deck`:this.player.wanted===`deck`?`cinema`:`orbit`)),e(`KeyF`,()=>this.setMode(this.player.wanted===`swim`||this.player.wanted===`shore`?`deck`:`swim`)),e(`KeyL`,()=>this.goAshore()),e(`KeyE`,()=>this.use()),e(`KeyX`,()=>this.toggleAnchor()),e(`KeyP`,()=>this.cycleAutopilot()),e(`KeyN`,()=>this.player.skipShot()),e(`KeyK`,()=>{this.wantPhoto=!0}),e(`KeyV`,()=>this.cycleAutopilot()),e(`KeyH`,()=>{this.ui.setHidden(!this.ui.hidden)}),e(`KeyM`,()=>{this.muted===null?(this.muted=g9.target.volume,g9.set({volume:0}),this.ui.toast(`Sound off`,1500)):(g9.set({volume:this.muted||.7}),this.muted=null,this.ui.toast(`Sound on`,1500))}),e(`Tab`,()=>this.ui.togglePanel()),this.input.on(`KeyG`,()=>this.ui.toggleFullscreen()),e(`Slash`,()=>this.ui.toggleKeys()),e(`Escape`,()=>{this.ui.hidden?this.ui.setHidden(!1):this.ui.closeAll()}),window.addEventListener(`keydown`,e=>{e.code===`Tab`&&this.started&&!this.ui.panelOpen&&e.preventDefault()}),this.input.onAny=()=>{this.autoCinema&&this.setMode(`orbit`)}}use(){let e=this.player;if(e.mode===`swim`)e.distanceToBoat()<11?this.setMode(`deck`):this.atLadder()&&this.goAshore();else if(e.mode===`shore`){let t=e.walker.bench?null:this.benchNear();e.walker.bench?e.walker.standUp():t?e.sitAshore(t):e.distanceToBoat()<11&&this.setMode(`deck`)}else e.mode===`deck`?e.atHelm?e.atHelm=!1:e.nearHelm()?(e.atHelm=!0,this.boat.setAutopilot(`off`),this.ui.toast(`You have the wheel.`,2e3)):e.toggleSeat():this.setMode(`deck`)}atLadder(){let e=this.player.swim,t=this.islands.jetty(e.x+this.origin.x,e.z+this.origin.y);return!!t&&t.distance<5}benchNear(){let e=this.player.walker.feet,t=this.origin,n=this.islands.seatAt(e.x+t.x,e.z+t.y,e.y);return n?{...n,x:n.x-t.x,z:n.z-t.y}:null}hints(){let e=this.player;if(this.ui.panelOpen)return[];if(e.mode===`swim`)return e.distanceToBoat()<11?[[`E`,`Climb aboard`],[`Space Q`,`Rise, dive`]]:this.atLadder()?[[`E`,`Climb the ladder`],[`Space Q`,`Rise, dive`]]:[[`W A S D`,`Swim`],[`Space Q`,`Rise, dive`],[`F`,`Back to the yacht`]];if(e.mode===`shore`)return e.walker.bench?[[`E`,`Stand up`]]:this.benchNear()?[[`E`,`Sit down`],[`F`,`Back to the yacht`]]:[[`W A S D`,`Walk`],[`Shift`,`Run`],[`F`,`Back to the yacht`]];let t=this.landing()?[[`L`,`Go ashore`]]:[];return e.mode===`deck`?e.seat>=0?[[`E`,`Stand up`],...t]:e.atHelm?[[`A D`,`Steer`],[`W S`,`Sails`],[`E`,`Let go`],...t]:e.nearHelm()?[[`E`,`Take the wheel`],[`W A S D`,`Walk`],...t]:[[`W A S D`,`Walk`],[`← →`,`Steer`],[`E`,`Sit down`],[`F`,`Dive in`],...t]:e.mode===`cinema`?[[`N`,`Next angle`],[`1`,`Back to sailing`]]:this.boat.anchored?[[`X`,`Raise anchor`],[`F`,`Swim`],[`2`,`Walk the deck`],...t]:[[`A D`,`Steer`],[`W S`,`Sails`],[`2`,`Walk the deck`],...t.length?t:[[`Tab`,`Environment`]]]}makeEnvironments(){let e=this.origin,t=this.islands,n=this.probes.out,r=(e,t)=>{let r=this.yacht.group.position,i=(e-r.x)/f9+3.5,a=(t-r.z)/f9+4,o=K(i,0,6.9990000000000006),s=K(a,0,7.9990000000000006),c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=(e,t)=>n[(l9+t*u9+e)*4],p=1-J(0,4,Math.max(Math.abs(i-o),Math.abs(a-s)));return q(q(f(c,l),f(c+1,l),u),q(f(c,l+1),f(c+1,l+1),u),d)*p},i=(n,r)=>t.heightAt(n+e.x,r+e.y);this.env={windX:0,windZ:0,time:0,heightAt:(e,n)=>t.heightAt(e,n),islands:t.list},this.penv={waterAtCamera:0,time:0,sunDir:this.sky.sunDir,floorAt:i,standAt:(n,r,i)=>t.standAt(n+e.x,r+e.y,i),onPath:(n,r)=>t.onPath(n+e.x,r+e.y),pushOut:(n,r,i)=>{let a={x:n.x+e.x,z:n.z+e.y};return t.pushOut(a,r,i)?(n.x=a.x-e.x,n.z=a.z-e.y,!0):!1},waterAt:(e,t)=>this.player.away&&Math.abs(e-this.player.swim.x)+Math.abs(t-this.player.swim.z)<.6?n[4]:r(e,t)},this.player.walker.onStep=n=>{let r=this.player.walker.feet,a=i(r.x,r.z),o=r.x+e.x,s=r.z+e.y,c=this.penv.waterAt(r.x,r.z)>r.y+.05?`water`:r.y>a+.02&&t.standAt(o,s,r.y)>a+.02?`wood`:t.coverAt(o,s)>.4?`earth`:`sand`;this.audio.step(c,n),c===`water`&&this.wake.splash(r.x,r.z,.4,-.1)},this.player.onPlunge=e=>{let t=this.player.swim;this.wake.splash(t.x,t.z,1.3,-.2*e),this.audio.splash(K(e/6),0,0)},this.life_={time:0,camera:this.camera,boatPos:this.yacht.group.position,boatVel:this.boat.velocity,boatHeading:0,waterHeight:r,seaFloor:i,islands:[],abundance:0,night:0,underwater:!1,swimming:!1,light:new W}}tick(){let e=performance.now(),t=e-this.last;this.last=e,t>1e3||(this.ms=q(this.ms,t,.05),this.adapt(t),this.frame(Math.min(t/1e3,.05)*this.speedup))}adapt(e){if(e>120)return;let t=performance.now();if(this.slow=Y(this.slow,+(e>21.5),.9,e/1e3),this.fast=Y(this.fast,+(e<17.6),.25,e/1e3),t-this.lastScale<3e3)return;let n=this.pipe,r=!this.msBefore||this.ms<this.msBefore*.94;if(this.msBefore=0,!r)n.scale=this.ceiling=this.scaleBefore,this.holdUntil=t+4e4;else if(this.slow>.72&&n.scale>.5&&t>this.holdUntil)this.msBefore=this.ms,this.scaleBefore=n.scale,this.ceiling=Math.max(n.scale-.02,.5),n.scale=Math.max(n.scale*.86,.5);else if(this.fast>.93&&n.scale<this.ceiling-.08)n.scale=Math.min(n.scale*1.12,this.ceiling);else return;this.lastScale=t,this.slow=0,this.fast=0,n.resize(innerWidth,innerHeight)}frame(e){let{r:t,boat:n,player:r,probes:i,yacht:a,input:o}=this;t.info.reset();let s=g9.now;this.time+=e,g9.update(e),o.poll(e);let c=(s.windFrom+180)*c0,l=1+.1*Math.sin(this.time*.23)*Math.sin(this.time*.13+1)+.05*Math.sin(this.time*.71),u=Math.sin(c)*s.windSpeed,d=-Math.cos(c)*s.windSpeed;if(X.uTime.value=this.time,X.uWind.value.set(u,d),this.started){let t=r.mode===`orbit`||r.atHelm;n.steer(K((t?o.moveX:0)+o.arrowX,-1,1),e);let i=(t?o.moveY:0)+o.arrowY;i&&(n.power=K(n.power+i*.4*e),i>0&&n.anchored&&t&&this.toggleAnchor()),g9.now.idleCinema&&r.mode===`orbit`&&this.ui.idleSeconds>75&&!this.ui.panelOpen&&(n.autopilot===`off`&&!n.anchored&&n.setAutopilot(`explore`),this.setMode(`cinema`),this.autoCinema=!0)}else n.steer(0,e);let f=this.env;f.windX=u*l,f.windZ=d*l,f.time=this.time,n.update(e,f,i.out.subarray(8),a.group,this.origin.x,this.origin.y);let p=a.group.position;(Math.abs(p.x)>p9||Math.abs(p.z)>p9)&&this.shift(Math.round(p.x/100)*100,Math.round(p.z/100)*100);let m=this.penv;m.waterAtCamera=i.out[0],m.time=this.time,r.update(e,o,m);let h=this.camera,g=h.position,_=i.out[0],v=g.y<_;r.underwater=v;let y=this.origin,b=this.islands.heightAt(g.x+y.x,g.z+y.y)>-9?130:0;this.shadowFar=Y(this.shadowFar,K(Math.max(g.distanceTo(p)+24,b),42,130),2,e),this.sky.shadowRange(this.shadowFar),this.islands.update(e,h,n.x,n.z,y.x,y.y,s.islands);let x=this.life_;x.time=this.time,x.boatHeading=n.heading,x.abundance=s.wildlife,x.night=this.sky.night,x.underwater=v,x.swimming=r.mode===`swim`;let S=X.uSunColor.value,C=Math.max(X.uSunDir.value.y,.05)*.9,w=this.pipe.ambient;x.light.setRGB(S.r*C+w.r*2.6,S.g*C+w.g*2.6,S.b*C+w.b*2.6),x.islands=this.islands.list.map(e=>({x:e.x-y.x,z:e.z-y.y,radius:e.radius})),this.life.update(e,x),this.drainEvents(_),fb(g9.water,s.clarity,X.uWaterExt.value,this.scatter);let T=X.uSunColor.value,E=Math.max(X.uSunDir.value.y,0)*.9,D=this.pipe.ambient,O=this.scatter;this.seaLight.setRGB(O.r*(T.r*E+D.r*2.6),O.g*(T.g*E+D.g*2.6),O.b*(T.b*E+D.b*2.6)),this.sky.update(e,{hours:s.time,haze:.3+s.haze*5,cover:s.clouds-.34*s.clouds**3,windX:u,windZ:d,hoursPerSecond:g9.hoursPerSecond,waterColor:this.seaLight},h),this.sim.update(t,this.time,e,{height:s.waveHeight,chop:s.chop,windSpeed:s.windSpeed,windDir:c}),this.wake.update(t,e,this.time,{x:p.x,z:p.z,heading:n.heading,speed:n.speed,turn:n.yawRate,length:13,beam:3.7,strength:1},p.x+Math.sin(n.heading)*-55,p.z+Math.cos(n.heading)*55);let k=Math.cos(n.heading),A=Math.sin(n.heading);i.set(o9,g.x+y.x,g.z+y.y,-this.islands.heightAt(g.x+y.x,g.z+y.y)),i.set(s9,r.swim.x+y.x,r.swim.z+y.y,-this.islands.heightAt(r.swim.x+y.x,r.swim.z+y.y));let ee=Math.max(n.depth,1);lv.forEach(([e,t],r)=>i.set(c9+r,n.x+k*e-A*t,n.z+A*e+k*t,ee));for(let e=0;e<d9;e++)for(let t=0;t<u9;t++)i.set(l9+e*u9+t,n.x+(t-3.5)*f9,n.z+(e-4)*f9,ee+4);i.update(t),a.update(n.sail,n.helm,n.windLocal,this.sky.night,n.anchorDrop);let j=this.ocean.u;j.uAmp.value=this.sim.amplitude,j.uBoatInv.value.copy(a.group.matrixWorld).invert();let te=this.islands.slots;j.tIsl0.value=te[0].tex,j.tIsl1.value=te[1].tex,j.tIsl2.value=te[2].tex,this.ocean.update(h,this.sim.amplitude),this.diver=Y(this.diver,+!!v,v?1.2:3,e);let M=1-J(.08,.45,this.sky.sunDir.y),ne=1.55*(1+.9*M*(1-this.sky.night))/(1-.52*this.sky.glare),N=r.mode===`shore`;this.frames%12==0&&(this.gloom=N?this.shadeInView():0),this.shade=Y(this.shade,this.gloom,1.1,e);let re=1-J(-.02,.1,this.sky.sunDir.y),ie=Math.max(this.sky.exposure*.8,.05);y8.uLamp.value=3.2*re/ie,X.uTorchDry.value=+!v,X.uTorch.value=N&&!v?2.3*re/ie:9*this.diver*M/Math.max(this.sky.exposure*ne,.2),this.level=Y(this.level,p.y*.7,1.5,e),this.plane.set(_,i.out[1],i.out[2],Math.abs(g.y-_)<2||v?1:0),this.pipe.render(h,{waterY:this.level,exposure:this.sky.exposure*q(.8*(1+1.6*this.shade),ne,this.diver),glare:this.sky.glare*(1-this.diver),night:this.sky.night,fade:r.fade,bloom:.05,plane:this.plane,visibility:s.visibility*1e3,fog:s.fog,under:+!!v,scatter:this.scatter,land:this.islands.group,landDistance:this.landDistance}),this.wantPhoto&&(this.wantPhoto=!1,this.savePhoto()),this.updateAudio(v),this.updateHud(),this.frames++}shift(e,t){this.origin.x+=e,this.origin.y+=t,this.yacht.group.position.x-=e,this.yacht.group.position.z-=t,this.yacht.group.updateMatrixWorld(!0),this.player.shift(e,t),this.life.shift(e,t),this.wake.shift(e,t),X.uCloudShadowXf.value.x-=e,X.uCloudShadowXf.value.y-=t}drainEvents(e){let t=this.camera.position,n=new V(1,0,0).applyQuaternion(this.camera.quaternion);for(let e of this.life.events){let r=e.pos.x-t.x,i=e.pos.z-t.z,a=Math.hypot(r,i),o=K((r*n.x+i*n.z)/(a+4),-1,1);e.kind===`splash`?(this.wake.splash(e.pos.x,e.pos.z,.45+e.strength*.7,-Math.min(e.strength*.8,1.6)),this.audio.splash(e.strength,a,o)):e.kind===`gull`?this.audio.gull(.05*e.strength/(1+a*.03),o):e.kind===`dolphin`?this.audio.dolphin(.016/(1+a*.05),o):this.audio.blow(.28*e.strength/(1+a*.025),o)}this.life.events.length=0;let r=new V(0,.1,-6.2).applyMatrix4(this.yacht.group.matrixWorld),i=r.y-e;this.boat.speed>1.5&&this.bowWas-r.y>.022&&i<.6&&this.wake.splash(r.x,r.z,.8,-.1),this.bowWas=r.y,this.player.mode===`swim`&&Math.abs(this.player.swim.y-e)<.5&&(this.input.moveX||this.input.moveY)&&this.frames%26==0&&this.wake.splash(this.player.swim.x,this.player.swim.z,.5,-.12)}updateAudio(e){let t=1e9,n=this.origin,r=this.camera.position;for(let e of this.islands.list)t=Math.min(t,Math.hypot(e.x-n.x-r.x,e.z-n.y-r.z)-e.radius);let i=g9.now,a=this.boat,o=this.player.mode===`shore`,s=o?this.player.walker.feet.y:0;this.audio.update(this.time,{volume:i.volume,music:i.music,waveHeight:i.waveHeight,wind:i.windSpeed,speed:a.speed,underwater:e,night:this.sky.night,shore:(1-J(-20,420,t))*(1-.75*J(6,90,s)),forest:o?.25+.75*this.islands.coverAt(r.x+n.x,r.z+n.y):.45*(1-J(20,160,t)),aboard:1-J(8,60,r.distanceTo(this.yacht.group.position)),luff:a.sail.luff*a.sail.main,heel:this.yacht.group.rotation.z})}updateHud(){if(!this.started)return;let e=this.boat,t=g9.now,n=this.islands.list.map(t=>({name:t.name,distance:Math.max(Math.hypot(t.x-e.x,t.z-e.z)-t.radius,0),bearing:Math.atan2(t.x-e.x,-(t.z-e.z))})).sort((e,t)=>e.distance-t.distance);this.landDistance=n[0]?.distance??1/0;let r=this.player,i=r.mode===`shore`||!!this.landing();n[0]&&n[0].distance<260&&this.nearIsland!==n[0].name&&!r.away&&(this.nearIsland=n[0].name,this.ui.toast(i?`${n[0].name}. Press L to go ashore.`:n[0].name,5e3)),this.ui.update({mode:r.mode,anchored:e.anchored,autopilot:e.autopilot,speed:e.speed,heading:e.heading,bearing:l0(r.bearing()),windFrom:t.windFrom,windSpeed:t.windSpeed,time:t.time,power:e.power,electric:e.electric,marks:r.mode===`shore`?this.landmarks():n,land:i,hints:this.hints()})}shadeInView(){let e=this.camera.position,t=this.camera.matrixWorld.elements,n=Math.hypot(t[8],t[10])||1,r=-t[8]/n,i=-t[10]/n,a=0;for(let[t,n]of m9){let o=e.x+this.origin.x+r*t-i*n,s=e.z+this.origin.y+i*t+r*n,c=Math.max(this.islands.heightAt(o,s)+1.7,1.7);a+=Math.min(1,this.islands.canopyAt(o,s,c)+.5*this.islands.hillShade(o,s,c,this.sky.sunDir))}return J(.1,.62,a/m9.length)}landmarks(){let e=this.origin,t=this.player.walker.feet,n=t.x+e.x,r=t.z+e.y,i=this.islands.lookouts(n,r),a=this.islands.jetty(n,r),o=(e,t,i)=>({name:e,distance:Math.hypot(t-n,i-r),bearing:Math.atan2(t-n,-(i-r))}),s=i.map(e=>o(e.name,e.x,e.z)),c=i[s.findIndex(e=>e.distance<2.6)];return c&&c.name!==this.atLookout&&this.ui.toast(`${c.name}, ${c.height} metres above the sea. Press E to sit down.`,6e3),(c||!s.some(e=>e.distance<14))&&(this.atLookout=c?.name??``),a&&s.push(o(`Jetty`,a.x,a.z)),s.push(o(`Yacht`,this.boat.x,this.boat.z)),s.filter(e=>e.distance>15).sort((e,t)=>e.distance-t.distance)}savePhoto(){h9.toBlob(e=>{if(!e)return;let t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=`miles-away-${new Date().toISOString().slice(0,19).replace(/[:T]/g,`-`)}.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e4)},`image/png`),this.ui.toast(`Photo saved to your downloads.`,2200)}};new URLSearchParams(location.search).has(`debug`)&&Object.assign(window,{__game:_9,__settings:g9}),_9.load().then(()=>{window.__ready=!0},e=>{console.error(e),_9.ui.fail(`This browser could not start the 3D view. Miles Away needs WebGL 2 on a desktop graphics card.`)});