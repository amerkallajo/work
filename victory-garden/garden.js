(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var id=0,_c=1,rd=2;var vc=1,uo=2,zn=3,ei=0,Kt=1,Ut=2,oi=0,Vi=1,Ji=2,yc=3,Mc=4,sd=5,Mi=100,ad=101,od=102,ld=103,cd=104,fd=200,ud=201,dd=202,hd=203,Oa=204,ka=205,pd=206,md=207,xd=208,gd=209,_d=210,vd=211,yd=212,Md=213,Sd=214,ho=0,po=1,mo=2,Hi=3,xo=4,go=5,_o=6,vo=7,yo=0,bd=1,wd=2,li=0,Td=1,Ad=2,Ed=3,Cd=4,Rd=5,Pd=6,Id=7;var Sc=300,Ki=301,Qi=302,Mo=303,So=304,Xs=306,Er=1e3,yi=1001,za=1002,en=1003,Ld=1004;var Ys=1005;var Rn=1006,bo=1007;var Ei=1008;var In=1009,bc=1010,wc=1011,Hr=1012,wo=1013,Ci=1014,Ln=1015,Gr=1016,To=1017,Ao=1018,Wr=1020,Tc=35902,Ac=35899,Ec=1021,Cc=1022,yn=1023,Cr=1026,qr=1027,Eo=1028,Co=1029,Rc=1030,Ro=1031;var Po=1033,$s=33776,Zs=33777,Js=33778,Ks=33779,Io=35840,Lo=35841,Do=35842,Uo=35843,Fo=36196,Bo=37492,No=37496,Oo=37808,ko=37809,zo=37810,Vo=37811,Ho=37812,Go=37813,Wo=37814,qo=37815,Xo=37816,Yo=37817,$o=37818,Zo=37819,Jo=37820,Ko=37821,Qo=36492,jo=36494,el=36495,tl=36283,nl=36284,il=36285,rl=36286;var xs=2300,Va=2301,Na=2302,sc=2400,ac=2401,oc=2402;var Dd=3200,Ud=3201;var sl=0,Fd=1,ci="",Tt="srgb",Gi="srgb-linear",gs="linear",it="srgb";var zi=7680;var lc=519,Bd=512,Nd=513,Od=514,Pc=515,kd=516,zd=517,Vd=518,Hd=519,cc=35044;var Ic="300 es",Cn=2e3,_s=2001;var ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eu=1234567,ds=Math.PI/180,Rr=180/Math.PI;function ji(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function Lc(i,e){return(i%e+e)%e}function hp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function pp(i,e,t){return i!==e?(t-i)/(e-i):0}function hs(i,e,t){return(1-t)*i+t*e}function mp(i,e,t,n){return hs(i,e,1-Math.exp(-t*n))}function xp(i,e=1){return e-Math.abs(Lc(i,e*2)-e)}function gp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function _p(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function vp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yp(i,e){return i+Math.random()*(e-i)}function Mp(i){return i*(.5-Math.random())}function Sp(i){i!==void 0&&(Eu=i);let e=Eu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bp(i){return i*ds}function wp(i){return i*Rr}function Tp(i){return(i&i-1)===0&&i!==0}function Ap(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ep(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cp(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),f=a((e+n)/2),u=s((e-n)/2),h=a((e-n)/2),d=s((n-e)/2),x=a((n-e)/2);switch(r){case"XYX":i.set(o*f,c*u,c*h,o*l);break;case"YZY":i.set(c*h,o*f,c*u,o*l);break;case"ZXZ":i.set(c*u,c*h,o*f,o*l);break;case"XZX":i.set(o*f,c*x,c*d,o*l);break;case"YXY":i.set(c*d,o*f,c*x,o*l);break;case"ZYZ":i.set(c*x,c*d,o*f,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Tr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Qs={DEG2RAD:ds,RAD2DEG:Rr,generateUUID:ji,clamp:Qe,euclideanModulo:Lc,mapLinear:hp,inverseLerp:pp,lerp:hs,damp:mp,pingpong:xp,smoothstep:gp,smootherstep:_p,randInt:vp,randFloat:yp,randFloatSpread:Mp,seededRandom:Sp,degToRad:bp,radToDeg:wp,isPowerOfTwo:Tp,ceilPowerOfTwo:Ap,floorPowerOfTwo:Ep,setQuaternionFromProperEuler:Cp,normalize:Zt,denormalize:Tr},pe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ni=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],f=n[r+2],u=n[r+3],h=s[a+0],d=s[a+1],x=s[a+2],g=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u;return}if(o===1){e[t+0]=h,e[t+1]=d,e[t+2]=x,e[t+3]=g;return}if(u!==g||c!==h||l!==d||f!==x){let m=1-o,p=c*h+l*d+f*x+u*g,A=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let I=Math.sqrt(w),b=Math.atan2(I,p*A);m=Math.sin(m*b)/I,o=Math.sin(o*b)/I}let y=o*A;if(c=c*m+h*y,l=l*m+d*y,f=f*m+x*y,u=u*m+g*y,m===1-o){let I=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=I,l*=I,f*=I,u*=I}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],f=n[r+3],u=s[a],h=s[a+1],d=s[a+2],x=s[a+3];return e[t]=o*x+f*u+c*d-l*h,e[t+1]=c*x+f*h+l*u-o*d,e[t+2]=l*x+f*d+o*h-c*u,e[t+3]=f*x-o*u-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),f=o(r/2),u=o(s/2),h=c(n/2),d=c(r/2),x=c(s/2);switch(a){case"XYZ":this._x=h*f*u+l*d*x,this._y=l*d*u-h*f*x,this._z=l*f*x+h*d*u,this._w=l*f*u-h*d*x;break;case"YXZ":this._x=h*f*u+l*d*x,this._y=l*d*u-h*f*x,this._z=l*f*x-h*d*u,this._w=l*f*u+h*d*x;break;case"ZXY":this._x=h*f*u-l*d*x,this._y=l*d*u+h*f*x,this._z=l*f*x+h*d*u,this._w=l*f*u-h*d*x;break;case"ZYX":this._x=h*f*u-l*d*x,this._y=l*d*u+h*f*x,this._z=l*f*x-h*d*u,this._w=l*f*u+h*d*x;break;case"YZX":this._x=h*f*u+l*d*x,this._y=l*d*u+h*f*x,this._z=l*f*x-h*d*u,this._w=l*f*u-h*d*x;break;case"XZY":this._x=h*f*u-l*d*x,this._y=l*d*u-h*f*x,this._z=l*f*x+h*d*u,this._w=l*f*u+h*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],f=t[6],u=t[10],h=n+o+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-c)*d,this._y=(s-l)*d,this._z=(a-r)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(f-c)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-l)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-r)/d,this._x=(s+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+a*o+r*l-s*c,this._y=r*f+a*c+s*o-n*l,this._z=s*f+a*l+n*c-r*o,this._w=a*f-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,o),u=Math.sin((1-t)*f)/l,h=Math.sin(t*f)/l;return this._w=a*u+this._w*h,this._x=n*u+this._x*h,this._y=r*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),f=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+c*l+a*u-o*f,this.y=n+c*f+o*l-s*u,this.z=r+c*u+s*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ul.copy(this).projectOnVector(e),this.sub(Ul)}reflect(e){return this.sub(Ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ul=new D,Cu=new ni,Ze=class i{constructor(e,t,n,r,s,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=c,f[6]=n,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],f=n[4],u=n[7],h=n[2],d=n[5],x=n[8],g=r[0],m=r[3],p=r[6],A=r[1],w=r[4],y=r[7],I=r[2],b=r[5],S=r[8];return s[0]=a*g+o*A+c*I,s[3]=a*m+o*w+c*b,s[6]=a*p+o*y+c*S,s[1]=l*g+f*A+u*I,s[4]=l*m+f*w+u*b,s[7]=l*p+f*y+u*S,s[2]=h*g+d*A+x*I,s[5]=h*m+d*w+x*b,s[8]=h*p+d*y+x*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-n*s*f+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],u=f*a-o*l,h=o*c-f*s,d=l*s-a*c,x=t*u+n*h+r*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(r*l-f*n)*g,e[2]=(o*n-r*a)*g,e[3]=h*g,e[4]=(f*t-r*c)*g,e[5]=(r*s-o*t)*g,e[6]=d*g,e[7]=(n*c-l*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Fl.makeScale(e,t)),this}rotate(e){return this.premultiply(Fl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fl=new Ze;function Dc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gd(){let i=vs("canvas");return i.style.display="block",i}var Ru={};function Pr(i){i in Ru||(Ru[i]=!0,console.warn(i))}function Wd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Pu=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rp(){let i={enabled:!0,workingColorSpace:Gi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===it&&(r.r=jn(r.r),r.g=jn(r.g),r.b=jn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===it&&(r.r=Ar(r.r),r.g=Ar(r.g),r.b=Ar(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ci?gs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gi]:{primaries:e,whitePoint:n,transfer:gs,toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:it,toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),i}var et=Rp();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dr,Ha=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{dr===void 0&&(dr=vs("canvas")),dr.width=e.width,dr.height=e.height;let r=dr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=dr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=jn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(jn(t[n]/255)*255):t[n]=jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pp=0,Ir=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Bl(r[a].image)):s.push(Bl(r[a]))}else s=Bl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ip=0,Nl=new D,Jt=class i extends ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yi,r=yi,s=Rn,a=Ei,o=yn,c=In,l=i.DEFAULT_ANISOTROPY,f=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ji(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Nl).x}get height(){return this.source.getSize(Nl).y}get depth(){return this.source.getSize(Nl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Er:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Er:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Sc;Jt.DEFAULT_ANISOTROPY=1;var vt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],f=c[4],u=c[8],h=c[1],d=c[5],x=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(f-h)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,y=(d+1)/2,I=(p+1)/2,b=(f+h)/4,S=(u+g)/4,C=(x+m)/4;return w>y&&w>I?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=b/n,s=S/n):y>I?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=b/r,s=C/r):I<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),n=S/s,r=C/s),this.set(n,r,s,t),this}let A=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(h-f)*(h-f));return Math.abs(A)<.001&&(A=1),this.x=(m-x)/A,this.y=(u-g)/A,this.z=(h-f)/A,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Jt(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ir(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends Ga{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ys=class extends Jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends Jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Tn):Tn.fromBufferAttribute(s,a),Tn.applyMatrix4(e.matrixWorld),this.expandByPoint(Tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Tn),Tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ss),pa.subVectors(this.max,ss),hr.subVectors(e.a,ss),pr.subVectors(e.b,ss),mr.subVectors(e.c,ss),hi.subVectors(pr,hr),pi.subVectors(mr,pr),Bi.subVectors(hr,mr);let t=[0,-hi.z,hi.y,0,-pi.z,pi.y,0,-Bi.z,Bi.y,hi.z,0,-hi.x,pi.z,0,-pi.x,Bi.z,0,-Bi.x,-hi.y,hi.x,0,-pi.y,pi.x,0,-Bi.y,Bi.x,0];return!Ol(t,hr,pr,mr,pa)||(t=[1,0,0,0,1,0,0,0,1],!Ol(t,hr,pr,mr,pa))?!1:(ma.crossVectors(hi,pi),t=[ma.x,ma.y,ma.z],Ol(t,hr,pr,mr,pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$n=[new D,new D,new D,new D,new D,new D,new D,new D],Tn=new D,ha=new Nn,hr=new D,pr=new D,mr=new D,hi=new D,pi=new D,Bi=new D,ss=new D,pa=new D,ma=new D,Ni=new D;function Ol(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Ni.fromArray(i,s);let o=r.x*Math.abs(Ni.x)+r.y*Math.abs(Ni.y)+r.z*Math.abs(Ni.z),c=e.dot(Ni),l=t.dot(Ni),f=n.dot(Ni);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var Lp=new Nn,as=new D,kl=new D,ii=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;as.subVectors(e,this.center);let t=as.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(as,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(as.copy(e.center).add(kl)),this.expandByPoint(as.copy(e.center).sub(kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zn=new D,zl=new D,xa=new D,mi=new D,Vl=new D,ga=new D,Hl=new D,Lr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){zl.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),mi.copy(this.origin).sub(zl);let s=e.distanceTo(t)*.5,a=-this.direction.dot(xa),o=mi.dot(this.direction),c=-mi.dot(xa),l=mi.lengthSq(),f=Math.abs(1-a*a),u,h,d,x;if(f>0)if(u=a*c-o,h=a*o-c,x=s*f,u>=0)if(h>=-x)if(h<=x){let g=1/f;u*=g,h*=g,d=u*(u+a*h+2*o)+h*(a*u+h+2*c)+l}else h=s,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;else h=-s,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;else h<=-x?(u=Math.max(0,-(-a*s+o)),h=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+h*(h+2*c)+l):h<=x?(u=0,h=Math.min(Math.max(-s,-c),s),d=h*(h+2*c)+l):(u=Math.max(0,-(a*s+o)),h=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+h*(h+2*c)+l);else h=a>0?-s:s,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(zl).addScaledVector(xa,h),d}intersectSphere(e,t){Zn.subVectors(e.center,this.origin);let n=Zn.dot(this.direction),r=Zn.dot(Zn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),f>=0?(s=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,n,r,s){Vl.subVectors(t,e),ga.subVectors(n,e),Hl.crossVectors(Vl,ga);let a=this.direction.dot(Hl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;mi.subVectors(this.origin,e);let c=o*this.direction.dot(ga.crossVectors(mi,ga));if(c<0)return null;let l=o*this.direction.dot(Vl.cross(mi));if(l<0||c+l>a)return null;let f=-o*mi.dot(Hl);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class i{constructor(e,t,n,r,s,a,o,c,l,f,u,h,d,x,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,f,u,h,d,x,g,m)}set(e,t,n,r,s,a,o,c,l,f,u,h,d,x,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=f,p[10]=u,p[14]=h,p[3]=d,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/xr.setFromMatrixColumn(e,0).length(),s=1/xr.setFromMatrixColumn(e,1).length(),a=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=a*f,d=a*u,x=o*f,g=o*u;t[0]=c*f,t[4]=-c*u,t[8]=l,t[1]=d+x*l,t[5]=h-g*l,t[9]=-o*c,t[2]=g-h*l,t[6]=x+d*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*f,d=c*u,x=l*f,g=l*u;t[0]=h+g*o,t[4]=x*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=d*o-x,t[6]=g+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*f,d=c*u,x=l*f,g=l*u;t[0]=h-g*o,t[4]=-a*u,t[8]=x+d*o,t[1]=d+x*o,t[5]=a*f,t[9]=g-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*f,d=a*u,x=o*f,g=o*u;t[0]=c*f,t[4]=x*l-d,t[8]=h*l+g,t[1]=c*u,t[5]=g*l+h,t[9]=d*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,d=a*l,x=o*c,g=o*l;t[0]=c*f,t[4]=g-h*u,t[8]=x*u+d,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=d*u+x,t[10]=h-g*u}else if(e.order==="XZY"){let h=a*c,d=a*l,x=o*c,g=o*l;t[0]=c*f,t[4]=-u,t[8]=l*f,t[1]=h*u+g,t[5]=a*f,t[9]=d*u-x,t[2]=x*u-d,t[6]=o*f,t[10]=g*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dp,e,Up)}lookAt(e,t,n){let r=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),xi.crossVectors(n,sn),xi.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),xi.crossVectors(n,sn)),xi.normalize(),_a.crossVectors(sn,xi),r[0]=xi.x,r[4]=_a.x,r[8]=sn.x,r[1]=xi.y,r[5]=_a.y,r[9]=sn.y,r[2]=xi.z,r[6]=_a.z,r[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],f=n[1],u=n[5],h=n[9],d=n[13],x=n[2],g=n[6],m=n[10],p=n[14],A=n[3],w=n[7],y=n[11],I=n[15],b=r[0],S=r[4],C=r[8],_=r[12],v=r[1],M=r[5],F=r[9],G=r[13],$=r[2],B=r[6],N=r[10],J=r[14],z=r[3],K=r[7],he=r[11],le=r[15];return s[0]=a*b+o*v+c*$+l*z,s[4]=a*S+o*M+c*B+l*K,s[8]=a*C+o*F+c*N+l*he,s[12]=a*_+o*G+c*J+l*le,s[1]=f*b+u*v+h*$+d*z,s[5]=f*S+u*M+h*B+d*K,s[9]=f*C+u*F+h*N+d*he,s[13]=f*_+u*G+h*J+d*le,s[2]=x*b+g*v+m*$+p*z,s[6]=x*S+g*M+m*B+p*K,s[10]=x*C+g*F+m*N+p*he,s[14]=x*_+g*G+m*J+p*le,s[3]=A*b+w*v+y*$+I*z,s[7]=A*S+w*M+y*B+I*K,s[11]=A*C+w*F+y*N+I*he,s[15]=A*_+w*G+y*J+I*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],u=e[6],h=e[10],d=e[14],x=e[3],g=e[7],m=e[11],p=e[15];return x*(+s*c*u-r*l*u-s*o*h+n*l*h+r*o*d-n*c*d)+g*(+t*c*d-t*l*h+s*a*h-r*a*d+r*l*f-s*c*f)+m*(+t*l*u-t*o*d-s*a*u+n*a*d+s*o*f-n*l*f)+p*(-r*o*f-t*c*u+t*o*h+r*a*u-n*a*h+n*c*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],u=e[9],h=e[10],d=e[11],x=e[12],g=e[13],m=e[14],p=e[15],A=u*m*l-g*h*l+g*c*d-o*m*d-u*c*p+o*h*p,w=x*h*l-f*m*l-x*c*d+a*m*d+f*c*p-a*h*p,y=f*g*l-x*u*l+x*o*d-a*g*d-f*o*p+a*u*p,I=x*u*c-f*g*c-x*o*h+a*g*h+f*o*m-a*u*m,b=t*A+n*w+r*y+s*I;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return e[0]=A*S,e[1]=(g*h*s-u*m*s-g*r*d+n*m*d+u*r*p-n*h*p)*S,e[2]=(o*m*s-g*c*s+g*r*l-n*m*l-o*r*p+n*c*p)*S,e[3]=(u*c*s-o*h*s-u*r*l+n*h*l+o*r*d-n*c*d)*S,e[4]=w*S,e[5]=(f*m*s-x*h*s+x*r*d-t*m*d-f*r*p+t*h*p)*S,e[6]=(x*c*s-a*m*s-x*r*l+t*m*l+a*r*p-t*c*p)*S,e[7]=(a*h*s-f*c*s+f*r*l-t*h*l-a*r*d+t*c*d)*S,e[8]=y*S,e[9]=(x*u*s-f*g*s-x*n*d+t*g*d+f*n*p-t*u*p)*S,e[10]=(a*g*s-x*o*s+x*n*l-t*g*l-a*n*p+t*o*p)*S,e[11]=(f*o*s-a*u*s-f*n*l+t*u*l+a*n*d-t*o*d)*S,e[12]=I*S,e[13]=(f*g*r-x*u*r+x*n*h-t*g*h-f*n*m+t*u*m)*S,e[14]=(x*o*r-a*g*r-x*n*c+t*g*c+a*n*m-t*o*m)*S,e[15]=(a*u*r-f*o*r+f*n*c-t*u*c-a*n*h+t*o*h)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,f=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,f*o+n,f*c-r*a,0,l*c-r*o,f*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,f=a+a,u=o+o,h=s*l,d=s*f,x=s*u,g=a*f,m=a*u,p=o*u,A=c*l,w=c*f,y=c*u,I=n.x,b=n.y,S=n.z;return r[0]=(1-(g+p))*I,r[1]=(d+y)*I,r[2]=(x-w)*I,r[3]=0,r[4]=(d-y)*b,r[5]=(1-(h+p))*b,r[6]=(m+A)*b,r[7]=0,r[8]=(x+w)*S,r[9]=(m-A)*S,r[10]=(1-(h+g))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=xr.set(r[0],r[1],r[2]).length(),a=xr.set(r[4],r[5],r[6]).length(),o=xr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],An.copy(this);let l=1/s,f=1/a,u=1/o;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=f,An.elements[5]*=f,An.elements[6]*=f,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,t.setFromRotationMatrix(An),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Cn,c=!1){let l=this.elements,f=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),x,g;if(c)x=s/(a-s),g=a*s/(a-s);else if(o===Cn)x=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===_s)x=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Cn,c=!1){let l=this.elements,f=2/(t-e),u=2/(n-r),h=-(t+e)/(t-e),d=-(n+r)/(n-r),x,g;if(c)x=1/(a-s),g=a/(a-s);else if(o===Cn)x=-2/(a-s),g=-(a+s)/(a-s);else if(o===_s)x=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xr=new D,An=new ot,Dp=new D(0,0,0),Up=new D(1,1,1),xi=new D,_a=new D,sn=new D,Lu=new ot,Du=new ni,vn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],f=r[9],u=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Du.setFromEuler(this),this.setFromQuaternion(Du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fp=0,Uu=new D,gr=new ni,Jn=new ot,va=new D,os=new D,Bp=new D,Np=new ni,Fu=new D(1,0,0),Bu=new D(0,1,0),Nu=new D(0,0,1),Ou={type:"added"},Op={type:"removed"},_r={type:"childadded",child:null},Gl={type:"childremoved",child:null},Et=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new vn,n=new ni,r=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new Ze}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(Fu,e)}rotateY(e){return this.rotateOnAxis(Bu,e)}rotateZ(e){return this.rotateOnAxis(Nu,e)}translateOnAxis(e,t){return Uu.copy(e).applyQuaternion(this.quaternion),this.position.add(Uu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fu,e)}translateY(e){return this.translateOnAxis(Bu,e)}translateZ(e){return this.translateOnAxis(Nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?va.copy(e):va.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(os,va,this.up):Jn.lookAt(va,os,this.up),this.quaternion.setFromRotationMatrix(Jn),r&&(Jn.extractRotation(r.matrixWorld),gr.setFromRotationMatrix(Jn),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ou),_r.child=e,this.dispatchEvent(_r),_r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Op),Gl.child=e,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ou),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,e,Bp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,Np,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),u=a(e.shapes),h=a(e.skeletons),d=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Et.DEFAULT_UP=new D(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=new D,Kn=new D,Wl=new D,Qn=new D,vr=new D,yr=new D,ku=new D,ql=new D,Xl=new D,Yl=new D,$l=new vt,Zl=new vt,Jl=new vt,vi=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),En.subVectors(e,t),r.cross(En);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){En.subVectors(r,t),Kn.subVectors(n,t),Wl.subVectors(e,t);let a=En.dot(En),o=En.dot(Kn),c=En.dot(Wl),l=Kn.dot(Kn),f=Kn.dot(Wl),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let h=1/u,d=(l*c-o*f)*h,x=(a*f-o*c)*h;return s.set(1-d-x,x,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Qn.x),c.addScaledVector(a,Qn.y),c.addScaledVector(o,Qn.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return $l.setScalar(0),Zl.setScalar(0),Jl.setScalar(0),$l.fromBufferAttribute(e,t),Zl.fromBufferAttribute(e,n),Jl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector($l,s.x),a.addScaledVector(Zl,s.y),a.addScaledVector(Jl,s.z),a}static isFrontFacing(e,t,n,r){return En.subVectors(n,t),Kn.subVectors(e,t),En.cross(Kn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),En.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;vr.subVectors(r,n),yr.subVectors(s,n),ql.subVectors(e,n);let c=vr.dot(ql),l=yr.dot(ql);if(c<=0&&l<=0)return t.copy(n);Xl.subVectors(e,r);let f=vr.dot(Xl),u=yr.dot(Xl);if(f>=0&&u<=f)return t.copy(r);let h=c*u-f*l;if(h<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(n).addScaledVector(vr,a);Yl.subVectors(e,s);let d=vr.dot(Yl),x=yr.dot(Yl);if(x>=0&&d<=x)return t.copy(s);let g=d*l-c*x;if(g<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(yr,o);let m=f*x-d*u;if(m<=0&&u-f>=0&&d-x>=0)return ku.subVectors(s,r),o=(u-f)/(u-f+(d-x)),t.copy(r).addScaledVector(ku,o);let p=1/(m+g+h);return a=g*p,o=h*p,t.copy(n).addScaledVector(vr,a).addScaledVector(yr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},ya={h:0,s:0,l:0};function Kl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=et.workingColorSpace){if(e=Lc(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Kl(a,s,e+1/3),this.g=Kl(a,s,e),this.b=Kl(a,s,e-1/3)}return et.colorSpaceToWorking(this,r),this}setStyle(e,t=Tt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=qd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return et.workingToColorSpace(zt.copy(this),e),Math.round(Qe(zt.r*255,0,255))*65536+Math.round(Qe(zt.g*255,0,255))*256+Math.round(Qe(zt.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(zt.copy(this),t);let n=zt.r,r=zt.g,s=zt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=f<=.5?u/(a+o):u/(2-a-o),a){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Tt){et.workingToColorSpace(zt.copy(this),e);let t=zt.r,n=zt.g,r=zt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(ya);let n=hs(gi.h,ya.h,t),r=hs(gi.s,ya.s,t),s=hs(gi.l,ya.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new ze;ze.NAMES=qd;var kp=0,On=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=Vi,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oa,this.blendDst=ka,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oa&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ri=class extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var bt=new D,Ma=new pe,zp=0,wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=cc,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ma.fromBufferAttribute(this,t),Ma.applyMatrix3(e),this.setXY(t,Ma.x,Ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Tr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),r=Zt(r,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cc&&(e.usage=this.usage),e}};var Ms=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ss=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vp=0,gn=new ot,Ql=new Et,Mr=new D,an=new Nn,ls=new Nn,Lt=new D,lt=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dc(e)?Ss:Ms)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];an.setFromBufferAttribute(s),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ls.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(an.min,ls.min),an.expandByPoint(Lt),Lt.addVectors(an.max,ls.max),an.expandByPoint(Lt)):(an.expandByPoint(ls.min),an.expandByPoint(ls.max))}an.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Lt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Lt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)Lt.fromBufferAttribute(o,l),c&&(Mr.fromBufferAttribute(e,l),Lt.add(Mr)),r=Math.max(r,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new D,c[C]=new D;let l=new D,f=new D,u=new D,h=new pe,d=new pe,x=new pe,g=new D,m=new D;function p(C,_,v){l.fromBufferAttribute(n,C),f.fromBufferAttribute(n,_),u.fromBufferAttribute(n,v),h.fromBufferAttribute(s,C),d.fromBufferAttribute(s,_),x.fromBufferAttribute(s,v),f.sub(l),u.sub(l),d.sub(h),x.sub(h);let M=1/(d.x*x.y-x.x*d.y);isFinite(M)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(M),m.copy(u).multiplyScalar(d.x).addScaledVector(f,-x.x).multiplyScalar(M),o[C].add(g),o[_].add(g),o[v].add(g),c[C].add(m),c[_].add(m),c[v].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let C=0,_=A.length;C<_;++C){let v=A[C],M=v.start,F=v.count;for(let G=M,$=M+F;G<$;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let w=new D,y=new D,I=new D,b=new D;function S(C){I.fromBufferAttribute(r,C),b.copy(I);let _=o[C];w.copy(_),w.sub(I.multiplyScalar(I.dot(_))).normalize(),y.crossVectors(b,_);let M=y.dot(c[C])<0?-1:1;a.setXYZW(C,w.x,w.y,w.z,M)}for(let C=0,_=A.length;C<_;++C){let v=A[C],M=v.start,F=v.count;for(let G=M,$=M+F;G<$;G+=3)S(e.getX(G+0)),S(e.getX(G+1)),S(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let r=new D,s=new D,a=new D,o=new D,c=new D,l=new D,f=new D,u=new D;if(e)for(let h=0,d=e.count;h<d;h+=3){let x=e.getX(h+0),g=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),o.add(f),c.add(f),l.add(f),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(o,c){let l=o.array,f=o.itemSize,u=o.normalized,h=new l.constructor(c.length*f),d=0,x=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?d=c[g]*o.data.stride+o.offset:d=c[g]*f;for(let p=0;p<f;p++)h[x++]=l[d++]}return new wt(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let f=0,u=l.length;f<u;f++){let h=l[f],d=e(h,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let u=0,h=l.length;u<h;u++){let d=l[u];f.push(d.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let f=r[l];this.setAttribute(l,f.clone(t))}let s=e.morphAttributes;for(let l in s){let f=[],u=s[l];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,f=a.length;l<f;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zu=new ot,Oi=new Lr,Sa=new ii,Vu=new D,ba=new D,wa=new D,Ta=new D,jl=new D,Aa=new D,Hu=new D,Ea=new D,Mt=class extends Et{constructor(e=new lt,t=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Aa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let f=o[c],u=s[c];f!==0&&(jl.fromBufferAttribute(u,e),a?Aa.addScaledVector(jl,f):Aa.addScaledVector(jl.sub(t),f))}t.add(Aa)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Oi.copy(e.ray).recast(e.near),!(Sa.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(Sa,Vu)===null||Oi.origin.distanceToSquared(Vu)>(e.far-e.near)**2))&&(zu.copy(s).invert(),Oi.copy(e.ray).applyMatrix4(zu),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Oi)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=h.length;x<g;x++){let m=h[x],p=a[m.materialIndex],A=Math.max(m.start,d.start),w=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=A,I=w;y<I;y+=3){let b=o.getX(y),S=o.getX(y+1),C=o.getX(y+2);r=Ca(this,p,e,n,l,f,u,b,S,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){let A=o.getX(m),w=o.getX(m+1),y=o.getX(m+2);r=Ca(this,a,e,n,l,f,u,A,w,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,g=h.length;x<g;x++){let m=h[x],p=a[m.materialIndex],A=Math.max(m.start,d.start),w=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=A,I=w;y<I;y+=3){let b=y,S=y+1,C=y+2;r=Ca(this,p,e,n,l,f,u,b,S,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){let A=m,w=m+1,y=m+2;r=Ca(this,a,e,n,l,f,u,A,w,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Hp(i,e,t,n,r,s,a,o){let c;if(e.side===Kt?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===ei,o),c===null)return null;Ea.copy(o),Ea.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ea);return l<t.near||l>t.far?null:{distance:l,point:Ea.clone(),object:i}}function Ca(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,ba),i.getVertexPosition(c,wa),i.getVertexPosition(l,Ta);let f=Hp(i,e,t,n,ba,wa,Ta,Hu);if(f){let u=new D;vi.getBarycoord(Hu,ba,wa,Ta,u),r&&(f.uv=vi.getInterpolatedAttribute(r,o,c,l,u,new pe)),s&&(f.uv1=vi.getInterpolatedAttribute(s,o,c,l,u,new pe)),a&&(f.normal=vi.getInterpolatedAttribute(a,o,c,l,u,new D),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new D,materialIndex:0};vi.getNormal(ba,wa,Ta,h.normal),f.face=h,f.barycoord=u}return f}var Ht=class i extends lt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],f=[],u=[],h=0,d=0;x("z","y","x",-1,-1,n,t,e,a,s,0),x("z","y","x",1,-1,n,t,-e,a,s,1),x("x","z","y",1,1,e,n,t,r,a,2),x("x","z","y",1,-1,e,n,-t,r,a,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(u,2));function x(g,m,p,A,w,y,I,b,S,C,_){let v=y/S,M=I/C,F=y/2,G=I/2,$=b/2,B=S+1,N=C+1,J=0,z=0,K=new D;for(let he=0;he<N;he++){let le=he*M-G;for(let ve=0;ve<B;ve++){let ke=ve*v-F;K[g]=ke*A,K[m]=le*w,K[p]=$,l.push(K.x,K.y,K.z),K[g]=0,K[m]=0,K[p]=b>0?1:-1,f.push(K.x,K.y,K.z),u.push(ve/S),u.push(1-he/C),J+=1}}for(let he=0;he<C;he++)for(let le=0;le<S;le++){let ve=h+le+B*he,ke=h+le+B*(he+1),Xe=h+(le+1)+B*(he+1),Ve=h+(le+1)+B*he;c.push(ve,ke,Ve),c.push(ke,Xe,Ve),z+=6}o.addGroup(d,z,_),d+=z,h+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Wt(i){let e={};for(let t=0;t<i.length;t++){let n=er(i[t]);for(let r in n)e[r]=n[r]}return e}function Gp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Uc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Xd={clone:er,merge:Wt},Wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=Gp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},bs=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_i=new D,Gu=new pe,Wu=new pe,Vt=class extends bs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_i.x,_i.y).multiplyScalar(-e/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-e/_i.z)}getViewSize(e,t){return this.getViewBounds(e,Gu,Wu),t.subVectors(Wu,Gu)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ds*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sr=-90,br=1,qa=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Vt(Sr,br,e,t);r.layers=this.layers,this.add(r);let s=new Vt(Sr,br,e,t);s.layers=this.layers,this.add(s);let a=new Vt(Sr,br,e,t);a.layers=this.layers,this.add(a);let o=new Vt(Sr,br,e,t);o.layers=this.layers,this.add(o);let c=new Vt(Sr,br,e,t);c.layers=this.layers,this.add(c);let l=new Vt(Sr,br,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,r),e.render(t,f),e.setRenderTarget(u,h,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ws=class extends Jt{constructor(e=[],t=Ki,n,r,s,a,o,c,l,f){super(e,t,n,r,s,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xa=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ws(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ht(5,5,5),s=new on({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:oi});s.uniforms.tEquirect.value=t;let a=new Mt(r,s),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=Rn),new qa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},At=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xp={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,x=.005;l.inputState.pinching&&h>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ts=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ze(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},As=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Fr=class extends Jt{constructor(e=null,t=1,n=1,r,s,a,o,c,l=en,f=en,u,h){super(null,a,o,c,l,f,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Br=class extends wt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wr=new ot,qu=new ot,Ra=[],Xu=new Nn,Yp=new ot,cs=new Mt,fs=new ii,Es=class extends Mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Yp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),Xu.copy(e.boundingBox).applyMatrix4(wr),this.boundingBox.union(Xu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),fs.copy(e.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(fs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(cs.geometry=this.geometry,cs.material=this.material,cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fs.copy(this.boundingSphere),fs.applyMatrix4(n),e.ray.intersectsSphere(fs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,wr),qu.multiplyMatrices(n,wr),cs.matrixWorld=qu,cs.raycast(e,Ra);for(let a=0,o=Ra.length;a<o;a++){let c=Ra[a];c.instanceId=s,c.object=this,t.push(c)}Ra.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(r*this.count),r,this.count,Eo,Ln));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ec=new D,$p=new D,Zp=new Ze,_n=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ec.subVectors(n,t).cross($p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ec),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zp.getNormalMatrix(e),r=this.coplanarPoint(ec).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ki=new ii,Jp=new pe(.5,.5),Pa=new D,Nr=class{constructor(e=new _n,t=new _n,n=new _n,r=new _n,s=new _n,a=new _n){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],f=s[4],u=s[5],h=s[6],d=s[7],x=s[8],g=s[9],m=s[10],p=s[11],A=s[12],w=s[13],y=s[14],I=s[15];if(r[0].setComponents(l-a,d-f,p-x,I-A).normalize(),r[1].setComponents(l+a,d+f,p+x,I+A).normalize(),r[2].setComponents(l+o,d+u,p+g,I+w).normalize(),r[3].setComponents(l-o,d-u,p-g,I-w).normalize(),n)r[4].setComponents(c,h,m,y).normalize(),r[5].setComponents(l-c,d-h,p-m,I-y).normalize();else if(r[4].setComponents(l-c,d-h,p-m,I-y).normalize(),t===Cn)r[5].setComponents(l+c,d+h,p+m,I+y).normalize();else if(t===_s)r[5].setComponents(c,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(e){ki.center.set(0,0,0);let t=Jp.distanceTo(e.center);return ki.radius=.7071067811865476+t,ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Pa.x=r.normal.x>0?e.max.x:e.min.x,Pa.y=r.normal.y>0?e.max.y:e.min.y,Pa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Si=class extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yu=new ot,fc=new Lr,Ia=new ii,La=new D,Wi=class extends Et{constructor(e=new lt,t=new Si){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(r),Ia.radius+=s,e.ray.intersectsSphere(Ia)===!1)return;Yu.copy(r).invert(),fc.copy(e.ray).applyMatrix4(Yu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let x=h,g=d;x<g;x++){let m=l.getX(x);La.fromBufferAttribute(u,m),$u(La,m,c,r,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let x=h,g=d;x<g;x++)La.fromBufferAttribute(u,x),$u(La,x,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function $u(i,e,t,n,r,s,a){let o=fc.distanceSqToPoint(i);if(o<t){let c=new D;fc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var si=class extends Jt{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cs=class extends Jt{constructor(e,t,n=Ci,r,s,a,o=en,c=en,l,f=Cr,u=1){if(f!==Cr&&f!==qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,r,s,a,o,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Rs=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ps=class i extends lt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new D,f=new pe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let d=n+u/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),f.x=(a[h]/e+1)/2,f.y=(a[h+1]/e+1)/2,c.push(f.x,f.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(o,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Dt=class i extends lt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let f=[],u=[],h=[],d=[],x=0,g=[],m=n/2,p=0;A(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(f),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(d,2));function A(){let y=new D,I=new D,b=0,S=(t-e)/n;for(let C=0;C<=s;C++){let _=[],v=C/s,M=v*(t-e)+e;for(let F=0;F<=r;F++){let G=F/r,$=G*c+o,B=Math.sin($),N=Math.cos($);I.x=M*B,I.y=-v*n+m,I.z=M*N,u.push(I.x,I.y,I.z),y.set(B,S,N).normalize(),h.push(y.x,y.y,y.z),d.push(G,1-v),_.push(x++)}g.push(_)}for(let C=0;C<r;C++)for(let _=0;_<s;_++){let v=g[_][C],M=g[_+1][C],F=g[_+1][C+1],G=g[_][C+1];(e>0||_!==0)&&(f.push(v,M,G),b+=3),(t>0||_!==s-1)&&(f.push(M,F,G),b+=3)}l.addGroup(p,b,0),p+=b}function w(y){let I=x,b=new pe,S=new D,C=0,_=y===!0?e:t,v=y===!0?1:-1;for(let F=1;F<=r;F++)u.push(0,m*v,0),h.push(0,v,0),d.push(.5,.5),x++;let M=x;for(let F=0;F<=r;F++){let $=F/r*c+o,B=Math.cos($),N=Math.sin($);S.x=_*N,S.y=m*v,S.z=_*B,u.push(S.x,S.y,S.z),h.push(0,v,0),b.x=B*.5+.5,b.y=N*.5*v+.5,d.push(b.x,b.y),x++}for(let F=0;F<r;F++){let G=I+F,$=M+F;y===!0?f.push($,$+1,G):f.push($+1,$,G),C+=3}l.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ya=class i extends lt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),l(n),f(),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(s.slice(),3)),this.setAttribute("uv",new $e(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(A){let w=new D,y=new D,I=new D;for(let b=0;b<t.length;b+=3)d(t[b+0],w),d(t[b+1],y),d(t[b+2],I),c(w,y,I,A)}function c(A,w,y,I){let b=I+1,S=[];for(let C=0;C<=b;C++){S[C]=[];let _=A.clone().lerp(y,C/b),v=w.clone().lerp(y,C/b),M=b-C;for(let F=0;F<=M;F++)F===0&&C===b?S[C][F]=_:S[C][F]=_.clone().lerp(v,F/M)}for(let C=0;C<b;C++)for(let _=0;_<2*(b-C)-1;_++){let v=Math.floor(_/2);_%2===0?(h(S[C][v+1]),h(S[C+1][v]),h(S[C][v])):(h(S[C][v+1]),h(S[C+1][v+1]),h(S[C+1][v]))}}function l(A){let w=new D;for(let y=0;y<s.length;y+=3)w.x=s[y+0],w.y=s[y+1],w.z=s[y+2],w.normalize().multiplyScalar(A),s[y+0]=w.x,s[y+1]=w.y,s[y+2]=w.z}function f(){let A=new D;for(let w=0;w<s.length;w+=3){A.x=s[w+0],A.y=s[w+1],A.z=s[w+2];let y=m(A)/2/Math.PI+.5,I=p(A)/Math.PI+.5;a.push(y,1-I)}x(),u()}function u(){for(let A=0;A<a.length;A+=6){let w=a[A+0],y=a[A+2],I=a[A+4],b=Math.max(w,y,I),S=Math.min(w,y,I);b>.9&&S<.1&&(w<.2&&(a[A+0]+=1),y<.2&&(a[A+2]+=1),I<.2&&(a[A+4]+=1))}}function h(A){s.push(A.x,A.y,A.z)}function d(A,w){let y=A*3;w.x=e[y+0],w.y=e[y+1],w.z=e[y+2]}function x(){let A=new D,w=new D,y=new D,I=new D,b=new pe,S=new pe,C=new pe;for(let _=0,v=0;_<s.length;_+=9,v+=6){A.set(s[_+0],s[_+1],s[_+2]),w.set(s[_+3],s[_+4],s[_+5]),y.set(s[_+6],s[_+7],s[_+8]),b.set(a[v+0],a[v+1]),S.set(a[v+2],a[v+3]),C.set(a[v+4],a[v+5]),I.copy(A).add(w).add(y).divideScalar(3);let M=m(I);g(b,v+0,A,M),g(S,v+2,w,M),g(C,v+4,y,M)}}function g(A,w,y,I){I<0&&A.x===1&&(a[w]=A.x-1),y.x===0&&y.z===0&&(a[w]=I/2/Math.PI+.5)}function m(A){return Math.atan2(A.z,-A.x)}function p(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=n[r]-a,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(s-1);let f=n[r],h=n[r+1]-f,d=(a-f)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new pe:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,r=[],s=[],a=[],o=new D,c=new ot;for(let d=0;d<=e;d++){let x=d/e;r[d]=this.getTangentAt(x,new D)}s[0]=new D,a[0]=new D;let l=Number.MAX_VALUE,f=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);f<=l&&(l=f,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Qe(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(o,x))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Qe(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let x=1;x<=e;x++)s[x].applyMatrix4(c.makeRotationAxis(r[x],d*x)),a[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Or=class extends ln{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new pe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*f-d*u+this.aX,l=h*u+d*f+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$a=class extends Or{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Fc(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,f,u){let h=(a-s)/l-(o-s)/(l+f)+(o-a)/f,d=(o-a)/f-(c-a)/(f+u)+(c-o)/u;h*=f,d*=f,r(a,o,h,d)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Da=new D,tc=new Fc,nc=new Fc,ic=new Fc,ai=class extends ln{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new D){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,f;this.closed||o>0?l=r[(o-1)%s]:(Da.subVectors(r[0],r[1]).add(r[0]),l=Da);let u=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?f=r[(o+2)%s]:(Da.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=Da),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(f),d);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),tc.initNonuniformCatmullRom(l.x,u.x,h.x,f.x,x,g,m),nc.initNonuniformCatmullRom(l.y,u.y,h.y,f.y,x,g,m),ic.initNonuniformCatmullRom(l.z,u.z,h.z,f.z,x,g,m)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(l.x,u.x,h.x,f.x,this.tension),nc.initCatmullRom(l.y,u.y,h.y,f.y,this.tension),ic.initCatmullRom(l.z,u.z,h.z,f.z,this.tension));return n.set(tc.calc(c),nc.calc(c),ic.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zu(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,c=i*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*i+t}function Kp(i,e){let t=1-i;return t*t*e}function Qp(i,e){return 2*(1-i)*i*e}function jp(i,e){return i*i*e}function ps(i,e,t,n){return Kp(i,e)+Qp(i,t)+jp(i,n)}function em(i,e){let t=1-i;return t*t*t*e}function tm(i,e){let t=1-i;return 3*t*t*i*e}function nm(i,e){return 3*(1-i)*i*i*e}function im(i,e){return i*i*i*e}function ms(i,e,t,n,r){return em(i,e)+tm(i,t)+nm(i,n)+im(i,r)}var Is=class extends ln{constructor(e=new pe,t=new pe,n=new pe,r=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new pe){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ms(e,r.x,s.x,a.x,o.x),ms(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Za=class extends ln{constructor(e=new D,t=new D,n=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new D){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ms(e,r.x,s.x,a.x,o.x),ms(e,r.y,s.y,a.y,o.y),ms(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ls=class extends ln{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends ln{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ds=class extends ln{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ps(e,r.x,s.x,a.x),ps(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qi=class extends ln{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ps(e,r.x,s.x,a.x),ps(e,r.y,s.y,a.y),ps(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Us=class extends ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],f=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Zu(o,c.x,l.x,f.x,u.x),Zu(o,c.y,l.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new pe().fromArray(r))}return this}},Ka=Object.freeze({__proto__:null,ArcCurve:$a,CatmullRomCurve3:ai,CubicBezierCurve:Is,CubicBezierCurve3:Za,EllipseCurve:Or,LineCurve:Ls,LineCurve3:Ja,QuadraticBezierCurve:Ds,QuadraticBezierCurve3:qi,SplineCurve:Us}),Qa=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ka[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let f=c[l];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Ka[r.type]().fromJSON(r))}return this}},Fs=class extends Qa{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ls(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Ds(this.currentPoint.clone(),new pe(e,t),new pe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new Is(this.currentPoint.clone(),new pe(e,t),new pe(n,r),new pe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Us(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+l,t+f,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let l=new Or(e,t,n,r,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},kn=class extends Fs{constructor(e){super(e),this.uuid=ji(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Fs().fromJSON(r))}return this}};function rm(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Yd(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=cm(i,e,s,t)),i.length>80*t){o=1/0,c=1/0;let f=-1/0,u=-1/0;for(let h=t;h<r;h+=t){let d=i[h],x=i[h+1];d<o&&(o=d),x<c&&(c=x),d>f&&(f=d),x>u&&(u=x)}l=Math.max(f-o,u-c),l=l!==0?32767/l:0}return Bs(s,a,t,o,c,l,0),a}function Yd(i,e,t,n,r){let s;if(r===ym(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=Ju(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Ju(a/n|0,i[a],i[a+1],s);return s&&kr(s,s.next)&&(Os(s),s=s.next),s}function Xi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(kr(t,t.next)||_t(t.prev,t,t.next)===0)){if(Os(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Bs(i,e,t,n,r,s,a){if(!i)return;!a&&s&&pm(i,n,r,s);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?am(i,n,r,s):sm(i)){e.push(c.i,i.i,l.i),Os(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=om(Xi(i),e),Bs(i,e,t,n,r,s,2)):a===2&&lm(i,e,t,n,r,s):Bs(Xi(i),e,t,n,r,s,1);break}}}function sm(i){let e=i.prev,t=i,n=i.next;if(_t(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,f=Math.min(r,s,a),u=Math.min(o,c,l),h=Math.max(r,s,a),d=Math.max(o,c,l),x=n.next;for(;x!==e;){if(x.x>=f&&x.x<=h&&x.y>=u&&x.y<=d&&us(r,o,s,c,a,l,x.x,x.y)&&_t(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function am(i,e,t,n){let r=i.prev,s=i,a=i.next;if(_t(r,s,a)>=0)return!1;let o=r.x,c=s.x,l=a.x,f=r.y,u=s.y,h=a.y,d=Math.min(o,c,l),x=Math.min(f,u,h),g=Math.max(o,c,l),m=Math.max(f,u,h),p=uc(d,x,e,t,n),A=uc(g,m,e,t,n),w=i.prevZ,y=i.nextZ;for(;w&&w.z>=p&&y&&y.z<=A;){if(w.x>=d&&w.x<=g&&w.y>=x&&w.y<=m&&w!==r&&w!==a&&us(o,f,c,u,l,h,w.x,w.y)&&_t(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=d&&y.x<=g&&y.y>=x&&y.y<=m&&y!==r&&y!==a&&us(o,f,c,u,l,h,y.x,y.y)&&_t(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=p;){if(w.x>=d&&w.x<=g&&w.y>=x&&w.y<=m&&w!==r&&w!==a&&us(o,f,c,u,l,h,w.x,w.y)&&_t(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=A;){if(y.x>=d&&y.x<=g&&y.y>=x&&y.y<=m&&y!==r&&y!==a&&us(o,f,c,u,l,h,y.x,y.y)&&_t(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function om(i,e){let t=i;do{let n=t.prev,r=t.next.next;!kr(n,r)&&Zd(n,t,t.next,r)&&Ns(n,r)&&Ns(r,n)&&(e.push(n.i,t.i,r.i),Os(t),Os(t.next),t=i=r),t=t.next}while(t!==i);return Xi(t)}function lm(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gm(a,o)){let c=Jd(a,o);a=Xi(a,a.next),c=Xi(c,c.next),Bs(a,e,t,n,r,s,0),Bs(c,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function cm(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,c=s<a-1?e[s+1]*n:i.length,l=Yd(i,o,c,n,!1);l===l.next&&(l.steiner=!0),r.push(xm(l))}r.sort(fm);for(let s=0;s<r.length;s++)t=um(r[s],t);return t}function fm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function um(i,e){let t=dm(i,e);if(!t)return e;let n=Jd(t,i);return Xi(n,n.next),Xi(t,t.next)}function dm(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if(kr(i,t))return t;do{if(kr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,f=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&$d(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);Ns(t,i)&&(u<f||u===f&&(t.x>a.x||t.x===a.x&&hm(a,t)))&&(a=t,f=u)}t=t.next}while(t!==o);return a}function hm(i,e){return _t(i.prev,i,e.prev)<0&&_t(e.next,i,i.next)<0}function pm(i,e,t,n){let r=i;do r.z===0&&(r.z=uc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,mm(r)}function mm(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function uc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function xm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function $d(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function us(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&$d(i,e,t,n,r,s,a,o)}function gm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!_m(i,e)&&(Ns(i,e)&&Ns(e,i)&&vm(i,e)&&(_t(i.prev,i,e.prev)||_t(i,e.prev,e))||kr(i,e)&&_t(i.prev,i,i.next)>0&&_t(e.prev,e,e.next)>0)}function _t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function kr(i,e){return i.x===e.x&&i.y===e.y}function Zd(i,e,t,n){let r=Fa(_t(i,e,t)),s=Fa(_t(i,e,n)),a=Fa(_t(t,n,i)),o=Fa(_t(t,n,e));return!!(r!==s&&a!==o||r===0&&Ua(i,t,e)||s===0&&Ua(i,n,e)||a===0&&Ua(t,i,n)||o===0&&Ua(t,e,n))}function Ua(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Fa(i){return i>0?1:i<0?-1:0}function _m(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Zd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ns(i,e){return _t(i.prev,i,i.next)<0?_t(i,e,i.next)>=0&&_t(i,i.prev,e)>=0:_t(i,e,i.prev)<0||_t(i,i.next,e)<0}function vm(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Jd(i,e){let t=dc(i.i,i.x,i.y),n=dc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Ju(i,e,t,n){let r=dc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Os(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ym(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var hc=class{static triangulate(e,t,n=2){return rm(e,t,n)}},Fn=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Ku(e),Qu(n,e);let a=e.length;t.forEach(Ku);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,Qu(n,t[c]);let o=hc.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function Ku(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Qu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Yi=class i extends lt{constructor(e=new kn([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new $e(r,3)),this.setAttribute("uv",new $e(s,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,A=t.UVGenerator!==void 0?t.UVGenerator:Mm,w,y=!1,I,b,S,C;p&&(w=p.getSpacedPoints(f),y=!0,h=!1,I=p.computeFrenetFrames(f,!1),b=new D,S=new D,C=new D),h||(m=0,d=0,x=0,g=0);let _=o.extractPoints(l),v=_.shape,M=_.holes;if(!Fn.isClockWise(v)){v=v.reverse();for(let U=0,O=M.length;U<O;U++){let V=M[U];Fn.isClockWise(V)&&(M[U]=V.reverse())}}function G(U){let V=10000000000000001e-36,H=U[0];for(let ne=1;ne<=U.length;ne++){let j=ne%U.length,ce=U[j],we=ce.x-H.x,Re=ce.y-H.y,P=we*we+Re*Re,T=Math.max(Math.abs(ce.x),Math.abs(ce.y),Math.abs(H.x),Math.abs(H.y)),L=V*T*T;if(P<=L){U.splice(j,1),ne--;continue}H=ce}}G(v),M.forEach(G);let $=M.length,B=v;for(let U=0;U<$;U++){let O=M[U];v=v.concat(O)}function N(U,O,V){return O||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(O,V)}let J=v.length;function z(U,O,V){let H,ne,j,ce=U.x-O.x,we=U.y-O.y,Re=V.x-U.x,P=V.y-U.y,T=ce*ce+we*we,L=ce*P-we*Re;if(Math.abs(L)>Number.EPSILON){let Z=Math.sqrt(T),oe=Math.sqrt(Re*Re+P*P),Q=O.x-we/Z,_e=O.y+ce/Z,de=V.x-P/oe,Ee=V.y+Re/oe,Ce=((de-Q)*P-(Ee-_e)*Re)/(ce*P-we*Re);H=Q+ce*Ce-U.x,ne=_e+we*Ce-U.y;let ue=H*H+ne*ne;if(ue<=2)return new pe(H,ne);j=Math.sqrt(ue/2)}else{let Z=!1;ce>Number.EPSILON?Re>Number.EPSILON&&(Z=!0):ce<-Number.EPSILON?Re<-Number.EPSILON&&(Z=!0):Math.sign(we)===Math.sign(P)&&(Z=!0),Z?(H=-we,ne=ce,j=Math.sqrt(T)):(H=ce,ne=we,j=Math.sqrt(T/2))}return new pe(H/j,ne/j)}let K=[];for(let U=0,O=B.length,V=O-1,H=U+1;U<O;U++,V++,H++)V===O&&(V=0),H===O&&(H=0),K[U]=z(B[U],B[V],B[H]);let he=[],le,ve=K.concat();for(let U=0,O=$;U<O;U++){let V=M[U];le=[];for(let H=0,ne=V.length,j=ne-1,ce=H+1;H<ne;H++,j++,ce++)j===ne&&(j=0),ce===ne&&(ce=0),le[H]=z(V[H],V[j],V[ce]);he.push(le),ve=ve.concat(le)}let ke;if(m===0)ke=Fn.triangulateShape(B,M);else{let U=[],O=[];for(let V=0;V<m;V++){let H=V/m,ne=d*Math.cos(H*Math.PI/2),j=x*Math.sin(H*Math.PI/2)+g;for(let ce=0,we=B.length;ce<we;ce++){let Re=N(B[ce],K[ce],j);W(Re.x,Re.y,-ne),H===0&&U.push(Re)}for(let ce=0,we=$;ce<we;ce++){let Re=M[ce];le=he[ce];let P=[];for(let T=0,L=Re.length;T<L;T++){let Z=N(Re[T],le[T],j);W(Z.x,Z.y,-ne),H===0&&P.push(Z)}H===0&&O.push(P)}}ke=Fn.triangulateShape(U,O)}let Xe=ke.length,Ve=x+g;for(let U=0;U<J;U++){let O=h?N(v[U],ve[U],Ve):v[U];y?(S.copy(I.normals[0]).multiplyScalar(O.x),b.copy(I.binormals[0]).multiplyScalar(O.y),C.copy(w[0]).add(S).add(b),W(C.x,C.y,C.z)):W(O.x,O.y,0)}for(let U=1;U<=f;U++)for(let O=0;O<J;O++){let V=h?N(v[O],ve[O],Ve):v[O];y?(S.copy(I.normals[U]).multiplyScalar(V.x),b.copy(I.binormals[U]).multiplyScalar(V.y),C.copy(w[U]).add(S).add(b),W(C.x,C.y,C.z)):W(V.x,V.y,u/f*U)}for(let U=m-1;U>=0;U--){let O=U/m,V=d*Math.cos(O*Math.PI/2),H=x*Math.sin(O*Math.PI/2)+g;for(let ne=0,j=B.length;ne<j;ne++){let ce=N(B[ne],K[ne],H);W(ce.x,ce.y,u+V)}for(let ne=0,j=M.length;ne<j;ne++){let ce=M[ne];le=he[ne];for(let we=0,Re=ce.length;we<Re;we++){let P=N(ce[we],le[we],H);y?W(P.x,P.y+w[f-1].y,w[f-1].x+V):W(P.x,P.y,u+V)}}}re(),ae();function re(){let U=r.length/3;if(h){let O=0,V=J*O;for(let H=0;H<Xe;H++){let ne=ke[H];q(ne[2]+V,ne[1]+V,ne[0]+V)}O=f+m*2,V=J*O;for(let H=0;H<Xe;H++){let ne=ke[H];q(ne[0]+V,ne[1]+V,ne[2]+V)}}else{for(let O=0;O<Xe;O++){let V=ke[O];q(V[2],V[1],V[0])}for(let O=0;O<Xe;O++){let V=ke[O];q(V[0]+J*f,V[1]+J*f,V[2]+J*f)}}n.addGroup(U,r.length/3-U,0)}function ae(){let U=r.length/3,O=0;Te(B,O),O+=B.length;for(let V=0,H=M.length;V<H;V++){let ne=M[V];Te(ne,O),O+=ne.length}n.addGroup(U,r.length/3-U,1)}function Te(U,O){let V=U.length;for(;--V>=0;){let H=V,ne=V-1;ne<0&&(ne=U.length-1);for(let j=0,ce=f+m*2;j<ce;j++){let we=J*j,Re=J*(j+1),P=O+H+we,T=O+ne+we,L=O+ne+Re,Z=O+H+Re;ee(P,T,L,Z)}}}function W(U,O,V){c.push(U),c.push(O),c.push(V)}function q(U,O,V){se(U),se(O),se(V);let H=r.length/3,ne=A.generateTopUV(n,r,H-3,H-2,H-1);E(ne[0]),E(ne[1]),E(ne[2])}function ee(U,O,V,H){se(U),se(O),se(H),se(O),se(V),se(H);let ne=r.length/3,j=A.generateSideWallUV(n,r,ne-6,ne-3,ne-2,ne-1);E(j[0]),E(j[1]),E(j[3]),E(j[1]),E(j[2]),E(j[3])}function se(U){r.push(c[U*3+0]),r.push(c[U*3+1]),r.push(c[U*3+2])}function E(U){s.push(U.x),s.push(U.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sm(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ka[r.type]().fromJSON(r)),new i(n,e.options)}},Mm={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[r*3],f=e[r*3+1];return[new pe(s,a),new pe(o,c),new pe(l,f)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],f=e[n*3+1],u=e[n*3+2],h=e[r*3],d=e[r*3+1],x=e[r*3+2],g=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(o-f)<Math.abs(a-l)?[new pe(a,1-c),new pe(l,1-u),new pe(h,1-x),new pe(g,1-p)]:[new pe(o,1-c),new pe(f,1-u),new pe(d,1-x),new pe(m,1-p)]}};function Sm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Pn=class i extends Ya{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},bi=class i extends lt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Qe(r,0,Math.PI*2);let s=[],a=[],o=[],c=[],l=[],f=1/t,u=new D,h=new pe,d=new D,x=new D,g=new D,m=0,p=0;for(let A=0;A<=e.length-1;A++)switch(A){case 0:m=e[A+1].x-e[A].x,p=e[A+1].y-e[A].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:m=e[A+1].x-e[A].x,p=e[A+1].y-e[A].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(x)}for(let A=0;A<=t;A++){let w=n+A*f*r,y=Math.sin(w),I=Math.cos(w);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*I,a.push(u.x,u.y,u.z),h.x=A/t,h.y=b/(e.length-1),o.push(h.x,h.y);let S=c[3*b+0]*y,C=c[3*b+1],_=c[3*b+0]*I;l.push(S,C,_)}}for(let A=0;A<t;A++)for(let w=0;w<e.length-1;w++){let y=w+A*e.length,I=y,b=y+e.length,S=y+e.length+1,C=y+1;s.push(I,b,C),s.push(S,C,b)}this.setIndex(s),this.setAttribute("position",new $e(a,3)),this.setAttribute("uv",new $e(o,2)),this.setAttribute("normal",new $e(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Gt=class i extends lt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,f=c+1,u=e/o,h=t/c,d=[],x=[],g=[],m=[];for(let p=0;p<f;p++){let A=p*h-a;for(let w=0;w<l;w++){let y=w*u-s;x.push(y,-A,0),g.push(0,0,1),m.push(w/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<o;A++){let w=A+l*p,y=A+l*(p+1),I=A+1+l*(p+1),b=A+1+l*p;d.push(w,y,b),d.push(y,I,b)}this.setIndex(d),this.setAttribute("position",new $e(x,3)),this.setAttribute("normal",new $e(g,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ks=class i extends lt{constructor(e=new kn([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let f=0;f<e.length;f++)l(e[f]),this.addGroup(o,c,f),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(s,3)),this.setAttribute("uv",new $e(a,2));function l(f){let u=r.length/3,h=f.extractPoints(t),d=h.shape,x=h.holes;Fn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=x.length;m<p;m++){let A=x[m];Fn.isClockWise(A)===!0&&(x[m]=A.reverse())}let g=Fn.triangulateShape(d,x);for(let m=0,p=x.length;m<p;m++){let A=x[m];d=d.concat(A)}for(let m=0,p=d.length;m<p;m++){let A=d[m];r.push(A.x,A.y,0),s.push(0,0,1),a.push(A.x,A.y)}for(let m=0,p=g.length;m<p;m++){let A=g[m],w=A[0]+u,y=A[1]+u,I=A[2]+u;n.push(w,y,I),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return bm(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}};function bm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var wi=class i extends lt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,f=[],u=new D,h=new D,d=[],x=[],g=[],m=[];for(let p=0;p<=n;p++){let A=[],w=p/n,y=0;p===0&&a===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let I=0;I<=t;I++){let b=I/t;u.x=-e*Math.cos(r+b*s)*Math.sin(a+w*o),u.y=e*Math.cos(a+w*o),u.z=e*Math.sin(r+b*s)*Math.sin(a+w*o),x.push(u.x,u.y,u.z),h.copy(u).normalize(),g.push(h.x,h.y,h.z),m.push(b+y,1-w),A.push(l++)}f.push(A)}for(let p=0;p<n;p++)for(let A=0;A<t;A++){let w=f[p][A+1],y=f[p][A],I=f[p+1][A],b=f[p+1][A+1];(p!==0||a>0)&&d.push(w,y,b),(p!==n-1||c<Math.PI)&&d.push(y,I,b)}this.setIndex(d),this.setAttribute("position",new $e(x,3)),this.setAttribute("normal",new $e(g,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $i=class i extends lt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],c=[],l=[],f=new D,u=new D,h=new D;for(let d=0;d<=n;d++)for(let x=0;x<=r;x++){let g=x/r*s,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),f.x=e*Math.cos(g),f.y=e*Math.sin(g),h.subVectors(u,f).normalize(),c.push(h.x,h.y,h.z),l.push(x/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=r;x++){let g=(r+1)*d+x-1,m=(r+1)*(d-1)+x-1,p=(r+1)*(d-1)+x,A=(r+1)*d+x;a.push(g,m,A),a.push(m,p,A)}this.setIndex(a),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var zs=class i extends lt{constructor(e=new qi(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,c=new D,l=new pe,f=new D,u=[],h=[],d=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(d,2));function g(){for(let w=0;w<t;w++)m(w);m(s===!1?t:0),A(),p()}function m(w){f=e.getPointAt(w/t,f);let y=a.normals[w],I=a.binormals[w];for(let b=0;b<=r;b++){let S=b/r*Math.PI*2,C=Math.sin(S),_=-Math.cos(S);c.x=_*y.x+C*I.x,c.y=_*y.y+C*I.y,c.z=_*y.z+C*I.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=f.x+n*c.x,o.y=f.y+n*c.y,o.z=f.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let w=1;w<=t;w++)for(let y=1;y<=r;y++){let I=(r+1)*(w-1)+(y-1),b=(r+1)*w+(y-1),S=(r+1)*w+y,C=(r+1)*(w-1)+y;x.push(I,b,C),x.push(b,S,C)}}function A(){for(let w=0;w<=t;w++)for(let y=0;y<=r;y++)l.x=w/t,l.y=y/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ka[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var St=class extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var zr=class extends On{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ja=class extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eo=class extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ba(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Zi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},to=class extends Zi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sc,endingEnd:sc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ac:s=e,o=2*t-n;break;case oc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ac:a=e,c=2*n-t;break;case oc:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,x=(n-t)/(r-t),g=x*x,m=g*x,p=-h*m+2*h*g-h*x,A=(1+h)*m+(-1.5-2*h)*g+(-.5+h)*x+1,w=(-1-d)*m+(1.5+d)*g+.5*x,y=d*m-d*g;for(let I=0;I!==o;++I)s[I]=p*a[f+I]+A*a[l+I]+w*a[c+I]+y*a[u+I];return s}},no=class extends Zi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=(n-t)/(r-t),u=1-f;for(let h=0;h!==o;++h)s[h]=a[l+h]*u+a[c+h]*f;return s}},io=class extends Zi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},cn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ba(t,this.TimeBufferType),this.values=Ba(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ba(e.times,Array),values:Ba(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new no(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new to(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xs:t=this.InterpolantFactoryMethodDiscrete;break;case Va:t=this.InterpolantFactoryMethodLinear;break;case Na:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xs;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return Na}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&wm(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Na,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],f=e[o+1];if(l!==f&&(o!==1||l!==e[0]))if(r)c=!0;else{let u=o*n,h=u-n,d=u+n;for(let x=0;x!==n;++x){let g=t[u+x];if(g!==t[h+x]||g!==t[d+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[u+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=Va;var Ti=class extends cn{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=xs;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends cn{constructor(e,t,n,r){super(e,t,n,r)}};ro.prototype.ValueTypeName="color";var so=class extends cn{constructor(e,t,n,r){super(e,t,n,r)}};so.prototype.ValueTypeName="number";var ao=class extends Zi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let f=l+o;l!==f;l+=4)ni.slerpFlat(s,0,a,l-o,a,l,c);return s}},Vs=class extends cn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ao(this.times,this.values,this.getValueSize(),e)}};Vs.prototype.ValueTypeName="quaternion";Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends cn{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=xs;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends cn{constructor(e,t,n,r){super(e,t,n,r)}};oo.prototype.ValueTypeName="vector";var lo=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){let u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=l.length;u<h;u+=2){let d=l[u],x=l[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Kd=new lo,co=class{constructor(e){this.manager=e!==void 0?e:Kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};co.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hs=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Gs=class extends Hs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},rc=new ot,ju=new D,ed=new D,pc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ju.setFromMatrixPosition(e.matrixWorld),t.position.copy(ju),ed.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ed),t.updateMatrixWorld(),rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ws=class extends bs{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mc=class extends pc{constructor(){super(new Ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vr=class extends Hs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new mc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var fo=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Bc="\\[\\]\\.:\\/",Tm=new RegExp("["+Bc+"]","g"),Nc="[^"+Bc+"]",Am="[^"+Bc.replace("\\.","")+"]",Em=/((?:WC+[\/:])*)/.source.replace("WC",Nc),Cm=/(WCOD+)?/.source.replace("WCOD",Am),Rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nc),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nc),Im=new RegExp("^"+Em+Cm+Rm+Pm+"$"),Lm=["material","materials","bones","map"],xc=class{constructor(e,t,n){let r=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tm,"")}static parseTrackName(e){let t=Im.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Lm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=xc;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k_=new Float32Array(1);var td=new ot,qs=class{constructor(e,t,n=0,r=1/0){this.ray=new Lr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return td.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(td),this}intersectObject(e,t=!0,n=[]){return gc(e,this,n,t),n.sort(nd),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)gc(e[r],this,n,t);return n.sort(nd),n}};function nd(i,e){return i.distance-e.distance}function gc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)gc(s[a],e,t,!0)}}function Oc(i,e,t,n){let r=Dm(n);switch(t){case Ec:return i*e;case Eo:return i*e/r.components*r.byteLength;case Co:return i*e/r.components*r.byteLength;case Rc:return i*e*2/r.components*r.byteLength;case Ro:return i*e*2/r.components*r.byteLength;case Cc:return i*e*3/r.components*r.byteLength;case yn:return i*e*4/r.components*r.byteLength;case Po:return i*e*4/r.components*r.byteLength;case $s:case Zs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Js:case Ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:case Uo:return Math.max(i,16)*Math.max(e,8)/4;case Io:case Do:return Math.max(i,8)*Math.max(e,8)/2;case Fo:case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ko:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Go:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $o:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Qo:case jo:case el:return Math.ceil(i/4)*Math.ceil(e/4)*16;case tl:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case il:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dm(i){switch(i){case In:case bc:return{byteLength:1,components:1};case Hr:case wc:case Gr:return{byteLength:2,components:1};case To:case Ao:return{byteLength:2,components:4};case Ci:case wo:case Ln:return{byteLength:4,components:1};case Tc:case Ac:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Mh(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function zm(i){let e=new WeakMap;function t(o,c){let l=o.array,f=o.usage,u=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,f),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let f=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,f);else{u.sort((d,x)=>d.start-x.start);let h=0;for(let d=1;d<u.length;d++){let x=u[h],g=u[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++h,u[h]=g)}u.length=h+1;for(let d=0,x=u.length;d<x;d++){let g=u[d];i.bufferSubData(l,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hm=`#ifdef USE_ALPHAHASH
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
#endif`,Gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ym=`#ifdef USE_AOMAP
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
#endif`,$m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zm=`#ifdef USE_BATCHING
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
#endif`,Jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e0=`#ifdef USE_IRIDESCENCE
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
#endif`,t0=`#ifdef USE_BUMPMAP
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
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
} // validated`,u0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,d0=`vec3 transformedNormal = objectNormal;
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
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g0="gl_FragColor = linearToOutputTexel( gl_FragColor );",_0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C0=`#ifdef USE_GRADIENTMAP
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
}`,R0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L0=`uniform bool receiveShadow;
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
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,U0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F0=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O0=`PhysicalMaterial material;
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
#endif`,k0=`struct PhysicalMaterial {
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
}`,z0=`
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,J0=`#if defined( USE_POINTS_UV )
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
#endif`,K0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ex=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`#ifdef USE_MORPHTARGETS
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
#endif`,ix=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cx=`#ifdef USE_NORMALMAP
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
#endif`,fx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ux=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tx=`float getShadowMask() {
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
}`,Ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,Cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,Fx=`#ifdef USE_TRANSMISSION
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vx=`uniform sampler2D t2D;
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`#include <common>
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
}`,Yx=`#if DEPTH_PACKING == 3200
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
}`,$x=`#define DISTANCE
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
}`,Zx=`#define DISTANCE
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`uniform float scale;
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
}`,jx=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,tg=`uniform vec3 diffuse;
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define LAMBERT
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
}`,rg=`#define MATCAP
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
}`,sg=`#define MATCAP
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
}`,ag=`#define NORMAL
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
}`,og=`#define NORMAL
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
}`,lg=`#define PHONG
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
}`,cg=`#define PHONG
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
}`,fg=`#define STANDARD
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
}`,ug=`#define STANDARD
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
}`,dg=`#define TOON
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
}`,hg=`#define TOON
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
}`,pg=`uniform float size;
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
}`,mg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,gg=`uniform vec3 color;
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
}`,_g=`uniform float rotation;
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
}`,vg=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Vm,alphahash_pars_fragment:Hm,alphamap_fragment:Gm,alphamap_pars_fragment:Wm,alphatest_fragment:qm,alphatest_pars_fragment:Xm,aomap_fragment:Ym,aomap_pars_fragment:$m,batching_pars_vertex:Zm,batching_vertex:Jm,begin_vertex:Km,beginnormal_vertex:Qm,bsdfs:jm,iridescence_fragment:e0,bumpmap_pars_fragment:t0,clipping_planes_fragment:n0,clipping_planes_pars_fragment:i0,clipping_planes_pars_vertex:r0,clipping_planes_vertex:s0,color_fragment:a0,color_pars_fragment:o0,color_pars_vertex:l0,color_vertex:c0,common:f0,cube_uv_reflection_fragment:u0,defaultnormal_vertex:d0,displacementmap_pars_vertex:h0,displacementmap_vertex:p0,emissivemap_fragment:m0,emissivemap_pars_fragment:x0,colorspace_fragment:g0,colorspace_pars_fragment:_0,envmap_fragment:v0,envmap_common_pars_fragment:y0,envmap_pars_fragment:M0,envmap_pars_vertex:S0,envmap_physical_pars_fragment:D0,envmap_vertex:b0,fog_vertex:w0,fog_pars_vertex:T0,fog_fragment:A0,fog_pars_fragment:E0,gradientmap_pars_fragment:C0,lightmap_pars_fragment:R0,lights_lambert_fragment:P0,lights_lambert_pars_fragment:I0,lights_pars_begin:L0,lights_toon_fragment:U0,lights_toon_pars_fragment:F0,lights_phong_fragment:B0,lights_phong_pars_fragment:N0,lights_physical_fragment:O0,lights_physical_pars_fragment:k0,lights_fragment_begin:z0,lights_fragment_maps:V0,lights_fragment_end:H0,logdepthbuf_fragment:G0,logdepthbuf_pars_fragment:W0,logdepthbuf_pars_vertex:q0,logdepthbuf_vertex:X0,map_fragment:Y0,map_pars_fragment:$0,map_particle_fragment:Z0,map_particle_pars_fragment:J0,metalnessmap_fragment:K0,metalnessmap_pars_fragment:Q0,morphinstance_vertex:j0,morphcolor_vertex:ex,morphnormal_vertex:tx,morphtarget_pars_vertex:nx,morphtarget_vertex:ix,normal_fragment_begin:rx,normal_fragment_maps:sx,normal_pars_fragment:ax,normal_pars_vertex:ox,normal_vertex:lx,normalmap_pars_fragment:cx,clearcoat_normal_fragment_begin:fx,clearcoat_normal_fragment_maps:ux,clearcoat_pars_fragment:dx,iridescence_pars_fragment:hx,opaque_fragment:px,packing:mx,premultiplied_alpha_fragment:xx,project_vertex:gx,dithering_fragment:_x,dithering_pars_fragment:vx,roughnessmap_fragment:yx,roughnessmap_pars_fragment:Mx,shadowmap_pars_fragment:Sx,shadowmap_pars_vertex:bx,shadowmap_vertex:wx,shadowmask_pars_fragment:Tx,skinbase_vertex:Ax,skinning_pars_vertex:Ex,skinning_vertex:Cx,skinnormal_vertex:Rx,specularmap_fragment:Px,specularmap_pars_fragment:Ix,tonemapping_fragment:Lx,tonemapping_pars_fragment:Dx,transmission_fragment:Ux,transmission_pars_fragment:Fx,uv_pars_fragment:Bx,uv_pars_vertex:Nx,uv_vertex:Ox,worldpos_vertex:kx,background_vert:zx,background_frag:Vx,backgroundCube_vert:Hx,backgroundCube_frag:Gx,cube_vert:Wx,cube_frag:qx,depth_vert:Xx,depth_frag:Yx,distanceRGBA_vert:$x,distanceRGBA_frag:Zx,equirect_vert:Jx,equirect_frag:Kx,linedashed_vert:Qx,linedashed_frag:jx,meshbasic_vert:eg,meshbasic_frag:tg,meshlambert_vert:ng,meshlambert_frag:ig,meshmatcap_vert:rg,meshmatcap_frag:sg,meshnormal_vert:ag,meshnormal_frag:og,meshphong_vert:lg,meshphong_frag:cg,meshphysical_vert:fg,meshphysical_frag:ug,meshtoon_vert:dg,meshtoon_frag:hg,points_vert:pg,points_frag:mg,shadow_vert:xg,shadow_frag:gg,sprite_vert:_g,sprite_frag:vg},be={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Vn={basic:{uniforms:Wt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Wt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Wt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Wt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Wt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Wt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Wt([be.points,be.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Wt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Wt([be.common,be.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Wt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Wt([be.sprite,be.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Wt([be.common,be.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Wt([be.lights,be.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Vn.physical={uniforms:Wt([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var al={r:0,b:0,g:0},tr=new vn,yg=new ot;function Mg(i,e,t,n,r,s,a){let o=new ze(0),c=s===!0?0:1,l,f,u=null,h=0,d=null;function x(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?t:e).get(y)),y}function g(w){let y=!1,I=x(w);I===null?p(o,c):I&&I.isColor&&(p(I,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,y){let I=x(y);I&&(I.isCubeTexture||I.mapping===Xs)?(f===void 0&&(f=new Mt(new Ht(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:er(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(b,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),tr.copy(y.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),f.material.uniforms.envMap.value=I,f.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(tr)),f.material.toneMapped=et.getTransfer(I.colorSpace)!==it,(u!==I||h!==I.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,u=I,h=I.version,d=i.toneMapping),f.layers.enableAll(),w.unshift(f,f.geometry,f.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new Mt(new Gt(2,2),new on({name:"BackgroundMaterial",uniforms:er(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=et.getTransfer(I.colorSpace)!==it,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||h!==I.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=I,h=I.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,y){w.getRGB(al,Uc(i)),n.buffers.color.setClear(al.r,al.g,al.b,y,a)}function A(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,y=1){o.set(w),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(o,c)},render:g,addToRenderList:m,dispose:A}}function Sg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,a=!1;function o(v,M,F,G,$){let B=!1,N=u(G,F,M);s!==N&&(s=N,l(s.object)),B=d(v,G,F,$),B&&x(v,G,F,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,y(v,M,F,G),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function f(v){return i.deleteVertexArray(v)}function u(v,M,F){let G=F.wireframe===!0,$=n[v.id];$===void 0&&($={},n[v.id]=$);let B=$[M.id];B===void 0&&(B={},$[M.id]=B);let N=B[G];return N===void 0&&(N=h(c()),B[G]=N),N}function h(v){let M=[],F=[],G=[];for(let $=0;$<t;$++)M[$]=0,F[$]=0,G[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:F,attributeDivisors:G,object:v,attributes:{},index:null}}function d(v,M,F,G){let $=s.attributes,B=M.attributes,N=0,J=F.getAttributes();for(let z in J)if(J[z].location>=0){let he=$[z],le=B[z];if(le===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(le=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(le=v.instanceColor)),he===void 0||he.attribute!==le||le&&he.data!==le.data)return!0;N++}return s.attributesNum!==N||s.index!==G}function x(v,M,F,G){let $={},B=M.attributes,N=0,J=F.getAttributes();for(let z in J)if(J[z].location>=0){let he=B[z];he===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(he=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(he=v.instanceColor));let le={};le.attribute=he,he&&he.data&&(le.data=he.data),$[z]=le,N++}s.attributes=$,s.attributesNum=N,s.index=G}function g(){let v=s.newAttributes;for(let M=0,F=v.length;M<F;M++)v[M]=0}function m(v){p(v,0)}function p(v,M){let F=s.newAttributes,G=s.enabledAttributes,$=s.attributeDivisors;F[v]=1,G[v]===0&&(i.enableVertexAttribArray(v),G[v]=1),$[v]!==M&&(i.vertexAttribDivisor(v,M),$[v]=M)}function A(){let v=s.newAttributes,M=s.enabledAttributes;for(let F=0,G=M.length;F<G;F++)M[F]!==v[F]&&(i.disableVertexAttribArray(F),M[F]=0)}function w(v,M,F,G,$,B,N){N===!0?i.vertexAttribIPointer(v,M,F,$,B):i.vertexAttribPointer(v,M,F,G,$,B)}function y(v,M,F,G){g();let $=G.attributes,B=F.getAttributes(),N=M.defaultAttributeValues;for(let J in B){let z=B[J];if(z.location>=0){let K=$[J];if(K===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&(K=v.instanceColor)),K!==void 0){let he=K.normalized,le=K.itemSize,ve=e.get(K);if(ve===void 0)continue;let ke=ve.buffer,Xe=ve.type,Ve=ve.bytesPerElement,re=Xe===i.INT||Xe===i.UNSIGNED_INT||K.gpuType===wo;if(K.isInterleavedBufferAttribute){let ae=K.data,Te=ae.stride,W=K.offset;if(ae.isInstancedInterleavedBuffer){for(let q=0;q<z.locationSize;q++)p(z.location+q,ae.meshPerAttribute);v.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let q=0;q<z.locationSize;q++)m(z.location+q);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let q=0;q<z.locationSize;q++)w(z.location+q,le/z.locationSize,Xe,he,Te*Ve,(W+le/z.locationSize*q)*Ve,re)}else{if(K.isInstancedBufferAttribute){for(let ae=0;ae<z.locationSize;ae++)p(z.location+ae,K.meshPerAttribute);v.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ae=0;ae<z.locationSize;ae++)m(z.location+ae);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let ae=0;ae<z.locationSize;ae++)w(z.location+ae,le/z.locationSize,Xe,he,le*Ve,le/z.locationSize*ae*Ve,re)}}else if(N!==void 0){let he=N[J];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(z.location,he);break;case 3:i.vertexAttrib3fv(z.location,he);break;case 4:i.vertexAttrib4fv(z.location,he);break;default:i.vertexAttrib1fv(z.location,he)}}}}A()}function I(){C();for(let v in n){let M=n[v];for(let F in M){let G=M[F];for(let $ in G)f(G[$].object),delete G[$];delete M[F]}delete n[v]}}function b(v){if(n[v.id]===void 0)return;let M=n[v.id];for(let F in M){let G=M[F];for(let $ in G)f(G[$].object),delete G[$];delete M[F]}delete n[v.id]}function S(v){for(let M in n){let F=n[M];if(F[v.id]===void 0)continue;let G=F[v.id];for(let $ in G)f(G[$].object),delete G[$];delete F[v.id]}}function C(){_(),a=!0,s!==r&&(s=r,l(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:_,dispose:I,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:g,enableAttribute:m,disableUnusedAttributes:A}}function bg(i,e,t){let n;function r(l){n=l}function s(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function a(l,f,u){u!==0&&(i.drawArraysInstanced(n,l,f,u),t.update(f,n,u))}function o(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,u);let d=0;for(let x=0;x<u;x++)d+=f[x];t.update(d,n,1)}function c(l,f,u,h){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)a(l[x],f[x],h[x]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,f,0,h,0,u);let x=0;for(let g=0;g<u;g++)x+=f[g]*h[g];t.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function wg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(S){return!(S!==yn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let C=S===Gr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==In&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Ln&&!C)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=x>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:I,maxSamples:b}}function Tg(i){let e=this,t=null,n=0,r=!1,s=!1,a=new _n,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||r;return r=h,n=u.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,d){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||x===null||x.length===0||s&&!m)s?f(null):l();else{let A=s?0:n,w=A*4,y=p.clippingState||null;c.value=y,y=f(x,h,w,d);for(let I=0;I!==w;++I)y[I]=t[I];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,h,d,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,x!==!0||m===null){let p=d+g*4,A=h.matrixWorldInverse;o.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,y=d;w!==g;++w,y+=4)a.copy(u[w]).applyMatrix4(A,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Ag(i){let e=new WeakMap;function t(a,o){return o===Mo?a.mapping=Ki:o===So&&(a.mapping=Qi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Mo||o===So)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Xa(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Yr=4,Qd=[.125,.215,.35,.446,.526,.582],rr=20,kc=new Ws,jd=new ze,zc=null,Vc=0,Hc=0,Gc=!1,ir=(1+Math.sqrt(5))/2,Xr=1/ir,eh=[new D(-ir,Xr,0),new D(ir,Xr,0),new D(-Xr,0,ir),new D(Xr,0,ir),new D(0,ir,-Xr),new D(0,ir,Xr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Eg=new D,cl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=Eg}=s;zc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),Hc=this._renderer.getActiveMipmapLevel(),Gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zc,Vc,Hc),this._renderer.xr.enabled=Gc,e.scissorTest=!1,ol(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ki||e.mapping===Qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),Hc=this._renderer.getActiveMipmapLevel(),Gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:Gr,format:yn,colorSpace:Gi,depthBuffer:!1},r=th(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=th(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cg(s)),this._blurMaterial=Rg(s,e,t)}return r}_compileMaterial(e){let t=new Mt(this._lodPlanes[0],e);this._renderer.compile(t,kc)}_sceneToCubeUV(e,t,n,r,s){let c=new Vt(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(jd),u.toneMapping=li,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let g=new ri({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),m=new Mt(new Ht,g),p=!1,A=e.background;A?A.isColor&&(g.color.copy(A),e.background=null,p=!0):(g.color.copy(jd),p=!0);for(let w=0;w<6;w++){let y=w%3;y===0?(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+f[w],s.y,s.z)):y===1?(c.up.set(0,0,l[w]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+f[w],s.z)):(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+f[w]));let I=this._cubeSize;ol(r,y*I,w>2?I:0,I,I),u.setRenderTarget(r),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=A}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Ki||e.mapping===Qi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nh());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Mt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;ol(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,kc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=eh[(r-s-1)%eh.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new Mt(this._lodPlanes[r],l),h=l.uniforms,d=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*rr-1),g=s/x,m=isFinite(s)?1+Math.floor(f*g):rr;m>rr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rr}`);let p=[],A=0;for(let S=0;S<rr;++S){let C=S/g,_=Math.exp(-C*C/2);p.push(_),S===0?A+=_:S<m&&(A+=2*_)}for(let S=0;S<p.length;S++)p[S]=p[S]/A;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:w}=this;h.dTheta.value=x,h.mipInt.value=w-n;let y=this._sizeLods[r],I=3*y*(r>w-Yr?r-w+Yr:0),b=4*(this._cubeSize-y);ol(t,I,b,3*y,2*y),c.setRenderTarget(t),c.render(u,kc)}};function Cg(i){let e=[],t=[],n=[],r=i,s=i-Yr+1+Qd.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>i-Yr?c=Qd[a-i+Yr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),f=-l,u=1+l,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,x=6,g=3,m=2,p=1,A=new Float32Array(g*x*d),w=new Float32Array(m*x*d),y=new Float32Array(p*x*d);for(let b=0;b<d;b++){let S=b%3*2/3-1,C=b>2?0:-1,_=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];A.set(_,g*x*b),w.set(h,m*x*b);let v=[b,b,b,b,b,b];y.set(v,p*x*b)}let I=new lt;I.setAttribute("position",new wt(A,g)),I.setAttribute("uv",new wt(w,m)),I.setAttribute("faceIndex",new wt(y,p)),e.push(I),r>Yr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function th(i,e,t){let n=new Bn(i,e,t);return n.texture.mapping=Xs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ol(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Rg(i,e,t){let n=new Float32Array(rr),r=new D(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:jc(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function nh(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function ih(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function Pg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Mo||c===So,f=c===Ki||c===Qi;if(l||f){let u=e.get(o),h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new cl(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||f&&d&&r(d)?(t===null&&(t=new cl(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let c=0,l=6;for(let f=0;f<l;f++)o[f]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Ig(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Pr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Lg(i,e,t,n){let r={},s=new WeakMap;function a(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete r[h.id];let d=s.get(h);d&&(e.remove(d),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function c(u){let h=u.attributes;for(let d in h)e.update(h[d],i.ARRAY_BUFFER)}function l(u){let h=[],d=u.index,x=u.attributes.position,g=0;if(d!==null){let A=d.array;g=d.version;for(let w=0,y=A.length;w<y;w+=3){let I=A[w+0],b=A[w+1],S=A[w+2];h.push(I,b,b,S,S,I)}}else if(x!==void 0){let A=x.array;g=x.version;for(let w=0,y=A.length/3-1;w<y;w+=3){let I=w+0,b=w+1,S=w+2;h.push(I,b,b,S,S,I)}}else return;let m=new(Dc(h)?Ss:Ms)(h,1);m.version=g;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function f(u){let h=s.get(u);if(h){let d=u.index;d!==null&&h.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:f}}function Dg(i,e,t){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function c(h,d){i.drawElements(n,d,s,h*a),t.update(d,n,1)}function l(h,d,x){x!==0&&(i.drawElementsInstanced(n,d,s,h*a,x),t.update(d,n,x))}function f(h,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];t.update(m,n,1)}function u(h,d,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/a,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,h,0,g,0,x);let p=0;for(let A=0;A<x;A++)p+=d[A]*g[A];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function Ug(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Fg(i,e,t){let n=new WeakMap,r=new vt;function s(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==u){let _=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",_)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],w=0;d===!0&&(w=1),x===!0&&(w=2),g===!0&&(w=3);let y=o.attributes.position.count*w,I=1;y>e.maxTextureSize&&(I=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*I*4*u),S=new ys(b,y,I,u);S.type=Ln,S.needsUpdate=!0;let C=w*4;for(let v=0;v<u;v++){let M=m[v],F=p[v],G=A[v],$=y*I*4*v;for(let B=0;B<M.count;B++){let N=B*C;d===!0&&(r.fromBufferAttribute(M,B),b[$+N+0]=r.x,b[$+N+1]=r.y,b[$+N+2]=r.z,b[$+N+3]=0),x===!0&&(r.fromBufferAttribute(F,B),b[$+N+4]=r.x,b[$+N+5]=r.y,b[$+N+6]=r.z,b[$+N+7]=0),g===!0&&(r.fromBufferAttribute(G,B),b[$+N+8]=r.x,b[$+N+9]=r.y,b[$+N+10]=r.z,b[$+N+11]=G.itemSize===4?r.w:1)}}h={count:u,texture:S,size:new pe(y,I)},n.set(o,h),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let x=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function Bg(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return u}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var Sh=new Jt,rh=new Cs(1,1),bh=new ys,wh=new Wa,Th=new ws,sh=[],ah=[],oh=new Float32Array(16),lh=new Float32Array(9),ch=new Float32Array(4);function Zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=sh[r];if(s===void 0&&(s=new Float32Array(r),sh[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ul(i,e){let t=ah[e];t===void 0&&(t=new Int32Array(e),ah[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ng(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),Rt(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),Rt(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),Rt(t,e)}}function Vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;ch.set(n),i.uniformMatrix2fv(this.addr,!1,ch),Rt(t,n)}}function Hg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;lh.set(n),i.uniformMatrix3fv(this.addr,!1,lh),Rt(t,n)}}function Gg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;oh.set(n),i.uniformMatrix4fv(this.addr,!1,oh),Rt(t,n)}}function Wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),Rt(t,e)}}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),Rt(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),Rt(t,e)}}function $g(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),Rt(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),Rt(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),Rt(t,e)}}function Qg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(rh.compareFunction=Pc,s=rh):s=Sh,t.setTexture2D(e||s,r)}function jg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||wh,r)}function e1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Th,r)}function t1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||bh,r)}function n1(i){switch(i){case 5126:return Ng;case 35664:return Og;case 35665:return kg;case 35666:return zg;case 35674:return Vg;case 35675:return Hg;case 35676:return Gg;case 5124:case 35670:return Wg;case 35667:case 35671:return qg;case 35668:case 35672:return Xg;case 35669:case 35673:return Yg;case 5125:return $g;case 36294:return Zg;case 36295:return Jg;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return t1}}function i1(i,e){i.uniform1fv(this.addr,e)}function r1(i,e){let t=Zr(e,this.size,2);i.uniform2fv(this.addr,t)}function s1(i,e){let t=Zr(e,this.size,3);i.uniform3fv(this.addr,t)}function a1(i,e){let t=Zr(e,this.size,4);i.uniform4fv(this.addr,t)}function o1(i,e){let t=Zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function l1(i,e){let t=Zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function c1(i,e){let t=Zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function f1(i,e){i.uniform1iv(this.addr,e)}function u1(i,e){i.uniform2iv(this.addr,e)}function d1(i,e){i.uniform3iv(this.addr,e)}function h1(i,e){i.uniform4iv(this.addr,e)}function p1(i,e){i.uniform1uiv(this.addr,e)}function m1(i,e){i.uniform2uiv(this.addr,e)}function x1(i,e){i.uniform3uiv(this.addr,e)}function g1(i,e){i.uniform4uiv(this.addr,e)}function _1(i,e,t){let n=this.cache,r=e.length,s=ul(t,r);Ct(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Sh,s[a])}function v1(i,e,t){let n=this.cache,r=e.length,s=ul(t,r);Ct(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||wh,s[a])}function y1(i,e,t){let n=this.cache,r=e.length,s=ul(t,r);Ct(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Th,s[a])}function M1(i,e,t){let n=this.cache,r=e.length,s=ul(t,r);Ct(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||bh,s[a])}function S1(i){switch(i){case 5126:return i1;case 35664:return r1;case 35665:return s1;case 35666:return a1;case 35674:return o1;case 35675:return l1;case 35676:return c1;case 5124:case 35670:return f1;case 35667:case 35671:return u1;case 35668:case 35672:return d1;case 35669:case 35673:return h1;case 5125:return p1;case 36294:return m1;case 36295:return x1;case 36296:return g1;case 35678:case 36198:case 36298:case 36306:case 35682:return _1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return y1;case 36289:case 36303:case 36311:case 36292:return M1}}var qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=n1(t.type)}},Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S1(t.type)}},Yc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Wc=/(\w+)(\])?(\[|\.)?/g;function fh(i,e){i.seq.push(e),i.map[e.id]=e}function b1(i,e,t){let n=i.name,r=n.length;for(Wc.lastIndex=0;;){let s=Wc.exec(n),a=Wc.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){fh(t,l===void 0?new qc(o,i,e):new Xc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Yc(o),fh(t,u)),t=u}}}var $r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);b1(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function uh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var w1=37297,T1=0;function A1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var dh=new Ze;function E1(i){et._getMatrix(dh,et.workingColorSpace,i);let e=`mat3( ${dh.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case gs:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function hh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+A1(i.getShaderSource(e),o)}else return s}function C1(i,e){let t=E1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function R1(i,e){let t;switch(e){case Td:t="Linear";break;case Ad:t="Reinhard";break;case Ed:t="Cineon";break;case Cd:t="ACESFilmic";break;case Pd:t="AgX";break;case Id:t="Neutral";break;case Rd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ll=new D;function P1(){et.getLuminanceCoefficients(ll);let i=ll.x.toFixed(4),e=ll.y.toFixed(4),t=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function L1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function D1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function js(i){return i!==""}function ph(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var U1=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(i){return i.replace(U1,B1)}var F1=new Map;function B1(i,e){let t=Ke[e];if(t===void 0){let n=F1.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $c(t)}var N1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xh(i){return i.replace(N1,O1)}function O1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function gh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function k1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===vc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===uo?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(e="SHADOWMAP_TYPE_VSM"),e}function z1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ki:case Qi:e="ENVMAP_TYPE_CUBE";break;case Xs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function V1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Qi&&(e="ENVMAP_MODE_REFRACTION"),e}function H1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yo:e="ENVMAP_BLENDING_MULTIPLY";break;case bd:e="ENVMAP_BLENDING_MIX";break;case wd:e="ENVMAP_BLENDING_ADD";break}return e}function G1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function W1(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=k1(t),l=z1(t),f=V1(t),u=H1(t),h=G1(t),d=I1(t),x=L1(s),g=r.createProgram(),m,p,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(js).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(js).join(`
`),p.length>0&&(p+=`
`)):(m=[gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),p=[gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?Ke.tonemapping_pars_fragment:"",t.toneMapping!==li?R1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,C1("linearToOutputTexel",t.outputColorSpace),P1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(js).join(`
`)),a=$c(a),a=ph(a,t),a=mh(a,t),o=$c(o),o=ph(o,t),o=mh(o,t),a=xh(a),o=xh(o),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=A+m+a,y=A+p+o,I=uh(r,r.VERTEX_SHADER,w),b=uh(r,r.FRAGMENT_SHADER,y);r.attachShader(g,I),r.attachShader(g,b),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function S(M){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(g)||"",G=r.getShaderInfoLog(I)||"",$=r.getShaderInfoLog(b)||"",B=F.trim(),N=G.trim(),J=$.trim(),z=!0,K=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,I,b);else{let he=hh(r,I,"vertex"),le=hh(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+B+`
`+he+`
`+le)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(N===""||J==="")&&(K=!1);K&&(M.diagnostics={runnable:z,programLog:B,vertexShader:{log:N,prefix:m},fragmentShader:{log:J,prefix:p}})}r.deleteShader(I),r.deleteShader(b),C=new $r(r,g),_=D1(r,g)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(g,w1)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=I,this.fragmentShader=b,this}var q1=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jc(e),t.set(e,n)),n}},Jc=class{constructor(e){this.id=q1++,this.code=e,this.usedTimes=0}};function X1(i,e,t,n,r,s,a){let o=new Dr,c=new Zc,l=new Set,f=[],u=r.logarithmicDepthBuffer,h=r.vertexTextures,d=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,v,M,F,G){let $=F.fog,B=G.geometry,N=_.isMeshStandardMaterial?F.environment:null,J=(_.isMeshStandardMaterial?t:e).get(_.envMap||N),z=J&&J.mapping===Xs?J.image.height:null,K=x[_.type];_.precision!==null&&(d=r.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let he=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,le=he!==void 0?he.length:0,ve=0;B.morphAttributes.position!==void 0&&(ve=1),B.morphAttributes.normal!==void 0&&(ve=2),B.morphAttributes.color!==void 0&&(ve=3);let ke,Xe,Ve,re;if(K){let nt=Vn[K];ke=nt.vertexShader,Xe=nt.fragmentShader}else ke=_.vertexShader,Xe=_.fragmentShader,c.update(_),Ve=c.getVertexShaderID(_),re=c.getFragmentShaderID(_);let ae=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),W=G.isInstancedMesh===!0,q=G.isBatchedMesh===!0,ee=!!_.map,se=!!_.matcap,E=!!J,U=!!_.aoMap,O=!!_.lightMap,V=!!_.bumpMap,H=!!_.normalMap,ne=!!_.displacementMap,j=!!_.emissiveMap,ce=!!_.metalnessMap,we=!!_.roughnessMap,Re=_.anisotropy>0,P=_.clearcoat>0,T=_.dispersion>0,L=_.iridescence>0,Z=_.sheen>0,oe=_.transmission>0,Q=Re&&!!_.anisotropyMap,_e=P&&!!_.clearcoatMap,de=P&&!!_.clearcoatNormalMap,Ee=P&&!!_.clearcoatRoughnessMap,Ce=L&&!!_.iridescenceMap,ue=L&&!!_.iridescenceThicknessMap,ye=Z&&!!_.sheenColorMap,Oe=Z&&!!_.sheenRoughnessMap,Ne=!!_.specularMap,Se=!!_.specularColorMap,De=!!_.specularIntensityMap,k=oe&&!!_.transmissionMap,me=oe&&!!_.thicknessMap,Me=!!_.gradientMap,Le=!!_.alphaMap,xe=_.alphaTest>0,fe=!!_.alphaHash,Be=!!_.extensions,Ye=li;_.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Ye=i.toneMapping);let ut={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:ke,fragmentShader:Xe,defines:_.defines,customVertexShaderID:Ve,customFragmentShaderID:re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:q,batchingColor:q&&G._colorsTexture!==null,instancing:W,instancingColor:W&&G.instanceColor!==null,instancingMorph:W&&G.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Gi,alphaToCoverage:!!_.alphaToCoverage,map:ee,matcap:se,envMap:E,envMapMode:E&&J.mapping,envMapCubeUVHeight:z,aoMap:U,lightMap:O,bumpMap:V,normalMap:H,displacementMap:h&&ne,emissiveMap:j,normalMapObjectSpace:H&&_.normalMapType===Fd,normalMapTangentSpace:H&&_.normalMapType===sl,metalnessMap:ce,roughnessMap:we,anisotropy:Re,anisotropyMap:Q,clearcoat:P,clearcoatMap:_e,clearcoatNormalMap:de,clearcoatRoughnessMap:Ee,dispersion:T,iridescence:L,iridescenceMap:Ce,iridescenceThicknessMap:ue,sheen:Z,sheenColorMap:ye,sheenRoughnessMap:Oe,specularMap:Ne,specularColorMap:Se,specularIntensityMap:De,transmission:oe,transmissionMap:k,thicknessMap:me,gradientMap:Me,opaque:_.transparent===!1&&_.blending===Vi&&_.alphaToCoverage===!1,alphaMap:Le,alphaTest:xe,alphaHash:fe,combine:_.combine,mapUv:ee&&g(_.map.channel),aoMapUv:U&&g(_.aoMap.channel),lightMapUv:O&&g(_.lightMap.channel),bumpMapUv:V&&g(_.bumpMap.channel),normalMapUv:H&&g(_.normalMap.channel),displacementMapUv:ne&&g(_.displacementMap.channel),emissiveMapUv:j&&g(_.emissiveMap.channel),metalnessMapUv:ce&&g(_.metalnessMap.channel),roughnessMapUv:we&&g(_.roughnessMap.channel),anisotropyMapUv:Q&&g(_.anisotropyMap.channel),clearcoatMapUv:_e&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:de&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&g(_.sheenRoughnessMap.channel),specularMapUv:Ne&&g(_.specularMap.channel),specularColorMapUv:Se&&g(_.specularColorMap.channel),specularIntensityMapUv:De&&g(_.specularIntensityMap.channel),transmissionMapUv:k&&g(_.transmissionMap.channel),thicknessMapUv:me&&g(_.thicknessMap.channel),alphaMapUv:Le&&g(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(H||Re),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!B.attributes.uv&&(ee||Le),fog:!!$,useFog:_.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Te,skinning:G.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:ve,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:ee&&_.map.isVideoTexture===!0&&et.getTransfer(_.map.colorSpace)===it,decodeVideoTextureEmissive:j&&_.emissiveMap.isVideoTexture===!0&&et.getTransfer(_.emissiveMap.colorSpace)===it,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ut,flipSided:_.side===Kt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Be&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&_.extensions.multiDraw===!0||q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut}function p(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let M in _.defines)v.push(M),v.push(_.defines[M]);return _.isRawShaderMaterial===!1&&(A(v,_),w(v,_),v.push(i.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function A(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function w(_,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),_.push(o.mask)}function y(_){let v=x[_.type],M;if(v){let F=Vn[v];M=Xd.clone(F.uniforms)}else M=_.uniforms;return M}function I(_,v){let M;for(let F=0,G=f.length;F<G;F++){let $=f[F];if($.cacheKey===v){M=$,++M.usedTimes;break}}return M===void 0&&(M=new W1(i,v,_,s),f.push(M)),M}function b(_){if(--_.usedTimes===0){let v=f.indexOf(_);f[v]=f[f.length-1],f.pop(),_.destroy()}}function S(_){c.remove(_)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:I,releaseProgram:b,releaseShaderCache:S,programs:f,dispose:C}}function Y1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function $1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function _h(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,h,d,x,g,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:h,material:d,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=d,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=g,p.group=m),e++,p}function o(u,h,d,x,g,m){let p=a(u,h,d,x,g,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(u,h,d,x,g,m){let p=a(u,h,d,x,g,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,h){t.length>1&&t.sort(u||$1),n.length>1&&n.sort(h||_h),r.length>1&&r.sort(h||_h)}function f(){for(let u=e,h=i.length;u<h;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:f,sort:l}}function Z1(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new vh,i.set(n,[a])):r>=s.length?(a=new vh,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function J1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new ze};break;case"SpotLight":t={position:new D,direction:new D,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function K1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Q1=0;function j1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function e_(i){let e=new J1,t=K1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let r=new D,s=new ot,a=new ot;function o(l){let f=0,u=0,h=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,x=0,g=0,m=0,p=0,A=0,w=0,y=0,I=0,b=0,S=0;l.sort(j1);for(let _=0,v=l.length;_<v;_++){let M=l[_],F=M.color,G=M.intensity,$=M.distance,B=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)f+=F.r*G,u+=F.g*G,h+=F.b*G;else if(M.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(M.sh.coefficients[N],G);S++}else if(M.isDirectionalLight){let N=e.get(M);if(N.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let J=M.shadow,z=t.get(M);z.shadowIntensity=J.intensity,z.shadowBias=J.bias,z.shadowNormalBias=J.normalBias,z.shadowRadius=J.radius,z.shadowMapSize=J.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=M.shadow.matrix,A++}n.directional[d]=N,d++}else if(M.isSpotLight){let N=e.get(M);N.position.setFromMatrixPosition(M.matrixWorld),N.color.copy(F).multiplyScalar(G),N.distance=$,N.coneCos=Math.cos(M.angle),N.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),N.decay=M.decay,n.spot[g]=N;let J=M.shadow;if(M.map&&(n.spotLightMap[I]=M.map,I++,J.updateMatrices(M),M.castShadow&&b++),n.spotLightMatrix[g]=J.matrix,M.castShadow){let z=t.get(M);z.shadowIntensity=J.intensity,z.shadowBias=J.bias,z.shadowNormalBias=J.normalBias,z.shadowRadius=J.radius,z.shadowMapSize=J.mapSize,n.spotShadow[g]=z,n.spotShadowMap[g]=B,y++}g++}else if(M.isRectAreaLight){let N=e.get(M);N.color.copy(F).multiplyScalar(G),N.halfWidth.set(M.width*.5,0,0),N.halfHeight.set(0,M.height*.5,0),n.rectArea[m]=N,m++}else if(M.isPointLight){let N=e.get(M);if(N.color.copy(M.color).multiplyScalar(M.intensity),N.distance=M.distance,N.decay=M.decay,M.castShadow){let J=M.shadow,z=t.get(M);z.shadowIntensity=J.intensity,z.shadowBias=J.bias,z.shadowNormalBias=J.normalBias,z.shadowRadius=J.radius,z.shadowMapSize=J.mapSize,z.shadowCameraNear=J.camera.near,z.shadowCameraFar=J.camera.far,n.pointShadow[x]=z,n.pointShadowMap[x]=B,n.pointShadowMatrix[x]=M.shadow.matrix,w++}n.point[x]=N,x++}else if(M.isHemisphereLight){let N=e.get(M);N.skyColor.copy(M.color).multiplyScalar(G),N.groundColor.copy(M.groundColor).multiplyScalar(G),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let C=n.hash;(C.directionalLength!==d||C.pointLength!==x||C.spotLength!==g||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==A||C.numPointShadows!==w||C.numSpotShadows!==y||C.numSpotMaps!==I||C.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=y+I-b,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=S,C.directionalLength=d,C.pointLength=x,C.spotLength=g,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=A,C.numPointShadows=w,C.numSpotShadows=y,C.numSpotMaps=I,C.numLightProbes=S,n.version=Q1++)}function c(l,f){let u=0,h=0,d=0,x=0,g=0,m=f.matrixWorldInverse;for(let p=0,A=l.length;p<A;p++){let w=l[p];if(w.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(w.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(w.isRectAreaLight){let y=n.rectArea[x];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(w.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),h++}else if(w.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function yh(i){let e=new e_(i),t=[],n=[];function r(f){l.camera=f,t.length=0,n.length=0}function s(f){t.push(f)}function a(f){n.push(f)}function o(){e.setup(t)}function c(f){e.setupView(t,f)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function t_(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new yh(i),e.set(r,[o])):s>=a.length?(o=new yh(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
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
}`;function r_(i,e,t){let n=new Nr,r=new pe,s=new pe,a=new vt,o=new ja({depthPacking:Ud}),c=new eo,l={},f=t.maxTextureSize,u={[ei]:Kt,[Kt]:ei,[Ut]:Ut},h=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:n_,fragmentShader:i_}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let x=new lt;x.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Mt(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vc;let p=this.type;this.render=function(b,S,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let _=i.getRenderTarget(),v=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),F=i.state;F.setBlending(oi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let G=p!==zn&&this.type===zn,$=p===zn&&this.type!==zn;for(let B=0,N=b.length;B<N;B++){let J=b[B],z=J.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let K=z.getFrameExtents();if(r.multiply(K),s.copy(z.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/K.x),r.x=s.x*K.x,z.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/K.y),r.y=s.y*K.y,z.mapSize.y=s.y)),z.map===null||G===!0||$===!0){let le=this.type!==zn?{minFilter:en,magFilter:en}:{};z.map!==null&&z.map.dispose(),z.map=new Bn(r.x,r.y,le),z.map.texture.name=J.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let he=z.getViewportCount();for(let le=0;le<he;le++){let ve=z.getViewport(le);a.set(s.x*ve.x,s.y*ve.y,s.x*ve.z,s.y*ve.w),F.viewport(a),z.updateMatrices(J,le),n=z.getFrustum(),y(S,C,z.camera,J,this.type)}z.isPointLightShadow!==!0&&this.type===zn&&A(z,C),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,v,M)};function A(b,S){let C=e.update(g);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Bn(r.x,r.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(S,null,C,h,g,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(S,null,C,d,g,null)}function w(b,S,C,_){let v=null,M=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(M!==void 0)v=M;else if(v=C.isPointLight===!0?c:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let F=v.uuid,G=S.uuid,$=l[F];$===void 0&&($={},l[F]=$);let B=$[G];B===void 0&&(B=v.clone(),$[G]=B,S.addEventListener("dispose",I)),v=B}if(v.visible=S.visible,v.wireframe=S.wireframe,_===zn?v.side=S.shadowSide!==null?S.shadowSide:S.side:v.side=S.shadowSide!==null?S.shadowSide:u[S.side],v.alphaMap=S.alphaMap,v.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,v.map=S.map,v.clipShadows=S.clipShadows,v.clippingPlanes=S.clippingPlanes,v.clipIntersection=S.clipIntersection,v.displacementMap=S.displacementMap,v.displacementScale=S.displacementScale,v.displacementBias=S.displacementBias,v.wireframeLinewidth=S.wireframeLinewidth,v.linewidth=S.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let F=i.properties.get(v);F.light=C}return v}function y(b,S,C,_,v){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&v===zn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let G=e.update(b),$=b.material;if(Array.isArray($)){let B=G.groups;for(let N=0,J=B.length;N<J;N++){let z=B[N],K=$[z.materialIndex];if(K&&K.visible){let he=w(b,K,_,v);b.onBeforeShadow(i,b,S,C,G,he,z),i.renderBufferDirect(C,null,G,he,b,z),b.onAfterShadow(i,b,S,C,G,he,z)}}}else if($.visible){let B=w(b,$,_,v);b.onBeforeShadow(i,b,S,C,G,B,null),i.renderBufferDirect(C,null,G,B,b,null),b.onAfterShadow(i,b,S,C,G,B,null)}}let F=b.children;for(let G=0,$=F.length;G<$;G++)y(F[G],S,C,_,v)}function I(b){b.target.removeEventListener("dispose",I);for(let C in l){let _=l[C],v=b.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}var s_={[ho]:po,[mo]:_o,[xo]:vo,[Hi]:go,[po]:ho,[_o]:mo,[vo]:xo,[go]:Hi};function a_(i,e){function t(){let k=!1,me=new vt,Me=null,Le=new vt(0,0,0,0);return{setMask:function(xe){Me!==xe&&!k&&(i.colorMask(xe,xe,xe,xe),Me=xe)},setLocked:function(xe){k=xe},setClear:function(xe,fe,Be,Ye,ut){ut===!0&&(xe*=Ye,fe*=Ye,Be*=Ye),me.set(xe,fe,Be,Ye),Le.equals(me)===!1&&(i.clearColor(xe,fe,Be,Ye),Le.copy(me))},reset:function(){k=!1,Me=null,Le.set(-1,0,0,0)}}}function n(){let k=!1,me=!1,Me=null,Le=null,xe=null;return{setReversed:function(fe){if(me!==fe){let Be=e.get("EXT_clip_control");fe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),me=fe;let Ye=xe;xe=null,this.setClear(Ye)}},getReversed:function(){return me},setTest:function(fe){fe?ae(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(fe){Me!==fe&&!k&&(i.depthMask(fe),Me=fe)},setFunc:function(fe){if(me&&(fe=s_[fe]),Le!==fe){switch(fe){case ho:i.depthFunc(i.NEVER);break;case po:i.depthFunc(i.ALWAYS);break;case mo:i.depthFunc(i.LESS);break;case Hi:i.depthFunc(i.LEQUAL);break;case xo:i.depthFunc(i.EQUAL);break;case go:i.depthFunc(i.GEQUAL);break;case _o:i.depthFunc(i.GREATER);break;case vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=fe}},setLocked:function(fe){k=fe},setClear:function(fe){xe!==fe&&(me&&(fe=1-fe),i.clearDepth(fe),xe=fe)},reset:function(){k=!1,Me=null,Le=null,xe=null,me=!1}}}function r(){let k=!1,me=null,Me=null,Le=null,xe=null,fe=null,Be=null,Ye=null,ut=null;return{setTest:function(nt){k||(nt?ae(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(nt){me!==nt&&!k&&(i.stencilMask(nt),me=nt)},setFunc:function(nt,Yn,Un){(Me!==nt||Le!==Yn||xe!==Un)&&(i.stencilFunc(nt,Yn,Un),Me=nt,Le=Yn,xe=Un)},setOp:function(nt,Yn,Un){(fe!==nt||Be!==Yn||Ye!==Un)&&(i.stencilOp(nt,Yn,Un),fe=nt,Be=Yn,Ye=Un)},setLocked:function(nt){k=nt},setClear:function(nt){ut!==nt&&(i.clearStencil(nt),ut=nt)},reset:function(){k=!1,me=null,Me=null,Le=null,xe=null,fe=null,Be=null,Ye=null,ut=null}}}let s=new t,a=new n,o=new r,c=new WeakMap,l=new WeakMap,f={},u={},h=new WeakMap,d=[],x=null,g=!1,m=null,p=null,A=null,w=null,y=null,I=null,b=null,S=new ze(0,0,0),C=0,_=!1,v=null,M=null,F=null,G=null,$=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,J=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=J>=1):z.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=J>=2);let K=null,he={},le=i.getParameter(i.SCISSOR_BOX),ve=i.getParameter(i.VIEWPORT),ke=new vt().fromArray(le),Xe=new vt().fromArray(ve);function Ve(k,me,Me,Le){let xe=new Uint8Array(4),fe=i.createTexture();i.bindTexture(k,fe),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<Me;Be++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(me+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return fe}let re={};re[i.TEXTURE_2D]=Ve(i.TEXTURE_2D,i.TEXTURE_2D,1),re[i.TEXTURE_CUBE_MAP]=Ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[i.TEXTURE_2D_ARRAY]=Ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),re[i.TEXTURE_3D]=Ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(Hi),V(!1),H(_c),ae(i.CULL_FACE),U(oi);function ae(k){f[k]!==!0&&(i.enable(k),f[k]=!0)}function Te(k){f[k]!==!1&&(i.disable(k),f[k]=!1)}function W(k,me){return u[k]!==me?(i.bindFramebuffer(k,me),u[k]=me,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=me),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=me),!0):!1}function q(k,me){let Me=d,Le=!1;if(k){Me=h.get(me),Me===void 0&&(Me=[],h.set(me,Me));let xe=k.textures;if(Me.length!==xe.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Be=xe.length;fe<Be;fe++)Me[fe]=i.COLOR_ATTACHMENT0+fe;Me.length=xe.length,Le=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Le=!0);Le&&i.drawBuffers(Me)}function ee(k){return x!==k?(i.useProgram(k),x=k,!0):!1}let se={[Mi]:i.FUNC_ADD,[ad]:i.FUNC_SUBTRACT,[od]:i.FUNC_REVERSE_SUBTRACT};se[ld]=i.MIN,se[cd]=i.MAX;let E={[fd]:i.ZERO,[ud]:i.ONE,[dd]:i.SRC_COLOR,[Oa]:i.SRC_ALPHA,[_d]:i.SRC_ALPHA_SATURATE,[xd]:i.DST_COLOR,[pd]:i.DST_ALPHA,[hd]:i.ONE_MINUS_SRC_COLOR,[ka]:i.ONE_MINUS_SRC_ALPHA,[gd]:i.ONE_MINUS_DST_COLOR,[md]:i.ONE_MINUS_DST_ALPHA,[vd]:i.CONSTANT_COLOR,[yd]:i.ONE_MINUS_CONSTANT_COLOR,[Md]:i.CONSTANT_ALPHA,[Sd]:i.ONE_MINUS_CONSTANT_ALPHA};function U(k,me,Me,Le,xe,fe,Be,Ye,ut,nt){if(k===oi){g===!0&&(Te(i.BLEND),g=!1);return}if(g===!1&&(ae(i.BLEND),g=!0),k!==sd){if(k!==m||nt!==_){if((p!==Mi||y!==Mi)&&(i.blendEquation(i.FUNC_ADD),p=Mi,y=Mi),nt)switch(k){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFunc(i.ONE,i.ONE);break;case yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}A=null,w=null,I=null,b=null,S.set(0,0,0),C=0,m=k,_=nt}return}xe=xe||me,fe=fe||Me,Be=Be||Le,(me!==p||xe!==y)&&(i.blendEquationSeparate(se[me],se[xe]),p=me,y=xe),(Me!==A||Le!==w||fe!==I||Be!==b)&&(i.blendFuncSeparate(E[Me],E[Le],E[fe],E[Be]),A=Me,w=Le,I=fe,b=Be),(Ye.equals(S)===!1||ut!==C)&&(i.blendColor(Ye.r,Ye.g,Ye.b,ut),S.copy(Ye),C=ut),m=k,_=!1}function O(k,me){k.side===Ut?Te(i.CULL_FACE):ae(i.CULL_FACE);let Me=k.side===Kt;me&&(Me=!Me),V(Me),k.blending===Vi&&k.transparent===!1?U(oi):U(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),s.setMask(k.colorWrite);let Le=k.stencilWrite;o.setTest(Le),Le&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),j(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function V(k){v!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),v=k)}function H(k){k!==id?(ae(i.CULL_FACE),k!==M&&(k===_c?i.cullFace(i.BACK):k===rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),M=k}function ne(k){k!==F&&(N&&i.lineWidth(k),F=k)}function j(k,me,Me){k?(ae(i.POLYGON_OFFSET_FILL),(G!==me||$!==Me)&&(i.polygonOffset(me,Me),G=me,$=Me)):Te(i.POLYGON_OFFSET_FILL)}function ce(k){k?ae(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function we(k){k===void 0&&(k=i.TEXTURE0+B-1),K!==k&&(i.activeTexture(k),K=k)}function Re(k,me,Me){Me===void 0&&(K===null?Me=i.TEXTURE0+B-1:Me=K);let Le=he[Me];Le===void 0&&(Le={type:void 0,texture:void 0},he[Me]=Le),(Le.type!==k||Le.texture!==me)&&(K!==Me&&(i.activeTexture(Me),K=Me),i.bindTexture(k,me||re[k]),Le.type=k,Le.texture=me)}function P(){let k=he[K];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _e(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ee(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ce(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ue(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ye(k){ke.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ke.copy(k))}function Oe(k){Xe.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Xe.copy(k))}function Ne(k,me){let Me=l.get(me);Me===void 0&&(Me=new WeakMap,l.set(me,Me));let Le=Me.get(k);Le===void 0&&(Le=i.getUniformBlockIndex(me,k.name),Me.set(k,Le))}function Se(k,me){let Le=l.get(me).get(k);c.get(me)!==Le&&(i.uniformBlockBinding(me,Le,k.__bindingPointIndex),c.set(me,Le))}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},K=null,he={},u={},h=new WeakMap,d=[],x=null,g=!1,m=null,p=null,A=null,w=null,y=null,I=null,b=null,S=new ze(0,0,0),C=0,_=!1,v=null,M=null,F=null,G=null,$=null,ke.set(0,0,i.canvas.width,i.canvas.height),Xe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ae,disable:Te,bindFramebuffer:W,drawBuffers:q,useProgram:ee,setBlending:U,setMaterial:O,setFlipSided:V,setCullFace:H,setLineWidth:ne,setPolygonOffset:j,setScissorTest:ce,activeTexture:we,bindTexture:Re,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:L,texImage2D:Ce,texImage3D:ue,updateUBOMapping:Ne,uniformBlockBinding:Se,texStorage2D:de,texStorage3D:Ee,texSubImage2D:Z,texSubImage3D:oe,compressedTexSubImage2D:Q,compressedTexSubImage3D:_e,scissor:ye,viewport:Oe,reset:De}}function o_(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pe,f=new WeakMap,u,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,T){return d?new OffscreenCanvas(P,T):vs("canvas")}function g(P,T,L){let Z=1,oe=Re(P);if((oe.width>L||oe.height>L)&&(Z=L/Math.max(oe.width,oe.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Q=Math.floor(Z*oe.width),_e=Math.floor(Z*oe.height);u===void 0&&(u=x(Q,_e));let de=T?x(Q,_e):u;return de.width=Q,de.height=_e,de.getContext("2d").drawImage(P,0,0,Q,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Q+"x"+_e+")."),de}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(P,T,L,Z,oe=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=T;if(T===i.RED&&(L===i.FLOAT&&(Q=i.R32F),L===i.HALF_FLOAT&&(Q=i.R16F),L===i.UNSIGNED_BYTE&&(Q=i.R8)),T===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(Q=i.R8UI),L===i.UNSIGNED_SHORT&&(Q=i.R16UI),L===i.UNSIGNED_INT&&(Q=i.R32UI),L===i.BYTE&&(Q=i.R8I),L===i.SHORT&&(Q=i.R16I),L===i.INT&&(Q=i.R32I)),T===i.RG&&(L===i.FLOAT&&(Q=i.RG32F),L===i.HALF_FLOAT&&(Q=i.RG16F),L===i.UNSIGNED_BYTE&&(Q=i.RG8)),T===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(Q=i.RG8UI),L===i.UNSIGNED_SHORT&&(Q=i.RG16UI),L===i.UNSIGNED_INT&&(Q=i.RG32UI),L===i.BYTE&&(Q=i.RG8I),L===i.SHORT&&(Q=i.RG16I),L===i.INT&&(Q=i.RG32I)),T===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),L===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),L===i.UNSIGNED_INT&&(Q=i.RGB32UI),L===i.BYTE&&(Q=i.RGB8I),L===i.SHORT&&(Q=i.RGB16I),L===i.INT&&(Q=i.RGB32I)),T===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),L===i.UNSIGNED_INT&&(Q=i.RGBA32UI),L===i.BYTE&&(Q=i.RGBA8I),L===i.SHORT&&(Q=i.RGBA16I),L===i.INT&&(Q=i.RGBA32I)),T===i.RGB&&(L===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),T===i.RGBA){let _e=oe?gs:et.getTransfer(Z);L===i.FLOAT&&(Q=i.RGBA32F),L===i.HALF_FLOAT&&(Q=i.RGBA16F),L===i.UNSIGNED_BYTE&&(Q=_e===it?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(P,T){let L;return P?T===null||T===Ci||T===Wr?L=i.DEPTH24_STENCIL8:T===Ln?L=i.DEPTH32F_STENCIL8:T===Hr&&(L=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ci||T===Wr?L=i.DEPTH_COMPONENT24:T===Ln?L=i.DEPTH_COMPONENT32F:T===Hr&&(L=i.DEPTH_COMPONENT16),L}function I(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==en&&P.minFilter!==Rn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function b(P){let T=P.target;T.removeEventListener("dispose",b),C(T),T.isVideoTexture&&f.delete(T)}function S(P){let T=P.target;T.removeEventListener("dispose",S),v(T)}function C(P){let T=n.get(P);if(T.__webglInit===void 0)return;let L=P.source,Z=h.get(L);if(Z){let oe=Z[T.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&_(P),Object.keys(Z).length===0&&h.delete(L)}n.remove(P)}function _(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let L=P.source,Z=h.get(L);delete Z[T.__cacheKey],a.memory.textures--}function v(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let oe=0;oe<T.__webglFramebuffer[Z].length;oe++)i.deleteFramebuffer(T.__webglFramebuffer[Z][oe]);else i.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)i.deleteFramebuffer(T.__webglFramebuffer[Z]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let L=P.textures;for(let Z=0,oe=L.length;Z<oe;Z++){let Q=n.get(L[Z]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(L[Z])}n.remove(P)}let M=0;function F(){M=0}function G(){let P=M;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),M+=1,P}function $(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function B(P,T){let L=n.get(P);if(P.isVideoTexture&&ce(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&L.__version!==P.version){let Z=P.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(L,P,T);return}}else P.isExternalTexture&&(L.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+T)}function N(P,T){let L=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&L.__version!==P.version){re(L,P,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+T)}function J(P,T){let L=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&L.__version!==P.version){re(L,P,T);return}t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+T)}function z(P,T){let L=n.get(P);if(P.version>0&&L.__version!==P.version){ae(L,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+T)}let K={[Er]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[za]:i.MIRRORED_REPEAT},he={[en]:i.NEAREST,[Ld]:i.NEAREST_MIPMAP_NEAREST,[Ys]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[bo]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},le={[Bd]:i.NEVER,[Hd]:i.ALWAYS,[Nd]:i.LESS,[Pc]:i.LEQUAL,[Od]:i.EQUAL,[Vd]:i.GEQUAL,[kd]:i.GREATER,[zd]:i.NOTEQUAL};function ve(P,T){if(T.type===Ln&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Rn||T.magFilter===bo||T.magFilter===Ys||T.magFilter===Ei||T.minFilter===Rn||T.minFilter===bo||T.minFilter===Ys||T.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,K[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,K[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,K[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,he[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,he[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,le[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===en||T.minFilter!==Ys&&T.minFilter!==Ei||T.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ke(P,T){let L=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",b));let Z=T.source,oe=h.get(Z);oe===void 0&&(oe={},h.set(Z,oe));let Q=$(T);if(Q!==P.__cacheKey){oe[Q]===void 0&&(oe[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,L=!0),oe[Q].usedTimes++;let _e=oe[P.__cacheKey];_e!==void 0&&(oe[P.__cacheKey].usedTimes--,_e.usedTimes===0&&_(T)),P.__cacheKey=Q,P.__webglTexture=oe[Q].texture}return L}function Xe(P,T,L){return Math.floor(Math.floor(P/L)/T)}function Ve(P,T,L,Z){let Q=P.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,L,Z,T.data);else{Q.sort((ue,ye)=>ue.start-ye.start);let _e=0;for(let ue=1;ue<Q.length;ue++){let ye=Q[_e],Oe=Q[ue],Ne=ye.start+ye.count,Se=Xe(Oe.start,T.width,4),De=Xe(ye.start,T.width,4);Oe.start<=Ne+1&&Se===De&&Xe(Oe.start+Oe.count-1,T.width,4)===Se?ye.count=Math.max(ye.count,Oe.start+Oe.count-ye.start):(++_e,Q[_e]=Oe)}Q.length=_e+1;let de=i.getParameter(i.UNPACK_ROW_LENGTH),Ee=i.getParameter(i.UNPACK_SKIP_PIXELS),Ce=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let ue=0,ye=Q.length;ue<ye;ue++){let Oe=Q[ue],Ne=Math.floor(Oe.start/4),Se=Math.ceil(Oe.count/4),De=Ne%T.width,k=Math.floor(Ne/T.width),me=Se,Me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,De),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,De,k,me,Me,L,Z,T.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function re(P,T,L){let Z=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Z=i.TEXTURE_3D);let oe=ke(P,T),Q=T.source;t.bindTexture(Z,P.__webglTexture,i.TEXTURE0+L);let _e=n.get(Q);if(Q.version!==_e.__version||oe===!0){t.activeTexture(i.TEXTURE0+L);let de=et.getPrimaries(et.workingColorSpace),Ee=T.colorSpace===ci?null:et.getPrimaries(T.colorSpace),Ce=T.colorSpace===ci||de===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let ue=g(T.image,!1,r.maxTextureSize);ue=we(T,ue);let ye=s.convert(T.format,T.colorSpace),Oe=s.convert(T.type),Ne=w(T.internalFormat,ye,Oe,T.colorSpace,T.isVideoTexture);ve(Z,T);let Se,De=T.mipmaps,k=T.isVideoTexture!==!0,me=_e.__version===void 0||oe===!0,Me=Q.dataReady,Le=I(T,ue);if(T.isDepthTexture)Ne=y(T.format===qr,T.type),me&&(k?t.texStorage2D(i.TEXTURE_2D,1,Ne,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,Ne,ue.width,ue.height,0,ye,Oe,null));else if(T.isDataTexture)if(De.length>0){k&&me&&t.texStorage2D(i.TEXTURE_2D,Le,Ne,De[0].width,De[0].height);for(let xe=0,fe=De.length;xe<fe;xe++)Se=De[xe],k?Me&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Se.width,Se.height,ye,Oe,Se.data):t.texImage2D(i.TEXTURE_2D,xe,Ne,Se.width,Se.height,0,ye,Oe,Se.data);T.generateMipmaps=!1}else k?(me&&t.texStorage2D(i.TEXTURE_2D,Le,Ne,ue.width,ue.height),Me&&Ve(T,ue,ye,Oe)):t.texImage2D(i.TEXTURE_2D,0,Ne,ue.width,ue.height,0,ye,Oe,ue.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){k&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Ne,De[0].width,De[0].height,ue.depth);for(let xe=0,fe=De.length;xe<fe;xe++)if(Se=De[xe],T.format!==yn)if(ye!==null)if(k){if(Me)if(T.layerUpdates.size>0){let Be=Oc(Se.width,Se.height,T.format,T.type);for(let Ye of T.layerUpdates){let ut=Se.data.subarray(Ye*Be/Se.data.BYTES_PER_ELEMENT,(Ye+1)*Be/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Ye,Se.width,Se.height,1,ye,ut)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Se.width,Se.height,ue.depth,ye,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,Ne,Se.width,Se.height,ue.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Se.width,Se.height,ue.depth,ye,Oe,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,Ne,Se.width,Se.height,ue.depth,0,ye,Oe,Se.data)}else{k&&me&&t.texStorage2D(i.TEXTURE_2D,Le,Ne,De[0].width,De[0].height);for(let xe=0,fe=De.length;xe<fe;xe++)Se=De[xe],T.format!==yn?ye!==null?k?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,Se.width,Se.height,ye,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,Ne,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?Me&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Se.width,Se.height,ye,Oe,Se.data):t.texImage2D(i.TEXTURE_2D,xe,Ne,Se.width,Se.height,0,ye,Oe,Se.data)}else if(T.isDataArrayTexture)if(k){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Ne,ue.width,ue.height,ue.depth),Me)if(T.layerUpdates.size>0){let xe=Oc(ue.width,ue.height,T.format,T.type);for(let fe of T.layerUpdates){let Be=ue.data.subarray(fe*xe/ue.data.BYTES_PER_ELEMENT,(fe+1)*xe/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,ue.width,ue.height,1,ye,Oe,Be)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,ye,Oe,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ne,ue.width,ue.height,ue.depth,0,ye,Oe,ue.data);else if(T.isData3DTexture)k?(me&&t.texStorage3D(i.TEXTURE_3D,Le,Ne,ue.width,ue.height,ue.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,ye,Oe,ue.data)):t.texImage3D(i.TEXTURE_3D,0,Ne,ue.width,ue.height,ue.depth,0,ye,Oe,ue.data);else if(T.isFramebufferTexture){if(me)if(k)t.texStorage2D(i.TEXTURE_2D,Le,Ne,ue.width,ue.height);else{let xe=ue.width,fe=ue.height;for(let Be=0;Be<Le;Be++)t.texImage2D(i.TEXTURE_2D,Be,Ne,xe,fe,0,ye,Oe,null),xe>>=1,fe>>=1}}else if(De.length>0){if(k&&me){let xe=Re(De[0]);t.texStorage2D(i.TEXTURE_2D,Le,Ne,xe.width,xe.height)}for(let xe=0,fe=De.length;xe<fe;xe++)Se=De[xe],k?Me&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ye,Oe,Se):t.texImage2D(i.TEXTURE_2D,xe,Ne,ye,Oe,Se);T.generateMipmaps=!1}else if(k){if(me){let xe=Re(ue);t.texStorage2D(i.TEXTURE_2D,Le,Ne,xe.width,xe.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Oe,ue)}else t.texImage2D(i.TEXTURE_2D,0,Ne,ye,Oe,ue);m(T)&&p(Z),_e.__version=Q.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ae(P,T,L){if(T.image.length!==6)return;let Z=ke(P,T),oe=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+L);let Q=n.get(oe);if(oe.version!==Q.__version||Z===!0){t.activeTexture(i.TEXTURE0+L);let _e=et.getPrimaries(et.workingColorSpace),de=T.colorSpace===ci?null:et.getPrimaries(T.colorSpace),Ee=T.colorSpace===ci||_e===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Ce=T.isCompressedTexture||T.image[0].isCompressedTexture,ue=T.image[0]&&T.image[0].isDataTexture,ye=[];for(let fe=0;fe<6;fe++)!Ce&&!ue?ye[fe]=g(T.image[fe],!0,r.maxCubemapSize):ye[fe]=ue?T.image[fe].image:T.image[fe],ye[fe]=we(T,ye[fe]);let Oe=ye[0],Ne=s.convert(T.format,T.colorSpace),Se=s.convert(T.type),De=w(T.internalFormat,Ne,Se,T.colorSpace),k=T.isVideoTexture!==!0,me=Q.__version===void 0||Z===!0,Me=oe.dataReady,Le=I(T,Oe);ve(i.TEXTURE_CUBE_MAP,T);let xe;if(Ce){k&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,De,Oe.width,Oe.height);for(let fe=0;fe<6;fe++){xe=ye[fe].mipmaps;for(let Be=0;Be<xe.length;Be++){let Ye=xe[Be];T.format!==yn?Ne!==null?k?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be,0,0,Ye.width,Ye.height,Ne,Ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be,De,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be,0,0,Ye.width,Ye.height,Ne,Se,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be,De,Ye.width,Ye.height,0,Ne,Se,Ye.data)}}}else{if(xe=T.mipmaps,k&&me){xe.length>0&&Le++;let fe=Re(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,De,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(ue){k?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ye[fe].width,ye[fe].height,Ne,Se,ye[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,De,ye[fe].width,ye[fe].height,0,Ne,Se,ye[fe].data);for(let Be=0;Be<xe.length;Be++){let ut=xe[Be].image[fe].image;k?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be+1,0,0,ut.width,ut.height,Ne,Se,ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be+1,De,ut.width,ut.height,0,Ne,Se,ut.data)}}else{k?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ne,Se,ye[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,De,Ne,Se,ye[fe]);for(let Be=0;Be<xe.length;Be++){let Ye=xe[Be];k?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be+1,0,0,Ne,Se,Ye.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be+1,De,Ne,Se,Ye.image[fe])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),Q.__version=oe.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Te(P,T,L,Z,oe,Q){let _e=s.convert(L.format,L.colorSpace),de=s.convert(L.type),Ee=w(L.internalFormat,_e,de,L.colorSpace),Ce=n.get(T),ue=n.get(L);if(ue.__renderTarget=T,!Ce.__hasExternalTextures){let ye=Math.max(1,T.width>>Q),Oe=Math.max(1,T.height>>Q);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,Q,Ee,ye,Oe,T.depth,0,_e,de,null):t.texImage2D(oe,Q,Ee,ye,Oe,0,_e,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),j(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,oe,ue.__webglTexture,0,ne(T)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,oe,ue.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function W(P,T,L){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let Z=T.depthTexture,oe=Z&&Z.isDepthTexture?Z.type:null,Q=y(T.stencilBuffer,oe),_e=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=ne(T);j(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,Q,T.width,T.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Q,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,P)}else{let Z=T.textures;for(let oe=0;oe<Z.length;oe++){let Q=Z[oe],_e=s.convert(Q.format,Q.colorSpace),de=s.convert(Q.type),Ee=w(Q.internalFormat,_e,de,Q.colorSpace),Ce=ne(T);L&&j(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,Ee,T.width,T.height):j(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce,Ee,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function q(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(T.depthTexture);Z.__renderTarget=T,(!Z.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);let oe=Z.__webglTexture,Q=ne(T);if(T.depthTexture.format===Cr)j(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(T.depthTexture.format===qr)j(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function ee(P){let T=n.get(P),L=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let Z=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Z){let oe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Z.removeEventListener("dispose",oe)};Z.addEventListener("dispose",oe),T.__depthDisposeCallback=oe}T.__boundDepthTexture=Z}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");let Z=P.texture.mipmaps;Z&&Z.length>0?q(T.__webglFramebuffer[0],P):q(T.__webglFramebuffer,P)}else if(L){T.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Z]),T.__webglDepthbuffer[Z]===void 0)T.__webglDepthbuffer[Z]=i.createRenderbuffer(),W(T.__webglDepthbuffer[Z],P,!1);else{let oe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Q)}}else{let Z=P.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),W(T.__webglDepthbuffer,P,!1);else{let oe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(P,T,L){let Z=n.get(P);T!==void 0&&Te(Z.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&ee(P)}function E(P){let T=P.texture,L=n.get(P),Z=n.get(T);P.addEventListener("dispose",S);let oe=P.textures,Q=P.isWebGLCubeRenderTarget===!0,_e=oe.length>1;if(_e||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=T.version,a.memory.textures++),Q){L.__webglFramebuffer=[];for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0){L.__webglFramebuffer[de]=[];for(let Ee=0;Ee<T.mipmaps.length;Ee++)L.__webglFramebuffer[de][Ee]=i.createFramebuffer()}else L.__webglFramebuffer[de]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){L.__webglFramebuffer=[];for(let de=0;de<T.mipmaps.length;de++)L.__webglFramebuffer[de]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(_e)for(let de=0,Ee=oe.length;de<Ee;de++){let Ce=n.get(oe[de]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&j(P)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let de=0;de<oe.length;de++){let Ee=oe[de];L.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[de]);let Ce=s.convert(Ee.format,Ee.colorSpace),ue=s.convert(Ee.type),ye=w(Ee.internalFormat,Ce,ue,Ee.colorSpace,P.isXRRenderTarget===!0),Oe=ne(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,ye,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,L.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),W(L.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),ve(i.TEXTURE_CUBE_MAP,T);for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ee=0;Ee<T.mipmaps.length;Ee++)Te(L.__webglFramebuffer[de][Ee],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ee);else Te(L.__webglFramebuffer[de],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let de=0,Ee=oe.length;de<Ee;de++){let Ce=oe[de],ue=n.get(Ce),ye=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ye=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,ue.__webglTexture),ve(ye,Ce),Te(L.__webglFramebuffer,P,Ce,i.COLOR_ATTACHMENT0+de,ye,0),m(Ce)&&p(ye)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(de=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,Z.__webglTexture),ve(de,T),T.mipmaps&&T.mipmaps.length>0)for(let Ee=0;Ee<T.mipmaps.length;Ee++)Te(L.__webglFramebuffer[Ee],P,T,i.COLOR_ATTACHMENT0,de,Ee);else Te(L.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,de,0);m(T)&&p(de),t.unbindTexture()}P.depthBuffer&&ee(P)}function U(P){let T=P.textures;for(let L=0,Z=T.length;L<Z;L++){let oe=T[L];if(m(oe)){let Q=A(P),_e=n.get(oe).__webglTexture;t.bindTexture(Q,_e),p(Q),t.unbindTexture()}}}let O=[],V=[];function H(P){if(P.samples>0){if(j(P)===!1){let T=P.textures,L=P.width,Z=P.height,oe=i.COLOR_BUFFER_BIT,Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(P),de=T.length>1;if(de)for(let Ce=0;Ce<T.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let Ee=P.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Ce=0;Ce<T.length;Ce++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Ce]);let ue=n.get(T[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,L,Z,0,0,L,Z,oe,i.NEAREST),c===!0&&(O.length=0,V.length=0,O.push(i.COLOR_ATTACHMENT0+Ce),P.depthBuffer&&P.resolveDepthBuffer===!1&&(O.push(Q),V.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,O))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Ce=0;Ce<T.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Ce]);let ue=n.get(T[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ne(P){return Math.min(r.maxSamples,P.samples)}function j(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ce(P){let T=a.render.frame;f.get(P)!==T&&(f.set(P,T),P.update())}function we(P,T){let L=P.colorSpace,Z=P.format,oe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||L!==Gi&&L!==ci&&(et.getTransfer(L)===it?(Z!==yn||oe!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),T}function Re(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=F,this.setTexture2D=B,this.setTexture2DArray=N,this.setTexture3D=J,this.setTextureCube=z,this.rebindTextures=se,this.setupRenderTarget=E,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=j}function l_(i,e){function t(n,r=ci){let s,a=et.getTransfer(r);if(n===In)return i.UNSIGNED_BYTE;if(n===To)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ao)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ac)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bc)return i.BYTE;if(n===wc)return i.SHORT;if(n===Hr)return i.UNSIGNED_SHORT;if(n===wo)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Gr)return i.HALF_FLOAT;if(n===Ec)return i.ALPHA;if(n===Cc)return i.RGB;if(n===yn)return i.RGBA;if(n===Cr)return i.DEPTH_COMPONENT;if(n===qr)return i.DEPTH_STENCIL;if(n===Eo)return i.RED;if(n===Co)return i.RED_INTEGER;if(n===Rc)return i.RG;if(n===Ro)return i.RG_INTEGER;if(n===Po)return i.RGBA_INTEGER;if(n===$s||n===Zs||n===Js||n===Ks)if(a===it)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===$s)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Js)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===$s)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Js)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ks)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Io||n===Lo||n===Do||n===Uo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Io)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Do)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fo||n===Bo||n===No)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Fo||n===Bo)return a===it?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===No)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oo||n===ko||n===zo||n===Vo||n===Ho||n===Go||n===Wo||n===qo||n===Xo||n===Yo||n===$o||n===Zo||n===Jo||n===Ko)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Oo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ko)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ho)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Go)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$o)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ko)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qo||n===jo||n===el)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Qo)return a===it?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tl||n===nl||n===il||n===rl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===tl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===il)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f_=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Rs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new on({vertexShader:c_,fragmentShader:f_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new Gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qc=class extends ti{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,f=null,u=null,h=null,d=null,x=null,g=typeof XRWebGLBinding<"u",m=new Kc,p={},A=t.getContextAttributes(),w=null,y=null,I=[],b=[],S=new pe,C=null,_=new Vt;_.viewport=new vt;let v=new Vt;v.viewport=new vt;let M=[_,v],F=new fo,G=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let ae=I[re];return ae===void 0&&(ae=new Ur,I[re]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(re){let ae=I[re];return ae===void 0&&(ae=new Ur,I[re]=ae),ae.getGripSpace()},this.getHand=function(re){let ae=I[re];return ae===void 0&&(ae=new Ur,I[re]=ae),ae.getHandSpace()};function B(re){let ae=b.indexOf(re.inputSource);if(ae===-1)return;let Te=I[ae];Te!==void 0&&(Te.update(re.inputSource,re.frame,l||a),Te.dispatchEvent({type:re.type,data:re.inputSource}))}function N(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",J);for(let re=0;re<I.length;re++){let ae=b[re];ae!==null&&(b[re]=null,I[re].disconnect(ae))}G=null,$=null,m.reset();for(let re in p)delete p[re];e.setRenderTarget(w),d=null,h=null,u=null,r=null,y=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){s=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(re){l=re},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(re){if(r=re,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",N),r.addEventListener("inputsourceschange",J),A.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,W=null,q=null;A.depth&&(q=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=A.stencil?qr:Cr,W=A.stencil?Wr:Ci);let ee={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(ee),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Bn(h.textureWidth,h.textureHeight,{format:yn,type:In,depthTexture:new Cs(h.textureWidth,h.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let Te={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Te),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Bn(d.framebufferWidth,d.framebufferHeight,{format:yn,type:In,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Ve.setContext(r),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(re){for(let ae=0;ae<re.removed.length;ae++){let Te=re.removed[ae],W=b.indexOf(Te);W>=0&&(b[W]=null,I[W].disconnect(Te))}for(let ae=0;ae<re.added.length;ae++){let Te=re.added[ae],W=b.indexOf(Te);if(W===-1){for(let ee=0;ee<I.length;ee++)if(ee>=b.length){b.push(Te),W=ee;break}else if(b[ee]===null){b[ee]=Te,W=ee;break}if(W===-1)break}let q=I[W];q&&q.connect(Te)}}let z=new D,K=new D;function he(re,ae,Te){z.setFromMatrixPosition(ae.matrixWorld),K.setFromMatrixPosition(Te.matrixWorld);let W=z.distanceTo(K),q=ae.projectionMatrix.elements,ee=Te.projectionMatrix.elements,se=q[14]/(q[10]-1),E=q[14]/(q[10]+1),U=(q[9]+1)/q[5],O=(q[9]-1)/q[5],V=(q[8]-1)/q[0],H=(ee[8]+1)/ee[0],ne=se*V,j=se*H,ce=W/(-V+H),we=ce*-V;if(ae.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(we),re.translateZ(ce),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),q[10]===-1)re.projectionMatrix.copy(ae.projectionMatrix),re.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let Re=se+ce,P=E+ce,T=ne-we,L=j+(W-we),Z=U*E/P*Re,oe=O*E/P*Re;re.projectionMatrix.makePerspective(T,L,Z,oe,Re,P),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function le(re,ae){ae===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(ae.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(r===null)return;let ae=re.near,Te=re.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(Te=m.depthFar)),F.near=v.near=_.near=ae,F.far=v.far=_.far=Te,(G!==F.near||$!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),G=F.near,$=F.far),F.layers.mask=re.layers.mask|6,_.layers.mask=F.layers.mask&3,v.layers.mask=F.layers.mask&5;let W=re.parent,q=F.cameras;le(F,W);for(let ee=0;ee<q.length;ee++)le(q[ee],W);q.length===2?he(F,_,v):F.projectionMatrix.copy(_.projectionMatrix),ve(re,F,W)};function ve(re,ae,Te){Te===null?re.matrix.copy(ae.matrixWorld):(re.matrix.copy(Te.matrixWorld),re.matrix.invert(),re.matrix.multiply(ae.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(ae.projectionMatrix),re.projectionMatrixInverse.copy(ae.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Rr*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(re){c=re,h!==null&&(h.fixedFoveation=re),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=re)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(re){return p[re]};let ke=null;function Xe(re,ae){if(f=ae.getViewerPose(l||a),x=ae,f!==null){let Te=f.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let W=!1;Te.length!==F.cameras.length&&(F.cameras.length=0,W=!0);for(let E=0;E<Te.length;E++){let U=Te[E],O=null;if(d!==null)O=d.getViewport(U);else{let H=u.getViewSubImage(h,U);O=H.viewport,E===0&&(e.setRenderTargetTextures(y,H.colorTexture,H.depthStencilTexture),e.setRenderTarget(y))}let V=M[E];V===void 0&&(V=new Vt,V.layers.enable(E),V.viewport=new vt,M[E]=V),V.matrix.fromArray(U.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(U.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(O.x,O.y,O.width,O.height),E===0&&(F.matrix.copy(V.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),W===!0&&F.cameras.push(V)}let q=r.enabledFeatures;if(q&&q.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let E=u.getDepthInformation(Te[0]);E&&E.isValid&&E.texture&&m.init(E,r.renderState)}if(q&&q.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let E=0;E<Te.length;E++){let U=Te[E].camera;if(U){let O=p[U];O||(O=new Rs,p[U]=O);let V=u.getCameraImage(U);O.sourceTexture=V}}}}for(let Te=0;Te<I.length;Te++){let W=b[Te],q=I[Te];W!==null&&q!==void 0&&q.update(W,ae,l||a)}ke&&ke(re,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),x=null}let Ve=new Mh;Ve.setAnimationLoop(Xe),this.setAnimationLoop=function(re){ke=re},this.dispose=function(){}}},nr=new vn,u_=new ot;function d_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Uc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,A,w,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),f(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),x(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,A,w):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let A=e.get(p),w=A.envMap,y=A.envMapRotation;w&&(m.envMap.value=w,nr.copy(y),nr.x*=-1,nr.y*=-1,nr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),m.envMapRotation.value.setFromMatrix4(u_.makeRotationFromEuler(nr)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,A,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,A){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let A=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function h_(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,w){let y=w.program;n.uniformBlockBinding(A,y)}function l(A,w){let y=r[A.id];y===void 0&&(x(A),y=f(A),r[A.id]=y,A.addEventListener("dispose",m));let I=w.program;n.updateUBOMapping(A,I);let b=e.render.frame;s[A.id]!==b&&(h(A),s[A.id]=b)}function f(A){let w=u();A.__bindingPointIndex=w;let y=i.createBuffer(),I=A.__size,b=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,I,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,y),y}function u(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(A){let w=r[A.id],y=A.uniforms,I=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,S=y.length;b<S;b++){let C=Array.isArray(y[b])?y[b]:[y[b]];for(let _=0,v=C.length;_<v;_++){let M=C[_];if(d(M,b,_,I)===!0){let F=M.__offset,G=Array.isArray(M.value)?M.value:[M.value],$=0;for(let B=0;B<G.length;B++){let N=G[B],J=g(N);typeof N=="number"||typeof N=="boolean"?(M.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,F+$,M.__data)):N.isMatrix3?(M.__data[0]=N.elements[0],M.__data[1]=N.elements[1],M.__data[2]=N.elements[2],M.__data[3]=0,M.__data[4]=N.elements[3],M.__data[5]=N.elements[4],M.__data[6]=N.elements[5],M.__data[7]=0,M.__data[8]=N.elements[6],M.__data[9]=N.elements[7],M.__data[10]=N.elements[8],M.__data[11]=0):(N.toArray(M.__data,$),$+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,M.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(A,w,y,I){let b=A.value,S=w+"_"+y;if(I[S]===void 0)return typeof b=="number"||typeof b=="boolean"?I[S]=b:I[S]=b.clone(),!0;{let C=I[S];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return I[S]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function x(A){let w=A.uniforms,y=0,I=16;for(let S=0,C=w.length;S<C;S++){let _=Array.isArray(w[S])?w[S]:[w[S]];for(let v=0,M=_.length;v<M;v++){let F=_[v],G=Array.isArray(F.value)?F.value:[F.value];for(let $=0,B=G.length;$<B;$++){let N=G[$],J=g(N),z=y%I,K=z%J.boundary,he=z+K;y+=K,he!==0&&I-he<J.storage&&(y+=I-he),F.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=J.storage}}}let b=y%I;return b>0&&(y+=I-b),A.__size=y,A.__cache={},this}function g(A){let w={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(w.boundary=4,w.storage=4):A.isVector2?(w.boundary=8,w.storage=8):A.isVector3||A.isColor?(w.boundary=16,w.storage=12):A.isVector4?(w.boundary=16,w.storage=16):A.isMatrix3?(w.boundary=48,w.storage=48):A.isMatrix4?(w.boundary=64,w.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),w}function m(A){let w=A.target;w.removeEventListener("dispose",m);let y=a.indexOf(w.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function p(){for(let A in r)i.deleteBuffer(r[A]);a=[],r={},s={}}return{bind:c,update:l,dispose:p}}var fl=class{constructor(e={}){let{canvas:t=Gd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let x=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,A=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,I=!1;this._outputColorSpace=Tt;let b=0,S=0,C=null,_=-1,v=null,M=new vt,F=new vt,G=null,$=new ze(0),B=0,N=t.width,J=t.height,z=1,K=null,he=null,le=new vt(0,0,N,J),ve=new vt(0,0,N,J),ke=!1,Xe=new Nr,Ve=!1,re=!1,ae=new ot,Te=new D,W=new vt,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function se(){return C===null?z:1}let E=n;function U(R,X){return t.getContext(R,X)}try{let R={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",xe,!1),E===null){let X="webgl2";if(E=U(X,R),E===null)throw U(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let O,V,H,ne,j,ce,we,Re,P,T,L,Z,oe,Q,_e,de,Ee,Ce,ue,ye,Oe,Ne,Se,De;function k(){O=new Ig(E),O.init(),Ne=new l_(E,O),V=new wg(E,O,e,Ne),H=new a_(E,O),V.reversedDepthBuffer&&h&&H.buffers.depth.setReversed(!0),ne=new Ug(E),j=new Y1,ce=new o_(E,O,H,j,V,Ne,ne),we=new Ag(y),Re=new Pg(y),P=new zm(E),Se=new Sg(E,P),T=new Lg(E,P,ne,Se),L=new Bg(E,T,P,ne),ue=new Fg(E,V,ce),de=new Tg(j),Z=new X1(y,we,Re,O,V,Se,de),oe=new d_(y,j),Q=new Z1,_e=new t_(O),Ce=new Mg(y,we,Re,H,L,d,c),Ee=new r_(y,L,V),De=new h_(E,ne,V,H),ye=new bg(E,O,ne),Oe=new Dg(E,O,ne),ne.programs=Z.programs,y.capabilities=V,y.extensions=O,y.properties=j,y.renderLists=Q,y.shadowMap=Ee,y.state=H,y.info=ne}k();let me=new Qc(y,E);this.xr=me,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let R=O.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=O.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(N,J,!1))},this.getSize=function(R){return R.set(N,J)},this.setSize=function(R,X,te=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,J=X,t.width=Math.floor(R*z),t.height=Math.floor(X*z),te===!0&&(t.style.width=R+"px",t.style.height=X+"px"),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(N*z,J*z).floor()},this.setDrawingBufferSize=function(R,X,te){N=R,J=X,z=te,t.width=Math.floor(R*te),t.height=Math.floor(X*te),this.setViewport(0,0,R,X)},this.getCurrentViewport=function(R){return R.copy(M)},this.getViewport=function(R){return R.copy(le)},this.setViewport=function(R,X,te,ie){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,X,te,ie),H.viewport(M.copy(le).multiplyScalar(z).round())},this.getScissor=function(R){return R.copy(ve)},this.setScissor=function(R,X,te,ie){R.isVector4?ve.set(R.x,R.y,R.z,R.w):ve.set(R,X,te,ie),H.scissor(F.copy(ve).multiplyScalar(z).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(R){H.setScissorTest(ke=R)},this.setOpaqueSort=function(R){K=R},this.setTransparentSort=function(R){he=R},this.getClearColor=function(R){return R.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(R=!0,X=!0,te=!0){let ie=0;if(R){let Y=!1;if(C!==null){let ge=C.texture.format;Y=ge===Po||ge===Ro||ge===Co}if(Y){let ge=C.texture.type,Ae=ge===In||ge===Ci||ge===Hr||ge===Wr||ge===To||ge===Ao,Ue=Ce.getClearColor(),Ie=Ce.getClearAlpha(),We=Ue.r,qe=Ue.g,He=Ue.b;Ae?(x[0]=We,x[1]=qe,x[2]=He,x[3]=Ie,E.clearBufferuiv(E.COLOR,0,x)):(g[0]=We,g[1]=qe,g[2]=He,g[3]=Ie,E.clearBufferiv(E.COLOR,0,g))}else ie|=E.COLOR_BUFFER_BIT}X&&(ie|=E.DEPTH_BUFFER_BIT),te&&(ie|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ce.dispose(),Q.dispose(),_e.dispose(),j.dispose(),we.dispose(),Re.dispose(),L.dispose(),Se.dispose(),De.dispose(),Z.dispose(),me.dispose(),me.removeEventListener("sessionstart",Un),me.removeEventListener("sessionend",Mu),Ui.stop()};function Me(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let R=ne.autoReset,X=Ee.enabled,te=Ee.autoUpdate,ie=Ee.needsUpdate,Y=Ee.type;k(),ne.autoReset=R,Ee.enabled=X,Ee.autoUpdate=te,Ee.needsUpdate=ie,Ee.type=Y}function xe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function fe(R){let X=R.target;X.removeEventListener("dispose",fe),Be(X)}function Be(R){Ye(R),j.remove(R)}function Ye(R){let X=j.get(R).programs;X!==void 0&&(X.forEach(function(te){Z.releaseProgram(te)}),R.isShaderMaterial&&Z.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,te,ie,Y,ge){X===null&&(X=q);let Ae=Y.isMesh&&Y.matrixWorld.determinant()<0,Ue=op(R,X,te,ie,Y);H.setMaterial(ie,Ae);let Ie=te.index,We=1;if(ie.wireframe===!0){if(Ie=T.getWireframeAttribute(te),Ie===void 0)return;We=2}let qe=te.drawRange,He=te.attributes.position,je=qe.start*We,rt=(qe.start+qe.count)*We;ge!==null&&(je=Math.max(je,ge.start*We),rt=Math.min(rt,(ge.start+ge.count)*We)),Ie!==null?(je=Math.max(je,0),rt=Math.min(rt,Ie.count)):He!=null&&(je=Math.max(je,0),rt=Math.min(rt,He.count));let yt=rt-je;if(yt<0||yt===1/0)return;Se.setup(Y,ie,Ue,te,Ie);let ht,at=ye;if(Ie!==null&&(ht=P.get(Ie),at=Oe,at.setIndex(ht)),Y.isMesh)ie.wireframe===!0?(H.setLineWidth(ie.wireframeLinewidth*se()),at.setMode(E.LINES)):at.setMode(E.TRIANGLES);else if(Y.isLine){let Ge=ie.linewidth;Ge===void 0&&(Ge=1),H.setLineWidth(Ge*se()),Y.isLineSegments?at.setMode(E.LINES):Y.isLineLoop?at.setMode(E.LINE_LOOP):at.setMode(E.LINE_STRIP)}else Y.isPoints?at.setMode(E.POINTS):Y.isSprite&&at.setMode(E.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),at.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(O.get("WEBGL_multi_draw"))at.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ge=Y._multiDrawStarts,xt=Y._multiDrawCounts,tt=Y._multiDrawCount,nn=Ie?P.get(Ie).bytesPerElement:1,ur=j.get(ie).currentProgram.getUniforms();for(let rn=0;rn<tt;rn++)ur.setValue(E,"_gl_DrawID",rn),at.render(Ge[rn]/nn,xt[rn])}else if(Y.isInstancedMesh)at.renderInstances(je,yt,Y.count);else if(te.isInstancedBufferGeometry){let Ge=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,xt=Math.min(te.instanceCount,Ge);at.renderInstances(je,yt,xt)}else at.render(je,yt)};function ut(R,X,te){R.transparent===!0&&R.side===Ut&&R.forceSinglePass===!1?(R.side=Kt,R.needsUpdate=!0,da(R,X,te),R.side=ei,R.needsUpdate=!0,da(R,X,te),R.side=Ut):da(R,X,te)}this.compile=function(R,X,te=null){te===null&&(te=R),p=_e.get(te),p.init(X),w.push(p),te.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),R!==te&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let ie=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let ge=Y.material;if(ge)if(Array.isArray(ge))for(let Ae=0;Ae<ge.length;Ae++){let Ue=ge[Ae];ut(Ue,te,Y),ie.add(Ue)}else ut(ge,te,Y),ie.add(ge)}),p=w.pop(),ie},this.compileAsync=function(R,X,te=null){let ie=this.compile(R,X,te);return new Promise(Y=>{function ge(){if(ie.forEach(function(Ae){j.get(Ae).currentProgram.isReady()&&ie.delete(Ae)}),ie.size===0){Y(R);return}setTimeout(ge,10)}O.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let nt=null;function Yn(R){nt&&nt(R)}function Un(){Ui.stop()}function Mu(){Ui.start()}let Ui=new Mh;Ui.setAnimationLoop(Yn),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(R){nt=R,me.setAnimationLoop(R),R===null?Ui.stop():Ui.start()},me.addEventListener("sessionstart",Un),me.addEventListener("sessionend",Mu),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(X),X=me.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,X,C),p=_e.get(R,w.length),p.init(X),w.push(p),ae.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Xe.setFromProjectionMatrix(ae,Cn,X.reversedDepth),re=this.localClippingEnabled,Ve=de.init(this.clippingPlanes,re),m=Q.get(R,A.length),m.init(),A.push(m),me.enabled===!0&&me.isPresenting===!0){let ge=y.xr.getDepthSensingMesh();ge!==null&&Ll(ge,X,-1/0,y.sortObjects)}Ll(R,X,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(K,he),ee=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,ee&&Ce.addToRenderList(m,R),this.info.render.frame++,Ve===!0&&de.beginShadows();let te=p.state.shadowsArray;Ee.render(te,R,X),Ve===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=m.opaque,Y=m.transmissive;if(p.setupLights(),X.isArrayCamera){let ge=X.cameras;if(Y.length>0)for(let Ae=0,Ue=ge.length;Ae<Ue;Ae++){let Ie=ge[Ae];bu(ie,Y,R,Ie)}ee&&Ce.render(R);for(let Ae=0,Ue=ge.length;Ae<Ue;Ae++){let Ie=ge[Ae];Su(m,R,Ie,Ie.viewport)}}else Y.length>0&&bu(ie,Y,R,X),ee&&Ce.render(R),Su(m,R,X);C!==null&&S===0&&(ce.updateMultisampleRenderTarget(C),ce.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(y,R,X),Se.resetDefaultState(),_=-1,v=null,w.pop(),w.length>0?(p=w[w.length-1],Ve===!0&&de.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function Ll(R,X,te,ie){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)te=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Xe.intersectsSprite(R)){ie&&W.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ae);let Ae=L.update(R),Ue=R.material;Ue.visible&&m.push(R,Ae,Ue,te,W.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Xe.intersectsObject(R))){let Ae=L.update(R),Ue=R.material;if(ie&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),W.copy(R.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),W.copy(Ae.boundingSphere.center)),W.applyMatrix4(R.matrixWorld).applyMatrix4(ae)),Array.isArray(Ue)){let Ie=Ae.groups;for(let We=0,qe=Ie.length;We<qe;We++){let He=Ie[We],je=Ue[He.materialIndex];je&&je.visible&&m.push(R,Ae,je,te,W.z,He)}}else Ue.visible&&m.push(R,Ae,Ue,te,W.z,null)}}let ge=R.children;for(let Ae=0,Ue=ge.length;Ae<Ue;Ae++)Ll(ge[Ae],X,te,ie)}function Su(R,X,te,ie){let Y=R.opaque,ge=R.transmissive,Ae=R.transparent;p.setupLightsView(te),Ve===!0&&de.setGlobalState(y.clippingPlanes,te),ie&&H.viewport(M.copy(ie)),Y.length>0&&ua(Y,X,te),ge.length>0&&ua(ge,X,te),Ae.length>0&&ua(Ae,X,te),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function bu(R,X,te,ie){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ie.id]===void 0&&(p.state.transmissionRenderTarget[ie.id]=new Bn(1,1,{generateMipmaps:!0,type:O.has("EXT_color_buffer_half_float")||O.has("EXT_color_buffer_float")?Gr:In,minFilter:Ei,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let ge=p.state.transmissionRenderTarget[ie.id],Ae=ie.viewport||M;ge.setSize(Ae.z*y.transmissionResolutionScale,Ae.w*y.transmissionResolutionScale);let Ue=y.getRenderTarget(),Ie=y.getActiveCubeFace(),We=y.getActiveMipmapLevel();y.setRenderTarget(ge),y.getClearColor($),B=y.getClearAlpha(),B<1&&y.setClearColor(16777215,.5),y.clear(),ee&&Ce.render(te);let qe=y.toneMapping;y.toneMapping=li;let He=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),p.setupLightsView(ie),Ve===!0&&de.setGlobalState(y.clippingPlanes,ie),ua(R,te,ie),ce.updateMultisampleRenderTarget(ge),ce.updateRenderTargetMipmap(ge),O.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let rt=0,yt=X.length;rt<yt;rt++){let ht=X[rt],at=ht.object,Ge=ht.geometry,xt=ht.material,tt=ht.group;if(xt.side===Ut&&at.layers.test(ie.layers)){let nn=xt.side;xt.side=Kt,xt.needsUpdate=!0,wu(at,te,ie,Ge,xt,tt),xt.side=nn,xt.needsUpdate=!0,je=!0}}je===!0&&(ce.updateMultisampleRenderTarget(ge),ce.updateRenderTargetMipmap(ge))}y.setRenderTarget(Ue,Ie,We),y.setClearColor($,B),He!==void 0&&(ie.viewport=He),y.toneMapping=qe}function ua(R,X,te){let ie=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,ge=R.length;Y<ge;Y++){let Ae=R[Y],Ue=Ae.object,Ie=Ae.geometry,We=Ae.group,qe=Ae.material;qe.allowOverride===!0&&ie!==null&&(qe=ie),Ue.layers.test(te.layers)&&wu(Ue,X,te,Ie,qe,We)}}function wu(R,X,te,ie,Y,ge){R.onBeforeRender(y,X,te,ie,Y,ge),R.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(y,X,te,ie,R,ge),Y.transparent===!0&&Y.side===Ut&&Y.forceSinglePass===!1?(Y.side=Kt,Y.needsUpdate=!0,y.renderBufferDirect(te,X,ie,Y,R,ge),Y.side=ei,Y.needsUpdate=!0,y.renderBufferDirect(te,X,ie,Y,R,ge),Y.side=Ut):y.renderBufferDirect(te,X,ie,Y,R,ge),R.onAfterRender(y,X,te,ie,Y,ge)}function da(R,X,te){X.isScene!==!0&&(X=q);let ie=j.get(R),Y=p.state.lights,ge=p.state.shadowsArray,Ae=Y.state.version,Ue=Z.getParameters(R,Y.state,ge,X,te),Ie=Z.getProgramCacheKey(Ue),We=ie.programs;ie.environment=R.isMeshStandardMaterial?X.environment:null,ie.fog=X.fog,ie.envMap=(R.isMeshStandardMaterial?Re:we).get(R.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,We===void 0&&(R.addEventListener("dispose",fe),We=new Map,ie.programs=We);let qe=We.get(Ie);if(qe!==void 0){if(ie.currentProgram===qe&&ie.lightsStateVersion===Ae)return Au(R,Ue),qe}else Ue.uniforms=Z.getUniforms(R),R.onBeforeCompile(Ue,y),qe=Z.acquireProgram(Ue,Ie),We.set(Ie,qe),ie.uniforms=Ue.uniforms;let He=ie.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(He.clippingPlanes=de.uniform),Au(R,Ue),ie.needsLights=cp(R),ie.lightsStateVersion=Ae,ie.needsLights&&(He.ambientLightColor.value=Y.state.ambient,He.lightProbe.value=Y.state.probe,He.directionalLights.value=Y.state.directional,He.directionalLightShadows.value=Y.state.directionalShadow,He.spotLights.value=Y.state.spot,He.spotLightShadows.value=Y.state.spotShadow,He.rectAreaLights.value=Y.state.rectArea,He.ltc_1.value=Y.state.rectAreaLTC1,He.ltc_2.value=Y.state.rectAreaLTC2,He.pointLights.value=Y.state.point,He.pointLightShadows.value=Y.state.pointShadow,He.hemisphereLights.value=Y.state.hemi,He.directionalShadowMap.value=Y.state.directionalShadowMap,He.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,He.spotShadowMap.value=Y.state.spotShadowMap,He.spotLightMatrix.value=Y.state.spotLightMatrix,He.spotLightMap.value=Y.state.spotLightMap,He.pointShadowMap.value=Y.state.pointShadowMap,He.pointShadowMatrix.value=Y.state.pointShadowMatrix),ie.currentProgram=qe,ie.uniformsList=null,qe}function Tu(R){if(R.uniformsList===null){let X=R.currentProgram.getUniforms();R.uniformsList=$r.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function Au(R,X){let te=j.get(R);te.outputColorSpace=X.outputColorSpace,te.batching=X.batching,te.batchingColor=X.batchingColor,te.instancing=X.instancing,te.instancingColor=X.instancingColor,te.instancingMorph=X.instancingMorph,te.skinning=X.skinning,te.morphTargets=X.morphTargets,te.morphNormals=X.morphNormals,te.morphColors=X.morphColors,te.morphTargetsCount=X.morphTargetsCount,te.numClippingPlanes=X.numClippingPlanes,te.numIntersection=X.numClipIntersection,te.vertexAlphas=X.vertexAlphas,te.vertexTangents=X.vertexTangents,te.toneMapping=X.toneMapping}function op(R,X,te,ie,Y){X.isScene!==!0&&(X=q),ce.resetTextureUnits();let ge=X.fog,Ae=ie.isMeshStandardMaterial?X.environment:null,Ue=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Gi,Ie=(ie.isMeshStandardMaterial?Re:we).get(ie.envMap||Ae),We=ie.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,qe=!!te.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),He=!!te.morphAttributes.position,je=!!te.morphAttributes.normal,rt=!!te.morphAttributes.color,yt=li;ie.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(yt=y.toneMapping);let ht=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,at=ht!==void 0?ht.length:0,Ge=j.get(ie),xt=p.state.lights;if(Ve===!0&&(re===!0||R!==v)){let $t=R===v&&ie.id===_;de.setState(ie,R,$t)}let tt=!1;ie.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==xt.state.version||Ge.outputColorSpace!==Ue||Y.isBatchedMesh&&Ge.batching===!1||!Y.isBatchedMesh&&Ge.batching===!0||Y.isBatchedMesh&&Ge.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ge.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ge.instancing===!1||!Y.isInstancedMesh&&Ge.instancing===!0||Y.isSkinnedMesh&&Ge.skinning===!1||!Y.isSkinnedMesh&&Ge.skinning===!0||Y.isInstancedMesh&&Ge.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ge.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ge.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ge.instancingMorph===!1&&Y.morphTexture!==null||Ge.envMap!==Ie||ie.fog===!0&&Ge.fog!==ge||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==de.numPlanes||Ge.numIntersection!==de.numIntersection)||Ge.vertexAlphas!==We||Ge.vertexTangents!==qe||Ge.morphTargets!==He||Ge.morphNormals!==je||Ge.morphColors!==rt||Ge.toneMapping!==yt||Ge.morphTargetsCount!==at)&&(tt=!0):(tt=!0,Ge.__version=ie.version);let nn=Ge.currentProgram;tt===!0&&(nn=da(ie,X,Y));let ur=!1,rn=!1,rs=!1,gt=nn.getUniforms(),mn=Ge.uniforms;if(H.useProgram(nn.program)&&(ur=!0,rn=!0,rs=!0),ie.id!==_&&(_=ie.id,rn=!0),ur||v!==R){H.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),gt.setValue(E,"projectionMatrix",R.projectionMatrix),gt.setValue(E,"viewMatrix",R.matrixWorldInverse);let jt=gt.map.cameraPosition;jt!==void 0&&jt.setValue(E,Te.setFromMatrixPosition(R.matrixWorld)),V.logarithmicDepthBuffer&&gt.setValue(E,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&gt.setValue(E,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,rn=!0,rs=!0)}if(Y.isSkinnedMesh){gt.setOptional(E,Y,"bindMatrix"),gt.setOptional(E,Y,"bindMatrixInverse");let $t=Y.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),gt.setValue(E,"boneTexture",$t.boneTexture,ce))}Y.isBatchedMesh&&(gt.setOptional(E,Y,"batchingTexture"),gt.setValue(E,"batchingTexture",Y._matricesTexture,ce),gt.setOptional(E,Y,"batchingIdTexture"),gt.setValue(E,"batchingIdTexture",Y._indirectTexture,ce),gt.setOptional(E,Y,"batchingColorTexture"),Y._colorsTexture!==null&&gt.setValue(E,"batchingColorTexture",Y._colorsTexture,ce));let xn=te.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&ue.update(Y,te,nn),(rn||Ge.receiveShadow!==Y.receiveShadow)&&(Ge.receiveShadow=Y.receiveShadow,gt.setValue(E,"receiveShadow",Y.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(mn.envMap.value=Ie,mn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&X.environment!==null&&(mn.envMapIntensity.value=X.environmentIntensity),rn&&(gt.setValue(E,"toneMappingExposure",y.toneMappingExposure),Ge.needsLights&&lp(mn,rs),ge&&ie.fog===!0&&oe.refreshFogUniforms(mn,ge),oe.refreshMaterialUniforms(mn,ie,z,J,p.state.transmissionRenderTarget[R.id]),$r.upload(E,Tu(Ge),mn,ce)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&($r.upload(E,Tu(Ge),mn,ce),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&gt.setValue(E,"center",Y.center),gt.setValue(E,"modelViewMatrix",Y.modelViewMatrix),gt.setValue(E,"normalMatrix",Y.normalMatrix),gt.setValue(E,"modelMatrix",Y.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let $t=ie.uniformsGroups;for(let jt=0,Dl=$t.length;jt<Dl;jt++){let Fi=$t[jt];De.update(Fi,nn),De.bind(Fi,nn)}}return nn}function lp(R,X){R.ambientLightColor.needsUpdate=X,R.lightProbe.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function cp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,X,te){let ie=j.get(R);ie.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),j.get(R.texture).__webglTexture=X,j.get(R.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:te,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,X){let te=j.get(R);te.__webglFramebuffer=X,te.__useDefaultFramebuffer=X===void 0};let fp=E.createFramebuffer();this.setRenderTarget=function(R,X=0,te=0){C=R,b=X,S=te;let ie=!0,Y=null,ge=!1,Ae=!1;if(R){let Ie=j.get(R);if(Ie.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(E.FRAMEBUFFER,null),ie=!1;else if(Ie.__webglFramebuffer===void 0)ce.setupRenderTarget(R);else if(Ie.__hasExternalTextures)ce.rebindTextures(R,j.get(R.texture).__webglTexture,j.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let He=R.depthTexture;if(Ie.__boundDepthTexture!==He){if(He!==null&&j.has(He)&&(R.width!==He.image.width||R.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(R)}}let We=R.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ae=!0);let qe=j.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qe[X])?Y=qe[X][te]:Y=qe[X],ge=!0):R.samples>0&&ce.useMultisampledRTT(R)===!1?Y=j.get(R).__webglMultisampledFramebuffer:Array.isArray(qe)?Y=qe[te]:Y=qe,M.copy(R.viewport),F.copy(R.scissor),G=R.scissorTest}else M.copy(le).multiplyScalar(z).floor(),F.copy(ve).multiplyScalar(z).floor(),G=ke;if(te!==0&&(Y=fp),H.bindFramebuffer(E.FRAMEBUFFER,Y)&&ie&&H.drawBuffers(R,Y),H.viewport(M),H.scissor(F),H.setScissorTest(G),ge){let Ie=j.get(R.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ie.__webglTexture,te)}else if(Ae){let Ie=X;for(let We=0;We<R.textures.length;We++){let qe=j.get(R.textures[We]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+We,qe.__webglTexture,te,Ie)}}else if(R!==null&&te!==0){let Ie=j.get(R.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ie.__webglTexture,te)}_=-1},this.readRenderTargetPixels=function(R,X,te,ie,Y,ge,Ae,Ue=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=j.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ie=Ie[Ae]),Ie){H.bindFramebuffer(E.FRAMEBUFFER,Ie);try{let We=R.textures[Ue],qe=We.format,He=We.type;if(!V.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!V.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-ie&&te>=0&&te<=R.height-Y&&(R.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Ue),E.readPixels(X,te,ie,Y,Ne.convert(qe),Ne.convert(He),ge))}finally{let We=C!==null?j.get(C).__webglFramebuffer:null;H.bindFramebuffer(E.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(R,X,te,ie,Y,ge,Ae,Ue=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=j.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ie=Ie[Ae]),Ie)if(X>=0&&X<=R.width-ie&&te>=0&&te<=R.height-Y){H.bindFramebuffer(E.FRAMEBUFFER,Ie);let We=R.textures[Ue],qe=We.format,He=We.type;if(!V.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!V.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,je),E.bufferData(E.PIXEL_PACK_BUFFER,ge.byteLength,E.STREAM_READ),R.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Ue),E.readPixels(X,te,ie,Y,Ne.convert(qe),Ne.convert(He),0);let rt=C!==null?j.get(C).__webglFramebuffer:null;H.bindFramebuffer(E.FRAMEBUFFER,rt);let yt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Wd(E,yt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,je),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,ge),E.deleteBuffer(je),E.deleteSync(yt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,X=null,te=0){let ie=Math.pow(2,-te),Y=Math.floor(R.image.width*ie),ge=Math.floor(R.image.height*ie),Ae=X!==null?X.x:0,Ue=X!==null?X.y:0;ce.setTexture2D(R,0),E.copyTexSubImage2D(E.TEXTURE_2D,te,0,0,Ae,Ue,Y,ge),H.unbindTexture()};let up=E.createFramebuffer(),dp=E.createFramebuffer();this.copyTextureToTexture=function(R,X,te=null,ie=null,Y=0,ge=null){ge===null&&(Y!==0?(Pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=Y,Y=0):ge=0);let Ae,Ue,Ie,We,qe,He,je,rt,yt,ht=R.isCompressedTexture?R.mipmaps[ge]:R.image;if(te!==null)Ae=te.max.x-te.min.x,Ue=te.max.y-te.min.y,Ie=te.isBox3?te.max.z-te.min.z:1,We=te.min.x,qe=te.min.y,He=te.isBox3?te.min.z:0;else{let xn=Math.pow(2,-Y);Ae=Math.floor(ht.width*xn),Ue=Math.floor(ht.height*xn),R.isDataArrayTexture?Ie=ht.depth:R.isData3DTexture?Ie=Math.floor(ht.depth*xn):Ie=1,We=0,qe=0,He=0}ie!==null?(je=ie.x,rt=ie.y,yt=ie.z):(je=0,rt=0,yt=0);let at=Ne.convert(X.format),Ge=Ne.convert(X.type),xt;X.isData3DTexture?(ce.setTexture3D(X,0),xt=E.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(ce.setTexture2DArray(X,0),xt=E.TEXTURE_2D_ARRAY):(ce.setTexture2D(X,0),xt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,X.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,X.unpackAlignment);let tt=E.getParameter(E.UNPACK_ROW_LENGTH),nn=E.getParameter(E.UNPACK_IMAGE_HEIGHT),ur=E.getParameter(E.UNPACK_SKIP_PIXELS),rn=E.getParameter(E.UNPACK_SKIP_ROWS),rs=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,ht.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,ht.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,We),E.pixelStorei(E.UNPACK_SKIP_ROWS,qe),E.pixelStorei(E.UNPACK_SKIP_IMAGES,He);let gt=R.isDataArrayTexture||R.isData3DTexture,mn=X.isDataArrayTexture||X.isData3DTexture;if(R.isDepthTexture){let xn=j.get(R),$t=j.get(X),jt=j.get(xn.__renderTarget),Dl=j.get($t.__renderTarget);H.bindFramebuffer(E.READ_FRAMEBUFFER,jt.__webglFramebuffer),H.bindFramebuffer(E.DRAW_FRAMEBUFFER,Dl.__webglFramebuffer);for(let Fi=0;Fi<Ie;Fi++)gt&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,j.get(R).__webglTexture,Y,He+Fi),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,j.get(X).__webglTexture,ge,yt+Fi)),E.blitFramebuffer(We,qe,Ae,Ue,je,rt,Ae,Ue,E.DEPTH_BUFFER_BIT,E.NEAREST);H.bindFramebuffer(E.READ_FRAMEBUFFER,null),H.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||j.has(R)){let xn=j.get(R),$t=j.get(X);H.bindFramebuffer(E.READ_FRAMEBUFFER,up),H.bindFramebuffer(E.DRAW_FRAMEBUFFER,dp);for(let jt=0;jt<Ie;jt++)gt?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,xn.__webglTexture,Y,He+jt):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,xn.__webglTexture,Y),mn?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,$t.__webglTexture,ge,yt+jt):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,$t.__webglTexture,ge),Y!==0?E.blitFramebuffer(We,qe,Ae,Ue,je,rt,Ae,Ue,E.COLOR_BUFFER_BIT,E.NEAREST):mn?E.copyTexSubImage3D(xt,ge,je,rt,yt+jt,We,qe,Ae,Ue):E.copyTexSubImage2D(xt,ge,je,rt,We,qe,Ae,Ue);H.bindFramebuffer(E.READ_FRAMEBUFFER,null),H.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else mn?R.isDataTexture||R.isData3DTexture?E.texSubImage3D(xt,ge,je,rt,yt,Ae,Ue,Ie,at,Ge,ht.data):X.isCompressedArrayTexture?E.compressedTexSubImage3D(xt,ge,je,rt,yt,Ae,Ue,Ie,at,ht.data):E.texSubImage3D(xt,ge,je,rt,yt,Ae,Ue,Ie,at,Ge,ht):R.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,ge,je,rt,Ae,Ue,at,Ge,ht.data):R.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,ge,je,rt,ht.width,ht.height,at,ht.data):E.texSubImage2D(E.TEXTURE_2D,ge,je,rt,Ae,Ue,at,Ge,ht);E.pixelStorei(E.UNPACK_ROW_LENGTH,tt),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,nn),E.pixelStorei(E.UNPACK_SKIP_PIXELS,ur),E.pixelStorei(E.UNPACK_SKIP_ROWS,rn),E.pixelStorei(E.UNPACK_SKIP_IMAGES,rs),ge===0&&X.generateMipmaps&&E.generateMipmap(xt),H.unbindTexture()},this.initRenderTarget=function(R){j.get(R).__webglFramebuffer===void 0&&ce.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ce.setTextureCube(R,0):R.isData3DTexture?ce.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ce.setTexture2DArray(R,0):ce.setTexture2D(R,0),H.unbindTexture()},this.resetState=function(){b=0,S=0,C=null,H.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};function dl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,c=new lt,l=0;for(let f=0;f<i.length;++f){let u=i[f],h=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,f),l+=d}}if(t){let f=0,u=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let x=0;x<d.count;++x)u.push(d.getX(x)+f);f+=i[h].attributes.position.count}c.setIndex(u)}for(let f in s){let u=Ah(s[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(let f in a){let u=a[f][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let h=0;h<u;++h){let d=[];for(let g=0;g<a[f].length;++g)d.push(a[f][g][h]);let x=Ah(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(x)}}return c}function Ah(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let f=i[l];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}let a=new e(s),o=new wt(a,t,n),c=0;for(let l=0;l<i.length;++l){let f=i[l];if(f.isInterleavedBufferAttribute){let u=c/t;for(let h=0,d=f.count;h<d;h++)for(let x=0;x<t;x++){let g=f.getComponent(h,x);o.setComponent(h+u,x,g)}}else a.set(f.array,c);c+=f.count*t}return r!==void 0&&(o.gpuType=r),o}var ct=7.6,Pt=i=>(i-710)/ct,It=i=>(i-515)/ct,qt=Math.PI*2,ef=122211;function fn(){return ef=Math.imul(ef,1664525)+1013904223>>>0,ef/4294967296}var Fe=(i,e)=>i+(e-i)*fn(),Qt=i=>i[Math.floor(fn()*i.length)],Hn=(i,e,t=0)=>new D(Pt(i),t,It(e));function Pi(i,e=i){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d")}function Jr(i){let e=new si(i.canvas);return e.colorSpace=Tt,e.anisotropy=4,e}function un(i,e=.83,t=0){return new St({color:i,roughness:e,metalness:t})}function dn(i,e,t,n=0,r=0,s=0){let a=new Mt(e,t);return a.position.set(n,r,s),i.add(a),a}var p_=new Ht;function Ft(i,e,t,n,r,s,a,o,c=0){let l=dn(i,p_,e,t,n,r);return l.scale.set(s,a,o),l.rotation.y=c,l}function tf(i,e,t,n,r=.04,s=7,a=1){let o=n.clone().sub(t),c=dn(i,new Dt(r*a,r,o.length(),s),e,...t.clone().lerp(n,.5).toArray());return c.quaternion.setFromUnitVectors(new D(0,1,0),o.normalize()),c}function hl(i,e,t,n=.055,r=32,s=5){let a=t.getPoint?t:new ai(t);return dn(i,new zs(a,r,n,s,a.closed),e)}function sr(i){return new ai(i.map(([e,t])=>Hn(e,t)))}function fi(i,e,t,n,r=!0){if(!n.length)return;let s=new Es(e,t,n.length),a=new Et;for(let o=0;o<n.length;o++){let[c,l,f,u,h,d,x=0,g,m=0,p=0]=n[o];a.position.set(c,l,f),a.scale.set(u,h,d),a.rotation.set(m,x,p,"YXZ"),a.updateMatrix(),s.setMatrixAt(o,a.matrix),g&&s.setColorAt(o,new ze(g))}return s.castShadow=r,s.receiveShadow=!0,s.userData.dynamic=!0,i.add(s),s}var ea="M513 479 Q230 520 54 724 Q-47 843 -4 909 C91 996 480 918 620 685",ta="M886 1058 L750 627",pl=["M843 424 Q1033 376 1185 524 Q1051 687 843 610 Q897 511 843 424Z","M830 628 Q904 658 995 654 Q1113 686 1158 806 L949 858 L977 994 L919 1010 L803 672Z","M1031 647 Q1133 613 1205 540 L1195 786 Q1145 701 1031 647Z","M864 403 Q1013 317 1221 311 L1210 505 Q1073 360 864 403Z","M269 122 Q451 132 541 268 Q572 367 518 452 Q339 420 269 122Z","M52 665 Q76 539 83 417 Q146 254 259 197 Q236 128 243 92 L96 55 Q3 389 -41 770Z","M58 939 Q116 962 213 957 Q267 1024 291 1083 L44 1063 L-9 1012 L-12 924Z","M825 329 Q981 250 1207 236 L1230 161 L1168 166 L1152 206 L890 213 L821 258Z","M510 167 Q596 250 581 341 L691 324 L749 208 L573 181Z","M215 331 Q234 294 269 268 Q316 390 445 456 L366 469 L313 449 L307 377Z","M573 813 Q634 762 715 714 L770 885 L607 929Z","M87 587 L142 596 L92 638Z"];function Eh(i,e){let t=e?1:2,n=Pi(2048*t),r=Pi(1024),s=334,a=460;n.scale(t,t),n.translate(s,a),r.scale(.5,.5),r.translate(s,a),r.fillStyle="black",r.fillRect(-s,-a,2048,2048);function o(S,C,_,v,M,F,G){S.save(),S.translate(C,_),S.scale(v,M);let $=S.createRadialGradient(0,0,0,0,0,1);$.addColorStop(0,F),$.addColorStop(1,G),S.fillStyle=$,S.fillRect(-1,-1,2,2),S.restore()}let c=(S,C,_=17,v=.47,M=_)=>o(n,S,C,_,M,"rgba(24,33,12,"+v+")","rgba(23,28,5,0)");function l(S,C,_=45,v="#ffbf5d",M=.8,F=_){r.save(),r.globalCompositeOperation="lighter",r.globalAlpha=M,o(r,S,C,_,F,v,"#000"),r.restore()}function f(S,C,_){let v=Pi(C*16,_*16);v.fillStyle=S[0],v.fillRect(0,0,C*16,_*16);for(let F=0;F<16;F++)for(let G=-1;G<16;G++)v.fillStyle=S[1+Math.floor(fn()*(S.length-1))],v.fillRect((G+F%2*.5)*C,F*_,C-.65,_-.7);let M=n.createPattern(v.canvas,"repeat");return M.setTransform(new DOMMatrix().scale(.48)),M}let u=f(["#b9ad99","#e7d8bd","#e7d9c1","#e1d3bb","#dfcfb4","#ede0ca"],11,6),h=f(["#b47a56","#d0926b","#d49978","#dca07c","#c68c6a"],8,4),d=f(["#beb198","#f4e3bf","#e8d8ba","#f7e9d1","#f5e8ce"],9,6),x=f(["#b5aea2","#d3cbbb","#d9cebf","#d3c9b8","#d0c4ae"],15,11),g=(S,C,_)=>{n.lineCap="round",n.lineJoin="round",_?(n.strokeStyle=C,n.lineWidth=_,n.stroke(S)):(n.fillStyle=C,n.fill(S))},m=(S,C,_,v,M)=>{let F=new Path2D;F.arc(S,C,_,0,qt),g(F,v,M)},p=(S,C,_)=>g(new Path2D(S),C,_);n.fillStyle="#809552",n.fillRect(-s,-a,2048,2048);for(let S of["M-300 1185 L350 1200 L1550 1150","M-250 -93 L1640 62","M15 -170 L-120 650 L-130 1440","M1356 -110 L1309 590 L1322 1190"])p(S,"#b3b0a1",161),p(S,"#666960",118),p(S,"#c7c2a8",3),n.setLineDash([12,10]),p(S,"#dad6bd",66),p(S,"#666960",63),n.setLineDash([]),p(S,"#87955e",14);let A="M-38 849 L36 453 Q59 214 139 40 L287 0 L1217 83 Q1288 101 1252 291 L1224 807 L1288 979 Q1310 1105 1057 1109 L349 1112 Q-88 1123 -38 849 Z";p(A,"#cfc7ab",41),p(A,x),p("M806 359 L878 298 L1165 245 L1240 268 L1228 193 L814 164Z",u),p("M234 118 L479 73 L574 124 L758 162 L812 362 L617 415 L527 452 L440 403Z",u),p("M107 386 L305 201 L616 445 L175 690 L51 504Z",d),p("M150 1037 Q304 1137 779 1080 L857 960 L719 627 L511 697Z",u),p("M381 1103 Q500 1067 676 990 L984 890 L1259 799","#baa182",42),p("M381 1103 Q500 1067 676 990 L984 890 L1259 799",d,37),p(ta,"#b9936e",106),p(ta,d,100),p(ta,h,86),p(ta,d,6),p("M780 418 Q936 274 1235 289","#c59b75",60),p("M780 418 Q936 274 1235 289",d,55),p("M504 735 Q726 441 107 479",u,100),p(ea,"#fff0d6",37),p(ea,"#9b5744",23),p(ea,"#db9471",18),n.setLineDash([7,6]),p(ea,"#ffe5bd",1.2),n.setLineDash([]),m(710,515,164,"#b29268"),m(710,515,161,d),m(710,515,148,h,6),m(710,515,136,"#c1ad8e",2),m(710,515,121,u);for(let S=0;S<48;S++){let C=qt*S/48;n.save(),n.translate(710,515),n.rotate(C),n.fillStyle="#c9ac85",n.fillRect(84,-.35,61,.7),S%2===0&&(n.translate(132,0),n.rotate(Math.PI/4),n.fillStyle="#967042",n.fillRect(-2.2,-2.2,4.4,4.4)),n.restore()}m(710,515,107,"#bca684",3),m(710,515,100,d);for(let S of pl){let C=new Path2D(S);g(C,"#f3e5cb",6),g(C,"#8e9255",3),g(C,"#6f9c45"),n.save(),n.clip(C);for(let _=0;_<90;_++)n.fillStyle=_%2?"#ffffff0d":"#3e5c240c",n.fillRect(-180,_*18,1652,18);for(let _=0;_<240;_++)o(n,Fe(-10,1270),Fe(0,1100),Fe(10,55),Fe(10,65),_%2?"#a4d75b65":"#1b753b75","#5f7c4400");g(C,"#4155202e",23),g(C,"#32471d3a",8),n.restore()}for(let[S,C,_,v,M]of[[890,1050,229,85,-.24],[238,410,111,113,.38],[1100,904,285,154,-.26],[645,84,219,94,.1],[1010,118,287,100,.1],[1170,390,64,80,0],[295,615,243,108,-.45],[115,523,56,95,.2]]){n.save(),n.translate(S,C),n.rotate(M);for(let F=0;F<14;F++){n.fillStyle="#211c1518";let G=F*1.35;n.fillRect(-_/2-G,-v/2-G,_+G*2,v+G*2)}n.restore(),l(S,C+30,_*.85,"#ffb559",.64,v)}function w(S,C,_){let v=Pi(S),M=v.createImageData(S,S);for(let G=0;G<M.data.length;G+=4)M.data[G]=M.data[G+1]=M.data[G+2]=fn()*255,M.data[G+3]=255;v.putImageData(M,0,0),n.save(),n.globalCompositeOperation="overlay",n.globalAlpha=C;let F=n.createPattern(v.canvas,"repeat");F.setTransform(new DOMMatrix().scale(_)),n.fillStyle=F,n.fillRect(-s,-a,2048,2048),n.restore()}w(512,.17,.55),w(256,.075,2.4),w(80,.053,16);let y=new St({map:Jr(n),roughness:1,emissive:"#fffbfe",emissiveMap:Jr(r),emissiveIntensity:0}),I=dn(i,new Gt(2048/ct,2048/ct),y,Pt(1024-s),-.022,It(1024-a));I.rotation.x=-Math.PI/2,I.receiveShadow=!0,I.userData.dynamic=!0;let b=dn(i,new Gt(2600,2600),new St({color:"#879264"}),0,-.08);return b.rotation.x=-Math.PI/2,b.userData.dynamic=!0,{g:n,ao:c,light:l,stamp:o,material:y,lights:r}}function Ch(i,e){let t=["#342b26","#24374b","#fdf6e3","#397f79","#cc583d","#dda33b","#70879a","#b1475b","#665779","#cda07b","#a96e4a","#dda67d","#e99375"].map(v=>new St({color:v,roughness:.91,emissive:v,emissiveIntensity:.065})),[n,r,s,a,o,c,l,f,u,h,d,x,g]=t,m=new wi(1,8,5),p=new wi(1,6,4),A=new Dt(.77,1,1,7),w=new Ht,y=new bi([[0,.844],[.198,.844],[.198,.923],[.164,1.08],[.207,1.33],[.2,1.4],[.092,1.465],[0,1.47]].map(v=>new pe(...v)),9),I=new bi([[0,.624],[.255,.624],[.196,.93],[.15,1.12],[.18,1.33],[.18,1.388],[.075,1.463],[0,1.47]].map(v=>new pe(...v)),9),b=new D(0,1,0);function S(v,M,F,G,$,B,N,J,z){let K=new Mt(M,F);return K.position.set(G,$,B),K.scale.set(N,J,z),v.add(K),K}function C(v,M,F,G,$){let B=new D(...F),N=new D(...G),J=B.clone().lerp(N,.5);S(v,A,M,J.x,J.y,J.z,$,B.distanceTo(N)+$*.72,$).quaternion.setFromUnitVectors(b,N.sub(B).normalize())}function _(v,M,F,G,$,B,N,J=0,z=""){let K=new At;K.position.set(Pt(v),-.018,It(M)),K.rotation.y=F,K.scale.setScalar(G),i.add(K),e.ao(v,M,5.6*G,.62),e.stamp(e.lights,v,M,5.4*G,5.4*G,"rgba(9,8,7,.79)","rgba(9,8,7,0)");let he=N==="scarf",le=he||N==="coat",ve=G<.8,ke=le||B===l?r:B===r?h:l,Xe=le?n:s,Ve=(v+M)%3===0?d:x,re=Math.abs($)*.03;S(K,le?I:y,B,0,0,-re*.9,1,1,le?.89:.76).rotation.x=re,le||S(K,p,ke,0,.839,0,.167,.089,.117);for(let W of[-1,1]){let q=$*W,ee=Math.max(-q,0),se=[W*.085,.895,0],E=[W*.098,.48+.045*ee,.135*q+(le?.036:.077)*Math.abs(q)],U=[W*.11,.103+.062*ee,q*.276];C(K,ke,se,E,le?.081:.088),C(K,ke,E,U,.075),S(K,p,Xe,U[0],.052+.033*ee,U[2]+.056,.064,.059,.143).rotation.x=.33*ee;let O=[W*(le?.167:.185),1.353,re],V=[W*.237,1.094,-.103*q+re],H=[W*.238,.838+.045*Math.abs(q),-.211*q+.087];z==="photo"?(V.splice(1,2,1.18,.211),H.splice(0,3,W*.06,1.431,.342)):W===1&&z==="point"?(V.splice(1,2,1.325,.25),H.splice(0,3,.286,1.418,.495)):W===-1&&z==="talk"&&H.splice(0,3,-.27,1.2,.236),S(K,p,B,...O,.08,.078,.079),C(K,B,O,V,.079),C(K,B,V,H,.061),S(K,p,Ve,...H,.045,.066,.047).rotation.x=z?.5:0}let ae=new At;ae.position.set(0,1.593,re),ae.rotation.y=J,ve&&ae.scale.setScalar(1.16),K.add(ae),C(ae,Ve,[0,-.171,0],[0,-.082,0],.068),S(ae,m,Ve,0,0,.024,.106,.14,.114),S(ae,p,Ve,0,-.022,.13,.019,.026,.022);for(let W of[-1,1])S(ae,p,n,.04*W,.002,.125,.009,.011,.008);let Te=he?B===s?u:s:n;if(S(ae,m,Te,0,.053,-.016,.118,.122,.13).rotation.x=.24,he?(S(ae,m,Te,0,-.087,-.052,.142,.196,.122),S(ae,p,Te,0,-.166,.044,.142,.095,.114).rotation.z=-.45):N==="coat"?S(ae,m,n,0,.068,-.136,.072,.077,.081):N==="cap"&&(S(ae,m,B,0,.102,.006,.128,.087,.132),S(ae,p,B,0,.061,.139,.114,.016,.098)),N==="pack"){S(K,m,c,0,1.174,-.161,.172,.244,.119),S(K,p,h,0,1.083,-.226,.14,.129,.09);for(let W of[-1,1])S(K,w,h,.137*W,1.291,.082,.041,.286,.043)}z==="photo"&&S(K,w,n,0,1.456,.345,.144,.077,.015)}_(648,600,2.48,.98,0,a,"scarf",.23),_(656,596,2.5,.67,.42,c,"cap",0,"point"),_(665,605,2.69,1.045,0,s,"shirt",0,"photo"),_(594,507,.18,.94,.64,f,"coat",-.42),_(585,509,.1,1,-.79,r,"shirt",.45,"talk"),_(777,437,-1.02,.99,-.72,c,"pack"),_(805,564,-2.05,1.02,0,o,"shirt"),_(802,573,-2.24,.93,0,s,"scarf"),_(871,999,3.43,1.01,-.7,r,"pack",.24),_(881,998,3.5,.94,.65,g,"coat",-.28),_(781,812,.31,.95,-.65,a,"shirt",.12),_(772,815,.26,.64,.81,o,"cap"),_(806,739,3.49,.99,.83,s,"pack"),_(1039,299,-1.31,.99,-.59,a,"cap",-.22),_(1036,309,-1.32,.94,.73,f,"scarf",.41),_(346,680,1.93,.97,.04,l,"shirt",0,"talk"),_(355,677,-1.35,1.04,-.12,c,"shirt"),_(270,487,-.87,.94,.7,u,"coat"),_(543,676,2.75,.93,.7,o,"scarf",-.32),_(535,672,2.65,.71,-.85,a,"cap"),_(527,670,2.68,1.02,.65,s,"shirt",-.25),_(733,188,1.68,.99,.68,a,"coat"),_(736,197,1.64,.97,-.8,g,"shirt",.25),_(954,646,1.48,.91,-.8,u,"coat"),_(968,644,1.45,.96,.65,s,"shirt",-.36),_(1211,724,-.08,.99,.58,f,"shirt"),_(1204,720,-.14,.95,-.53,r,"cap")}function m_(i=!1,e=!1){let t=[],n=[],r=[],s=new D,a=new ze,o=new D(0,1,0),c=i?9:e?7:13,l=new Pn(1,e||i?0:1).attributes.position;for(let u=0;u<c;u++){let h=u*2.4,d=u/c,x=i?.05:.62-.53*d*d,g=new D(x*Math.cos(h),i?d*1.72-.88:(d-.5)*1.05+Fe(-.16,.16),x*Math.sin(h)),m=(i?.69-d*.41:e?.64:.52)*Fe(.83,1.24),p=Fe(.8,1.24),A=(w,y,I)=>{let b=(.79+w.y*.31+w.x*.03)*p*I;t.push(w.x,w.y,w.z),r.push(y.x,y.y,y.z),n.push(b*(1+.07*w.y),b,b*.93)};for(let w=0;w<l.count;w++){s.fromBufferAttribute(l,w);let y=s.clone().multiplyScalar(m*(.88+.12*Math.sin(s.x*12+s.y*7+s.z*18))).add(g);A(y,s.clone().addScaledVector(g,.62).addScaledVector(o,.28).normalize(),.85)}for(let w=0;w<(i?32:e?28:78);w++){let y=Fe(0,qt),I=Fe(-1,1),b=Math.sqrt(1-I*I),S=new D(b*Math.cos(y),I,b*Math.sin(y)),C=S.clone().multiplyScalar(m*Fe(.83,1.07)).add(g),_=m*Fe(.09,e?.205:.28),v=new D(Fe(-1,1),Fe(-1,1),Fe(-1,1)).normalize().multiplyScalar(_),M=S.clone().cross(v).normalize().multiplyScalar(_*.74),F=Fe(.69,1.42),G=S.clone().addScaledVector(g,.74).addScaledVector(o,.4).normalize();A(C.clone().sub(v),G,F*.84),A(C.clone().add(M),G,F),A(C.clone().add(v).addScaledVector(S,_*.42),G,F*1.23)}}let f=new lt;for(let[u,h]of[["position",t],["normal",r],["color",n]])f.setAttribute(u,new $e(h,3));return f}function x_(){let i=[],e=[],t=[];for(let r=0;r<21;r++){let l=function(f,u,h,d,x){let g=i.length/3;i.push(...f,...u,...h,...d),t.push(g,g+1,g+2,g,g+2,g+3);for(let m=0;m<4;m++)e.push(x*(m>1?1.18:.82),x,x*.78)},s=r*2.3999,a=Fe(2.2,3.55)*(1-.48*Math.pow(r/21,4)),o=.85+3.1*r/21,c=(f,u,h)=>[Math.cos(s)*f*a-Math.sin(s)*u,o*f*1.48-f*f*2.44+h,Math.sin(s)*f*a+Math.cos(s)*u];for(let f=0;f<14;f++){let u=f/14,h=u+1/14,d=Fe(.63,1.2)*(.8+.36*r/21);if(l(c(u,-.028,0),c(h,-.026,0),c(h,.026,0),c(u,.028,0),d*1.4),f!==0)for(let x of[-1,1]){let g=x*(.1+.36*Math.sin(u*3.2));l(c(u,0,.03),c(h,0,.03),c(h+.13,g*.78,-.18),c(u+.08,g,-.22),d)}}}let n=new lt;return n.setAttribute("position",new $e(i,3)),n.setAttribute("color",new $e(e,3)),n.setIndex(t),n.computeVertexNormals(),n}function Rh(i,e,t){let{ao:n,g:r}=e,s=[],a=[[],[],[],[]],o=[],c=[],l=[],f=[],u=[],h=["#69923b","#488040","#508336","#93af4b","#458041","#437738","#8fa541","#437643","#759638","#285f39","#669448"],d=["#fb8f95","#f9b9ba","#fff2dd","#d55b83","#df7688","#ffb9cf"];function x(b,S,C=1.1,_=.95,v=Qt(h)){c.push([Pt(b),_*.46,It(S),C,_*.7,C*.95,Fe(0,qt),v]),n(b,S,C*12,.53)}function g(b,S,C=1,_="tree",v=!1){let M=_==="cypress",F=_==="pink",G=_==="palm",$=(M?6.6:G?6.25:5.25)*C,B=C*(M?1.34:Fe(2.55,3.82)),N=M?Qt(["#3f682c","#395c29","#315332","#486d33"]):F?Qt(d):Qt(h);u.push([b,S,B*ct*.86]),r.save(),r.setTransform(A),n(b,S,B*ct*1.52,.62),n(b,S,6*C,.52),r.restore();let J=Pt(b),z=It(S);if(s.push([J,$/2,z,(G?.235:.19)*C,$,(G?.235:.19)*C,Fe(0,6),Qt(["#775639","#645039","#685239","#977555"])]),G){o.push([J,$,z,C,C,C,Fe(0,6),Qt(["#64812c","#759037","#4d7932"])]);return}if(!M&&!v)for(let K=0;K<4;K++)s.push([J+Math.cos(K*1.57)*C*.62,$*.78,z+Math.sin(K*1.57)*C*.62,.082*C,C*2.5,.075*C,-K*1.57,"#755638",0,-.58]);a[M?2:v?3:fn()<.5?0:1].push([J,M?$*.734:$,z,B,(M?3.9:Fe(2.6,3.55))*C,B,Fe(0,qt),N])}let m=[[1170,390,68],[894,755,35],[1061,756,34],[1040,686,33],[932,681,41],[1102,538,36],[965,612,42],[1009,437,36],[933,432,39],[350,321,32],[412,393,30],[350,180,38],[469,246,36],[404,189,34]],p=pl.map(b=>new Path2D(b)),A=r.getTransform();r.resetTransform();for(let[b,S,C,_]of[[1004,520,1.1],[1076,566,.72,"pink"],[921,529,.66],[400,270,1.25],[481,318,.75,"pink"],[330,236,.72],[624,847,.78,"pink"],[680,804,.78],[716,859,.72],[883,818,.84],[984,751,.92,"pink"],[1123,741,.78],[937,907,.9],[1220,220,.94],[580,241,.89],[266,152,1.2],[524,431,.74]])g(b,S,C,_);for(let b=0;b<1800;b++){let S=Fe(0,1255),C=Fe(40,1022),_=p.findIndex(v=>r.isPointInPath(v,S,C));_<0||m.some(([v,M,F])=>Math.hypot(v-S,M-C)<F)||u.some(([v,M,F])=>Math.hypot(v-S,M-C)<F+Fe(23,33))||!r.isPointInPath(p[_],S+13,C)||!r.isPointInPath(p[_],S-13,C)||!r.isPointInPath(p[_],S,C-13)||!r.isPointInPath(p[_],S,C+13)||g(S,C,Fe(.56,_===5?1.48:.99),fn()<.17?"cypress":fn()<.17?"pink":"tree")}r.setTransform(A);for(let b of[-1,1])for(let S=0;S<6;S++)g(764+15*S+b*54,704+48*S-b*13,Fe(.83,1.14),"palm");for(let b=0;b<15;b++)g(19+b*2,678-34*b,Fe(.83,1.3),"cypress");for(let b=0;b<9;b++)g(76+b*42,52+Math.sin(b)*17,Fe(.98,1.75));for(let b=0;b<18;b++)g(1241+Math.sin(b)*5,331+26*b,Fe(.69,.94),"cypress");for(let b=0;b<26;b++)g(8+b*29,1090+Math.sin(b)*6,Fe(.62,1.08),b%4?"cypress":"tree");for(let[b,S,C]of[[467,547,.67],[508,524,.64],[560,635,.64],[674,345,.65],[612,370,.62],[502,768,.72],[429,713,.8],[220,906,.6],[70,876,.64],[504,1067,.6],[595,986,.89],[605,1044,.62],[674,1042,.58],[729,1004,.86],[742,964,.62],[365,475,.83],[143,459,.81],[131,567,.75],[1106,1044,1.28],[1221,1009,1.1],[1043,1024,.75],[793,220,.78],[1148,252,.73],[1146,447,.79]])g(b,S,C,b===504?"palm":"tree"),x(b,S,1.55,.59);function w(b,S,C=!1){let _=sr(b),v=Math.ceil(_.getLength()/(S*.73)),M=Qt(["#912956","#ba3651","#ffc3ca","#fff6c2","#e87494","#b58dd3"]);_.getSpacedPoints(v).forEach((F,G)=>{let $=S*Fe(.57,.84);if(f.push([F.x,$*.43,F.z,S*.69,$*.73,S*.7,Fe(0,qt),Qt(["#517629","#66872b","#42712a","#7f9833"])]),n(F.x*ct+710,F.z*ct+515,S*10,.42),C)for(let B=0;B<5;B++){let N=Fe(.1,.24)*S;l.push([F.x+Fe(-.49,.49)*S,$*1.03+Fe(.02,.15),F.z+Fe(-.47,.47)*S,N,N*.79,N,Fe(0,6),fn()<.35?Qt(d):M])}})}for(let b of[[[855,430],[954,417],[1076,450],[1177,524],[1099,586],[1014,629],[903,628],[850,606]],[[850,437],[868,480],[874,538],[855,597]],[[815,677],[854,791],[889,896],[925,996]],[[839,638],[975,662],[1091,711],[1147,795]],[[904,396],[1024,348],[1138,323],[1212,320]],[[1032,652],[1117,619],[1197,550]],[[280,135],[389,155],[487,209],[539,288],[546,361],[514,440]],[[279,149],[310,273],[376,367],[469,434]],[[579,817],[663,784],[708,736]],[[597,920],[702,891],[761,873]],[[119,640],[198,592],[334,524]],[[516,849],[600,782],[648,720]],[[702,718],[683,736],[672,758]],[[780,739],[809,834]],[[822,866],[854,964]]])w(b,1.32,!0);for(let b of[[[78,418],[95,296],[148,118],[286,60],[471,89]],[[572,23],[1207,89]],[[1244,325],[1221,804]],[[66,1063],[388,1089],[560,1074],[748,1069]],[[1074,1027],[1243,1005]],[[849,309],[1031,256],[1164,242]]])w(b,2);for(let b=0;b<12;b++){let S=qt*(b+.22)/12;if([1,2,4,6,9,10,11].includes(b))continue;let C=145;w(Array.from({length:6},(_,v)=>[710+Math.cos(S+.045*v)*C,515+Math.sin(S+.045*v)*C]),1.7,!0)}for(let b=0;b<90;b++){let[S,C]=Qt(u);if(!(S>745&&S<900&&C>660))for(let _=0;_<3;_++)x(S+Fe(-12,12),C+Fe(-11,11),Fe(.53,1.38),Fe(.48,1.44))}for(let b=0;b<490;b++){let S=Fe(-550,1920),C=Fe(-600,1690);S>-160&&S<1390&&C>-161&&C<1256||C<-440||C>1450||g(S,C,Fe(1.02,2.38),fn()<.16?"cypress":"tree",!0)}for(let b=0;b<47;b++)g(-208+b*38,-182+b*3.5,Fe(1.4,2.23),"tree",!0);for(let b=0;b<34;b++)g(1388,55+34*b,Fe(1,1.81),"tree",!0);let y=new zr,I=new zr({vertexColors:!0,side:Ut});I.onBeforeCompile=b=>{b.fragmentShader=b.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal *= faceDirection;`)},fi(i,new Dt(.59,1,1,6),y,s),a.forEach((b,S)=>fi(i,m_(S===2,S===3||t),I,b,S!==3)),fi(i,x_(),I,o),fi(i,new Pn(1,1),y,c),fi(i,new Pn(1,1),y,f),fi(i,new Pn(1,0),y,l,!1)}function Ph(i,e){let t=un("#f8ebce"),n=un("#363d37"),r=un("#cb873f",.39,.42),s=un("#ffedbf");s.userData.night=!0;let{light:a,ao:o}=e,c=[];function l(B,N,J,z=3,K="#ffbb65"){c.push([B,N,J,z,z,1,0,K])}function f(B,N,J=3.45){let z=Pt(B),K=It(N);for(let[he,le,ve,ke]of[[.076,J,J*.5,n],[.155,.52,.26,n],[.126,.15,J-.3,r],[.38,.14,J,s],[.43,.09,J+.11,n]])dn(i,new Dt(he,he,le,9),ke,z,ve,K);o(B,N,5),a(B,N,48,"#ffb54f",.95),l(z,J+.21,K,5)}for(let B=0;B<16;B++){let N=qt*(B+.245)/16;if([3,5,8,10,14].includes(B))continue;let J=710+148*Math.cos(N),z=515+148*Math.sin(N);f(J,z,4.2)}for(let B of[-1,1])for(let N=0;N<6;N++)f(773+15*N+B*40,727+48*N-B*13);for(let B of[[[521,471],[362,520],[158,634],[35,777],[-8,870],[34,922],[187,943],[389,902],[524,812],[619,703]],[[835,419],[948,405],[1097,441],[1199,525],[1090,614],[995,647],[915,644],[836,622]],[[1026,654],[1133,738],[1172,803]],[[528,450],[389,400],[295,273],[250,115],[411,146],[540,242],[562,339],[553,411]],[[858,346],[946,300],[1060,265],[1228,252]],[[600,985],[697,959],[794,939]]]){let N=sr(B);N.getSpacedPoints(Math.ceil(N.getLength()/9.8)).forEach(J=>f(J.x*ct+710,J.z*ct+515))}let u=sr([[955,329],[1036,306],[1135,295],[1163,294]]);function h(B,N,J=3.26){let z=u.getPointAt(B),K=u.getTangentAt(B);return z.add(new D(-K.z*Math.cos(N)*J,.95+Math.sin(N)*J,K.x*Math.cos(N)*J))}for(let B=0;B<=13;B++){let N=B/13;hl(i,r,Array.from({length:25},(z,K)=>h(N,-.28+(Math.PI+.56)*K/24)),.115,30,7),hl(i,s,Array.from({length:25},(z,K)=>h(N,-.28+(Math.PI+.56)*K/24,3.15)),.061,30,6);let J=u.getPointAt(N);if(a(710+J.x*ct,515+J.z*ct,36,"#f8a548",.225),B<13)for(let z=0;z<20;z++){let K=-.28+z*(Math.PI+.56)/20;tf(i,r,h(N,K),h(N+1/13,K+.184),.024,4),tf(i,r,h(N,K+.184),h(N+1/13,K),.024,4)}for(let z of[.28,1.56,2.86]){let K=h(N,z);l(K.x,K.y,K.z,2.2,"#713916")}}for(let[B,N,J,z]of[[971,610,0,0],[1110,532,1.48,1],[1054,591,-.6,2],[939,686,.1,1],[1059,759,1,2],[896,852,1.1,0],[933,432,3,1],[1005,434,3.4,0],[350,187,4,2],[415,390,.58,0],[474,238,3.7,2],[351,321,4.3,1],[738,982,-.4,0],[636,1020,-.3,1]]){let K=un(["#539c82","#3a87a3","#cf7660"][z]);K.userData.night=!0,o(B,N,34,.43,17),a(B,N,37,"#edc46f",.38,29);for(let he=0;he<20;he++){let le=he/19*2-1,ve=z===1?Math.PI*.83*le:Math.cos(3.3*le)*.84,ke=z===1?Math.sin(ve)*2.12:le*3.4,Xe=z===1?Math.cos(ve)*2.12:Math.sin(3.3*le)*.81,Ve=Pt(B)+ke*Math.cos(J)-Xe*Math.sin(J),re=It(N)+Xe*Math.cos(J)+ke*Math.sin(J),ae=-(J+(z===1?-ve:Math.atan(ve)));Ft(i,t,Ve,.395,re,.67,.23,.86,ae),Ft(i,K,Ve,.54,re,.66,.08,.77,ae),Ft(i,t,Ve+Math.sin(ae)*.42,.77,re+Math.cos(ae)*.42,.69,.66,.12,ae),he%4===0&&Ft(i,t,Ve,.18,re,.16,.37,.57,ae)}}function d(B,N,J,z){return dn(i,new Dt(B,B,N,128),z,0,J,0)}function x(B,N,J,z){let K=dn(i,new $i(B,N,B<.65?3:7,B<.65?16:128),z,0,J,0);return K.rotation.x=-Math.PI*.5,K}o(710,515,107,.9),a(710,515,154,"#22cfff",.97),d(10.85,.18,.09,t),d(10.48,.3,.22,un("#9f8560")),d(10.33,.33,.32,t),x(10.05,.17,.48,t),x(10.47,.05,.38,r);let g=new on({uniforms:{t:{value:0},night:{value:0}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p; uniform float t,night;
 void main(){
   float d=length(p);
   float rip=sin(d*9.-t*3.+sin(p.y*8.+t)*0.45)+sin(p.x*8.+sin(4.*p.y+t)+t)+cos(p.y*7.-t);
   float r=fract(d/1.94+rip*.013);
   vec3 col=mix(vec3(.016,.407,.46),vec3(.087,.64,.65),.5+.24*rip);
   col=mix(col,vec3(.011,.215,.34),smoothstep(.72,.76,r));
   col+=vec3(.4,.6,.54)*(1.-smoothstep(.006,.036,abs(r-.76)));
   col+=pow(max(.0,abs(rip)*.334),10.)*.7;
   vec3 n=mix(vec3(.016,.077,.28),vec3(.026,.65,1.),pow(1.-abs(r-.8),10.));
   gl_FragColor=vec4(mix(col,n*(1.+rip*.13),night),1.);
   #include <colorspace_fragment>
 }`}),m=dn(i,new Ps(9.96,128),g,0,.49,0);m.rotation.x=-Math.PI*.5,m.userData.dynamic=!0;let p=new ri({color:"#e4ffff",transparent:!0,opacity:.68,depthWrite:!1}),A=new ri({color:"#b7f5ff"}),w=[];for(let[B,N,J,z]of[[28,8.52,2.52,-2.14],[18,5.63,3.84,-2.2],[11,2.69,5.7,-1.37],[6,.54,7.44,-.36]]){x(N,.068,.51,A);for(let K=0;K<B;K++){let he=K/B*qt,le=Math.cos(he),ve=Math.sin(he),ke=N+z,Xe=J*Fe(.87,1.07),Ve=new qi(new D(N*le,.5,N*ve),new D((N+z*.21)*le,Xe*2,(N+z*.21)*ve),new D(ke*le,.48,ke*ve));hl(i,p,Ve,.076,18,5);for(let re=0;re<26;re++)w.push([Ve,fn(),Fe(.31,.67),Fe(.06,.3)]);for(let re=0;re<3;re++)x(.2+re*.15,.021,.51,p).position.set(ke*le,.52,ke*ve);K%2===0&&l(N*le,.7,N*ve,3.5,"#5edaff")}}let y=Pi(64);e.stamp(y,32,32,32,32,"#fff","#ffffff00");let I=new lt,b=new wt(new Float32Array(w.length*3),3);I.setAttribute("position",b);let S=new Wi(I,new Si({color:"#eaffff",map:Jr(y),size:.23,transparent:!0,depthWrite:!1,opacity:.9}));S.userData.dynamic=!0,S.frustumCulled=!1,i.add(S);let C=Pi(64);e.stamp(C,32,32,32,32,"#fff","#ffffff00"),C.globalCompositeOperation="destination-in",e.stamp(C,32,32,32,32,"#fff","#ffffff00");let _=new ri({map:Jr(C),blending:Ji,transparent:!0,depthWrite:!1,side:Ut}),v=fi(i,new Gt,_,c,!1);_.onBeforeCompile=B=>{B.vertexShader=B.vertexShader.replace("#include <project_vertex>",`
  vec4 mvPosition=modelViewMatrix*vec4(instanceMatrix[3].xyz,1.);
  mvPosition.xy+=position.xy*instanceMatrix[0].x;mvPosition.z+=.28;
  gl_Position=projectionMatrix*mvPosition;`)};for(let[B,N,J,z]of[[153,809,170,"#8dc6ff"],[332,800,150,"#8cb2e8"],[430,980,170,"#ffc176"]])a(B,N,J,z,.83);let M=new D,F=new ze("#de9cff"),G=new ze("#f5ffff"),$=new ze("#77edff");return(B,N)=>{_.opacity=N*1.22,v.visible=N>.005,p.color.copy(G).lerp($,N).lerp(F,N*(.48+.48*Math.sin(B*.61))),A.color.copy(p.color),g.uniforms.t.value=B,g.uniforms.night.value=N,w.forEach(([J,z,K,he],le)=>{let ve=(z+B*K)%1;J.getPoint(ve,M),b.setXYZ(le,M.x+Math.sin(le*157+ve*5)*he*ve,M.y+Math.cos(le)*he,M.z+Math.cos(le*121+ve*5)*he*ve)}),b.needsUpdate=!0}}var na=new D;function Mn(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),c=Math.PI/4;na.copy(e),na[n]=0,na.normalize();let l=.5*a/(a+o),f=1-na.angleTo(i)/c;return Math.sign(na[t])===1?f*l:o/(a+o)+l+l*(1-f)}var ml=class i extends Ht{constructor(e=1,t=1,n=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new D,l=new D,f=new D(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,x=u.length/6,g=new D,m=.5/a;for(let p=0,A=0;p<u.length;p+=3,A+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=f.x*Math.sign(c.x)+l.x*s,u[p+1]=f.y*Math.sign(c.y)+l.y*s,u[p+2]=f.z*Math.sign(c.z)+l.z*s,h[p+0]=l.x,h[p+1]=l.y,h[p+2]=l.z,Math.floor(p/x)){case 0:g.set(1,0,0),d[A+0]=Mn(g,l,"z","y",s,n),d[A+1]=1-Mn(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),d[A+0]=1-Mn(g,l,"z","y",s,n),d[A+1]=1-Mn(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),d[A+0]=1-Mn(g,l,"x","z",s,e),d[A+1]=Mn(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),d[A+0]=1-Mn(g,l,"x","z",s,e),d[A+1]=1-Mn(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),d[A+0]=1-Mn(g,l,"x","y",s,e),d[A+1]=1-Mn(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),d[A+0]=Mn(g,l,"x","y",s,e),d[A+1]=1-Mn(g,l,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var g_=new D(0,1,0),Bt=2440517,Gn=15920867,Sn=1911087,Lh=[[292,969],[509,873],[573,988],[394,1084]];function ia(i,e,t){if(typeof document>"u")return null;let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));let r=new si(n);return r.colorSpace=Tt,r.anisotropy=4,r}function Dh(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createImageData(128,128),r=41;for(let s=0;s<n.data.length;s+=4)r=r*16807%2147483647,n.data.fill(r>1073741824?255:0,s,s+3),n.data[s+3]=r%19;t.putImageData(n,0,0),i.save(),i.resetTransform(),i.fillStyle=i.createPattern(e,"repeat"),i.fillRect(0,0,i.canvas.width,i.canvas.height),i.restore()}function Ih(i){let e=i?14:10,t=ia(1440,e*72,n=>{n.scale(72,72),n.translate(10,e/2);let r=n.createLinearGradient(-10,-5,10,4);r.addColorStop(0,i?"#21845b":"#15579f"),r.addColorStop(1,i?"#42a066":"#217ac4"),n.fillStyle=r,n.fillRect(-10,-e/2,20,e),n.fillStyle=i?"#09492c27":"#002b6412";for(let a=-10;a<10;a+=4)n.fillRect(a,-e/2,2,e);let s=(a,o,c,l)=>{n.moveTo(a,o),n.lineTo(c,l)};if(n.strokeStyle="#fffff4",n.lineWidth=.095,n.beginPath(),i){n.rect(-9.45,-6.4,18.9,12.8),n.moveTo(2.2,0),n.arc(0,0,2.2,0,qt),s(0,-6.4,0,6.4);for(let a of[-1,1])n.save(),n.scale(a,1),n.moveTo(9.45,-3.48),n.arc(9.45,-1.08,2.4,-Math.PI/2,-Math.PI,!0),n.lineTo(7.05,1.08),n.arc(9.45,1.08,2.4,Math.PI,Math.PI/2,!0),n.moveTo(7.05,-1.5),n.arc(7.05,0,1.5,-Math.PI/2,-Math.PI*1.5,!0),n.restore();n.fillStyle="#fffff4";for(let a of[-7,0,7])n.fillRect(a-.095,-.095,.19,.19)}else{n.fillStyle="#00409940",n.fillRect(-10,-5,3.05,10),n.fillRect(6.95,-5,3.05,10),n.rect(-9.9,-4.9,19.8,9.8);for(let a of[-6.95,6.95])s(a,-4.9,a,4.9);s(-7.2,0,7.2,0)}n.stroke(),Dh(n)});return new St({map:t,color:t?16777215:i?2196571:1398687,roughness:.97})}function __(){let i=ia(256,256,e=>{e.fillStyle="#ffffff";for(let t=0;t<256;t+=32)e.fillRect(t,0,1.7,256),e.fillRect(0,t,256,1.7)});return i&&(i.wrapS=i.wrapT=Er),new St({map:i,color:1123114,side:Ut,transparent:!0,depthWrite:!1,forceSinglePass:!0,opacity:.9})}var v_=new Ht,y_=new Dt(1,1,1,10),M_=new wi(1,12,8),nf=new Map;function Xt(i,e,t,n,r,s){typeof e=="number"&&(nf.has(e)||nf.set(e,new St({color:e})),e=nf.get(e));let a=new Mt(t,e);return a.position.set(n,r,s),i.add(a),a}function st(i,e,t,n,r,s,a,o){let c=Xt(i,e,v_,t,n,r);return c.scale.set(s,a,o),c}function Wn(i,e,t,n,r,s,a){let o=Xt(i,e,y_,t,n,r);return o.scale.set(s,a,s),o}function Ii(i,e,t,n,r,s,a,o){let c=Xt(i,e,M_,t,n,r);return c.scale.set(s,a,o),c}function Kr(i,e,t,n,r){let s=new D(...t),a=new D(...n),o=s.clone().lerp(a,.5);st(i,e,o.x,o.y,o.z,r,s.distanceTo(a),r).quaternion.setFromUnitVectors(g_,a.sub(s).normalize())}function S_(i,e,t,n,r){Wn(i,Bt,t,3,n,.065,6),Wn(i,Bt,t,.36,n,.125,.72),st(i,Bt,t,5.94,n-r*.28,.105,.13,.64),st(i,Bt,t,5.94,n-r*.54,1.22,.095,.095);for(let s of[-.32,.32]){let a=new At;a.position.set(t+s,5.94,n-r*.59),a.rotation.x=r*.65,i.add(a),st(a,Sn,0,0,0,.59,.15,.41),st(a,e,0,-.081,0,.514,.02,.339)}}function rf(i,e,t,n,r){let s=new At;s.name=r?"Mini pitch":"Padel",s.position.set(Pt(t),0,It(n)),s.rotation.y=.461,i.add(s);let a=r?7:5;for(let c of[-1,1])st(s,Bt,10.064*c,.04,0,.128,.16,a*2+.25),st(s,Bt,0,.04,(a+.064)*c,20,.16,.128);Xt(s,r?e.pitch:e.padel,new Gt(20,a*2),0,.12,0).rotation.x=-Math.PI/2;function o(c,l,f,u,h,d,x=!1){let g=new Gt(h,d),m=g.attributes.uv;for(let p=0;p<m.count;p++)m.setXY(p,m.getX(p)*h,m.getY(p)*d);return x&&g.rotateY(Math.PI/2),Xt(s,c,g,l,f+d/2,u)}for(let c of[-1,1]){let l=c*10,f=c*a;for(let u=-a;u<=a;u+=2)st(s,Bt,l,2.12,u,.1,4.06,.095);if(st(s,Bt,l,4.12,0,.1,.09,2*a),r){o(e.wire,l,.12,0,14,4,!0),st(s,1333317,l,.46,0,.1,.68,14),st(s,Gn,9.36*c,2.02,0,.095,.095,3.2),o(e.wire,9.65*c,1.73,0,3.1,.58,!0).rotation.z=Math.PI/2;for(let u of[-1,1])st(s,Gn,9.36*c,1.08,1.55*u,.095,1.92,.095),st(s,Gn,9.65*c,2.02,1.55*u,.6,.08,.08),o(e.wire,9.65*c,.12,1.55*u,.58,1.9)}else o(e.glass,l,.12,0,10,3,!0),o(e.wire,l,3.12,0,10,1,!0),st(s,Bt,l,3.12,0,.1,.08,10),st(s,Gn,0,.57,f,.08,.9,.08);for(let u of[-1,1]){for(let g of[1,3,5,7,9])st(s,Bt,u*g,1.62,f,.084,3,.084);st(s,Bt,5.5*u,3.12,f,9,.085,.085),r?(o(e.wire,5.5*u,.12,f,9,3),st(s,1333317,5.5*u,.45,f,9,.66,.09),st(s,Gn,5.5*u,.78,f,9,.04,.1)):(o(e.glass,8.5*u,.12,f,3,3),o(e.wire,4*u,.12,f,6,3));let h=4.5*u,d=f+c*.13;S_(s,e.lamp,h,d,c);let x=new D(h,5.96,d-c*.8);e.lights.push(x.applyQuaternion(s.quaternion).add(s.position))}}if(r){Ii(s,Gn,1.6,.237,-2.02,.117,.117,.117);for(let c of[-1,1]){let l=c*2.5;for(let f of[-1,1])st(s,Bt,11.1,.23,l+f,.56,.46,.1),st(s,Bt,11.35,.63,l+f,.065,.54,.08);for(let f=0;f<4;f++)st(s,11827277,10.86+.15*f,.5,l,.132,.08,2.48),st(s,13208925,11.31,.586+.113*f,l,.08,.095,2.48)}}else{let c=o(e.wire,0,.12,0,10,.884,!0);c.material=e.net;for(let l=-5;l<5;l++){let f=u=>.979+.0034*u*u;Kr(s,Gn,[0,f(l),l],[0,f(l+1),l+1],.056)}for(let[l,f]of[[7.2,2.32],[-8.8,-3.98]])Ii(s,15199826,l,.17,f,.05,.05,.05)}}function sf(i){return new ai(i.map(([e,t])=>Hn(e,t)),!0)}var jr=sf([[295,1018],[302,980],[324,959],[369,939],[419,916],[473,886],[501,882],[530,896],[553,921],[565,953],[561,989],[544,1015],[502,1045],[448,1066],[392,1075],[342,1070],[309,1056]]),Qr=sf([[354,1011],[362,991],[396,978],[462,955],[491,946],[505,952],[510,969],[501,982],[461,999],[394,1022],[368,1027]]),ar=sf([[323,1016],[329,987],[355,967],[402,947],[451,924],[491,914],[517,924],[534,949],[535,977],[520,1e3],[473,1027],[410,1046],[354,1046],[331,1035]]);function b_(){return ia(1536,1152,i=>{i.scale(4.8,4.8),i.translate(-280,-860),i.fillStyle="#698394",i.fillRect(280,860,320,240);let e=(r,s,a,o=[])=>{i.beginPath();for(let c of r.getSpacedPoints(170))i.lineTo(710+c.x*ct,515+c.z*ct);i.closePath(),i.setLineDash(o),i.strokeStyle=s,i.lineWidth=a,i.stroke()};for(let r=1;r<=8;r++)e(ar,"#1a233207",10+r*4);for(let r of[11,9,7,5])e(ar,"#2230430d",r);e(ar,"#647d914f",4.5),e(jr,"#e8e7d8",11),e(jr,"#577687",9),e(Qr,"#f3edda",15),e(Qr,"#d44b39",15,[8,8]),e(Qr,"#3436356e",8);let t=ar.getPointAt(.18),n=ar.getTangentAt(.18);i.save(),i.translate(710+t.x*ct,515+t.z*ct),i.rotate(Math.atan2(n.z,n.x));for(let r=-10;r<10;r++)for(let s=-2;s<2;s++)i.fillStyle=(r+s)%2?"#20272f":"#f5f2e5",i.fillRect(2.4*s,2.4*r,2.42,2.42);i.strokeStyle="#fef9ebce",i.lineWidth=1,i.setLineDash([]);for(let r=0;r<4;r++){let s=-13-r*11,a=r%2?10:-10;i.beginPath(),i.moveTo(s-5,a-5),i.lineTo(s,a-5),i.lineTo(s,a+5),i.lineTo(s-5,a+5),i.stroke()}i.restore();for(let r of[jr,Qr])for(let s of Uh(r)){let a=710+s.x*ct,o=515+s.z*ct,c=i.createRadialGradient(a,o,1,a,o,5);c.addColorStop(0,"#11171cd4"),c.addColorStop(.52,"#11171c6d"),c.addColorStop(1,"#11171c00"),i.fillStyle=c,i.fillRect(a-5,o-5,10,10)}Dh(i)})}function w_(i){let e=new kn(Qr.getSpacedPoints(72).map(o=>new pe(o.x,-o.z))),t=new Yi(e,{depth:.23,bevelEnabled:!1}),n=Xt(i,5665849,t,0,0,0);n.rotation.x=-Math.PI/2;let r=new Pn(1,0),s=new Pn(1,1),a=[16770985,15770197,14904422,15707013];for(let o=0;o<=30;o++){let c=o/30,l=Pt(370+122*c),f=It(1009-43*c);if(o%6===0){let u=1.1+(o%12?.28:0);Wn(i,7361080,l,u*.5,f,.094,u);let h=o%12?5800504:4285493;Xt(i,h,s,l,u,f).scale.set(.83,.91,.83);for(let d=0;d<11;d++){let x=o+d*2.4,g=d>6?.36:.57;Xt(i,h,s,l+Math.cos(x)*g,u+(d>6?.46:.02)+.1*Math.sin(d),f+Math.sin(x)*g).scale.set(.43,.48,.4)}}for(let u of[-1,1]){let h=l+u*.47,d=f+u*1.32;Xt(i,o%2?6850871:8756801,s,h,.49,d).scale.set(.62,.5,.59);for(let x=0;x<3;x++)Xt(i,a[Math.floor(o/4)%4],r,h+Math.sin(o+x*2)*.28,.96+.09*Math.cos(o*4+x),d+Math.cos(o+x*2)*.27).scale.set(.144,.12,.144)}}}function*Uh(i){let e=Math.floor(i.getLength()/.707);for(let t=0;t<e;t++){let n=t/e;i===jr&&n>.573&&n<.633||(yield i.getPointAt(n))}}function T_(i,e){let t=new kn(jr.getSpacedPoints(128).map(a=>new pe(a.x,-a.z))),n=new ks(t);n.rotateX(-Math.PI/2);let r=n.attributes.position;for(let a=0;a<r.count;a++)n.attributes.uv.setXY(a,(r.getX(a)-Pt(280))*ct/320,1-(r.getZ(a)-It(860))*ct/240);Xt(i,e.asphalt,n,0,.05,0),w_(i);let s=new bi([[.348,0],[.348,.28],[.303,.34],[.182,.34],[.164,.295],[.164,.025]].map(a=>new pe(...a)),10);for(let a of[jr,Qr]){let o=0;for(let c of Uh(a))Xt(i,Math.floor(o++/3)%2?15907907:Sn,s,c.x,.025,c.z)}for(let[a,o]of Lh){let c=Pt(a),l=It(o);Wn(i,Bt,c,1.93,l,.065,3.86),Wn(i,Bt,c,.34,l,.123,.68),Wn(i,e.lamp,c,3.88,l,.314,.105),Wn(i,Bt,c,3.97,l,.35,.095)}}function A_(i,e){let t=ia(64,64,a=>{let o=a.createRadialGradient(32,32,0,32,32,32);o.addColorStop(0,"#ffffffff"),o.addColorStop(.14,"#ffffffb0"),o.addColorStop(.45,"#ffffff3d"),o.addColorStop(1,"#ffffff00"),a.fillStyle=o,a.fillRect(0,0,64,64)}),n=e.flatMap(()=>[.6,.83,1]);for(let[a,o]of Lh)e.push(Hn(a,o,4.14)),n.push(1,.61,.26);let r=new lt().setFromPoints(e);r.setAttribute("color",new $e(n,3));let s=new Wi(r,new Si({size:12,transparent:!0,depthWrite:!1,blending:Ji,map:t,vertexColors:!0}));return s.userData.dynamic=!0,i.add(s),s}function E_(i,e,t,n){let r=new At,s=(l,f,u,h,d,x,g,m)=>Xt(r,l,new ml(d,x,g,1,m),f,u,h);s(Sn,-.02,.16,0,1.65,.12,1.04,.056),s(e,.33,.28,0,.91,.21,.5,.1).rotation.z=-.087,st(r,Gn,.51,.368,0,.426,.01,.085).rotation.z=-.087,s(e,.83,.235,0,.15,.16,.95,.066),s(e,-.85,.27,0,.105,.21,.88,.04),s(Sn,-.54,.39,0,.4,.26,.64,.07),s(Sn,-.425,.497,0,.1,.412,.49,.043).rotation.z=.14;for(let l=0;l<5;l++)st(r,Bt,-.61,.52,-.16+l*.08,.177,.016,.033);for(let l of[-1,1]){s(e,0,.263,l*.49,.72,.246,.22,.074),st(r,Gn,-.03,.388,l*.49,.36,.006,.08),st(r,14626855,-.907,.307,l*.324,.013,.066,.111),Kr(r,Sn,[-.198,.58,l*.15],[-.109,.38,l*.076],.06);for(let f of[-.6,.6])Wn(r,1318178,f,.173,l*.476,.173,.212).rotation.x=Math.PI/2,Wn(r,10266280,f,.173,l*.587,.085,.018).rotation.x=Math.PI/2;Kr(r,Sn,[-.1,.34,l*.122],[.204,.45,l*.17],.145),Kr(r,Sn,[.204,.45,l*.17],[.408,.338,l*.17],.129),Kr(r,e,[-.22,.58,l*.172],[-.02,.482,l*.23],.127),Kr(r,e,[-.02,.482,l*.23],[.155,.57,l*.155],.11),Ii(r,e,-.02,.482,l*.23,.084,.077,.081),Ii(r,Sn,.161,.57,l*.155,.074,.063,.071)}Xt(r,Sn,new $i(.164,.022,5,15),.17,.556,0).rotation.set(0,Math.PI/2,0),st(r,Sn,.17,.552,0,.031,.057,.32),Wn(r,Sn,.233,.44,0,.029,.259).rotation.z=.5,Ii(r,e,-.215,.49,0,.184,.279,.211),Ii(r,Gn,-.189,.853,0,.206,.208,.194),Ii(r,1781308,-.091,.855,0,.133,.092,.185),Ii(r,e,-.197,.859,0,.207,.211,.057),r.updateMatrixWorld();let a=r.children.map(l=>{let f=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();f.applyMatrix4(l.matrixWorld);let u=new Float32Array(f.attributes.position.count*3);for(let h=0;h<u.length;h+=3)l.material.color.toArray(u,h);return f.setAttribute("color",new wt(u,3)),f}),o=Xt(i,n,dl(a),0,.05,0);o.userData.dynamic=!0,o.name="Kart",o.receiveShadow=!0;let c=Xt(o,t,new Gt(2.65,1.95),0,.018,0);return c.rotation.x=-Math.PI/2,c.userData.dynamic=!0,o}function Fh(i){let e=__(),t=e.clone();t.opacity=1,t.color.set(726555);let n=new St({color:16186111});n.userData.night=!0;let r=new St({color:7980761,transparent:!0,opacity:.198,side:Ut,forceSinglePass:!0,depthWrite:!1,roughness:.12}),s=Ih(!1),a=Ih(!0),o=new St({map:b_(),roughness:.93}),c={wire:e,net:t,lamp:n,glass:r,padel:s,pitch:a,asphalt:o,lights:[]};for(let A of[s,a,o])A.emissiveMap=A.map,A.emissive.set(16777215),A.emissiveIntensity=0;rf(i,c,134,773,!1),rf(i,c,171,846,!1),rf(i,c,332,800,!0),T_(i,c);let l=A_(i,c.lights),f=new St({map:ia(64,64,A=>{let w=A.createRadialGradient(32,32,3,32,32,32);w.addColorStop(0,"#101822df"),w.addColorStop(.63,"#101822a5"),w.addColorStop(1,"#10182200"),A.fillStyle=w,A.fillRect(0,0,64,64)}),transparent:!0,depthWrite:!1}),u=new Fr(new Uint8Array([255,242,219,255]),1,1);u.needsUpdate=!0;let h=new St({vertexColors:!0,roughness:.61,lightMap:u}),d=[15944490,16761900,1358013].map(A=>E_(i,A,f,h)),x=[.15,.45,.88],g=new D,m=new D;function p(A,w=0){s.emissiveIntensity=w*.97,a.emissiveIntensity=w*.63,o.emissiveIntensity=w*.32,l.visible=w>.01,l.material.opacity=w*1.2,h.lightMapIntensity=w*1.14;for(let y=0;y<d.length;y++){let I=(A/15+x[y])%1,b=(I+.008*Math.sin(I*qt*2+y)+1)%1;ar.getPointAt(b,g),ar.getTangentAt(b,m);let S=.58*Math.sin(b*qt*2+y);d[y].position.set(g.x-S*m.z,.051,g.z+S*m.x),d[y].rotation.y=-Math.atan2(m.z,m.x)}}return p(0),p}function Bh(i){let e=Math.PI,t=new Ht,n=new Dt(1,1,1,10),r=new Dt(.065,1.42,.48,10),s=[-1,1];function a(W,q=.8,ee=0,se=!1){let E=new St({color:W,roughness:q,metalness:ee});return se&&(E.userData.night=!0),E}let o=a(15851453),c=a(16773848),l=a(13545611),f=a(14992539),u=a(4341303,.6,.25),h=a(9544608,.51,.12),d=a(13137991,.53,.24),x=a(9851186,.58,.22),g=a(13738843,.44,.36),m=a(10248760),p=a(12683872),A=a(12299926),w=a(5470572),y=a(4417900,.28,.22),I=a(6588810,.29,.16,!0),b=a(16768416,.62,0,!0),S=a(4077364,.45,.05,!0);function C(W,q,ee,se,E=0){let U=new At;return U.position.set(q,ee,se),U.rotation.y=E,W.add(U),U}function _(W,q,ee,se){let E=C(i,(q-710)/7.6,0,(ee-515)/7.6,se);return E.name=W,E}function v(W,q,ee,se,E,U,O=1,V=1,H=1){let ne=new Mt(q,ee);return ne.position.set(se,E,U),ne.scale.set(O,V,H),W.add(ne),ne}function M(W,q,ee,se,E,U,O,V){return v(W,t,q,ee,se,E,U,O,V)}function F(W,q,ee,se,E,U,O){return v(W,n,q,ee,se,E,U,O,U)}function G(W,q,ee,se,E,U,O,V,H=V){let ne=M(W,q,(ee+E)/2,(se+U)/2,O,Math.hypot(E-ee,U-se)+V*.4,V,H);ne.rotation.z=Math.atan2(U-se,E-ee)}function $(W,q,ee,se){for(let E of s)se(C(W,0,0,E*ee/2,E===1?0:e),q,E,!1),se(C(W,E*q/2,0,0,E*e/2),ee,E,!0)}function B(W,q,ee,se,E=.3,U=c){M(W,u,0,se-.18,0,q-.15,.16,ee-.15),M(W,U,0,se-.04,0,q,.19,ee),M(W,A,0,se+.055,0,q-.28,.06,ee-.28);for(let O of s)M(W,U,0,se+E/2,O*(ee/2-.09),q,E,.18),M(W,U,O*(q/2-.09),se+E/2,0,.18,E,ee-.36)}function N(W,q,ee,se){M(W,u,0,se,0,q+.24,.26,ee+.24),M(W,y,0,se+.16,0,q,.14,ee);for(let E=0;E<=6;E++)M(W,g,q*(E/6-.5),se+.25,0,.075,.14,ee+.1);for(let E=0;E<=4;E++)M(W,x,0,se+.25,ee*(E/4-.5),q+.1,.12,.09)}function J(W,q,ee,se){for(let E=0;E<se;E++){let U=q/se,O=(E-se/2+.5)*U;M(W,E%4===1?I:y,O,ee*.5,0,U-.04,ee,.09)}for(let E=0;E<=se;E++)M(W,u,q*(E/se-.5),ee*.5,.04,.09,ee,.16);M(W,u,0,ee*.76,.05,q,.1,.15),M(W,b,0,ee-.12,.1,q,.07,.08)}function z(W,q,ee,se,E,U=.079){let O=q/se,V=ee/E;for(let H=0;H<=se;H++)M(W,x,-q/2+H*O,ee/2,0,U*1.48,ee,.14);for(let H=0;H<=E;H++)M(W,d,0,H*V,0,q,U*1.48,.16);for(let H=0;H<se;H++){let ne=(H+.5)*O-q/2;for(let j=0;j<E;j++){let ce=(j+.5)*V;for(let we of s){M(W,d,ne,ce+we*V*.347,.036,O*.73,U,.11),M(W,d,ne+we*O*.347,ce,.036,U,V*.73,.11);for(let Re of s)G(W,d,ne+we*O/2,ce,ne,ce+Re*V/2,.085,U,.105),G(W,g,ne+we*O*.34,ce,ne,ce+Re*V*.34,.028,U*.74,.088)}}}}function K(){let W=_("Mosque",240,409,-.408),q=13,ee=6.72;M(W,A,0,.1,0,q+.9,.25,q+.9),M(W,S,0,ee/2,0,q-.64,ee,q-.64),B(W,q+.28,q+.28,ee,.35,d),N(W,5.4,5.4,ee+.23),$(W,q,q,(U,O,V,H)=>{let ne=!H&&V===1;M(U,x,0,.32,0,q,.28,.32),M(U,b,0,ee-.34,-.13,q,.17,.11),M(U,b,0,ee+.39,0,q,.085,.17),H&&z(C(U,0,.42,0),q-.26,ee-.65,8,4);for(let j of s)M(U,d,j*(q/2-.12),ee/2,0,.32,ee+.12,.38),M(U,b,j*(q/2-.38),ee/2,-.09,.12,ee-.44,.12),H||z(C(U,j*4.05,.42,0),4.66,ee-.65,3,4);if(!H){M(U,x,0,ee/2,.55,3.46,ee,1.61),M(U,ne?y:d,0,ee/2-.25,1.36,2.8,ee-.55,.12),M(U,g,0,ee+.08,.68,3.5,.19,1.59),M(U,b,0,ee-.29,1.42,3.13,.14,.1);for(let j of s)M(U,b,j*1.48,ee/2-.17,1.42,.11,ee-.35,.11)}if(ne)M(U,g,0,2.99,1.48,2.9,.1,.135),M(U,g,0,1.5,1.48,.09,3,.11),M(U,o,0,.1,1.45,4.8,.25,2.3);else if(!H)for(let j of s)for(let ce of[-1,1])G(U,g,0,3.23+ce*2.11,j*1.05,3.23,1.456,.072)});let se=C(W,-8.97,0,-5.15),E=14.6;M(se,A,0,.16,0,2.7,.36,2.7),M(se,x,0,2,0,2.12,4,2.12),M(se,S,0,E/2,0,1.65,E,1.65),M(se,b,0,E-1.27,0,1.93,2.4,1.93),$(se,2.29,2.29,U=>{z(C(U,0,3.56,0),2.13,E-3.8,1,6,.12),M(U,d,1.14,E/2,0,.27,E+.4,.27),M(U,b,.94,E/2+.15,-.08,.095,E-.48,.075)});for(let U of[2.98,3.48,E-2.57,E,E+.34])M(se,g,0,U,0,2.61,.17,2.61)}function he(W,q,ee,se,E,U){let O=new kn;O.moveTo(-ee/2,0),O.lineTo(0,E),O.lineTo(ee/2,0),O.closePath();let V=new Yi(O,{depth:q-1,bevelEnabled:!1});V.setIndex(Array.from({length:V.attributes.position.count},(j,ce)=>ce));let H=v(W,V,o,-(q-1)/2,se-.05,0);H.rotation.y=e/2;let ne=Math.hypot(ee/2,E);for(let j of s){let ce=C(W,0,se+E/2,j*ee/4);ce.rotation.x=j*Math.atan2(E,ee/2),M(ce,u,0,-.09,0,q-.06,.16,ne),M(ce,U,0,.025,0,q,.13,ne+.04);let we=Math.ceil(q/1.04);for(let Re=0;Re<=we;Re++)M(ce,U===h?y:h,(Re/we-.5)*q,.114,0,.053,.059,ne);M(ce,c,0,0,j*ne/2,q,.26,.12),M(ce,b,0,-.15,j*(ne/2-.3),q,.083,.115);for(let Re of s)M(ce,c,Re*q/2,-.02,0,.18,.34,ne)}M(W,c,0,se+E+.12,0,q+.13,.17,.34)}function le(){let W=_("Sports hall",295,615,.455),q=29.4,ee=11.4,se=6.15;M(W,A,0,.13,0,q+.64,.29,ee+.58),M(W,o,0,se/2,0,q,se,ee),he(W,q+.96,ee+.86,se,1.62,c),$(W,q,ee,(U,O,V,H)=>{if(H){J(C(U,0,.43,.06),O-1.4,se-.72,6);for(let ne=-7;ne<=7;ne++)M(U,m,ne*.72,3.96,.31,.12,3.98,.36)}else for(let ne=-5;ne<=5;ne++){if(Math.abs(ne)<2&&V===1)continue;let j=ne*2.52,ce=V===1?4.7:1.71;M(U,u,j,5.09-ce/2,.028,1.35,ce,.14),M(U,ne%3?y:I,j,5.09-ce/2,.102,1.15,ce-.21,.1),M(U,u,j,4.15,.15,1.28,.095,.09),M(U,d,j+.72,2.92,.154,.135,5.51,.38)}M(U,l,0,.26,0,O,.34,.18)});let E=C(W,0,.03,ee/2);J(C(E,0,.13,.11),6.87,5.5,5);for(let U of s)M(E,x,U*3.35,1.75,2.15,.19,3.5,.19);M(E,o,0,.12,1.2,8.29,.22,2.91),M(E,d,0,3.36,1.21,7.57,.33,2.63),M(E,b,0,3.24,2.56,7.4,.08,.09)}function ve(W,q,ee,se,E){let U=C(W,q,.27,ee,E?.54:.19);F(U,u,0,.35,0,.085,.7),F(U,c,0,.735,0,.58,.08),F(U,x,0,.04,0,.32,.08);for(let O=0;O<4;O++){let V=C(U,0,0,0,O*e/2);M(V,w,0,.46,.855,.53,.13,.52),M(V,m,0,.659,1.083,.53,.47,.089);for(let H of s)M(V,m,H*.22,.21,.855,.055,.42,.37)}if(!se)M(U,g,0,.82,0,.16,.114,.16),M(U,b,0,.944,0,.125,.174,.125);else{F(U,m,0,1.44,0,.043,2.88),v(U,r,E?o:c,0,2.54,0),F(U,g,0,2.83,0,.085,.12);for(let O=0;O<10;O++){let V=C(U,0,0,0,O*e/5),H=M(V,E?c:l,.451,2.275,1.24,.896,.134,.066);H.rotation.y=e/10}}}function ke(W,q,ee,se){M(W,m,0,.1,ee,q,.29,se),M(W,p,0,.216,ee,q,.08,se),M(W,l,0,.081,ee+se/2+.192,q-.42,.155,.39),M(W,b,0,.189,ee+se/2,q-.51,.044,.07);let E=Math.round(se/.4);for(let U=1;U<E;U++)M(W,m,0,.251,ee-se/2+se*U/E,q-.11,.018,.027)}function Xe(W,q,ee,se,E,U){let O=_(W,q,ee,-.115),V=10.1,H=5.32,ne=5.43,j=V/2;ke(O,se-.38,j+ne/2,ne),M(O,A,0,.1,0,se-.3,.32,V),M(O,f,0,H/2,-1.31,se-1.48,H-.19,V-3.45),J(C(O,0,.27,2.08),se-1.38,H-.62,E*3);for(let we of s){let Re=C(O,we*(se/2-.71),0,0,we*e/2);M(Re,o,0,2.6,0,V-.72,4.93,.165),J(C(Re,-we*1.74,.28,.12),4.69,4.62,3);for(let P=0;P<10;P++)M(Re,m,we*(.91+.398*P),2.65,.195,.116,4.89,.26)}for(let we=0;we<=E;we++){let Re=(se-1.24)*(we/E-.5);M(O,u,Re,H/2,j-.39,.24,H,.24),M(O,d,Re,H/2,j-.27,.16,H,.1),M(O,b,Re,3.16,j-.203,.08,2.3,.06);for(let P of s)G(O,u,Re,H-1.25,Re+P*.63,H-.21,j-.39,.116)}if(B(O,se,V,H,.34),M(O,d,0,H-.472,j,se,.452,.17),M(O,b,0,H-.708,j,se,.081,.14),U)N(O,6,5.5,H+.21);else{for(let we of s)N(C(O,we*9.18,0,-.49),6.5,3.67,H+.21);for(let we=0;we<44;we++){let Re=(se-.68)*(we/43-.5);M(O,m,Re,H+.24,j-1.16,.15,.3,1.97)}}let ce=U?7:9;for(let we=0;we<ce;we++){let Re=(se-4.35)*(we/(ce-1)-.5);ve(O,Re,j+2.52,we!==(ce-1)/2,we%2===0)}}function Ve(){let W=_("Garden caf\xE9",1100,904,.259),q=32.5,ee=14.45,se=4.7;ke(W,q,0,ee),M(W,o,0,se/2,3.73,q-1.86,se,5.5),J(C(W,0,.27,6.535),q-2.32,se-.68,16),J(C(W,0,.27,.93,e),q-2.32,se-.68,16);for(let U of s)J(C(W,U*15.36,.27,3.69,U*e/2),5.35,se-.68,3);let E=C(W,0,0,1.91);he(E,q+.61,11.03,se,1.39,h);for(let U=0;U<=8;U++){let O=(q-.79)*(U/8-.5);for(let V of[-3.02,6.99])M(W,u,O,se/2,V,.24,se,.24),M(W,m,O,se/2,V,.37,se-.21,.17),M(W,b,O,se-.38,V,.31,.23,.36);M(W,m,O,se-.245,.67,.24,.254,14.22)}for(let U=0;U<35;U++){let O=(q-.39)*(U/34-.5);M(W,m,O,se-.04,-4.98,.13,.18,3.17)}M(W,m,0,se-.33,-6.31,q,.31,.19),M(W,b,0,se-.441,-6.406,q-.36,.07,.08);for(let U of[-15.855,-7.93,7.93,15.855])M(W,m,U,2.16,-6.31,.23,4.3,.23);for(let U=0;U<8;U++){let O=(U-3.5)*3.94;for(let V of[-1.04,-4.77])ve(W,O,V,!1,U%2===0);F(W,u,O,3.93,-6.31,.035,.82),F(W,g,O,3.56,-6.31,.28,.13),F(W,b,O,3.32,-6.31,.232,.36),F(W,g,O,3.12,-6.31,.24,.085)}}function re(W,q,ee,se,E,U,O){let V=_(W,q,ee,se),H=3.64;M(V,O,0,H/2,0,E,H,U),M(V,A,0,.1,0,E+.31,.29,U+.32),B(V,E+.36,U+.36,H);for(let ne of s){let j=C(V,ne*(E/2+.027),0,0,ne*e/2);for(let ce of s)M(j,u,ce*U/4,1.43,0,1.46,2.74,.12),M(j,y,ce*U/4,1.38,.081,1.18,2.55,.1),M(j,g,ce*U/4+.44,1.35,.151,.05,.52,.085),M(j,b,ce*U/4,3,0,1.88,.11,.29);M(V,u,0,2.57,ne*U/2,E*.67,.75,.2),M(V,I,0,2.57,ne*(U/2+.1),E*.62,.55,.11)}for(let ne=0;ne<15;ne++)M(V,m,0,H+.25,(ne-7)*.18,E-.26,.21,.1)}function ae(){if(typeof document>"u")return null;let W=document.createElement("canvas");W.width=1024,W.height=256;let q=W.getContext("2d"),ee="\u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0646\u0635\u0631";q.direction="rtl",q.textAlign="center";let se="800 162px Cairo, Arial, sans-serif",E=new si(W);function U(){q.clearRect(0,0,W.width,W.height),q.save(),q.font=se;let V=q.measureText(ee);q.fillStyle="#fff4cc";let H=Math.min(933/V.width,208/(V.actualBoundingBoxAscent+V.actualBoundingBoxDescent));q.translate(512,128),q.scale(H,H),q.fillText(ee,0,(V.actualBoundingBoxAscent-V.actualBoundingBoxDescent)*.5),q.restore(),E.needsUpdate=!0}U(),document.fonts&&!document.fonts.check(se,ee)&&document.fonts.load(se,ee).then(U,()=>{}),E.colorSpace=Tt,E.anisotropy=4;let O=a(16773580,.8,0,!0);return O.map=E,O.alphaTest=.21,O}function Te(){let W=_("Victory Garden entrance",890,1055,.244),q=5.7,ee=ae(),se=new Gt(5.62,1.39);M(W,A,0,.04,0,28.7,.125,8.52),M(W,l,0,4.55,0,10.96,2.13,1.32),M(W,o,0,q-.07,0,11.38,.27,1.73),M(W,g,0,q+.097,0,11.17,.086,1.64);for(let E of s){for(let[V,H]of[[3.06,1.56],[5.3,.54]])M(W,f,E*V,1.8,0,H,3.6,1.32),M(W,c,E*V,.29,0,H+.07,.59,1.39);let U=C(W,E*9.95,0,.13);M(U,f,0,2.11,0,8.88,4.23,7.72),B(U,9.07,7.96,4.22,.185);for(let V of s){let H=C(U,0,0,V*3.88,V>0?0:e);M(H,c,0,.28,0,8.91,.54,.12);for(let ne of s)M(H,u,ne*2.12,1.55,.045,1.31,2.97,.17),M(H,I,ne*2.12,1.56,.112,1.12,2.73,.13),M(H,b,ne*2.12,3.18,.079,1.48,.089,.17);for(let ne of[-.23,0,.23])for(let j of s)G(H,g,ne,1.27,ne+j*2.54,4,.058,.047,.058);M(H,g,0,3.89,.077,8.89,.111,.14)}let O=C(W,0,0,E*.66,E===1?0:e);M(O,x,0,4.64,.06,10.85,1.72,.19),M(O,b,0,3.64,.18,10.68,.132,.48),M(O,g,0,5.44,.157,10.63,.065,.093),ee&&v(O,se,ee,0,4.63,.198);for(let V of s){M(O,c,V*2.334,1.82,.121,.16,3.69,.29),M(O,b,V*2.482,1.97,.105,.088,3.28,.108),M(O,g,V*3.94,4.63,.174,2.37,.069,.081);for(let H of[0,e/4])M(O,g,V*3.94,4.63,.202,.457,.457,.079).rotation.z=H;for(let H of[0,.28,.56]){let ne=V*(3.09+H);for(let j of s)G(O,g,ne,1.93,ne-V*.47,1.93+j*.98,.086,.062)}}}}K(),re("West lodge",113,520,-.21,6.2,9.85,d),re("Garden lodge",1170,390,.018,6.53,9.04,o),le(),Xe("West terrace",645,83,26.4,6,!0),Xe("East terrace",1010,118,35.1,8,!1),Ve(),Te()}var hn=Qs.clamp;function C_(i,e){let t=new Map;e.updateMatrixWorld(!0);function n(s){if(s.userData.dynamic||s.isInstancedMesh||s.isPoints){s.removeFromParent(),i.add(s);return}if(s.isMesh){let a=s.material.uuid+Object.keys(s.geometry.attributes).sort().join()+!!s.geometry.index;t.has(a)||t.set(a,{mat:s.material,geos:[]}),t.get(a).geos.push(s.geometry.clone().applyMatrix4(s.matrixWorld))}for(let a of[...s.children])n(a)}n(e);let r=[];for(let{mat:s,geos:a}of t.values()){let o=dn(i,dl(a),s);o.castShadow=!s.transparent&&!s.userData.night,o.receiveShadow=!0,s.userData.night&&(s.emissive.set(s.color.b>s.color.r?"#ffc880":"#ffb95d"),r.push([s,s.color.r>.68?1.56:s.color.b>s.color.r?.55:.23]))}return r}function R_(i,e){let t=un("#d5c7ab"),n=un("#e6dcc3"),r=un("#525b50"),s=un("#f6ecd2");for(let[o,c,l,f,u]of[[-350,-364,14,165,!0],[-360,1465,14,154,!0],[-410,-200,12,164,!1],[1640,-235,12,166,!1]])for(let h=0;h<l;h++){let d=Pt(o+(u?h*f:Fe(-65,65))),x=It(c+(u?Fe(-65,65):h*f)),g=Fe(7,22),m=Fe(10,18),p=Fe(12,21);Ft(i,Qt([t,n]),d,g/2,x,m,g,p),Ft(i,s,d,g,x,m+.5,.4,p+.5),Ft(i,t,d+4,g+1.23,x,4,2.4,6);for(let A=2;A<g-1;A+=3.8)Ft(i,r,d,A,x,m+.1,1.14,p+.1),Ft(i,t,d,A-.73,x,m+.7,.33,p+.7);for(let A=0;A<m-1;A+=3.4)Ft(i,n,d-m/2+A,g/2,x,.87,g,p+.2)}for(let[o,c]of[[[36,1085],[746,1103]],[[1014,1092],[1236,1072]],[[76,327],[144,57]],[[1247,293],[1225,811]],[[217,55],[494,54]]]){let l=Hn(...o),f=Hn(...c),u=f.clone().sub(l),h=u.length(),d=-Math.atan2(u.z,u.x),x=l.clone().lerp(f,.5);for(let g of[.22,1.44])Ft(i,g===.22?t:r,x.x,g,x.z,h,g===.22?.44:.069,g===.22?.4:.075,d);for(let g=0;g<h;g+=.28){let m=l.clone().lerp(f,g/h);Ft(i,r,m.x,.92,m.z,.05,1.35,.052,d)}}let a=["#f5f4e3","#e6dec3","#815e4c","#f0b439","#455359","#a39f8e"].map(o=>un(o));for(let o=0;o<4;o++)for(let c=0;c<16;c++){let l=Qt([-43,-20,20,43]),f=-235+c*108+Fe(-28,28),u=Hn(...[[f,-68+f*.082+l],[f,1184-.016*f+l],[-108+l,f],[1332+l,f]][o]),h=new At;h.position.copy(u),h.rotation.y=o<2?-.08:o===2?1.44:1.55,i.add(h);let d=Qt(a);Ft(h,d,0,.61,0,4.27,.85,1.91),Ft(h,r,0,1.2,0,2.65,.63,1.73),Ft(h,d,0,1.55,0,2.32,.13,1.67)}}function Nh(i,e,t,n,r){let s=matchMedia("(max-width:760px)").matches,a=matchMedia("(prefers-reduced-motion: reduce)").matches,o=new fl({canvas:i,antialias:!0,powerPreference:"high-performance",alpha:!1});o.shadowMap.enabled=!0,o.shadowMap.type=uo,o.shadowMap.autoUpdate=!1,o.shadowMap.needsUpdate=!0;let c=new As,l=new Vt(39,1,.25,880),f=new At,u=new Vr("#fff0cb",2.45);u.position.set(-80,118,-66),u.castShadow=!0,u.shadow.mapSize.setScalar(s?2048:4096),Object.assign(u.shadow.camera,{left:-118,right:118,bottom:-118,top:118,near:12,far:321}),u.shadow.camera.updateProjectionMatrix(),u.shadow.bias=-22e-5,u.shadow.normalBias=.044,c.add(u);let h=new Gs("#fffce9","#cab68b",1.57);c.add(h);let d=new Vr("#c6e7ff",.37);d.position.set(1,.54,.67),c.add(d),c.fog=new Ts("#fdf4d7",150,320),c.background=new ze("#fdf4d7");let x=Eh(f,s);Rh(f,x,s);let g=Ph(f,x),m=Fh(f);Bh(f),R_(f,x),Ch(f,x);let p=C_(c,f),A=new ze("#fdf6e4"),w=new ze("#132338"),y=new ze("#fff3df"),I=new ze("#89bcff"),b=new ze("#82a7ff"),S=null,C=0,_=0,v=0,M=0,F=!0,G=0,$=0,B=null,N=!1,J=new D,z=()=>v/M,K=()=>({x:-8,z:13,y:1,d:z()<.92?hn(133/z(),192,276):Math.max(192,244/z()),a:z()<.92?1.38:-.21,h:z()<.92?.849:.759,ox:0,oy:0,f:0});function he(){v=i.clientWidth,M=i.clientHeight;let L=Math.min(window.devicePixelRatio||1,s?2:1.5,Math.sqrt(4e6/(v*M)));o.setPixelRatio(L),o.setSize(v,M,!1),l.aspect=z(),l.fov=z()<.92?53:39,l.updateProjectionMatrix(),F=!0}he();let le=K(),ve={...le},ke=!0,Xe=L=>{ve={...L},F=!0};function Ve(L,Z=1100){L.a=le.a+Math.atan2(Math.sin(L.a-le.a),Math.cos(L.a-le.a)),B={start:performance.now(),from:{...le},duration:a?1:Z,arc:L.d<108&&le.d<108?Math.min(18,.27*Math.hypot(L.x-le.x,L.z-le.z)):0},Xe(L)}function re(L,{side:Z=0,near:oe=!1,duration:Q}={}){if(S=null,ke=!L,!L){Ve(K(),Q);return}let[_e,de,Ee,Ce,ue,ye]=oe?L.near:L.camera,Oe=v<=760&&!(v>M&&M<=520);Ve({x:Pt(_e),z:It(de),y:Ee,a:ue,h:ye,f:0,d:Ce*(Oe?oe?1.15:hn(.86/z(),1.28,2):hn(1.5/z(),1,1.35)),ox:Oe?0:Z*Math.min(.23,210/v),oy:Oe&&Z?-.148:0},Q)}let ae=sr([[866,1033],[839,981],[812,896],[774,774],[739,666],[752,631],[785,606],[818,558],[826,507],[813,450],[805,422],[825,399],[883,361],[947,331],[1008,312],[1061,302],[1133,295],[1176,294]]),Te=ae.getLength();function W(){let{u:L,yaw:Z,pitch:oe}=S,Q=ae.getPointAt(L),_e=ae.getPointAt(Math.min(1,L+.092)),de=ae.getPointAt(Math.max(0,L-.04)),Ee=Math.exp(-Math.pow((L-.505)/.09,2)),Ce=Math.atan2(de.x-_e.x,de.z-_e.z)+Z+1.37*Ee,ue=hn(.035-.075*Ee+oe,-1.21,1.21),ye=4;return{x:Q.x-ye*Math.cos(ue)*Math.sin(Ce),z:Q.z-ye*Math.cos(ue)*Math.cos(Ce),y:1.75-ye*Math.sin(ue),d:ye,h:ue,a:Ce,ox:0,oy:0,f:1}}function q(){ke=!1,S={u:0,yaw:0,pitch:0,running:!a},Ve(W(),1800),r(0,S.running)}function ee(L,Z){S&&(L==="toggle"&&(S.u>=.9999&&(S.u=0,S.yaw=0,S.pitch=0,Ve(W(),1350)),S.running=!S.running),(L==="scrub"||L==="step")&&(S.running=!1,S.u=hn(L==="scrub"?Z:S.u+Z,0,1),B=null),L==="look"&&(S.yaw=0,S.pitch=0),F=!0,r(S.u,S.running))}function se(){B&&(Xe(le),B=null),ke=!1,F=!0,t?.()}function E(L,Z){let oe=ve.d*1.52/M*Math.tan(l.fov*Math.PI/360),Q=ve.a,_e=L*oe,de=Z*oe/Math.max(.35,Math.sin(ve.h));ve.x=hn(ve.x-_e*Math.cos(Q)-de*Math.sin(Q),-94,68),ve.z=hn(ve.z+_e*Math.sin(Q)-de*Math.cos(Q),-64,71)}function U(L,Z){if(S){S.yaw-=L*.005,S.pitch=hn(S.pitch+Z*.004,-1.17,1.17);return}ve.a-=L*.005,ve.h=hn(ve.h+Z*.004,.105,1.558)}function O(L){if(S){ee("step",-.12*Math.log(L));return}se(),ve.d=hn(ve.d*L,6,z()<.92?358:276)}let V=new Map,H=new qs,ne=new _n(new D(0,1,0),0),j;function ce(L,Z){H.setFromCamera({x:L/v*2-1,y:1-Z/M*2},l);let oe=[0,3.8].map(Q=>{ne.constant=-Q;let _e=H.ray.intersectPlane(ne,new D);return _e?[_e.x*ct+710,_e.z*ct+515]:[-999,-999]});n?.(oe)}i.addEventListener("contextmenu",L=>L.preventDefault()),i.addEventListener("touchmove",L=>{L.cancelable&&L.preventDefault()},{passive:!1}),i.addEventListener("pointerdown",L=>{j=V.size===0&&L.button===0?[L.clientX,L.clientY]:null,i.setPointerCapture(L.pointerId),V.set(L.pointerId,[L.clientX,L.clientY]),i.classList.add("grabbing")}),i.addEventListener("pointermove",L=>{if(!V.has(L.pointerId))return;let[Z,oe]=V.get(L.pointerId),Q=L.clientX-Z,_e=L.clientY-oe;if(!(!Q&&!_e)){if(j&&Math.hypot(L.clientX-j[0],L.clientY-j[1])>5&&(j=null),se(),V.size===2){let[de,Ee]=[...V].find(([Ce])=>Ce!==L.pointerId)[1];O(hn(Math.hypot(de-Z,Ee-oe)/Math.max(1,Math.hypot(de-L.clientX,Ee-L.clientY)),.7,1.5)),S||E(Q/2,_e/2)}else!S&&(L.buttons===2||L.buttons===4||L.shiftKey)?E(Q,_e):U(Q,_e);V.set(L.pointerId,[L.clientX,L.clientY])}});let we=L=>{j&&L.type==="pointerup"&&L.detail<2&&ce(...j),j=null,V.delete(L.pointerId),V.size||i.classList.remove("grabbing")};for(let L of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(L,we);i.addEventListener("wheel",L=>{L.preventDefault(),O(Math.exp(hn(L.deltaY*.0012,-.38,.38)))},{passive:!1}),i.addEventListener("dblclick",L=>{S||(se(),E(v*.5-L.clientX,M*.5-L.clientY),O(.62))});function Re(L,Z){se(),U(L,Z)}let P=L=>(J.copy(L).project(l),[(J.x*.5+.5)*v,(-J.y*.5+.5)*M,J.z<1&&J.z>0]);function T(L){if(requestAnimationFrame(T),document.hidden||N)return;let Z=Math.max(.001,Math.min(.08,(L-G)/1e3));if(S&&!B){S.running&&(S.u=Math.min(1,S.u+Z*2.35/Te),S.u===1&&(S.running=!1),r(S.u,S.running),F=!0);let De=W();De.a=le.a+Math.atan2(Math.sin(De.a-le.a),Math.cos(De.a-le.a)),ve=De}let oe=F||B||C!==_;if(!oe&&(a||L-G<32))return;G=L,$+=Z;let Q=1-Math.pow(7e-6,Z);if(F=!1,B){let De=hn((L-B.start)/B.duration,0,1),k=De*De*De*(10+De*(6*De-15));for(let me in ve)le[me]=Qs.lerp(B.from[me],ve[me],k);le.d+=B.arc*Math.sin(Math.PI*k),De===1&&(B=null)}else for(let De in ve){let k=ve[De]-le[De];Math.abs(k)<15e-5||a?le[De]=ve[De]:(le[De]+=k*Q,F=!0)}Math.abs(C-_)<.001||a?_=C:_+=(C-_)*(1-Math.exp(-Z*5.7));let _e=_,{x:de,y:Ee,z:Ce,a:ue,h:ye,d:Oe,ox:Ne,oy:Se}=le;l.position.set(de+Math.sin(ue)*Oe*Math.cos(ye),Ee+Oe*Math.sin(ye),Ce+Math.cos(ue)*Oe*Math.cos(ye)),l.lookAt(de,Ee,Ce),l.fov=Qs.lerp(z()<.92?53:39,z()<.92?82:67,le.f),l.setViewOffset(v,M,-Ne*v,-Se*M,v,M),l.updateMatrixWorld(),c.fog.near=Oe*.945,c.fog.far=Oe+(s?87:99),c.fog.color.copy(A).lerp(w,_e),c.background.copy(c.fog.color),h.color.copy(y).lerp(b,_e),h.intensity=1.49-1.16*_e,u.intensity=2.57-2.39*_e,u.color.copy(y).lerp(I,_e),d.intensity=.42-_e*.3,x.material.emissiveIntensity=.94*_e;for(let[De,k]of p)De.emissiveIntensity=_e*k;g(a?0:$,_e),m(a?0:$,_e),o.render(c,l),oe&&e(P,le,_e)}return window.addEventListener("resize",()=>{he(),ke&&(Xe(K()),le={...ve},B=null)}),requestAnimationFrame(T),{focus:re,zoom:O,rotate:Re,project:P,beginWalk:q,updateWalk:ee,reset:()=>re(null),night(L){C=+L,F=!0},pause(L){N=L,F=!0},get stats(){return o.info.render},get state(){return le}}}/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var af=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var of=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var lf=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var cf=[["path",{d:"M10 10h4"}],["path",{d:"M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3"}],["path",{d:"M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z"}],["path",{d:"M22 16H2"}],["path",{d:"M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z"}],["path",{d:"M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ff=[["path",{d:"M19 3H5"}],["path",{d:"M21 13V5"}],["path",{d:"M21 5a2 2 0 0 0-2-2"}],["path",{d:"M3 19a2 2 0 0 0 2 2"}],["path",{d:"M3 5v14"}],["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"m16 19 2 2 4-4"}],["path",{d:"M16 2v3"}],["path",{d:"M3 9h18"}],["path",{d:"M5 21h7.5"}],["path",{d:"M8 2v3"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var uf=[["path",{d:"M8 2v3"}],["path",{d:"M16 2v3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M8 13h.01"}],["path",{d:"M12 13h.01"}],["path",{d:"M16 13h.01"}],["path",{d:"M8 17h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M16 17h.01"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var df=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var hf=[["path",{d:"M18 6 7 17l-5-5"}],["path",{d:"m22 10-7.5 7.5L13 16"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var pf=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var mf=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var xf=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var gf=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var xl=[["path",{d:"M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var _f=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6h4"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var vf=[["path",{d:"M10 2v2"}],["path",{d:"M14 2v2"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"}],["path",{d:"M6 2v2"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var yf=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Mf=[["path",{d:"M10 21H2"}],["path",{d:"M10 3H7a2 2 0 0 0-2 2v16"}],["path",{d:"M14 12h.01"}],["path",{d:"M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z"}],["path",{d:"M22 21h-3"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Sf=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var gl=[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3 2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var bf=[["path",{d:"m15 15 6 6"}],["path",{d:"m15 9 6-6"}],["path",{d:"M21 16v5h-5"}],["path",{d:"M21 8V3h-5"}],["path",{d:"M3 16v5h5"}],["path",{d:"m3 21 6-6"}],["path",{d:"M3 8V3h5"}],["path",{d:"M9 9 3 3"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var wf=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Tf=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Af=[["path",{d:"M6 22V2.8a.8.8 0 0 1 1.17-.71l11.38 5.69a.8.8 0 0 1 0 1.44L6 15.5"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ef=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Cf=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Rf=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Pf=[["path",{d:"M12 13V2l8 4-8 4"}],["path",{d:"M20.561 10.222a9 9 0 1 1-12.55-5.29"}],["path",{d:"M8.002 9.997a5 5 0 1 0 8.9 2.02"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var If=[["path",{d:"M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var _l=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Lf=[["path",{d:"m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"}],["path",{d:"M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"}],["circle",{cx:"13",cy:"7",r:"1",fill:"currentColor"}],["rect",{x:"8",y:"2",width:"14",height:"14",rx:"2"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Df=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var vl=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Uf=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var yl=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ff=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Bf=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Nf=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Of=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var kf=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var zf=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Vf=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ml=[["path",{d:"M5 3v16h16"}],["path",{d:"m5 19 6-6"}],["path",{d:"m2 6 3-3 3 3"}],["path",{d:"m18 16 3 3-3 3"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Hf=[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Gf=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}],["path",{d:"m8 9 3 3-3 3"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Wf=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var qf=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Xf=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Yf=[["path",{d:"M22 14a8 8 0 0 1-8 8"}],["path",{d:"M18 11v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2"}],["path",{d:"M14 10V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1"}],["path",{d:"M10 9.5V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v10"}],["path",{d:"M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $f=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Zf=[["path",{d:"M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15"}],["circle",{cx:"18",cy:"19",r:"3"}],["circle",{cx:"6",cy:"5",r:"3"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Jf=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Kf=[["path",{d:"M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}],["path",{d:"M3 4v16"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Qf=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var jf=[["path",{d:"M12 9V3"}],["path",{d:"m15 6-3 3-3-3"}],["path",{d:"M16 17a4 4 0 0 0-8 0"}],["path",{d:"m19.07 9.93-1.41 1.41"}],["path",{d:"M2 17h2"}],["path",{d:"M20 17h2"}],["path",{d:"M22 21H2"}],["path",{d:"m4.93 9.93 1.41 1.41"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var eu=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M2 12A10 10 0 0 0 12 2"}],["path",{d:"M22 12a10 10 0 0 0-10 10"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Sl=[["path",{d:"M3 5h18"}],["path",{d:"M3 12h18"}],["path",{d:"M3 19h18"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var tu=[["path",{d:"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"}],["path",{d:"M13 5v2"}],["path",{d:"M13 17v2"}],["path",{d:"M13 11v2"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var nu=[["path",{d:"M8 19a4 4 0 0 1-2.24-7.32A3.5 3.5 0 0 1 9 6.03V6a3 3 0 1 1 6 0v.04a3.5 3.5 0 0 1 3.24 5.65A4 4 0 0 1 16 19Z"}],["path",{d:"M12 19v3"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var bl=[["path",{d:"M18 21a8 8 0 0 0-16 0"}],["circle",{cx:"10",cy:"8",r:"5"}],["path",{d:"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var wl=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var iu=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ru=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var su=[["path",{d:"M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"}],["path",{d:"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"}],["path",{d:"M6 13h12"}],["path",{d:"M6 17h12"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var au=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var P_={Link2:yl,Footprints:Rf,ArrowRight:of,ArrowLeft:af,ChevronLeft:xf,ChevronRight:gf,ChevronDown:mf,Check:pf,CalendarDays:uf,Globe2:gl,Compass:yf,Map:Bf,MapPin:Ff,Play:qf,CirclePlay:xl,Sun:Qf,Moon:zf,Volume2:iu,VolumeX:ru,Maximize:Nf,Minimize:Of,Plus:Xf,Minus:kf,RotateCcw:$f,Scan:Jf,Layers:vl,Eye:Tf,EyeOff:wf,X:au,Pause:Wf,DoorOpen:Mf,Coffee:vf,Goal:Pf,TennisBall:eu,Warehouse:su,Flower2:Ef,TreeDeciduous:nu,FlagTriangleRight:Af,Utensils:wl,Move3d:Ml,Route:Zf,Focus:Cf,Camera:df,Images:Lf,Expand:bf,Mouse:Vf,Pointer:Yf,Hand:If,Info:Df,UsersRound:bl,Clock3:_f,Download:Sf,CheckCheck:hf,LayoutGrid:Uf,Binoculars:cf,ArrowUpRight:lf,StepForward:Kf,Home:_l,CalendarCheck2:ff,Ticket:tu,AlignJustify:Sl,PanelRightClose:Gf,Move:Hf,Sunset:jf},I_={Dial:'<circle cx="12" cy="12" r="10.6" stroke-width="1"/><path d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.6 4.6l1 1m12.8 12.8 1 1m0-14.8-1 1M5.6 18.4l-1 1" stroke-width="1.15"/><g class="needle" stroke="none"><path fill="currentColor" d="M12 4 15 12 12 20 9 12Z"/><path fill="var(--needle,#ba713b)" d="m12 4 3 8-3-1-3 1Z"/><circle cx="12" cy="12" r="1" fill="#fffbed"/></g>',Mosque:'<path d="M2 21h20M3 21V8h4v13M3 8V6l2-4 2 4v2M7 14h14v7M8 14c-1-4 3-5 6-8 3 3 7 4 6 8M14 6V3M12 21v-2a2 2 0 0 1 4 0v2"/>',Arch:'<path d="M2 21V12a10 10 0 1 1 20 0v9m-17 0v-8a7 7 0 1 1 14 0v8m-11 0v-7a4 4 0 0 1 8 0v7"/>',Fountain:'<path d="M2 14h20c-1 4-5 5-10 5s-9-1-10-5ZM8 22h8M12 14V5M9 14C8 8 2 6 2 11M15 14c1-6 7-8 7-3M12 10C10 2 5 1 5 5M12 10c2-8 7-9 7-5"/>'};function Je(i,e=20){let t=I_[i]||P_[i].map(([n,r])=>"<"+n+" "+Object.entries(r).map(([s,a])=>s+'="'+a+'"').join(" ")+"/>").join("");return'<svg class="icon i-'+i+'" width="'+e+'" height="'+e+'" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+t+"</svg>"}var Nt=[{id:"gate",icon:"DoorOpen",name:["Main Gate","\u0627\u0644\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"],kind:"garden",pin:[890,1050,5],small:!0,camera:[887,1023,2,43,-.22,.47],near:[885,1042,2.4,19,.25,.085],text:["Start beneath the garden\u2019s name in Arabic. The brick walk runs between two lines of palms, straight to the fountain.","\u0645\u0646 \u062A\u062D\u062A \u0627\u0633\u0645 \u0627\u0644\u062D\u062F\u064A\u0642\u0629 \u062A\u0628\u062F\u0623 \u0627\u0644\u062C\u0648\u0644\u0629. \u064A\u0642\u0648\u062F\u0643 \u0627\u0644\u0645\u0645\u0631\u0651 \u0627\u0644\u0645\u0631\u0635\u0648\u0641 \u0628\u064A\u0646 \u0635\u0641\u0651\u064A\u0646 \u0645\u0646 \u0627\u0644\u0646\u062E\u064A\u0644 \u0625\u0644\u0649 \u0633\u0627\u062D\u0629 \u0627\u0644\u0646\u0627\u0641\u0648\u0631\u0629."]},{id:"fountain",icon:"Fountain",name:["Fountain Plaza","\u0633\u0627\u062D\u0629 \u0627\u0644\u0646\u0627\u0641\u0648\u0631\u0629"],kind:"garden",pin:[710,515,7.1],camera:[710,515,2,42,.35,.55],near:[710,516,2.8,23,-.52,.07],text:["Every path meets at the fountain. Look down to see the rings in the stonework, then switch to night to watch the water light up.","\u0647\u0646\u0627 \u062A\u0644\u062A\u0642\u064A \u0645\u0645\u0631\u0627\u062A \u0627\u0644\u062D\u062F\u064A\u0642\u0629. \u062A\u0623\u0645\u0651\u0644 \u062F\u0648\u0627\u0626\u0631 \u0627\u0644\u062D\u062C\u0631 \u0645\u0646 \u0627\u0644\u0623\u0639\u0644\u0649\u060C \u062B\u0645 \u062C\u0631\u0651\u0628 \u0627\u0644\u0645\u0634\u0647\u062F \u0627\u0644\u0644\u064A\u0644\u064A \u0644\u062A\u0631\u0649 \u0627\u0646\u0639\u0643\u0627\u0633 \u0627\u0644\u0623\u0636\u0648\u0627\u0621 \u0639\u0644\u0649 \u0627\u0644\u0645\u064A\u0627\u0647."]},{id:"grove",icon:"TreeDeciduous",name:["Petal Gardens","\u062D\u062F\u0627\u0626\u0642 \u0627\u0644\u0628\u062A\u0644\u0627\u062A"],kind:"garden",pin:[1050,579,3.8],camera:[995,548,1,55,-.56,.86],near:[969,610,1.2,21,.14,.61],text:["From above, the lawns open like petals around the plaza. Follow the curved paths to find the blue, green and coral benches tucked between the trees.","\u0645\u0646 \u0627\u0644\u0623\u0639\u0644\u0649 \u062A\u0628\u062F\u0648 \u0627\u0644\u0645\u0633\u0627\u062D\u0627\u062A \u0627\u0644\u062E\u0636\u0631\u0627\u0621 \u0643\u0628\u062A\u0644\u0627\u062A \u0632\u0647\u0631\u0629 \u062D\u0648\u0644 \u0627\u0644\u0633\u0627\u062D\u0629. \u0627\u062A\u0628\u0639 \u0627\u0644\u0645\u0645\u0631\u0627\u062A \u0627\u0644\u0645\u0646\u062D\u0646\u064A\u0629 \u0644\u062A\u062C\u062F \u0627\u0644\u0645\u0642\u0627\u0639\u062F \u0627\u0644\u0645\u0644\u0648\u0651\u0646\u0629 \u0628\u064A\u0646 \u0627\u0644\u0623\u0634\u062C\u0627\u0631."]},{id:"avenue",icon:"Arch",name:["Golden Arches","\u0645\u0645\u0631\u0651 \u0627\u0644\u0623\u0642\u0648\u0627\u0633"],kind:"garden",pin:[1066,303,4],camera:[1050,303,1.5,33,.52,.52],near:[1068,302,1.83,19.5,-1.36,.055],text:["A sequence of gold hoops follows the curve of the garden. Take a closer look from the entrance to the tunnel, especially after dark.","\u062A\u0645\u062A\u062F\u0651 \u0627\u0644\u0623\u0642\u0648\u0627\u0633 \u0627\u0644\u0630\u0647\u0628\u064A\u0629 \u0645\u0639 \u0627\u0646\u062D\u0646\u0627\u0621\u0629 \u0627\u0644\u0645\u0645\u0631\u0651. \u0627\u0642\u062A\u0631\u0628 \u0645\u0646 \u0645\u062F\u062E\u0644 \u0627\u0644\u0646\u0641\u0642 \u0648\u062C\u0631\u0651\u0628 \u0627\u0644\u0625\u0636\u0627\u0621\u0629 \u0627\u0644\u0644\u064A\u0644\u064A\u0629 \u0644\u062A\u0634\u0627\u0647\u062F \u0627\u0644\u0623\u0642\u0648\u0627\u0633 \u0648\u0647\u064A \u062A\u062A\u0648\u0647\u0651\u062C."]},{id:"terrace",icon:"Utensils",name:["Dining Terraces","\u0634\u0631\u0641\u0627\u062A \u0627\u0644\u0645\u0637\u0627\u0639\u0645"],kind:"food",pin:[727,126,5],photo:"garden-day",proposed:!0,limit:10,small:!0,camera:[810,125,2.4,82,.31,.52],near:[654,132,2,22,1.025,.29],text:["Two open terraces face the garden from the far side of the plaza. The proposed layout pairs shaded dining tables with a view of the central walk.","\u062A\u0637\u0644\u0651 \u0634\u0631\u0641\u062A\u0627\u0646 \u0639\u0644\u0649 \u0627\u0644\u062D\u062F\u064A\u0642\u0629 \u0645\u0646 \u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0633\u0627\u062D\u0629. \u064A\u0636\u0645\u0651 \u0627\u0644\u062A\u0635\u0648\u0651\u0631 \u0627\u0644\u0645\u0642\u062A\u0631\u062D \u0637\u0627\u0648\u0644\u0627\u062A \u0645\u0638\u0644\u0651\u0644\u0629 \u0644\u062A\u0646\u0627\u0648\u0644 \u0627\u0644\u0637\u0639\u0627\u0645 \u0628\u0625\u0637\u0644\u0627\u0644\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0645\u0631\u0651 \u0627\u0644\u0631\u0626\u064A\u0633\u064A."]},{id:"pavilion",icon:"Mosque",name:["Mosque","\u0627\u0644\u0645\u0633\u062C\u062F"],kind:"worship",pin:[236,404,8],camera:[238,399,4,36,2.52,.49],near:[240,409,3.55,27,-.39,.145],text:["The mosque\u2019s slender minaret rises above the trees. At night, warm light filters through the geometric patterns on the fa\xE7ade.","\u062A\u0631\u062A\u0641\u0639 \u0645\u0626\u0630\u0646\u0629 \u0627\u0644\u0645\u0633\u062C\u062F \u0628\u064A\u0646 \u0623\u0634\u062C\u0627\u0631 \u0627\u0644\u062D\u062F\u064A\u0642\u0629. \u0648\u0639\u0646\u062F \u0627\u0644\u0645\u0633\u0627\u0621\u060C \u064A\u062A\u0633\u0644\u0651\u0644 \u0627\u0644\u0636\u0648\u0621 \u0627\u0644\u062F\u0627\u0641\u0626 \u0639\u0628\u0631 \u0627\u0644\u0632\u062E\u0627\u0631\u0641 \u0627\u0644\u0647\u0646\u062F\u0633\u064A\u0629 \u0644\u0644\u0648\u0627\u062C\u0647\u0629."]},{id:"hall",icon:"Warehouse",name:["Garden Hall","\u0642\u0627\u0639\u0629 \u0627\u0644\u062D\u062F\u064A\u0642\u0629"],kind:"events",pin:[294,615,7.4],small:!0,proposed:!0,limit:60,camera:[295,610,3,44,.68,.46],near:[330,650,2.45,19,1.15,.22],text:["The long hall beside the running track could host workshops, small exhibitions or private gatherings, with room to step outside between sessions.","\u062A\u0642\u0639 \u0627\u0644\u0642\u0627\u0639\u0629 \u0628\u0645\u062D\u0627\u0630\u0627\u0629 \u0645\u0633\u0627\u0631 \u0627\u0644\u062C\u0631\u064A. \u0646\u0642\u062A\u0631\u062D \u062A\u062E\u0635\u064A\u0635\u0647\u0627 \u0644\u0648\u0631\u0634 \u0627\u0644\u0639\u0645\u0644 \u0648\u0627\u0644\u0645\u0639\u0627\u0631\u0636 \u0627\u0644\u0635\u063A\u064A\u0631\u0629 \u0648\u0627\u0644\u0644\u0642\u0627\u0621\u0627\u062A \u0627\u0644\u062E\u0627\u0635\u0629 \u0645\u0639 \u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u0627\u0633\u062A\u0631\u0627\u062D\u0629 \u0641\u064A \u0627\u0644\u0647\u0648\u0627\u0621 \u0627\u0644\u0637\u0644\u0642."]},{id:"padel",icon:"TennisBall",name:["Padel Courts","\u0645\u0644\u0627\u0639\u0628 \u0627\u0644\u0628\u0627\u062F\u0644"],kind:"sport",pin:[141,799,3.1],limit:4,camera:[160,810,1,40,-.2,.82],near:[171,846,1.4,12,1.12,.38],text:["The two blue courts sit side by side inside the running loop. Choose a daytime match or bring three friends for an evening game under the lights.","\u064A\u062A\u062C\u0627\u0648\u0631 \u0627\u0644\u0645\u0644\u0639\u0628\u0627\u0646 \u0627\u0644\u0623\u0632\u0631\u0642\u0627\u0646 \u062F\u0627\u062E\u0644 \u0645\u0633\u0627\u0631 \u0627\u0644\u062C\u0631\u064A. \u0627\u062E\u062A\u0631 \u0645\u0628\u0627\u0631\u0627\u0629 \u0646\u0647\u0627\u0631\u064A\u0629 \u0623\u0648 \u0627\u062C\u0645\u0639 \u062B\u0644\u0627\u062B\u0629 \u0645\u0646 \u0623\u0635\u062F\u0642\u0627\u0626\u0643 \u0644\u0645\u0628\u0627\u0631\u0627\u0629 \u0645\u0633\u0627\u0626\u064A\u0629 \u062A\u062D\u062A \u0627\u0644\u0623\u0636\u0648\u0627\u0621."]},{id:"pitch",icon:"Goal",name:["Mini Football","\u0645\u0644\u0639\u0628 \u0643\u0631\u0629 \u0627\u0644\u0642\u062F\u0645"],kind:"sport",pin:[335,805,3],limit:10,photo:"padel",small:!0,proposed:!0,camera:[332,799,1.2,36,-.18,.79],near:[332,799,1.4,20,-.61,.39],text:["An idea for the green court next to padel. An open five-a-side pitch would give two teams a place for a quick match, close to the track.","\u062A\u0635\u0648\u0651\u0631 \u0644\u0644\u0645\u0644\u0639\u0628 \u0627\u0644\u0623\u062E\u0636\u0631 \u0627\u0644\u0645\u062C\u0627\u0648\u0631 \u0644\u0644\u0628\u0627\u062F\u0644. \u0646\u0642\u062A\u0631\u062D \u0645\u0644\u0639\u0628\u0627\u064B \u0645\u0641\u062A\u0648\u062D\u0627\u064B \u0644\u0643\u0631\u0629 \u0627\u0644\u0642\u062F\u0645 \u0627\u0644\u062E\u0645\u0627\u0633\u064A\u0629 \u0644\u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0633\u0631\u064A\u0639\u0629 \u0642\u0631\u0628 \u0645\u0633\u0627\u0631 \u0627\u0644\u062C\u0631\u064A."]},{id:"kart",icon:"FlagTriangleRight",name:["Karting Track","\u0645\u0636\u0645\u0627\u0631 \u0627\u0644\u0643\u0627\u0631\u062A\u064A\u0646\u063A"],kind:"sport",pin:[432,988,1.8],limit:6,camera:[430,980,1,46,-2.945,.707],near:[430,976,1.1,25,-2.62,.28],text:["Follow the karts around the planted island. The circuit has a pair of tight turns, a long straight and a striped finish line.","\u062A\u0627\u0628\u0639 \u0639\u0631\u0628\u0627\u062A \u0627\u0644\u0643\u0627\u0631\u062A\u064A\u0646\u063A \u0648\u0647\u064A \u062A\u062F\u0648\u0631 \u062D\u0648\u0644 \u0627\u0644\u062C\u0632\u064A\u0631\u0629 \u0627\u0644\u0645\u0632\u0631\u0648\u0639\u0629. \u064A\u0636\u0645\u0651 \u0627\u0644\u0645\u0636\u0645\u0627\u0631 \u0645\u0646\u0639\u0637\u0641\u064A\u0646 \u062D\u0627\u062F\u0651\u064A\u0646 \u0648\u0645\u0633\u0627\u0631\u0627\u064B \u0645\u0633\u062A\u0642\u064A\u0645\u0627\u064B \u064A\u0646\u062A\u0647\u064A \u0628\u062E\u0637\u0651 \u0627\u0644\u0648\u0635\u0648\u0644."]},{id:"cafe",icon:"Coffee",name:["Garden Caf\xE9","\u0645\u0642\u0647\u0649 \u0627\u0644\u062D\u062F\u064A\u0642\u0629"],kind:"food",pin:[1101,906,6],limit:8,proposed:!0,camera:[1100,899,2,51,-2.61,.51],near:[1100,855,2,23,-2.48,.21],text:["End the walk beside the main gate. This proposed caf\xE9 opens onto the lawns, with tables beneath a timber pergola for coffee and an unhurried conversation.","\u0627\u062E\u062A\u062A\u0645 \u062C\u0648\u0644\u062A\u0643 \u0642\u0631\u0628 \u0627\u0644\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629. \u064A\u0637\u0644\u0651 \u0627\u0644\u0645\u0642\u0647\u0649 \u0627\u0644\u0645\u0642\u062A\u0631\u062D \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u0627\u062D\u0627\u062A \u0627\u0644\u062E\u0636\u0631\u0627\u0621 \u0645\u0639 \u0637\u0627\u0648\u0644\u0627\u062A \u062A\u062D\u062A \u0639\u0631\u064A\u0634\u0629 \u062E\u0634\u0628\u064A\u0629 \u0644\u0641\u0646\u062C\u0627\u0646 \u0642\u0647\u0648\u0629 \u0648\u062C\u0644\u0633\u0629 \u0647\u0627\u062F\u0626\u0629."]}],Tl={garden:["Garden walks","\u0646\u0632\u0647\u0627\u062A"],sport:["Sports","\u0631\u064A\u0627\u0636\u0629"],food:["Dining","\u0645\u0637\u0627\u0639\u0645 \u0648\u0645\u0642\u0627\u0647\u064D"],events:["Events","\u0641\u0639\u0627\u0644\u064A\u0627\u062A"],worship:["Worship","\u062F\u0648\u0631 \u0627\u0644\u0639\u0628\u0627\u062F\u0629"]},Al=Nt.filter(i=>i.limit).sort((i,e)=>["padel","kart","pitch","cafe","terrace","hall"].indexOf(i.id)-["padel","kart","pitch","cafe","terrace","hall"].indexOf(e.id));var L_=i=>[i.getFullYear(),String(i.getMonth()+1).padStart(2,"0"),String(i.getDate()).padStart(2,"0")].join("-"),ou=i=>{let e=new Date;return e.setDate(e.getDate()+i),L_(e)},D_=["10:00","12:00","14:00","16:00","18:00","20:00"],U_=(i,e)=>new Date(i+"T12:00:00").toLocaleDateString(e?"ar-SY":gardenLocale.code==="de"?"de-DE":"en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"}),Ot,qn;function Oh(i,e,t,n){let r=Pe,s=bn;t!==void 0&&(Ot={venue:t?.limit?t.id:Al[0].id,date:ou(1),time:"16:00",guests:2});let a=f=>i.querySelector(f),o=r("Demo only. Times are examples. No reservation will be sent.","\u062A\u062C\u0631\u0628\u0629 \u062A\u0648\u0636\u064A\u062D\u064A\u0629 \u0641\u0642\u0637. \u0627\u0644\u0623\u0648\u0642\u0627\u062A \u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0629 \u0648\u0644\u0646 \u064A\u064F\u0631\u0633\u0644 \u0623\u064A \u062D\u062C\u0632.");function c(){qn=Al.find(h=>h.id===Ot.venue),Ot.guests=Math.min(Ot.guests,qn.limit);let f="media/"+(qn.photo||qn.id)+".webp";i.innerHTML=`<section class="book reserve">
    ${n}<div class="bookhead"><img src="${window.victoryFiles?.[f]||f}" alt="">
    <div class="over">${Je("CalendarDays",16)}${r("Victory Garden","\u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0646\u0635\u0631")}</div>
    <h2>${r("Book a visit","\u0627\u062D\u062C\u0632 \u0632\u064A\u0627\u0631\u0629")}</h2></div>
    <form id="reserve">
     <label>${r("Choose a place","\u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u0643\u0627\u0646")}<span class="select"><select name="venue">${Al.map(h=>'<option value="'+h.id+'" '+(qn===h?"selected":"")+">"+s(h.name)+(h.proposed?r(" \xB7 Proposed"," \xB7 \u0645\u0642\u062A\u0631\u062D"):"")+"</option>").join("")}</select>${Je("ChevronDown",17)}</span></label>
     <div class="formrow"><label>${r("Date","\u0627\u0644\u062A\u0627\u0631\u064A\u062E")}<input type="date" name="date" min="${ou(1)}" required max="${ou(91)}" value="${Ot.date}"></label>
     <div class="guests" role="group" aria-labelledby="guest-label"><b id="guest-label">${r("Guests","\u0639\u062F\u062F \u0627\u0644\u0632\u0648\u0651\u0627\u0631")}</b><span class="counter"><button type="button" aria-label="${r("Remove guest","\u0625\u0646\u0642\u0627\u0635 \u0627\u0644\u0639\u062F\u062F")}" id="less">${Je("Minus",16)}</button><output></output><button type="button" aria-label="${r("Add guest","\u0632\u064A\u0627\u062F\u0629 \u0627\u0644\u0639\u062F\u062F")}" id="more">${Je("Plus",16)}</button></span></div></div>
     <fieldset><legend>${r("Time in Damascus","\u0627\u0644\u0648\u0642\u062A \u0641\u064A \u062F\u0645\u0634\u0642")}</legend><div class="hours" dir="ltr">${D_.map(h=>'<label><input type="radio" name="time" value="'+h+'" '+(Ot.time===h?"checked":"")+"><span>"+h+"</span></label>").join("")}</div></fieldset>
     <p class="note">${Je("Info",17)}${o}</p>
     <button type="submit" class="cta wide">${r("Preview visit pass","\u0645\u0639\u0627\u064A\u0646\u0629 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0632\u064A\u0627\u0631\u0629")}${Je("ArrowRight",18)}</button>
    </form></section>`,a("select").onchange=h=>{Ot.venue=h.target.value,c(),a("select").focus()},a("input[type=date]").oninput=h=>{Ot.date=h.target.value};function u(h=0){Ot.guests=Math.max(1,Math.min(qn.limit,Ot.guests+h)),a("output").value=Ot.guests,a("#less").disabled=Ot.guests===1,a("#more").disabled=Ot.guests===qn.limit}a("#less").onclick=()=>u(-1),a("#more").onclick=()=>u(1),u(),a("fieldset").onchange=h=>{Ot.time=h.target.value},a("form").onsubmit=h=>{h.preventDefault(),l()},i.scrollTop=0}function l(){let f="media/"+(qn.photo||qn.id)+".webp";i.innerHTML=`<section class="book pass">${n}
   <div class="over">${Je("Ticket",18)}${r("Sample visit pass","\u0646\u0645\u0648\u0630\u062C \u0628\u0637\u0627\u0642\u0629 \u0632\u064A\u0627\u0631\u0629")}</div>
   <div class="stub"><img src="${window.victoryFiles?.[f]||f}" alt="">
    <div><small>${r("Victory Garden \xB7 Damascus","\u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0646\u0635\u0631 \xB7 \u062F\u0645\u0634\u0642")}</small><h2>${s(qn.name)}</h2>
    <p>${Je("CalendarDays",18)}${U_(Ot.date,e)}</p>
    <p>${Je("Clock3",18)}<bdi>${Ot.time}</bdi> \xB7 ${r("Damascus time","\u0628\u062A\u0648\u0642\u064A\u062A \u062F\u0645\u0634\u0642")}</p><p>${Je("UsersRound",18)}${r("Guests","\u0639\u062F\u062F \u0627\u0644\u0632\u0648\u0651\u0627\u0631")} &nbsp; ${Ot.guests}</p>
    </div><strong>${r("Preview only \xB7 Not valid for entry","\u0644\u0644\u0645\u0639\u0627\u064A\u0646\u0629 \u0641\u0642\u0637 \xB7 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629 \u0644\u0644\u062F\u062E\u0648\u0644")}</strong>
   </div>
   <button class="cta wide" id="edit">${Je("CalendarDays",18)}${r("Change details","\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644")}</button>
   <button class="link wide" data-act="close">${r("Close preview","\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629")}</button>
   </section>`,a("#edit").onclick=c,a("#edit").focus(),i.scrollTop=0}c()}var Yt,es,kh=!1,zh;function Vh(){if(!kh)return;let i=Yt.currentTime,e=1950+Math.random()*1100;for(let t=0;t<2+Math.random()*3;t++){let n=i+t*.187,r=Yt.createOscillator(),s=Yt.createGain();r.frequency.setValueAtTime(e*.82,n),r.frequency.exponentialRampToValueAtTime(e*1.14,n+.06),r.frequency.exponentialRampToValueAtTime(e*.88,n+.135),s.gain.setValueAtTime(1e-5,n),s.gain.exponentialRampToValueAtTime(.023,n+.035),s.gain.exponentialRampToValueAtTime(1e-5,n+.15),r.connect(s).connect(es),r.start(n),r.stop(n+.16)}zh=setTimeout(Vh,3700+Math.random()*7300)}async function lu(i){if(!(!Yt&&!i)){if(!Yt){Yt=new AudioContext,es=Yt.createGain(),es.gain.value=0,es.connect(Yt.destination);for(let[e,t]of[[420,.64],[3700,.114]]){let n=Yt.createBuffer(2,Yt.sampleRate*6,Yt.sampleRate);for(let o=0;o<2;o++){let c=n.getChannelData(o);for(let l=0;l<c.length;l++)c[l]=(Math.random()*2-1)*(.81+.17*Math.sin(Math.PI*2*l/c.length))}let r=Yt.createBufferSource(),s=Yt.createBiquadFilter(),a=Yt.createGain();r.buffer=n,r.loop=!0,s.type="lowpass",s.frequency.value=e,a.gain.value=t,r.connect(s).connect(a).connect(es),r.start()}}clearTimeout(zh),kh=i,i&&(await Yt.resume(),Vh()),es.gain.setTargetAtTime(i?.44:0,Yt.currentTime,.25)}}var xu=i=>document.querySelector(i),tn=i=>document.getElementById(i),is=tn("scene"),sa=tn("pins"),aa=tn("panel"),mt=tn("modal"),uu=document.body,Li=new URLSearchParams(location.search),Dn=gardenLocale.code==="ar",wn=!1,Xh=0,Yh=!1,ft,Hh=!1,dt=null,Xn=!1,Rl=!1,or=!1,ui=!0,Pl="",ra="",di=!1,cr=!1,du,Gh,Pe=gardenLocale.text,bn=i=>Pe(...i),F_=i=>Nt.find(e=>e.id===i),$h=i=>i.id==="pavilion"?"mosque":i.id,cu=Nt.find(i=>$h(i)===Li.get("place")),Wh=0,hu;function Zh(i){i&&(Wh=i.a),hu&&(hu.style.transform="rotate("+Wh+"rad)")}function B_(){let i=new URL("https://amerkallajo.github.io/work/victory-garden/"+(Dn?"":gardenLocale.code+".html"));return i.searchParams.set("place",$h(dt)),Rl&&i.searchParams.set("view","night"),Xn&&i.searchParams.set("near","1"),i.href}async function N_(){let i=B_();Di();try{await navigator.clipboard.writeText(i),pu(Pe("Link copied","\u062A\u0645 \u0646\u0633\u062E \u0627\u0644\u0631\u0627\u0628\u0637"))}catch{if(!dt||mt.open)return;ip("share");let e=mt.querySelector("input");e.value=i,e.focus(),e.select(),e.onclick=()=>e.select()}}var Jh=i=>window.victoryFiles?.[i]||i,gu=i=>Jh("media/"+(i.photo||i.id)+".webp"),lr=()=>'<button class="round close" aria-label="'+Pe("Close","\u0625\u063A\u0644\u0627\u0642")+'" data-act="close">'+Je("X",19)+"</button>",pn=(i,e,t,n="round",r=20)=>'<button data-act="'+i+'" class="'+n+'" aria-label="'+t+'" title="'+t+'">'+Je(e,r)+"</button>";function pu(i){tn("status").textContent=i,clearTimeout(Gh),Gh=setTimeout(()=>tn("status").textContent="",2900)}function Kh(){is.setAttribute("aria-label",Pe("3D garden. Drag to rotate and tilt, scroll to zoom, shift-drag to pan.","\u062D\u062F\u064A\u0642\u0629 \u062B\u0644\u0627\u062B\u064A\u0629 \u0627\u0644\u0623\u0628\u0639\u0627\u062F. \u0627\u0633\u062D\u0628 \u0644\u0644\u062F\u0648\u0631\u0627\u0646 \u0648\u0627\u0644\u0625\u0645\u0627\u0644\u0629 \u0648\u0645\u0631\u0651\u0631 \u0644\u0644\u062A\u0642\u0631\u064A\u0628.")),tn("head").innerHTML=`
 <button data-act="home" class="brand"><img src="${Jh("leaf.svg")}" alt="" width="50" height="50"><span>${Pe("Victory Garden","\u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0646\u0635\u0631")}<small>${Pe("Damascus, Syria","\u062F\u0645\u0634\u0642\u060C \u0633\u0648\u0631\u064A\u0627")}</small></span></button>
 <nav aria-label="${Pe("Garden navigation","\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u062D\u062F\u064A\u0642\u0629")}">
   <button data-act="home" class="${!dt&&!Pl?"active":""}">${Je("Compass",17)}${Pe("Explore","\u0627\u0633\u062A\u0643\u0634\u0641")}</button>
   <button data-act="list" class="${dt||Pl==="list"?"active":""}">${Je("LayoutGrid",16)}${Pe("Places","\u0627\u0644\u0623\u0645\u0627\u0643\u0646")}</button>
   <button data-act="film">${Je("CirclePlay",18)}${Pe("Garden film","\u0641\u064A\u0644\u0645 \u0627\u0644\u062D\u062F\u064A\u0642\u0629")}</button>
 </nav>
 <div class="toplinks">${gardenLocale.picker(Je("Globe2",18))}
 <button class="cta" data-act="book">${Je("CalendarDays",18)}${Pe("Book a visit","\u0627\u062D\u062C\u0632 \u0632\u064A\u0627\u0631\u0629")}</button></div>`}function Qh(i,e){Xh=i,Yh=e;let t=tn("walk");if(t){t.value=i*1e3,t.style.setProperty("--pos",i*100+"%");let n=xu('[data-act="walking"]');n.dataset.run!==String(e)&&(n.innerHTML=Je(e?"Pause":"Play",17),n.dataset.run=e,n.setAttribute("aria-label",e?Pe("Pause walk","\u062A\u0648\u0642\u0651\u0641"):Pe("Walk","\u062A\u0627\u0628\u0639 \u0627\u0644\u0645\u0634\u064A")))}}function oa(){let i=!!document.fullscreenElement,e=`<div class="walkbar glass">
 <button class="round" data-act="walking"></button>
 <label>${Pe("Garden walk","\u0646\u0632\u0647\u0629 \u0641\u064A \u0627\u0644\u062D\u062F\u064A\u0642\u0629")}<input type="range" min="0" max="1000" id="walk" dir="ltr" aria-label="${Pe("Walk along the path","\u0627\u0644\u0633\u064A\u0631 \u0639\u0644\u0649 \u0627\u0644\u0645\u0645\u0631\u0651")}"></label>
 ${pn("recenter","Focus",Pe("Look ahead","\u0627\u0646\u0638\u0631 \u0644\u0644\u0623\u0645\u0627\u0645"),"round",18)}
 ${pn("home","X",Pe("End walk","\u0625\u0646\u0647\u0627\u0621 \u0627\u0644\u0646\u0632\u0647\u0629"),"round",18)}</div>`;tn("foot").innerHTML=`
 <div class="weather">${ft?`<div class="switch glass">
 <button aria-pressed="${!Rl}" data-act="day" aria-label="${Pe("Day","\u0646\u0647\u0627\u0631")}">${Je("Sun",18)}<span>${Pe("Day","\u0646\u0647\u0627\u0631")}</span></button>
 <button aria-pressed="${Rl}" data-act="night" aria-label="${Pe("Night","\u0644\u064A\u0644")}">${Je("Moon",17)}<span>${Pe("Night","\u0644\u064A\u0644")}</span></button></div>`:""}
 ${pn("sound",or?"Volume2":"VolumeX",or?Pe("Mute garden sounds","\u0643\u062A\u0645 \u0623\u0635\u0648\u0627\u062A \u0627\u0644\u062D\u062F\u064A\u0642\u0629"):Pe("Play garden sounds","\u062A\u0634\u063A\u064A\u0644 \u0623\u0635\u0648\u0627\u062A \u0627\u0644\u062D\u062F\u064A\u0642\u0629"),"round glass",19)}</div>
 <div class="tourbox">
 ${wn?e:dt?`<button class="tour" data-act="home">${Je("ArrowLeft",18)}${Pe("Garden overview","\u0627\u0644\u062D\u062F\u064A\u0642\u0629 \u0643\u0627\u0645\u0644\u0629")}</button>`:`<div class="start"><button class="tour" data-act="tour"><i>${Je("Play",15)}</i>${Pe("Guided tour","\u062C\u0648\u0644\u0629 \u0625\u0631\u0634\u0627\u062F\u064A\u0629")}${ft?"":Je("ArrowRight",18)}</button>${ft?'<button class="walkbtn" data-act="startwalk">'+Je("Footprints",19)+Pe("Walk","\u062A\u062C\u0648\u0651\u0644")+"</button>":""}</div>`}
 </div>
 <div class="tools" ${wn?"hidden":""}>${ft?`
 ${pn("reset","Dial",Pe("Reset view","\u0625\u0639\u0627\u062F\u0629 \u0636\u0628\u0637 \u0627\u0644\u0645\u0634\u0647\u062F"),"round glass",30)}
 <div class="zoom glass">${pn("in","Plus",Pe("Zoom in","\u062A\u0642\u0631\u064A\u0628"),"round",21)}${pn("out","Minus",Pe("Zoom out","\u0625\u0628\u0639\u0627\u062F"),"round",21)}</div>
 ${dt?"":pn("pins",ui?"MapPin":"EyeOff",ui?Pe("Hide places","\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0623\u0645\u0627\u0643\u0646"):Pe("Show places","\u0639\u0631\u0636 \u0627\u0644\u0623\u0645\u0627\u0643\u0646"),"round glass",19)}
 `:""}
 ${document.fullscreenEnabled?pn("full",i?"Minimize":"Maximize",Pe("Full screen","\u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629"),"round glass",18):""}
 ${pn("help","Info",Pe("How to explore","\u0643\u064A\u0641\u064A\u0629 \u0627\u0644\u0627\u0633\u062A\u0643\u0634\u0627\u0641"),"round glass info",18)}
 </div>`,hu=xu(".needle"),Zh();for(let t of document.querySelectorAll("#foot button[title]"))t.dataset.hint=t.title,t.removeAttribute("title");_u(),wn&&(Qh(Xh,Yh),tn("walk").oninput=t=>ft.updateWalk("scrub",Number(t.target.value)/1e3))}gardenLocale.addPlaces(Nt);
document.addEventListener("change", event => {
  if (event.target.id !== "garden-language") return;
  gardenLocale.change(event.target.value);
  Dn = gardenLocale.code === "ar";
  if (is.hidden) sp(); else ns();
  if (dt) { ts(); fr(500); }
  tn("garden-language").focus({preventScroll: true});
});
var jh=Nt.map(i=>{let e=document.createElement("button");return e.className="pin"+(i.small?" minor":""),e.dataset.place=i.id,e.dataset.kind=i.kind,sa.appendChild(e),{p:i,b:e,pos:Hn(...i.pin)}}),la,mu;function _u(){mu=null}window.addEventListener("resize",_u);document.fonts?.addEventListener("loadingdone",()=>{_u(),la&&yu(la)});function vu(){for(let{p:i,b:e}of jh)e.setAttribute("aria-label",bn(i.name)),e.innerHTML="<span><em>"+Je(i.icon,17)+"</em><b>"+bn(i.name)+"</b></span><i></i>";la&&yu(la)}function yu(i){if(la=i,!ui||dt||wn)return;let e=innerWidth,t=innerHeight,n=e<=760,r=n?113:87,s=[];mu??=[...document.querySelectorAll("#foot .tools, #foot .weather, #foot .tourbox, #foot .info")].map(a=>a.getBoundingClientRect()).filter(a=>a.width);for(let{p:a,b:o,pos:c}of[...jh].sort((l,f)=>+!!l.p.small-+!!f.p.small)){let[l,f,u]=i(c);ft||(u=!1);let h=n&&["fountain","pavilion","kart","grove","padel"].includes(a.id);o.classList.toggle("highlight",h);let d=n?h?a.id==="pavilion"?90:a.id==="padel"?114:122:42:a.small?42:Math.min(192,bn(a.name).length*7.9+59),x=p=>mu.some(A=>f>=A.top-7&&f-60<=A.bottom+4&&l+p/2+6>=A.left&&l-p/2-6<=A.right),g=l<d/2+6||l>e-d/2-6||x(d);g&&(d=42),o.classList.toggle("minor",!!a.small||!n&&g),g&&h&&o.classList.remove("highlight");let m=s.some(p=>Math.abs(p[0]-l)<(p[2]+d)*.5+5&&Math.abs(p[1]-f)<56);o.hidden=!u||m||l<(n?29:d/2+10)||l>e-(n?29:d/2+12)||f<r+50||f>t-(n?92:69)||x(d),o.hidden||(o.style.left=l.toFixed(1)+"px",o.style.top=f.toFixed(1)+"px",s.push([l,f,d]))}}function ns(){uu.classList.toggle("detail",!!dt),uu.classList.toggle("walking",wn),Kh(),oa(),sa.hidden=wn||!!dt||!ui||!ft,vu()}function ep(i){Rl=i,ft?.night(i),uu.classList.toggle("night",i),oa()}function fr(i=1100){ft?.focus(dt,{near:Xn,side:dt?Dn?1:-1:0,duration:i})}function Di(){if(cr=!1,clearTimeout(du),di&&dt){let i=xu('[data-act="play"]');i&&(i.innerHTML=Je("Play",17),i.setAttribute("aria-label",Pe("Resume tour","\u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u062C\u0648\u0644\u0629")))}}function tp(){clearTimeout(du),!(!di||!cr||mt.open)&&(du=setTimeout(()=>{dt===Nt.at(-1)?fa():Il(1)},8150))}function ca(i,e=!1){wn=!1,dt=i,Xn=!1,e||(Di(),di=!1),ns(),aa.hidden=!1,ts(),fr(e?1800:1180),e&&tp()}function Il(i){let e=Nt.indexOf(dt)+i;if(e>=Nt.length&&di){fa();return}ca(Nt[(e+Nt.length)%Nt.length],di)}function ts(){let i=dt,e=Nt.indexOf(i);aa.innerHTML=`
 <article data-kind="${i.kind}">
 <button class="photo" data-act="photo" aria-label="${Pe("Enlarge site photo","\u062A\u0643\u0628\u064A\u0631 \u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u0648\u0642\u0639")}">
  <img src="${gu(i)}" alt="${bn(i.name)}">
  <span>${Je("Camera",15)}${Pe("On site","\u0645\u0646 \u0627\u0644\u0645\u0648\u0642\u0639")}${Je("Expand",13)}</span>
 </button>
 ${lr()}
 <section>
 <div class="over">${Je(i.icon,17)}${bn(Tl[i.kind])}${i.proposed?"<em>"+Pe("Proposed","\u0645\u0642\u062A\u0631\u062D")+"</em>":""}</div>
 <h2 id="place-title">${bn(i.name)}</h2><p>${bn(i.text)}</p>
 <div class="actions">
 ${i.limit?'<button class="cta" data-act="book">'+Je("CalendarDays",17)+Pe("Book here","\u0627\u062D\u062C\u0632 \u0647\u0646\u0627")+"</button>":""}
 ${ft?'<button class="outline" data-act="near">'+Je(Xn?"Move3d":"Focus",17)+(Xn?Pe("Step back","\u0627\u0628\u062A\u0639\u062F"):Pe("Closer look","\u0627\u0642\u062A\u0631\u0628"))+"</button>":""}
 </div>
 </section>
 <div class="stops" aria-hidden="true">${Nt.map((t,n)=>'<i class="'+(n<e?"passed":n===e?"current":"")+'"></i>').join("")}</div>
 <footer><span>${di?Pe("Tour","\u0627\u0644\u062C\u0648\u0644\u0629"):Pe("Place","\u0627\u0644\u0645\u0643\u0627\u0646")} &nbsp; <bdi>${String(e+1).padStart(2,"0")} / ${Nt.length}</bdi></span>
 ${pn("share","Link2",Pe("Copy link to this view","\u0646\u0633\u062E \u0631\u0627\u0628\u0637 \u0627\u0644\u0645\u0634\u0647\u062F"),"round copylink",18)}
 <div>${pn("prev","ChevronLeft",Pe("Previous place","\u0627\u0644\u0645\u0643\u0627\u0646 \u0627\u0644\u0633\u0627\u0628\u0642"),"round",18)}
 ${di?pn("play",cr?"Pause":"Play",cr?Pe("Pause tour","\u0625\u064A\u0642\u0627\u0641 \u0645\u0624\u0642\u062A"):Pe("Resume tour","\u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u062C\u0648\u0644\u0629"),"round play",17):""}
 ${pn("next","ChevronRight",Pe("Next place","\u0627\u0644\u0645\u0643\u0627\u0646 \u0627\u0644\u062A\u0627\u0644\u064A"),"round",18)}</div></footer>
 </article>`,aa.scrollTop=0}function fa(){Di(),di=!1,wn=!1,dt=null,Xn=!1,ui=!0,aa.hidden=!0,aa.innerHTML="",ns(),fr()}function np(){mt.innerHTML=`<section class="list">${lr()}
 <div class="over">${Je("Map",16)}${Pe("Victory Garden","\u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0646\u0635\u0631")}</div>
 <h2>${Pe("Find a place","\u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u0623\u0645\u0627\u0643\u0646")}</h2>
 <div class="filters">${Object.entries({"":["All","\u0627\u0644\u0643\u0644"],...Tl}).map(([i,e])=>'<button data-filter="'+i+'" aria-pressed="'+(i===ra)+'">'+bn(e)+"</button>").join("")}</div>
 <div class="cards">${Nt.filter(i=>!ra||i.kind===ra).map(i=>`<button data-place="${i.id}" data-kind="${i.kind}"><img src="${gu(i)}" loading="lazy" alt=""><span><b>${bn(i.name)}</b><small>${Je(i.icon,14)}${bn(Tl[i.kind])}${i.proposed?Pe(" \xB7 Proposed"," \xB7 \u0645\u0642\u062A\u0631\u062D"):""}</small></span>${Je("ChevronRight",18)}</button>`).join("")}</div>
 <div class="note">${Je("Info",17)}${Pe("A 3D concept based on drone photography. Proposed uses and finishes are illustrative.","\u062A\u0635\u0648\u0651\u0631 \u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0645\u0628\u0646\u064A \u0639\u0644\u0649 \u0627\u0644\u062A\u0635\u0648\u064A\u0631 \u0627\u0644\u062C\u0648\u0651\u064A. \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0627\u062A \u0648\u0627\u0644\u062A\u0634\u0637\u064A\u0628\u0627\u062A \u0627\u0644\u0645\u0642\u062A\u0631\u062D\u0629 \u0644\u0644\u062A\u0648\u0636\u064A\u062D.")}</div></section>`}function ip(i){if(Di(),Pl=i,mt.className="modal-"+i,i==="list"&&(ra="",np()),i==="book"&&Oh(mt,Dn,dt,lr()),i==="share"&&(mt.innerHTML=`<section class="book share">${lr()}<div class="over">${Je("Link2",18)}${Pe("Share this view","\u0645\u0634\u0627\u0631\u0643\u0629 \u0627\u0644\u0645\u0634\u0647\u062F")}</div><h2>${bn(dt.name)}</h2><label>${Pe("Copy the link below","\u0627\u0646\u0633\u062E \u0627\u0644\u0631\u0627\u0628\u0637 \u0627\u0644\u062A\u0627\u0644\u064A")}<input type="text" readonly dir="ltr"></label></section>`),i==="film"&&ap(),i==="photo"&&(mt.innerHTML=lr()+'<img src="'+gu(dt)+'" alt="'+bn(dt.name)+'"><div class="caption">'+Pe("From the site \xB7 November 2026","\u0645\u0646 \u0627\u0644\u0645\u0648\u0642\u0639 \xB7 \u062A\u0634\u0631\u064A\u0646 \u0627\u0644\u062B\u0627\u0646\u064A \u0662\u0660\u0662\u0666")+"</div>"),i==="help"){let e=[["Footprints",Pe("Walk follows a set path. Drag to look around or use the slider to move along it.","\u062A\u0623\u062E\u0630\u0643 \u0627\u0644\u0646\u0632\u0647\u0629 \u0641\u064A \u0645\u0633\u0627\u0631 \u0645\u062D\u062F\u062F. \u0627\u0633\u062D\u0628 \u0644\u0644\u0646\u0638\u0631 \u062D\u0648\u0644\u0643 \u0648\u062D\u0631\u0651\u0643 \u0627\u0644\u0645\u0624\u0634\u0631 \u0644\u0644\u062A\u0642\u062F\u0651\u0645 \u0623\u0648 \u0627\u0644\u0631\u062C\u0648\u0639.")],["Hand",Pe("Drag left or right to rotate. Drag up or down to tilt.","\u0627\u0633\u062D\u0628 \u064A\u0645\u064A\u0646\u0627\u064B \u0623\u0648 \u064A\u0633\u0627\u0631\u0627\u064B \u0644\u0644\u062F\u0648\u0631\u0627\u0646\u060C \u0648\u0644\u0644\u0623\u0639\u0644\u0649 \u0648\u0627\u0644\u0623\u0633\u0641\u0644 \u0644\u0625\u0645\u0627\u0644\u0629 \u0627\u0644\u0645\u0634\u0647\u062F.")],["Mouse",Pe("Scroll or pinch to zoom. Double-click to move closer.","\u0627\u0633\u062A\u062E\u062F\u0645 \u0639\u062C\u0644\u0629 \u0627\u0644\u0641\u0623\u0631\u0629 \u0623\u0648 \u0625\u0635\u0628\u0639\u064A\u0646 \u0644\u0644\u062A\u0642\u0631\u064A\u0628. \u0627\u0646\u0642\u0631 \u0645\u0631\u062A\u064A\u0646 \u0644\u0644\u0627\u0642\u062A\u0631\u0627\u0628.")],["Move",Pe("Pan with two fingers or drag with the right mouse button.","\u062D\u0631\u0651\u0643 \u0627\u0644\u0645\u0634\u0647\u062F \u0628\u0625\u0635\u0628\u0639\u064A\u0646 \u0623\u0648 \u0627\u0633\u062D\u0628 \u0628\u0632\u0631 \u0627\u0644\u0641\u0623\u0631\u0629 \u0627\u0644\u0623\u064A\u0645\u0646.")],["MapPin",Pe("Choose a marker to fly to it or start a guided tour.","\u0627\u062E\u062A\u0631 \u0639\u0644\u0627\u0645\u0629 \u0644\u0644\u0627\u0646\u062A\u0642\u0627\u0644 \u0625\u0644\u0649 \u0627\u0644\u0645\u0643\u0627\u0646 \u0623\u0648 \u0627\u0628\u062F\u0623 \u062C\u0648\u0644\u0629 \u0625\u0631\u0634\u0627\u062F\u064A\u0629.")],["RotateCcw",Pe("Use the arrows to rotate, + and \u2212 to zoom and Home to return.","\u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0623\u0633\u0647\u0645 \u0644\u0644\u062F\u0648\u0631\u0627\u0646\u060C \u0648\u0632\u0631\u0651\u064A + \u0648 \u2212 \u0644\u0644\u062A\u0642\u0631\u064A\u0628 \u0648\u0627\u0644\u0625\u0628\u0639\u0627\u062F \u0648\u0632\u0631 Home \u0644\u0644\u0639\u0648\u062F\u0629.")]];mt.innerHTML='<section class="book help">'+lr()+"<h2>"+Pe("Explore in 3D","\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u062D\u062F\u064A\u0642\u0629")+"</h2>"+e.map(([t,n])=>"<p>"+Je(t,20)+n+"</p>").join("")+'<div class="note">'+Pe("This preview reimagines unfinished areas. The model is approximate and bookings are simulated.","\u064A\u0642\u062F\u0651\u0645 \u0647\u0630\u0627 \u0627\u0644\u0639\u0631\u0636 \u062A\u0635\u0648\u0651\u0631\u0627\u064B \u062A\u0642\u0631\u064A\u0628\u064A\u0627\u064B \u0644\u0644\u0645\u0646\u0627\u0637\u0642 \u063A\u064A\u0631 \u0627\u0644\u0645\u0643\u062A\u0645\u0644\u0629. \u0627\u0644\u062D\u062C\u0648\u0632\u0627\u062A \u062A\u062C\u0631\u064A\u0628\u064A\u0629.")+"</div></section>"}ft?.pause(!0),mt.showModal(),mt.scrollTop=0}function Cl(){mt.open&&(mt.close(),Pl="",mt.innerHTML="",ft?.pause(!1))}mt.addEventListener("cancel",i=>{i.preventDefault(),Cl()});document.addEventListener("click",async i=>{let e=i.target.closest("button");if(!e){if(i.target===mt){let t=mt.getBoundingClientRect();(i.clientX<t.left||i.clientX>t.right||i.clientY<t.top||i.clientY>t.bottom)&&Cl()}return}if(e.hasAttribute("data-place")){Cl(),ca(F_(e.dataset.place));return}if(e.hasAttribute("data-filter")){ra=e.dataset.filter,np(),mt.querySelector("[aria-pressed=true]")?.focus({preventScroll:!0});return}switch(e.dataset.act){case"home":fa();break;case"startwalk":wn=!0,ns(),ft.beginWalk();break;case"walking":ft.updateWalk("toggle");break;case"recenter":ft.updateWalk("look");break;case"close":mt.open?Cl():fa();break;case"book":case"photo":case"list":case"film":case"help":ip(e.dataset.act);break;case"share":N_();break;case"day":case"night":ep(e.dataset.act==="night");break;case"sound":try{or=!or,await lu(or),oa()}catch{or=!1,pu(Pe("Audio unavailable","\u0627\u0644\u0635\u0648\u062A \u063A\u064A\u0631 \u0645\u062A\u0627\u062D"))}break;case"full":try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{pu(Pe("Full screen unavailable","\u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D"))}break;case"reset":Xn=!1,fr(),dt&&ts();break;case"in":ft.zoom(.77);break;case"out":ft.zoom(1.3);break;case"pins":ui=!ui,sa.hidden=!ui,vu(),oa();break;case"near":Di(),Xn=!Xn,fr(),ts();break;case"tour":di=cr=!0,ca(Nt[0],!0);break;case"play":cr?Di():(cr=!0,tp()),ts();break;case"next":Il(1);break;case"prev":Il(-1);break}});document.addEventListener("fullscreenchange",oa);document.addEventListener("visibilitychange",()=>{document.hidden&&Di(),or&&lu(!document.hidden)});document.addEventListener("keydown",i=>{if(mt.open||i.altKey||i.ctrlKey||i.metaKey)return;let e=i.key;if(wn){if(i.target.id==="walk"&&e!=="Escape")return;if(["ArrowUp","ArrowDown","w","s","W","S"].includes(e)){i.preventDefault(),ft.updateWalk("step",["ArrowUp","w","W"].includes(e)?.025:-.025);return}if(e===" "&&i.target===is){i.preventDefault(),ft.updateWalk("toggle");return}}if((e==="Escape"||e==="Home")&&fa(),(e==="+"||e==="=")&&ft?.zoom(.8),e==="-"&&ft?.zoom(1.25),e.startsWith("Arrow")){i.preventDefault();let t=e==="ArrowLeft"?1:e==="ArrowRight"?-1:0;t&&dt?Il(t*(Dn?1:-1)):ft?.rotate(t*50,e==="ArrowUp"?35:e==="ArrowDown"?-35:0)}});window.addEventListener("resize",()=>{dt&&fr(300)});function O_(i){if(wn||dt||!ui)return;let e={gate:[100,40,1],pavilion:[54,55,1],grove:[154,116,0],fountain:[94,94,0],padel:[95,75,0],pitch:[78,67,0],cafe:[116,60,1],avenue:[106,31,1],kart:[135,70,0],terrace:[360,52,1],hall:[116,50,1]};for(let t of Nt){let[n,r,s]=e[t.id],[a,o]=i[s];if(((a-t.pin[0])/n)**2+((o-t.pin[1])/r)**2<1){ca(t);break}}}function rp(){Hh||(Hh=!0,(Li.get("view")==="night"||cu)&&queueMicrotask(()=>{Li.get("view")==="night"&&ep(!0),cu&&(ca(cu),ft&&Li.get("near")==="1"&&(Xn=!0,ts(),fr(1200)))}),tn("load").classList.add("done"),setTimeout(()=>tn("load").remove(),600))}function sp(){wn=!1,ft=null,is.hidden=!0,tn("fallback").hidden=!1,sa.hidden=!0,tn("fallback").innerHTML='<button data-act="list">'+Je("Images")+Pe("3D unavailable \xB7 Browse garden photos","\u062A\u0639\u0630\u0651\u0631 \u0639\u0631\u0636 \u0627\u0644\u0645\u062C\u0633\u0651\u0645 \xB7 \u062A\u0635\u0641\u0651\u062D \u0627\u0644\u0635\u0648\u0631")+"</button>",ns(),sa.hidden=!0,rp()}Kh();vu();is.addEventListener("webglcontextlost",i=>{i.preventDefault(),ft?.pause(!0),sp()});is.addEventListener("webglcontextrestored",()=>location.reload());requestAnimationFrame(()=>requestAnimationFrame(()=>{try{ft=Nh(is,(i,e,t)=>{Zh(e),yu(i),rp()},Di,O_,Qh),Li.has("review")&&(window.world=ft),ns()}catch(i){console.error(i),sp()}}));var fu=[["media/garden-film-01.bin",216941],["media/garden-film-02.bin",234456],["media/garden-film-03.bin",210772],["media/garden-film-04.bin",218236],["media/garden-film-05.bin",230620],["media/garden-film-06.bin",223268],["media/garden-film-07.bin",213809],["media/garden-film-08.bin",205439],["media/garden-film-09.bin",209102],["media/garden-film-10.bin",226499]],El=new Map;async function qh([i,e]){if(El.has(i))return El.get(i);let t=(async()=>{for(let n=0;n<3;n++){let r=new AbortController,s=setTimeout(()=>r.abort(),35e3);try{let a=await fetch(i+"?v=2",{cache:n?"reload":"default",signal:r.signal});if(!a.ok)throw Error("Missing media");let o=await a.arrayBuffer();if(o.byteLength!==e)throw Error("Incomplete media");return o}catch(a){if(n===2)throw a}finally{clearTimeout(s)}}})();El.set(i,t);try{return await t}catch(n){throw El.delete(i),n}}async function ap(){let i=Pe("Victory Garden from the air","\u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0646\u0635\u0631 \u0645\u0646 \u0627\u0644\u062C\u0648");mt.innerHTML=lr()+'<video controls autoplay muted playsinline aria-label="'+i+'" poster="media/garden.webp" style="aspect-ratio:16/9"></video><button class="caption" style="bottom:45%;inset-inline-start:50%;transform:translateX(-50%);direction:ltr;pointer-events:none;" role="status"></button>';let e=mt.querySelector("video"),t=mt.querySelector(".caption"),n='video/mp4; codecs="avc1.64001f"';t.textContent=Pe("Loading film\u2026","\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0641\u064A\u0644\u0645\u2026");let r,s=c=>{r&&URL.revokeObjectURL(r),r=URL.createObjectURL(c),e.src=r,e.play().catch(()=>{})};mt.addEventListener("close",()=>{e.pause(),r&&URL.revokeObjectURL(r)},{once:!0}),e.addEventListener("canplay",()=>{t.style.display="none"});let a=(c,l)=>new Promise((f,u)=>{function h(x){clearTimeout(d),c.removeEventListener(l,h),c.removeEventListener("error",h),x?.type===l?f():u(Error("Stream interrupted"))}let d=setTimeout(h,5e3);c.addEventListener(l,h),c.addEventListener("error",h)}),o=()=>{e.isConnected&&(t.style.display="block",t.textContent=Pe("Retry loading the film","\u0625\u0639\u0627\u062F\u0629 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0641\u064A\u0644\u0645"),t.style.pointerEvents="auto",t.onclick=()=>{e.pause(),r&&URL.revokeObjectURL(r),ap()})};try{let c=window.MediaSource||window.ManagedMediaSource;if(c?.isTypeSupported(n))try{let f=new c;c===window.ManagedMediaSource&&(e.disableRemotePlayback=!0);let u=a(f,"sourceopen");s(f),await u;let h=f.addSourceBuffer(n);f.duration=34.935;for(let d of fu){let x=await qh(d);if(!e.isConnected)return;let g=a(h,"updateend");h.appendBuffer(x),await g}f.readyState==="open"&&f.endOfStream();return}catch{if(!e.isConnected)return}let l=[];for(let f of fu){if(l.push(await qh(f)),!e.isConnected)return;t.textContent=Pe("Loading film \xB7 ","\u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0641\u064A\u0644\u0645 \xB7 ")+Math.round(100*l.length/fu.length)+"%"}e.addEventListener("error",o,{once:!0}),s(new Blob(l,{type:"video/mp4"}))}catch{o()}}})();
