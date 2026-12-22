(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _r="180",ud=0,jl=1,hd=2,sf=1,fd=2,qn=3,wn=0,Oe=1,We=2,fi=0,Es=1,ar=2,Kl=3,Zl=4,rf=5,Ui=100,dd=101,pd=102,md=103,gd=104,_d=200,rc=201,vd=202,xd=203,oc=204,cr=205,yd=206,Md=207,Sd=208,bd=209,wd=210,Ed=211,Td=212,Ad=213,Rd=214,ac=0,cc=1,lc=2,As=3,uc=4,hc=5,fc=6,dc=7,gl=0,Cd=1,Pd=2,di=0,Ld=1,Dd=2,Id=3,Ud=4,Nd=5,Fd=6,Bd=7,_l=300,Rs=301,Cs=302,lr=303,pc=304,Oo=306,Oi=1e3,Bi=1001,mc=1002,qe=1003,Od=1004,Sr=1005,hn=1006,$o=1007,ui=1008,En=1009,of=1010,af=1011,ur=1012,vl=1013,zi=1014,Dn=1015,vr=1016,xl=1017,yl=1018,hr=1020,cf=35902,lf=35899,uf=1021,hf=1022,rn=1023,fr=1026,dr=1027,ff=1028,Ml=1029,df=1030,Sl=1031,bl=1033,yo=33776,Mo=33777,So=33778,bo=33779,gc=35840,_c=35841,vc=35842,xc=35843,yc=36196,Mc=37492,Sc=37496,bc=37808,wc=37809,Ec=37810,Tc=37811,Ac=37812,Rc=37813,Cc=37814,Pc=37815,Lc=37816,Dc=37817,Ic=37818,Uc=37819,Nc=37820,Fc=37821,Bc=36492,Oc=36494,zc=36495,kc=36283,Hc=36284,Vc=36285,Gc=36286,zd=3200,kd=3201,wl=0,Hd=1,Pn="",Le="srgb",Ps="srgb-linear",Co="linear",Qt="srgb",Wi=7680,Jl=519,Vd=512,Gd=513,Wd=514,pf=515,Xd=516,qd=517,Yd=518,$d=519,Wc=35044,El=35048,Ql="300 es",In=2e3,Po=2001;class Is{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jo=Math.PI/180,Xc=180/Math.PI;function pi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function kt(i,t,e){return Math.max(t,Math.min(e,i))}function jd(i,t){return(i%t+t)%t}function Ko(i,t,e){return(1-e)*i+e*t}function Ln(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function te(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Bt{constructor(t=0,e=0){Bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3];const h=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=m,t[e+3]=_;return}if(f!==_||c!==h||l!==d||u!==m){let g=1-a;const p=c*h+l*d+u*m+f*_,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const M=Math.sqrt(y),E=Math.atan2(M,p*x);g=Math.sin(g*E)/M,a=Math.sin(a*E)/M}const v=a*x;if(c=c*g+h*v,l=l*g+d*v,u=u*g+m*v,f=f*g+_*v,g===1-a){const M=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=M,l*=M,u*=M,f*=M}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+u*f+c*d-l*h,t[e+1]=c*m+u*h+l*f-a*d,t[e+2]=l*m+u*d+a*h-c*f,t[e+3]=u*m-a*f-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),h=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*d*m,this._y=l*d*f-h*u*m,this._z=l*u*m+h*d*f,this._w=l*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+l*d*m,this._y=l*d*f-h*u*m,this._z=l*u*m-h*d*f,this._w=l*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-l*d*m,this._y=l*d*f+h*u*m,this._z=l*u*m+h*d*f,this._w=l*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-l*d*m,this._y=l*d*f+h*u*m,this._z=l*u*m-h*d*f,this._w=l*u*f+h*d*m;break;case"YZX":this._x=h*u*f+l*d*m,this._y=l*d*f+h*u*m,this._z=l*u*m-h*d*f,this._w=l*u*f-h*d*m;break;case"XZY":this._x=h*u*f-l*d*m,this._y=l*d*f-h*u*m,this._z=l*u*m+h*d*f,this._w=l*u*f+h*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],h=n+a+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){const d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){const d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this.z=kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this.z=kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zo.copy(this).projectOnVector(t),this.sub(Zo)}reflect(t){return this.sub(Zo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zo=new P,tu=new xr;class zt{constructor(t,e,n,s,r,o,a,c,l){zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],m=n[8],_=s[0],g=s[3],p=s[6],x=s[1],y=s[4],v=s[7],M=s[2],E=s[5],w=s[8];return r[0]=o*_+a*x+c*M,r[3]=o*g+a*y+c*E,r[6]=o*p+a*v+c*w,r[1]=l*_+u*x+f*M,r[4]=l*g+u*y+f*E,r[7]=l*p+u*v+f*w,r[2]=h*_+d*x+m*M,r[5]=h*g+d*y+m*E,r[8]=h*p+d*v+m*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,h=a*c-u*r,d=l*r-o*c,m=e*f+n*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=f*_,t[1]=(s*l-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=h*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Jo.makeScale(t,e)),this}rotate(t){return this.premultiply(Jo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Jo=new zt;function mf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kd(){const i=Lo("canvas");return i.style.display="block",i}const eu={};function pr(i){i in eu||(eu[i]=!0,console.warn(i))}function Zd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const nu=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jd(){const i={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Qt&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Qt&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pn?Co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ps]:{primaries:t,whitePoint:n,transfer:Co,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:Qt,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),i}const $t=Jd();function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Xi;class Qd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xi===void 0&&(Xi=Lo("canvas")),Xi.width=t.width,Xi.height=t.height;const s=Xi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Xi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Lo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Kn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let tp=0;class Tl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qo(s[o].image)):r.push(Qo(s[o]))}else r=Qo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ep=0;const ta=new P;class ze extends Is{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=Bi,s=Bi,r=hn,o=ui,a=rn,c=En,l=ze.DEFAULT_ANISOTROPY,u=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=pi(),this.name="",this.source=new Tl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ta).x}get height(){return this.source.getSize(ta).y}get depth(){return this.source.getSize(ta).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oi:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case mc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oi:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case mc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=_l;ze.DEFAULT_ANISOTROPY=1;class Kt{constructor(t=0,e=0,n=0,s=1){Kt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,v=(d+1)/2,M=(p+1)/2,E=(u+h)/4,w=(f+_)/4,R=(m+g)/4;return y>v&&y>M?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=w/n):v>M?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=R/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=w/r,s=R/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(f-_)/x,this.z=(h-u)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this.z=kt(this.z,t.z,e.z),this.w=kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this.z=kt(this.z,t,e),this.w=kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class np extends Is{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Kt(0,0,t,e),this.scissorTest=!1,this.viewport=new Kt(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new ze(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Tl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends np{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Al extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ip extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ue{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(t.matrixWorld),this.union(br)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Os),wr.subVectors(this.max,Os),qi.subVectors(t.a,Os),Yi.subVectors(t.b,Os),$i.subVectors(t.c,Os),Qn.subVectors(Yi,qi),ti.subVectors($i,Yi),xi.subVectors(qi,$i);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-xi.z,xi.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,xi.z,0,-xi.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-xi.y,xi.x,0];return!ea(e,qi,Yi,$i,wr)||(e=[1,0,0,0,1,0,0,0,1],!ea(e,qi,Yi,$i,wr))?!1:(Er.crossVectors(Qn,ti),e=[Er.x,Er.y,Er.z],ea(e,qi,Yi,$i,wr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const On=[new P,new P,new P,new P,new P,new P,new P,new P],gn=new P,br=new ue,qi=new P,Yi=new P,$i=new P,Qn=new P,ti=new P,xi=new P,Os=new P,wr=new P,Er=new P,yi=new P;function ea(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){yi.fromArray(i,r);const a=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),c=t.dot(yi),l=e.dot(yi),u=n.dot(yi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const sp=new ue,zs=new P,na=new P;class Hi{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):sp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);const e=zs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(na.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(na)),this.expandByPoint(zs.copy(t.center).sub(na))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const zn=new P,ia=new P,Tr=new P,ei=new P,sa=new P,Ar=new P,ra=new P;class Us{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ia.copy(t).add(e).multiplyScalar(.5),Tr.copy(e).sub(t).normalize(),ei.copy(this.origin).sub(ia);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Tr),a=ei.dot(this.direction),c=-ei.dot(Tr),l=ei.lengthSq(),u=Math.abs(1-o*o);let f,h,d,m;if(u>0)if(f=o*c-a,h=o*a-c,m=r*u,f>=0)if(h>=-m)if(h<=m){const _=1/u;f*=_,h*=_,d=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-m?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l):h<=m?(f=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ia).addScaledVector(Tr,h),d}intersectSphere(t,e){zn.subVectors(t.center,this.origin);const n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,s,r){sa.subVectors(e,t),Ar.subVectors(n,t),ra.crossVectors(sa,Ar);let o=this.direction.dot(ra),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ei.subVectors(this.origin,t);const c=a*this.direction.dot(Ar.crossVectors(ei,Ar));if(c<0)return null;const l=a*this.direction.dot(sa.cross(ei));if(l<0||c+l>o)return null;const u=-a*ei.dot(ra);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wt{constructor(t,e,n,s,r,o,a,c,l,u,f,h,d,m,_,g){Wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,f,h,d,m,_,g)}set(t,e,n,s,r,o,a,c,l,u,f,h,d,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ji.setFromMatrixColumn(t,0).length(),r=1/ji.setFromMatrixColumn(t,1).length(),o=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const h=o*u,d=o*f,m=a*u,_=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=d+m*l,e[5]=h-_*l,e[9]=-a*c,e[2]=_-h*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){const h=c*u,d=c*f,m=l*u,_=l*f;e[0]=h+_*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-m,e[6]=_+h*a,e[10]=o*c}else if(t.order==="ZXY"){const h=c*u,d=c*f,m=l*u,_=l*f;e[0]=h-_*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*u,e[9]=_-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const h=o*u,d=o*f,m=a*u,_=a*f;e[0]=c*u,e[4]=m*l-d,e[8]=h*l+_,e[1]=c*f,e[5]=_*l+h,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const h=o*c,d=o*l,m=a*c,_=a*l;e[0]=c*u,e[4]=_-h*f,e[8]=m*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*f+m,e[10]=h-_*f}else if(t.order==="XZY"){const h=o*c,d=o*l,m=a*c,_=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=h*f+_,e[5]=o*u,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*u,e[10]=_*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rp,t,op)}lookAt(t,e,n){const s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ni.crossVectors(n,tn),ni.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ni.crossVectors(n,tn)),ni.normalize(),Rr.crossVectors(tn,ni),s[0]=ni.x,s[4]=Rr.x,s[8]=tn.x,s[1]=ni.y,s[5]=Rr.y,s[9]=tn.y,s[2]=ni.z,s[6]=Rr.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],m=n[2],_=n[6],g=n[10],p=n[14],x=n[3],y=n[7],v=n[11],M=n[15],E=s[0],w=s[4],R=s[8],b=s[12],S=s[1],C=s[5],L=s[9],U=s[13],F=s[2],O=s[6],H=s[10],$=s[14],W=s[3],rt=s[7],ct=s[11],st=s[15];return r[0]=o*E+a*S+c*F+l*W,r[4]=o*w+a*C+c*O+l*rt,r[8]=o*R+a*L+c*H+l*ct,r[12]=o*b+a*U+c*$+l*st,r[1]=u*E+f*S+h*F+d*W,r[5]=u*w+f*C+h*O+d*rt,r[9]=u*R+f*L+h*H+d*ct,r[13]=u*b+f*U+h*$+d*st,r[2]=m*E+_*S+g*F+p*W,r[6]=m*w+_*C+g*O+p*rt,r[10]=m*R+_*L+g*H+p*ct,r[14]=m*b+_*U+g*$+p*st,r[3]=x*E+y*S+v*F+M*W,r[7]=x*w+y*C+v*O+M*rt,r[11]=x*R+y*L+v*H+M*ct,r[15]=x*b+y*U+v*$+M*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],h=t[10],d=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*c*f-s*l*f-r*a*h+n*l*h+s*a*d-n*c*d)+_*(+e*c*d-e*l*h+r*o*h-s*o*d+s*l*u-r*c*u)+g*(+e*l*f-e*a*d-r*o*f+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-e*c*f+e*a*h+s*o*f-n*o*h+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],d=t[11],m=t[12],_=t[13],g=t[14],p=t[15],x=f*g*l-_*h*l+_*c*d-a*g*d-f*c*p+a*h*p,y=m*h*l-u*g*l-m*c*d+o*g*d+u*c*p-o*h*p,v=u*_*l-m*f*l+m*a*d-o*_*d-u*a*p+o*f*p,M=m*f*c-u*_*c-m*a*h+o*_*h+u*a*g-o*f*g,E=e*x+n*y+s*v+r*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/E;return t[0]=x*w,t[1]=(_*h*r-f*g*r-_*s*d+n*g*d+f*s*p-n*h*p)*w,t[2]=(a*g*r-_*c*r+_*s*l-n*g*l-a*s*p+n*c*p)*w,t[3]=(f*c*r-a*h*r-f*s*l+n*h*l+a*s*d-n*c*d)*w,t[4]=y*w,t[5]=(u*g*r-m*h*r+m*s*d-e*g*d-u*s*p+e*h*p)*w,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*w,t[7]=(o*h*r-u*c*r+u*s*l-e*h*l-o*s*d+e*c*d)*w,t[8]=v*w,t[9]=(m*f*r-u*_*r-m*n*d+e*_*d+u*n*p-e*f*p)*w,t[10]=(o*_*r-m*a*r+m*n*l-e*_*l-o*n*p+e*a*p)*w,t[11]=(u*a*r-o*f*r-u*n*l+e*f*l+o*n*d-e*a*d)*w,t[12]=M*w,t[13]=(u*_*s-m*f*s+m*n*h-e*_*h-u*n*g+e*f*g)*w,t[14]=(m*a*s-o*_*s-m*n*c+e*_*c+o*n*g-e*a*g)*w,t[15]=(o*f*s-u*a*s+u*n*c-e*f*c-o*n*h+e*a*h)*w,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,h=r*l,d=r*u,m=r*f,_=o*u,g=o*f,p=a*f,x=c*l,y=c*u,v=c*f,M=n.x,E=n.y,w=n.z;return s[0]=(1-(_+p))*M,s[1]=(d+v)*M,s[2]=(m-y)*M,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(h+p))*E,s[6]=(g+x)*E,s[7]=0,s[8]=(m+y)*w,s[9]=(g-x)*w,s[10]=(1-(h+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ji.set(s[0],s[1],s[2]).length();const o=ji.set(s[4],s[5],s[6]).length(),a=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);const l=1/r,u=1/o,f=1/a;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=u,_n.elements[5]*=u,_n.elements[6]*=u,_n.elements[8]*=f,_n.elements[9]*=f,_n.elements[10]*=f,e.setFromRotationMatrix(_n),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=In,c=!1){const l=this.elements,u=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s);let m,_;if(c)m=r/(o-r),_=o*r/(o-r);else if(a===In)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Po)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=In,c=!1){const l=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s);let m,_;if(c)m=1/(o-r),_=o/(o-r);else if(a===In)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Po)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ji=new P,_n=new Wt,rp=new P(0,0,0),op=new P(1,1,1),ni=new P,Rr=new P,tn=new P,su=new Wt,ru=new xr;class Tn{constructor(t=0,e=0,n=0,s=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(su,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ru.setFromEuler(this),this.setFromQuaternion(ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class gf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ap=0;const ou=new P,Ki=new xr,kn=new Wt,Cr=new P,ks=new P,cp=new P,lp=new xr,au=new P(1,0,0),cu=new P(0,1,0),lu=new P(0,0,1),uu={type:"added"},up={type:"removed"},Zi={type:"childadded",child:null},oa={type:"childremoved",child:null};class Me extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new P,e=new Tn,n=new xr,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new zt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(cu,t)}rotateZ(t){return this.rotateOnAxis(lu,t)}translateOnAxis(t,e){return ou.copy(t).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(cu,t)}translateZ(t){return this.translateOnAxis(lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Cr.copy(t):Cr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(ks,Cr,this.up):kn.lookAt(Cr,ks,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(kn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uu),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(up),oa.child=t,this.dispatchEvent(oa),oa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uu),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,t,cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Me.DEFAULT_UP=new P(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vn=new P,Hn=new P,aa=new P,Vn=new P,Ji=new P,Qi=new P,hu=new P,ca=new P,la=new P,ua=new P,ha=new Kt,fa=new Kt,da=new Kt;class De{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vn.subVectors(t,e),s.cross(vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vn.subVectors(s,e),Hn.subVectors(n,e),aa.subVectors(t,e);const o=vn.dot(vn),a=vn.dot(Hn),c=vn.dot(aa),l=Hn.dot(Hn),u=Hn.dot(aa),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const h=1/f,d=(l*c-a*u)*h,m=(o*u-a*c)*h;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vn.x),c.addScaledVector(o,Vn.y),c.addScaledVector(a,Vn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ha.setScalar(0),fa.setScalar(0),da.setScalar(0),ha.fromBufferAttribute(t,e),fa.fromBufferAttribute(t,n),da.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ha,r.x),o.addScaledVector(fa,r.y),o.addScaledVector(da,r.z),o}static isFrontFacing(t,e,n,s){return vn.subVectors(n,e),Hn.subVectors(t,e),vn.cross(Hn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),vn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return De.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return De.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return De.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return De.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return De.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ji.subVectors(s,n),Qi.subVectors(r,n),ca.subVectors(t,n);const c=Ji.dot(ca),l=Qi.dot(ca);if(c<=0&&l<=0)return e.copy(n);la.subVectors(t,s);const u=Ji.dot(la),f=Qi.dot(la);if(u>=0&&f<=u)return e.copy(s);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Ji,o);ua.subVectors(t,r);const d=Ji.dot(ua),m=Qi.dot(ua);if(m>=0&&d<=m)return e.copy(r);const _=d*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Qi,a);const g=u*m-d*f;if(g<=0&&f-u>=0&&d-m>=0)return hu.subVectors(r,s),a=(f-u)/(f-u+(d-m)),e.copy(s).addScaledVector(hu,a);const p=1/(g+_+h);return o=_*p,a=h*p,e.copy(n).addScaledVector(Ji,o).addScaledVector(Qi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const _f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function pa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=jd(t,1),e=kt(e,0,1),n=kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=pa(o,r,t+1/3),this.g=pa(o,r,t),this.b=pa(o,r,t-1/3)}return $t.colorSpaceToWorking(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){const n=_f[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return $t.workingToColorSpace(Ue.copy(this),t),Math.round(kt(Ue.r*255,0,255))*65536+Math.round(kt(Ue.g*255,0,255))*256+Math.round(kt(Ue.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Ue.copy(this),e);const n=Ue.r,s=Ue.g,r=Ue.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=Le){$t.workingToColorSpace(Ue.copy(this),t);const e=Ue.r,n=Ue.g,s=Ue.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(Pr);const n=Ko(ii.h,Pr.h,e),s=Ko(ii.s,Pr.s,e),r=Ko(ii.l,Pr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new Lt;Lt.NAMES=_f;let hp=0;class gi extends Is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=Es,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oc,this.blendDst=cr,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oc&&(n.blendSrc=this.blendSrc),this.blendDst!==cr&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class zo extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xe=new P,Lr=new Bt;let fp=0;class he{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wc,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=te(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ln(e,this.array)),e}setX(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ln(e,this.array)),e}setY(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ln(e,this.array)),e}setZ(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ln(e,this.array)),e}setW(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),n=te(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),n=te(n,this.array),s=te(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),n=te(n,this.array),s=te(s,this.array),r=te(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wc&&(t.usage=this.usage),t}}class vf extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class xf extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class dn extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}}let dp=0;const cn=new Wt,ma=new Me,ts=new P,en=new ue,Hs=new ue,Re=new P;class Ze extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mf(t)?xf:vf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return ma.lookAt(t),ma.updateMatrix(),this.applyMatrix4(ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dn(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ue);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Hs.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(en.min,Hs.min),en.expandByPoint(Re),Re.addVectors(en.max,Hs.max),en.expandByPoint(Re)):(en.expandByPoint(Hs.min),en.expandByPoint(Hs.max))}en.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Re.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Re));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Re.fromBufferAttribute(a,l),c&&(ts.fromBufferAttribute(t,l),Re.add(ts)),s=Math.max(s,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new he(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new P,c[R]=new P;const l=new P,u=new P,f=new P,h=new Bt,d=new Bt,m=new Bt,_=new P,g=new P;function p(R,b,S){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,S),h.fromBufferAttribute(r,R),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,S),u.sub(l),f.sub(l),d.sub(h),m.sub(h);const C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(C),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(C),a[R].add(_),a[b].add(_),a[S].add(_),c[R].add(g),c[b].add(g),c[S].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,b=x.length;R<b;++R){const S=x[R],C=S.start,L=S.count;for(let U=C,F=C+L;U<F;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const y=new P,v=new P,M=new P,E=new P;function w(R){M.fromBufferAttribute(s,R),E.copy(M);const b=a[R];y.copy(b),y.sub(M.multiplyScalar(M.dot(b))).normalize(),v.crossVectors(E,b);const C=v.dot(c[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,C)}for(let R=0,b=x.length;R<b;++R){const S=x[R],C=S.start,L=S.count;for(let U=C,F=C+L;U<F;U+=3)w(t.getX(U+0)),w(t.getX(U+1)),w(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,u=new P,f=new P;if(t)for(let h=0,d=t.count;h<d;h+=3){const m=t.getX(h+0),_=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let d=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let p=0;p<u;p++)h[m++]=l[d++]}return new he(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ze,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],d=t(h,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const d=l[f];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],f=r[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fu=new Wt,Mi=new Us,Dr=new Hi,du=new P,Ir=new P,Ur=new P,Nr=new P,ga=new P,Fr=new P,pu=new P,Br=new P;class Xe extends Me{constructor(t=new Ze,e=new zo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Fr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],f=r[c];u!==0&&(ga.fromBufferAttribute(f,t),o?Fr.addScaledVector(ga,u):Fr.addScaledVector(ga.sub(e),u))}e.add(Fr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(r),Mi.copy(t.ray).recast(t.near),!(Dr.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(Dr,du)===null||Mi.origin.distanceToSquared(du)>(t.far-t.near)**2))&&(fu.copy(r).invert(),Mi.copy(t.ray).applyMatrix4(fu),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=h.length;m<_;m++){const g=h[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,M=y;v<M;v+=3){const E=a.getX(v),w=a.getX(v+1),R=a.getX(v+2);s=Or(this,p,t,n,l,u,f,E,w,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const x=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=Or(this,o,t,n,l,u,f,x,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=h.length;m<_;m++){const g=h[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,M=y;v<M;v+=3){const E=v,w=v+1,R=v+2;s=Or(this,p,t,n,l,u,f,E,w,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const x=g,y=g+1,v=g+2;s=Or(this,o,t,n,l,u,f,x,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function pp(i,t,e,n,s,r,o,a){let c;if(t.side===Oe?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===wn,a),c===null)return null;Br.copy(a),Br.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Br);return l<e.near||l>e.far?null:{distance:l,point:Br.clone(),object:i}}function Or(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ir),i.getVertexPosition(c,Ur),i.getVertexPosition(l,Nr);const u=pp(i,t,e,n,Ir,Ur,Nr,pu);if(u){const f=new P;De.getBarycoord(pu,Ir,Ur,Nr,f),s&&(u.uv=De.getInterpolatedAttribute(s,a,c,l,f,new Bt)),r&&(u.uv1=De.getInterpolatedAttribute(r,a,c,l,f,new Bt)),o&&(u.normal=De.getInterpolatedAttribute(o,a,c,l,f,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new P,materialIndex:0};De.getNormal(Ir,Ur,Nr,h.normal),u.face=h,u.barycoord=f}return u}class Jn extends Ze{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],f=[];let h=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new dn(l,3)),this.setAttribute("normal",new dn(u,3)),this.setAttribute("uv",new dn(f,2));function m(_,g,p,x,y,v,M,E,w,R,b){const S=v/w,C=M/R,L=v/2,U=M/2,F=E/2,O=w+1,H=R+1;let $=0,W=0;const rt=new P;for(let ct=0;ct<H;ct++){const st=ct*C-U;for(let Dt=0;Dt<O;Dt++){const Vt=Dt*S-L;rt[_]=Vt*x,rt[g]=st*y,rt[p]=F,l.push(rt.x,rt.y,rt.z),rt[_]=0,rt[g]=0,rt[p]=E>0?1:-1,u.push(rt.x,rt.y,rt.z),f.push(Dt/w),f.push(1-ct/R),$+=1}}for(let ct=0;ct<R;ct++)for(let st=0;st<w;st++){const Dt=h+st+O*ct,Vt=h+st+O*(ct+1),Xt=h+(st+1)+O*(ct+1),Nt=h+(st+1)+O*ct;c.push(Dt,Vt,Nt),c.push(Vt,Xt,Nt),W+=6}a.addGroup(d,W,b),d+=W,h+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ls(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ve(i){const t={};for(let e=0;e<i.length;e++){const n=Ls(i[e]);for(const s in n)t[s]=n[s]}return t}function mp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const gp={clone:Ls,merge:Ve};var _p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_p,this.fragmentShader=vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Mf extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const si=new P,mu=new Bt,gu=new Bt;class nn extends Mf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Xc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xc*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,mu,gu),e.subVectors(gu,mu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(jo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const es=-90,ns=1;class xp extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new nn(es,ns,t,e);s.layers=this.layers,this.add(s);const r=new nn(es,ns,t,e);r.layers=this.layers,this.add(r);const o=new nn(es,ns,t,e);o.layers=this.layers,this.add(o);const a=new nn(es,ns,t,e);a.layers=this.layers,this.add(a);const c=new nn(es,ns,t,e);c.layers=this.layers,this.add(c);const l=new nn(es,ns,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Sf extends ze{constructor(t=[],e=Rs,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yp extends ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Sf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jn(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:fi});r.uniforms.tEquirect.value=e;const o=new Xe(s,r),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=hn),new xp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class nr extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mp={type:"move"};class _a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&h>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new nr;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Do{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new Do(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class bf extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class wf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wc,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const He=new P;class Sn{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=te(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ln(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ln(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ln(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ln(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=te(e,this.array),n=te(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=te(e,this.array),n=te(n,this.array),s=te(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=te(e,this.array),n=te(n,this.array),s=te(s,this.array),r=te(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new he(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Sn(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ef extends ze{constructor(t=null,e=1,n=1,s,r,o,a,c,l=qe,u=qe,f,h){super(null,o,a,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const va=new P,Sp=new P,bp=new zt;class $n{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=va.subVectors(n,e).cross(Sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(va),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||bp.getNormalMatrix(t),s=this.coplanarPoint(va).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Si=new Hi,wp=new Bt(.5,.5),zr=new P;class Rl{constructor(t=new $n,e=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],d=r[7],m=r[8],_=r[9],g=r[10],p=r[11],x=r[12],y=r[13],v=r[14],M=r[15];if(s[0].setComponents(l-o,d-u,p-m,M-x).normalize(),s[1].setComponents(l+o,d+u,p+m,M+x).normalize(),s[2].setComponents(l+a,d+f,p+_,M+y).normalize(),s[3].setComponents(l-a,d-f,p-_,M-y).normalize(),n)s[4].setComponents(c,h,g,v).normalize(),s[5].setComponents(l-c,d-h,p-g,M-v).normalize();else if(s[4].setComponents(l-c,d-h,p-g,M-v).normalize(),e===In)s[5].setComponents(l+c,d+h,p+g,M+v).normalize();else if(e===Po)s[5].setComponents(c,h,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(t){Si.center.set(0,0,0);const e=wp.distanceTo(t.center);return Si.radius=.7071067811865476+e,Si.applyMatrix4(t.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(zr.x=s.normal.x>0?t.max.x:t.min.x,zr.y=s.normal.y>0?t.max.y:t.min.y,zr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ep extends gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const _u=new Wt,qc=new Us,kr=new Hi,Hr=new P;class Tp extends Me{constructor(t=new Ze,e=new Ep){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(s),kr.radius+=r,t.ray.intersectsSphere(kr)===!1)return;_u.copy(s).invert(),qc.copy(t.ray).applyMatrix4(_u);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=h,_=d;m<_;m++){const g=l.getX(m);Hr.fromBufferAttribute(f,g),vu(Hr,g,c,s,t,e,this)}}else{const h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=h,_=d;m<_;m++)Hr.fromBufferAttribute(f,m),vu(Hr,m,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function vu(i,t,e,n,s,r,o){const a=qc.distanceSqToPoint(i);if(a<e){const c=new P;qc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Cl extends ze{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Tf extends ze{constructor(t,e,n=zi,s,r,o,a=qe,c=qe,l,u=fr,f=1){if(u!==fr&&u!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:f};super(h,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Af extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ns extends Ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=t/a,h=e/c,d=[],m=[],_=[],g=[];for(let p=0;p<u;p++){const x=p*h-o;for(let y=0;y<l;y++){const v=y*f-r;m.push(v,-x,0),_.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){const y=x+l*p,v=x+l*(p+1),M=x+1+l*(p+1),E=x+1+l*p;d.push(y,v,E),d.push(v,M,E)}this.setIndex(d),this.setAttribute("position",new dn(m,3)),this.setAttribute("normal",new dn(_,3)),this.setAttribute("uv",new dn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ns(t.width,t.height,t.widthSegments,t.heightSegments)}}class Pl extends Ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new P,h=new P,d=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const x=[],y=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){const E=M/e;f.x=-t*Math.cos(s+E*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+E*r)*Math.sin(o+y*a),m.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),g.push(E+v,1-y),x.push(l++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const y=u[p][x+1],v=u[p][x],M=u[p+1][x],E=u[p+1][x+1];(p!==0||o>0)&&d.push(y,v,E),(p!==n-1||c<Math.PI)&&d.push(v,M,E)}this.setIndex(d),this.setAttribute("position",new dn(m,3)),this.setAttribute("normal",new dn(_,3)),this.setAttribute("uv",new dn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ap extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Rp extends gi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Lt(16777215),this.specular=new Lt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Cp extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Pp extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ll extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Lp extends Ll{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const xa=new Wt,xu=new P,yu=new P;class Rf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rl,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(xu),yu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yu),e.updateMatrixWorld(),xa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Mu=new Wt,Vs=new P,ya=new P;class Dp extends Rf{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Bt(4,2),this._viewportCount=6,this._viewports=[new Kt(2,1,1,1),new Kt(0,1,1,1),new Kt(3,1,1,1),new Kt(1,1,1,1),new Kt(3,0,1,1),new Kt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Vs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Vs),ya.copy(n.position),ya.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ya),n.updateMatrixWorld(),s.makeTranslation(-Vs.x,-Vs.y,-Vs.z),Mu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mu,n.coordinateSystem,n.reversedDepth)}}class Ip extends Ll{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Dp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Cf extends Mf{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Up extends Rf{constructor(){super(new Cf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Np extends Ll{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new Up}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Fp extends Ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Bp extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Op extends wf{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}const Su=new P,Vr=new P,is=new P,ss=new P,Ma=new P,zp=new P,kp=new P;class Nn{constructor(t=new P,e=new P){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Su.subVectors(t,this.start),Vr.subVectors(this.end,this.start);const n=Vr.dot(Vr);let r=Vr.dot(Su)/n;return e&&(r=kt(r,0,1)),r}closestPointToPoint(t,e,n){const s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=zp,n=kp){const s=10000000000000001e-32;let r,o;const a=this.start,c=t.start,l=this.end,u=t.end;is.subVectors(l,a),ss.subVectors(u,c),Ma.subVectors(a,c);const f=is.dot(is),h=ss.dot(ss),d=ss.dot(Ma);if(f<=s&&h<=s)return e.copy(a),n.copy(c),e.sub(n),e.dot(e);if(f<=s)r=0,o=d/h,o=kt(o,0,1);else{const m=is.dot(Ma);if(h<=s)o=0,r=kt(-m/f,0,1);else{const _=is.dot(ss),g=f*h-_*_;g!==0?r=kt((_*d-m*h)/g,0,1):r=0,o=(_*r+d)/h,o<0?(o=0,r=kt(-m/f,0,1)):o>1&&(o=1,r=kt((_-m)/f,0,1))}}return e.copy(a).add(is.multiplyScalar(r)),n.copy(c).add(ss.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function bu(i,t,e,n){const s=Hp(n);switch(e){case uf:return i*t;case ff:return i*t/s.components*s.byteLength;case Ml:return i*t/s.components*s.byteLength;case df:return i*t*2/s.components*s.byteLength;case Sl:return i*t*2/s.components*s.byteLength;case hf:return i*t*3/s.components*s.byteLength;case rn:return i*t*4/s.components*s.byteLength;case bl:return i*t*4/s.components*s.byteLength;case yo:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case So:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _c:case xc:return Math.max(i,16)*Math.max(t,8)/4;case gc:case vc:return Math.max(i,8)*Math.max(t,8)/2;case yc:case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bc:case Oc:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kc:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vc:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hp(i){switch(i){case En:case of:return{byteLength:1,components:1};case ur:case af:case vr:return{byteLength:2,components:1};case xl:case yl:return{byteLength:2,components:4};case zi:case vl:case Dn:return{byteLength:4,components:1};case cf:case lf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_r}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_r);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Pf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vp(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<f.length;d++){const m=f[h],_=f[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++h,f[h]=_)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){const _=f[d];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wp=`#ifdef USE_ALPHAHASH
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
#endif`,Xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jp=`#ifdef USE_AOMAP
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
#endif`,Kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zp=`#ifdef USE_BATCHING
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
#endif`,Jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nm=`#ifdef USE_IRIDESCENCE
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
#endif`,im=`#ifdef USE_BUMPMAP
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fm=`#define PI 3.141592653589793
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
} // validated`,dm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pm=`vec3 transformedNormal = objectNormal;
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
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pm=`#ifdef USE_GRADIENTMAP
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
}`,Lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Um=`uniform bool receiveShadow;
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
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Om=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,km=`PhysicalMaterial material;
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
#endif`,Hm=`struct PhysicalMaterial {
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
}`,Vm=`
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,Qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ng=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`#ifdef USE_MORPHTARGETS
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
#endif`,rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hg=`#ifdef USE_NORMALMAP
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
#endif`,fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ag=`float getShadowMask() {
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
}`,Rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gg=`uniform sampler2D t2D;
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`#include <common>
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
}`,jg=`#if DEPTH_PACKING == 3200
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
}`,Kg=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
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
}`,e0=`uniform vec3 diffuse;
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
}`,n0=`#include <common>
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#define LAMBERT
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
}`,r0=`#define LAMBERT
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
}`,o0=`#define MATCAP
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
}`,a0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,l0=`#define NORMAL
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
}`,u0=`#define PHONG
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
}`,h0=`#define PHONG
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
}`,f0=`#define STANDARD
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
}`,d0=`#define STANDARD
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
}`,p0=`#define TOON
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
}`,m0=`#define TOON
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
}`,g0=`uniform float size;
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
}`,_0=`uniform vec3 diffuse;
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
}`,v0=`#include <common>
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
}`,x0=`uniform vec3 color;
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
}`,y0=`uniform float rotation;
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
}`,M0=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:Gp,alphahash_pars_fragment:Wp,alphamap_fragment:Xp,alphamap_pars_fragment:qp,alphatest_fragment:Yp,alphatest_pars_fragment:$p,aomap_fragment:jp,aomap_pars_fragment:Kp,batching_pars_vertex:Zp,batching_vertex:Jp,begin_vertex:Qp,beginnormal_vertex:tm,bsdfs:em,iridescence_fragment:nm,bumpmap_pars_fragment:im,clipping_planes_fragment:sm,clipping_planes_pars_fragment:rm,clipping_planes_pars_vertex:om,clipping_planes_vertex:am,color_fragment:cm,color_pars_fragment:lm,color_pars_vertex:um,color_vertex:hm,common:fm,cube_uv_reflection_fragment:dm,defaultnormal_vertex:pm,displacementmap_pars_vertex:mm,displacementmap_vertex:gm,emissivemap_fragment:_m,emissivemap_pars_fragment:vm,colorspace_fragment:xm,colorspace_pars_fragment:ym,envmap_fragment:Mm,envmap_common_pars_fragment:Sm,envmap_pars_fragment:bm,envmap_pars_vertex:wm,envmap_physical_pars_fragment:Nm,envmap_vertex:Em,fog_vertex:Tm,fog_pars_vertex:Am,fog_fragment:Rm,fog_pars_fragment:Cm,gradientmap_pars_fragment:Pm,lightmap_pars_fragment:Lm,lights_lambert_fragment:Dm,lights_lambert_pars_fragment:Im,lights_pars_begin:Um,lights_toon_fragment:Fm,lights_toon_pars_fragment:Bm,lights_phong_fragment:Om,lights_phong_pars_fragment:zm,lights_physical_fragment:km,lights_physical_pars_fragment:Hm,lights_fragment_begin:Vm,lights_fragment_maps:Gm,lights_fragment_end:Wm,logdepthbuf_fragment:Xm,logdepthbuf_pars_fragment:qm,logdepthbuf_pars_vertex:Ym,logdepthbuf_vertex:$m,map_fragment:jm,map_pars_fragment:Km,map_particle_fragment:Zm,map_particle_pars_fragment:Jm,metalnessmap_fragment:Qm,metalnessmap_pars_fragment:tg,morphinstance_vertex:eg,morphcolor_vertex:ng,morphnormal_vertex:ig,morphtarget_pars_vertex:sg,morphtarget_vertex:rg,normal_fragment_begin:og,normal_fragment_maps:ag,normal_pars_fragment:cg,normal_pars_vertex:lg,normal_vertex:ug,normalmap_pars_fragment:hg,clearcoat_normal_fragment_begin:fg,clearcoat_normal_fragment_maps:dg,clearcoat_pars_fragment:pg,iridescence_pars_fragment:mg,opaque_fragment:gg,packing:_g,premultiplied_alpha_fragment:vg,project_vertex:xg,dithering_fragment:yg,dithering_pars_fragment:Mg,roughnessmap_fragment:Sg,roughnessmap_pars_fragment:bg,shadowmap_pars_fragment:wg,shadowmap_pars_vertex:Eg,shadowmap_vertex:Tg,shadowmask_pars_fragment:Ag,skinbase_vertex:Rg,skinning_pars_vertex:Cg,skinning_vertex:Pg,skinnormal_vertex:Lg,specularmap_fragment:Dg,specularmap_pars_fragment:Ig,tonemapping_fragment:Ug,tonemapping_pars_fragment:Ng,transmission_fragment:Fg,transmission_pars_fragment:Bg,uv_pars_fragment:Og,uv_pars_vertex:zg,uv_vertex:kg,worldpos_vertex:Hg,background_vert:Vg,background_frag:Gg,backgroundCube_vert:Wg,backgroundCube_frag:Xg,cube_vert:qg,cube_frag:Yg,depth_vert:$g,depth_frag:jg,distanceRGBA_vert:Kg,distanceRGBA_frag:Zg,equirect_vert:Jg,equirect_frag:Qg,linedashed_vert:t0,linedashed_frag:e0,meshbasic_vert:n0,meshbasic_frag:i0,meshlambert_vert:s0,meshlambert_frag:r0,meshmatcap_vert:o0,meshmatcap_frag:a0,meshnormal_vert:c0,meshnormal_frag:l0,meshphong_vert:u0,meshphong_frag:h0,meshphysical_vert:f0,meshphysical_frag:d0,meshtoon_vert:p0,meshtoon_frag:m0,points_vert:g0,points_frag:_0,shadow_vert:v0,shadow_frag:x0,sprite_vert:y0,sprite_frag:M0},at={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Cn={basic:{uniforms:Ve([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Ve([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Ve([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Ve([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Ve([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Ve([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Ve([at.points,at.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Ve([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Ve([at.common,at.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Ve([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Ve([at.sprite,at.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Ve([at.common,at.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Ve([at.lights,at.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Cn.physical={uniforms:Ve([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const Gr={r:0,b:0,g:0},bi=new Tn,S0=new Wt;function b0(i,t,e,n,s,r,o){const a=new Lt(0);let c=r===!0?0:1,l,u,f=null,h=0,d=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function _(y){let v=!1;const M=m(y);M===null?p(a,c):M&&M.isColor&&(p(M,1),v=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,v){const M=m(v);M&&(M.isCubeTexture||M.mapping===Oo)?(u===void 0&&(u=new Xe(new Jn(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Ls(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),bi.copy(v.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(S0.makeRotationFromEuler(bi)),u.material.toneMapped=$t.getTransfer(M.colorSpace)!==Qt,(f!==M||h!==M.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=M,h=M.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Xe(new Ns(2,2),new pn({name:"BackgroundMaterial",uniforms:Ls(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=$t.getTransfer(M.colorSpace)!==Qt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||h!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=M,h=M.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(Gr,yf(i)),n.buffers.color.setClear(Gr.r,Gr.g,Gr.b,v,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:_,addToRenderList:g,dispose:x}}function w0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,o=!1;function a(S,C,L,U,F){let O=!1;const H=f(U,L,C);r!==H&&(r=H,l(r.object)),O=d(S,U,L,F),O&&m(S,U,L,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,v(S,C,L,U),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,C,L){const U=L.wireframe===!0;let F=n[S.id];F===void 0&&(F={},n[S.id]=F);let O=F[C.id];O===void 0&&(O={},F[C.id]=O);let H=O[U];return H===void 0&&(H=h(c()),O[U]=H),H}function h(S){const C=[],L=[],U=[];for(let F=0;F<e;F++)C[F]=0,L[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:U,object:S,attributes:{},index:null}}function d(S,C,L,U){const F=r.attributes,O=C.attributes;let H=0;const $=L.getAttributes();for(const W in $)if($[W].location>=0){const ct=F[W];let st=O[W];if(st===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(st=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(st=S.instanceColor)),ct===void 0||ct.attribute!==st||st&&ct.data!==st.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function m(S,C,L,U){const F={},O=C.attributes;let H=0;const $=L.getAttributes();for(const W in $)if($[W].location>=0){let ct=O[W];ct===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(ct=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(ct=S.instanceColor));const st={};st.attribute=ct,ct&&ct.data&&(st.data=ct.data),F[W]=st,H++}r.attributes=F,r.attributesNum=H,r.index=U}function _(){const S=r.newAttributes;for(let C=0,L=S.length;C<L;C++)S[C]=0}function g(S){p(S,0)}function p(S,C){const L=r.newAttributes,U=r.enabledAttributes,F=r.attributeDivisors;L[S]=1,U[S]===0&&(i.enableVertexAttribArray(S),U[S]=1),F[S]!==C&&(i.vertexAttribDivisor(S,C),F[S]=C)}function x(){const S=r.newAttributes,C=r.enabledAttributes;for(let L=0,U=C.length;L<U;L++)C[L]!==S[L]&&(i.disableVertexAttribArray(L),C[L]=0)}function y(S,C,L,U,F,O,H){H===!0?i.vertexAttribIPointer(S,C,L,F,O):i.vertexAttribPointer(S,C,L,U,F,O)}function v(S,C,L,U){_();const F=U.attributes,O=L.getAttributes(),H=C.defaultAttributeValues;for(const $ in O){const W=O[$];if(W.location>=0){let rt=F[$];if(rt===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor)),rt!==void 0){const ct=rt.normalized,st=rt.itemSize,Dt=t.get(rt);if(Dt===void 0)continue;const Vt=Dt.buffer,Xt=Dt.type,Nt=Dt.bytesPerElement,Y=Xt===i.INT||Xt===i.UNSIGNED_INT||rt.gpuType===vl;if(rt.isInterleavedBufferAttribute){const K=rt.data,dt=K.stride,Et=rt.offset;if(K.isInstancedInterleavedBuffer){for(let St=0;St<W.locationSize;St++)p(W.location+St,K.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let St=0;St<W.locationSize;St++)g(W.location+St);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let St=0;St<W.locationSize;St++)y(W.location+St,st/W.locationSize,Xt,ct,dt*Nt,(Et+st/W.locationSize*St)*Nt,Y)}else{if(rt.isInstancedBufferAttribute){for(let K=0;K<W.locationSize;K++)p(W.location+K,rt.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let K=0;K<W.locationSize;K++)g(W.location+K);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let K=0;K<W.locationSize;K++)y(W.location+K,st/W.locationSize,Xt,ct,st*Nt,st/W.locationSize*K*Nt,Y)}}else if(H!==void 0){const ct=H[$];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(W.location,ct);break;case 3:i.vertexAttrib3fv(W.location,ct);break;case 4:i.vertexAttrib4fv(W.location,ct);break;default:i.vertexAttrib1fv(W.location,ct)}}}}x()}function M(){R();for(const S in n){const C=n[S];for(const L in C){const U=C[L];for(const F in U)u(U[F].object),delete U[F];delete C[L]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const L in C){const U=C[L];for(const F in U)u(U[F].object),delete U[F];delete C[L]}delete n[S.id]}function w(S){for(const C in n){const L=n[C];if(L[S.id]===void 0)continue;const U=L[S.id];for(const F in U)u(U[F].object),delete U[F];delete L[S.id]}}function R(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function E0(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),e.update(u,n,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let d=0;for(let m=0;m<f;m++)d+=u[m];e.update(d,n,1)}function c(l,u,f,h){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],h[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let m=0;for(let _=0;_<f;_++)m+=u[_]*h[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function T0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==rn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const R=w===vr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==En&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Dn&&!R)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:M,maxSamples:E}}function A0(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new $n,a=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){const m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{const x=r?0:n,y=x*4;let v=p.clippingState||null;c.value=v,v=u(m,h,y,d);for(let M=0;M!==y;++M)v[M]=e[M];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,m){const _=f!==null?f.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=d+_*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=d;y!==_;++y,v+=4)o.copy(f[y]).applyMatrix4(x,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function R0(i){let t=new WeakMap;function e(o,a){return a===lr?o.mapping=Rs:a===pc&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===lr||a===pc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new yp(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ms=4,wu=[.125,.215,.35,.446,.526,.582],Ni=20,Sa=new Cf,Eu=new Lt;let ba=null,wa=0,Ea=0,Ta=!1;const Ii=(1+Math.sqrt(5))/2,rs=1/Ii,Tu=[new P(-Ii,rs,0),new P(Ii,rs,0),new P(-rs,0,Ii),new P(rs,0,Ii),new P(0,Ii,-rs),new P(0,Ii,rs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],C0=new P;class Au{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=C0}=r;ba=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),Ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ba,wa,Ea),this._renderer.xr.enabled=Ta,t.scissorTest=!1,Wr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ba=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),Ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:vr,format:rn,colorSpace:Ps,depthBuffer:!1},s=Ru(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ru(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P0(r)),this._blurMaterial=L0(r,t,e)}return s}_compileMaterial(t){const e=new Xe(this._lodPlanes[0],t);this._renderer.compile(e,Sa)}_sceneToCubeUV(t,e,n,s,r){const c=new nn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(Eu),f.toneMapping=di,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const _=new zo({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),g=new Xe(new Jn,_);let p=!1;const x=t.background;x?x.isColor&&(_.color.copy(x),t.background=null,p=!0):(_.color.copy(Eu),p=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));const M=this._cubeSize;Wr(s,v*M,y>2?M:0,M,M),f.setRenderTarget(s),p&&f.render(g,c),f.render(t,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=h,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Rs||t.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Wr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Sa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Tu[(s-r-1)%Tu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Xe(this._lodPlanes[s],l),h=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ni-1),_=r/m,g=isFinite(r)?1+Math.floor(u*_):Ni;g>Ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ni}`);const p=[];let x=0;for(let w=0;w<Ni;++w){const R=w/_,b=Math.exp(-R*R/2);p.push(b),w===0?x+=b:w<g&&(x+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/x;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:y}=this;h.dTheta.value=m,h.mipInt.value=y-n;const v=this._sizeLods[s],M=3*v*(s>y-Ms?s-y+Ms:0),E=4*(this._cubeSize-v);Wr(e,M,E,3*v,2*v),c.setRenderTarget(e),c.render(f,Sa)}}function P0(i){const t=[],e=[],n=[];let s=i;const r=i-Ms+1+wu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ms?c=wu[o-i+Ms-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,m=6,_=3,g=2,p=1,x=new Float32Array(_*m*d),y=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let E=0;E<d;E++){const w=E%3*2/3-1,R=E>2?0:-1,b=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];x.set(b,_*m*E),y.set(h,g*m*E);const S=[E,E,E,E,E,E];v.set(S,p*m*E)}const M=new Ze;M.setAttribute("position",new he(x,_)),M.setAttribute("uv",new he(y,g)),M.setAttribute("faceIndex",new he(v,p)),t.push(M),s>Ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ru(i,t,e){const n=new ki(i,t,e);return n.texture.mapping=Oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function L0(i,t,e){const n=new Float32Array(Ni),s=new P(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Cu(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Pu(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Dl(){return`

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
	`}function D0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===lr||c===pc,u=c===Rs||c===Cs;if(l||u){let f=t.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Au(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Au(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function I0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&pr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function U0(i,t,e,n){const s={},r=new WeakMap;function o(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const m in h.attributes)t.remove(h.attributes[m]);h.removeEventListener("dispose",o),delete s[h.id];const d=r.get(h);d&&(t.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function c(f){const h=f.attributes;for(const d in h)t.update(h[d],i.ARRAY_BUFFER)}function l(f){const h=[],d=f.index,m=f.attributes.position;let _=0;if(d!==null){const x=d.array;_=d.version;for(let y=0,v=x.length;y<v;y+=3){const M=x[y+0],E=x[y+1],w=x[y+2];h.push(M,E,E,w,w,M)}}else if(m!==void 0){const x=m.array;_=m.version;for(let y=0,v=x.length/3-1;y<v;y+=3){const M=y+0,E=y+1,w=y+2;h.push(M,E,E,w,w,M)}}else return;const g=new(mf(h)?xf:vf)(h,1);g.version=_;const p=r.get(f);p&&t.remove(p),r.set(f,g)}function u(f){const h=r.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function N0(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function l(h,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,h*o,m),e.update(d,n,m))}function u(h,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function f(h,d,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)l(h[p]/o,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,_,0,m);let p=0;for(let x=0;x<m;x++)p+=d[x]*_[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function F0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function B0(i,t,e){const n=new WeakMap,s=new Kt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var d=S;h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let M=a.attributes.position.count*v,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const w=new Float32Array(M*E*4*f),R=new Al(w,M,E,f);R.type=Dn,R.needsUpdate=!0;const b=v*4;for(let C=0;C<f;C++){const L=p[C],U=x[C],F=y[C],O=M*E*4*C;for(let H=0;H<L.count;H++){const $=H*b;m===!0&&(s.fromBufferAttribute(L,H),w[O+$+0]=s.x,w[O+$+1]=s.y,w[O+$+2]=s.z,w[O+$+3]=0),_===!0&&(s.fromBufferAttribute(U,H),w[O+$+4]=s.x,w[O+$+5]=s.y,w[O+$+6]=s.z,w[O+$+7]=0),g===!0&&(s.fromBufferAttribute(F,H),w[O+$+8]=s.x,w[O+$+9]=s.y,w[O+$+10]=s.z,w[O+$+11]=F.itemSize===4?s.w:1)}}h={count:f,texture:R,size:new Bt(M,E)},n.set(a,h),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const _=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function O0(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Lf=new ze,Lu=new Tf(1,1),Df=new Al,If=new ip,Uf=new Sf,Du=[],Iu=[],Uu=new Float32Array(16),Nu=new Float32Array(9),Fu=new Float32Array(4);function Fs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Du[s];if(r===void 0&&(r=new Float32Array(s),Du[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ko(i,t){let e=Iu[t];e===void 0&&(e=new Int32Array(t),Iu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function z0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function k0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function H0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function V0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function G0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Fu.set(n),i.uniformMatrix2fv(this.addr,!1,Fu),Ae(e,n)}}function W0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Nu.set(n),i.uniformMatrix3fv(this.addr,!1,Nu),Ae(e,n)}}function X0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Uu.set(n),i.uniformMatrix4fv(this.addr,!1,Uu),Ae(e,n)}}function q0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function $0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function j0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function K0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function J0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function Q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function t_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lu.compareFunction=pf,r=Lu):r=Lf,e.setTexture2D(t||r,s)}function e_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||If,s)}function n_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Uf,s)}function i_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Df,s)}function s_(i){switch(i){case 5126:return z0;case 35664:return k0;case 35665:return H0;case 35666:return V0;case 35674:return G0;case 35675:return W0;case 35676:return X0;case 5124:case 35670:return q0;case 35667:case 35671:return Y0;case 35668:case 35672:return $0;case 35669:case 35673:return j0;case 5125:return K0;case 36294:return Z0;case 36295:return J0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}function r_(i,t){i.uniform1fv(this.addr,t)}function o_(i,t){const e=Fs(t,this.size,2);i.uniform2fv(this.addr,e)}function a_(i,t){const e=Fs(t,this.size,3);i.uniform3fv(this.addr,e)}function c_(i,t){const e=Fs(t,this.size,4);i.uniform4fv(this.addr,e)}function l_(i,t){const e=Fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function u_(i,t){const e=Fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function h_(i,t){const e=Fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function f_(i,t){i.uniform1iv(this.addr,t)}function d_(i,t){i.uniform2iv(this.addr,t)}function p_(i,t){i.uniform3iv(this.addr,t)}function m_(i,t){i.uniform4iv(this.addr,t)}function g_(i,t){i.uniform1uiv(this.addr,t)}function __(i,t){i.uniform2uiv(this.addr,t)}function v_(i,t){i.uniform3uiv(this.addr,t)}function x_(i,t){i.uniform4uiv(this.addr,t)}function y_(i,t,e){const n=this.cache,s=t.length,r=ko(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Lf,r[o])}function M_(i,t,e){const n=this.cache,s=t.length,r=ko(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||If,r[o])}function S_(i,t,e){const n=this.cache,s=t.length,r=ko(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Uf,r[o])}function b_(i,t,e){const n=this.cache,s=t.length,r=ko(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Df,r[o])}function w_(i){switch(i){case 5126:return r_;case 35664:return o_;case 35665:return a_;case 35666:return c_;case 35674:return l_;case 35675:return u_;case 35676:return h_;case 5124:case 35670:return f_;case 35667:case 35671:return d_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return __;case 36295:return v_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return b_}}class E_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=s_(e.type)}}class T_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w_(e.type)}}class A_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Aa=/(\w+)(\])?(\[|\.)?/g;function Bu(i,t){i.seq.push(t),i.map[t.id]=t}function R_(i,t,e){const n=i.name,s=n.length;for(Aa.lastIndex=0;;){const r=Aa.exec(n),o=Aa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Bu(e,l===void 0?new E_(a,i,t):new T_(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new A_(a),Bu(e,f)),e=f}}}class wo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);R_(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Ou(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const C_=37297;let P_=0;function L_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const zu=new zt;function D_(i){$t._getMatrix(zu,$t.workingColorSpace,i);const t=`mat3( ${zu.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case Co:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ku(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+L_(i.getShaderSource(t),a)}else return r}function I_(i,t){const e=D_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function U_(i,t){let e;switch(t){case Ld:e="Linear";break;case Dd:e="Reinhard";break;case Id:e="Cineon";break;case Ud:e="ACESFilmic";break;case Fd:e="AgX";break;case Bd:e="Neutral";break;case Nd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Xr=new P;function N_(){$t.getLuminanceCoefficients(Xr);const i=Xr.x.toFixed(4),t=Xr.y.toFixed(4),e=Xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ir).join(`
`)}function B_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function O_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ir(i){return i!==""}function Hu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(i){return i.replace(z_,H_)}const k_=new Map;function H_(i,t){let e=Ot[t];if(e===void 0){const n=k_.get(t);if(n!==void 0)e=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yc(e)}const V_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gu(i){return i.replace(V_,G_)}function G_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wu(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function W_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===fd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qn&&(t="SHADOWMAP_TYPE_VSM"),t}function X_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rs:case Cs:t="ENVMAP_TYPE_CUBE";break;case Oo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function q_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Cs:t="ENVMAP_MODE_REFRACTION";break}return t}function Y_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gl:t="ENVMAP_BLENDING_MULTIPLY";break;case Cd:t="ENVMAP_BLENDING_MIX";break;case Pd:t="ENVMAP_BLENDING_ADD";break}return t}function $_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function j_(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=W_(e),l=X_(e),u=q_(e),f=Y_(e),h=$_(e),d=F_(e),m=B_(r),_=s.createProgram();let g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ir).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ir).join(`
`),p.length>0&&(p+=`
`)):(g=[Wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),p=[Wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?Ot.tonemapping_pars_fragment:"",e.toneMapping!==di?U_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,I_("linearToOutputTexel",e.outputColorSpace),N_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ir).join(`
`)),o=Yc(o),o=Hu(o,e),o=Vu(o,e),a=Yc(a),a=Hu(a,e),a=Vu(a,e),o=Gu(o),a=Gu(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+g+o,v=x+p+a,M=Ou(s,s.VERTEX_SHADER,y),E=Ou(s,s.FRAGMENT_SHADER,v);s.attachShader(_,M),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(C){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(E)||"",O=L.trim(),H=U.trim(),$=F.trim();let W=!0,rt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,E);else{const ct=ku(s,M,"vertex"),st=ku(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+ct+`
`+st)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(H===""||$==="")&&(rt=!1);rt&&(C.diagnostics={runnable:W,programLog:O,vertexShader:{log:H,prefix:g},fragmentShader:{log:$,prefix:p}})}s.deleteShader(M),s.deleteShader(E),R=new wo(s,_),b=O_(s,_)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,C_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=P_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=E,this}let K_=0;class Z_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new J_(t),e.set(t,n)),n}}class J_{constructor(t){this.id=K_++,this.code=t,this.usedTimes=0}}function Q_(i,t,e,n,s,r,o){const a=new gf,c=new Z_,l=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,S,C,L,U){const F=L.fog,O=U.geometry,H=b.isMeshStandardMaterial?L.environment:null,$=(b.isMeshStandardMaterial?e:t).get(b.envMap||H),W=$&&$.mapping===Oo?$.image.height:null,rt=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const ct=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,st=ct!==void 0?ct.length:0;let Dt=0;O.morphAttributes.position!==void 0&&(Dt=1),O.morphAttributes.normal!==void 0&&(Dt=2),O.morphAttributes.color!==void 0&&(Dt=3);let Vt,Xt,Nt,Y;if(rt){const jt=Cn[rt];Vt=jt.vertexShader,Xt=jt.fragmentShader}else Vt=b.vertexShader,Xt=b.fragmentShader,c.update(b),Nt=c.getVertexShaderID(b),Y=c.getFragmentShaderID(b);const K=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Et=U.isInstancedMesh===!0,St=U.isBatchedMesh===!0,Ht=!!b.map,ie=!!b.matcap,I=!!$,ee=!!b.aoMap,At=!!b.lightMap,wt=!!b.bumpMap,pt=!!b.normalMap,Zt=!!b.displacementMap,gt=!!b.emissiveMap,Ut=!!b.metalnessMap,_e=!!b.roughnessMap,re=b.anisotropy>0,D=b.clearcoat>0,T=b.dispersion>0,k=b.iridescence>0,X=b.sheen>0,Z=b.transmission>0,q=re&&!!b.anisotropyMap,yt=D&&!!b.clearcoatMap,et=D&&!!b.clearcoatNormalMap,_t=D&&!!b.clearcoatRoughnessMap,vt=k&&!!b.iridescenceMap,Q=k&&!!b.iridescenceThicknessMap,lt=X&&!!b.sheenColorMap,ut=X&&!!b.sheenRoughnessMap,ft=!!b.specularMap,it=!!b.specularColorMap,Pt=!!b.specularIntensityMap,N=Z&&!!b.transmissionMap,nt=Z&&!!b.thicknessMap,ot=!!b.gradientMap,xt=!!b.alphaMap,J=b.alphaTest>0,j=!!b.alphaHash,bt=!!b.extensions;let Ft=di;b.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ft=i.toneMapping);const se={shaderID:rt,shaderType:b.type,shaderName:b.name,vertexShader:Vt,fragmentShader:Xt,defines:b.defines,customVertexShaderID:Nt,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:St,batchingColor:St&&U._colorsTexture!==null,instancing:Et,instancingColor:Et&&U.instanceColor!==null,instancingMorph:Et&&U.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ps,alphaToCoverage:!!b.alphaToCoverage,map:Ht,matcap:ie,envMap:I,envMapMode:I&&$.mapping,envMapCubeUVHeight:W,aoMap:ee,lightMap:At,bumpMap:wt,normalMap:pt,displacementMap:h&&Zt,emissiveMap:gt,normalMapObjectSpace:pt&&b.normalMapType===Hd,normalMapTangentSpace:pt&&b.normalMapType===wl,metalnessMap:Ut,roughnessMap:_e,anisotropy:re,anisotropyMap:q,clearcoat:D,clearcoatMap:yt,clearcoatNormalMap:et,clearcoatRoughnessMap:_t,dispersion:T,iridescence:k,iridescenceMap:vt,iridescenceThicknessMap:Q,sheen:X,sheenColorMap:lt,sheenRoughnessMap:ut,specularMap:ft,specularColorMap:it,specularIntensityMap:Pt,transmission:Z,transmissionMap:N,thicknessMap:nt,gradientMap:ot,opaque:b.transparent===!1&&b.blending===Es&&b.alphaToCoverage===!1,alphaMap:xt,alphaTest:J,alphaHash:j,combine:b.combine,mapUv:Ht&&_(b.map.channel),aoMapUv:ee&&_(b.aoMap.channel),lightMapUv:At&&_(b.lightMap.channel),bumpMapUv:wt&&_(b.bumpMap.channel),normalMapUv:pt&&_(b.normalMap.channel),displacementMapUv:Zt&&_(b.displacementMap.channel),emissiveMapUv:gt&&_(b.emissiveMap.channel),metalnessMapUv:Ut&&_(b.metalnessMap.channel),roughnessMapUv:_e&&_(b.roughnessMap.channel),anisotropyMapUv:q&&_(b.anisotropyMap.channel),clearcoatMapUv:yt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:et&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:ut&&_(b.sheenRoughnessMap.channel),specularMapUv:ft&&_(b.specularMap.channel),specularColorMapUv:it&&_(b.specularColorMap.channel),specularIntensityMapUv:Pt&&_(b.specularIntensityMap.channel),transmissionMapUv:N&&_(b.transmissionMap.channel),thicknessMapUv:nt&&_(b.thicknessMap.channel),alphaMapUv:xt&&_(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(pt||re),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(Ht||xt),fog:!!F,useFog:b.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:dt,skinning:U.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Dt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ft,decodeVideoTexture:Ht&&b.map.isVideoTexture===!0&&$t.getTransfer(b.map.colorSpace)===Qt,decodeVideoTextureEmissive:gt&&b.emissiveMap.isVideoTexture===!0&&$t.getTransfer(b.emissiveMap.colorSpace)===Qt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===We,flipSided:b.side===Oe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:bt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&b.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const C in b.defines)S.push(C),S.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(x(S,b),y(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function x(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const S=m[b.type];let C;if(S){const L=Cn[S];C=gp.clone(L.uniforms)}else C=b.uniforms;return C}function M(b,S){let C;for(let L=0,U=u.length;L<U;L++){const F=u[L];if(F.cacheKey===S){C=F,++C.usedTimes;break}}return C===void 0&&(C=new j_(i,S,b,r),u.push(C)),C}function E(b){if(--b.usedTimes===0){const S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function w(b){c.remove(b)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:M,releaseProgram:E,releaseShaderCache:w,programs:u,dispose:R}}function tv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ev(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Xu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,h,d,m,_,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:m,renderOrder:f.renderOrder,z:_,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=_,p.group=g),t++,p}function a(f,h,d,m,_,g){const p=o(f,h,d,m,_,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(f,h,d,m,_,g){const p=o(f,h,d,m,_,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(f,h){e.length>1&&e.sort(f||ev),n.length>1&&n.sort(h||Xu),s.length>1&&s.sort(h||Xu)}function u(){for(let f=t,h=i.length;f<h;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function nv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new qu,i.set(n,[o])):s>=r.length?(o=new qu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function iv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Lt};break;case"SpotLight":e={position:new P,direction:new P,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function sv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let rv=0;function ov(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function av(i){const t=new iv,e=sv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const s=new P,r=new Wt,o=new Wt;function a(l){let u=0,f=0,h=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,x=0,y=0,v=0,M=0,E=0,w=0;l.sort(ov);for(let b=0,S=l.length;b<S;b++){const C=l[b],L=C.color,U=C.intensity,F=C.distance,O=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=L.r*U,f+=L.g*U,h+=L.b*U;else if(C.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(C.sh.coefficients[H],U);w++}else if(C.isDirectionalLight){const H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const $=C.shadow,W=e.get(C);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=C.shadow.matrix,x++}n.directional[d]=H,d++}else if(C.isSpotLight){const H=t.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(L).multiplyScalar(U),H.distance=F,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,n.spot[_]=H;const $=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,$.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[_]=$.matrix,C.castShadow){const W=e.get(C);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=O,v++}_++}else if(C.isRectAreaLight){const H=t.get(C);H.color.copy(L).multiplyScalar(U),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=H,g++}else if(C.isPointLight){const H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){const $=C.shadow,W=e.get(C);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,W.shadowCameraNear=$.camera.near,W.shadowCameraFar=$.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=C.shadow.matrix,y++}n.point[m]=H,m++}else if(C.isHemisphereLight){const H=t.get(C);H.skyColor.copy(C.color).multiplyScalar(U),H.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=H,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const R=n.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==y||R.numSpotShadows!==v||R.numSpotMaps!==M||R.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,R.directionalLength=d,R.pointLength=m,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=y,R.numSpotShadows=v,R.numSpotMaps=M,R.numLightProbes=w,n.version=rv++)}function c(l,u){let f=0,h=0,d=0,m=0,_=0;const g=u.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const y=l[p];if(y.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(y.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(y.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const v=n.point[h];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),h++}else if(y.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function Yu(i){const t=new av(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function cv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Yu(i),t.set(s,[a])):r>=o.length?(a=new Yu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uv=`uniform sampler2D shadow_pass;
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
}`;function hv(i,t,e){let n=new Rl;const s=new Bt,r=new Bt,o=new Kt,a=new Cp({depthPacking:kd}),c=new Pp,l={},u=e.maxTextureSize,f={[wn]:Oe,[Oe]:wn,[We]:We},h=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:lv,fragmentShader:uv}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const m=new Ze;m.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Xe(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sf;let p=this.type;this.render=function(E,w,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const b=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(fi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const U=p!==qn&&this.type===qn,F=p===qn&&this.type!==qn;for(let O=0,H=E.length;O<H;O++){const $=E[O],W=$.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const rt=W.getFrameExtents();if(s.multiply(rt),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/rt.x),s.x=r.x*rt.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/rt.y),s.y=r.y*rt.y,W.mapSize.y=r.y)),W.map===null||U===!0||F===!0){const st=this.type!==qn?{minFilter:qe,magFilter:qe}:{};W.map!==null&&W.map.dispose(),W.map=new ki(s.x,s.y,st),W.map.texture.name=$.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const ct=W.getViewportCount();for(let st=0;st<ct;st++){const Dt=W.getViewport(st);o.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),L.viewport(o),W.updateMatrices($,st),n=W.getFrustum(),v(w,R,W.camera,$,this.type)}W.isPointLightShadow!==!0&&this.type===qn&&x(W,R),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,S,C)};function x(E,w){const R=t.update(_);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ki(s.x,s.y)),h.uniforms.shadow_pass.value=E.map.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(w,null,R,h,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(w,null,R,d,_,null)}function y(E,w,R,b){let S=null;const C=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)S=C;else if(S=R.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const L=S.uuid,U=w.uuid;let F=l[L];F===void 0&&(F={},l[L]=F);let O=F[U];O===void 0&&(O=S.clone(),F[U]=O,w.addEventListener("dispose",M)),S=O}if(S.visible=w.visible,S.wireframe=w.wireframe,b===qn?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:f[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const L=i.properties.get(S);L.light=R}return S}function v(E,w,R,b,S){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===qn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const U=t.update(E),F=E.material;if(Array.isArray(F)){const O=U.groups;for(let H=0,$=O.length;H<$;H++){const W=O[H],rt=F[W.materialIndex];if(rt&&rt.visible){const ct=y(E,rt,b,S);E.onBeforeShadow(i,E,w,R,U,ct,W),i.renderBufferDirect(R,null,U,ct,E,W),E.onAfterShadow(i,E,w,R,U,ct,W)}}}else if(F.visible){const O=y(E,F,b,S);E.onBeforeShadow(i,E,w,R,U,O,null),i.renderBufferDirect(R,null,U,O,E,null),E.onAfterShadow(i,E,w,R,U,O,null)}}const L=E.children;for(let U=0,F=L.length;U<F;U++)v(L[U],w,R,b,S)}function M(E){E.target.removeEventListener("dispose",M);for(const R in l){const b=l[R],S=E.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const fv={[ac]:cc,[lc]:fc,[uc]:dc,[As]:hc,[cc]:ac,[fc]:lc,[dc]:uc,[hc]:As};function dv(i,t){function e(){let N=!1;const nt=new Kt;let ot=null;const xt=new Kt(0,0,0,0);return{setMask:function(J){ot!==J&&!N&&(i.colorMask(J,J,J,J),ot=J)},setLocked:function(J){N=J},setClear:function(J,j,bt,Ft,se){se===!0&&(J*=Ft,j*=Ft,bt*=Ft),nt.set(J,j,bt,Ft),xt.equals(nt)===!1&&(i.clearColor(J,j,bt,Ft),xt.copy(nt))},reset:function(){N=!1,ot=null,xt.set(-1,0,0,0)}}}function n(){let N=!1,nt=!1,ot=null,xt=null,J=null;return{setReversed:function(j){if(nt!==j){const bt=t.get("EXT_clip_control");j?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),nt=j;const Ft=J;J=null,this.setClear(Ft)}},getReversed:function(){return nt},setTest:function(j){j?K(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(j){ot!==j&&!N&&(i.depthMask(j),ot=j)},setFunc:function(j){if(nt&&(j=fv[j]),xt!==j){switch(j){case ac:i.depthFunc(i.NEVER);break;case cc:i.depthFunc(i.ALWAYS);break;case lc:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case uc:i.depthFunc(i.EQUAL);break;case hc:i.depthFunc(i.GEQUAL);break;case fc:i.depthFunc(i.GREATER);break;case dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=j}},setLocked:function(j){N=j},setClear:function(j){J!==j&&(nt&&(j=1-j),i.clearDepth(j),J=j)},reset:function(){N=!1,ot=null,xt=null,J=null,nt=!1}}}function s(){let N=!1,nt=null,ot=null,xt=null,J=null,j=null,bt=null,Ft=null,se=null;return{setTest:function(jt){N||(jt?K(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(jt){nt!==jt&&!N&&(i.stencilMask(jt),nt=jt)},setFunc:function(jt,Bn,An){(ot!==jt||xt!==Bn||J!==An)&&(i.stencilFunc(jt,Bn,An),ot=jt,xt=Bn,J=An)},setOp:function(jt,Bn,An){(j!==jt||bt!==Bn||Ft!==An)&&(i.stencilOp(jt,Bn,An),j=jt,bt=Bn,Ft=An)},setLocked:function(jt){N=jt},setClear:function(jt){se!==jt&&(i.clearStencil(jt),se=jt)},reset:function(){N=!1,nt=null,ot=null,xt=null,J=null,j=null,bt=null,Ft=null,se=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,d=[],m=null,_=!1,g=null,p=null,x=null,y=null,v=null,M=null,E=null,w=new Lt(0,0,0),R=0,b=!1,S=null,C=null,L=null,U=null,F=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,$=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=$>=2);let rt=null,ct={};const st=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),Vt=new Kt().fromArray(st),Xt=new Kt().fromArray(Dt);function Nt(N,nt,ot,xt){const J=new Uint8Array(4),j=i.createTexture();i.bindTexture(N,j),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bt=0;bt<ot;bt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,J):i.texImage2D(nt+bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,J);return j}const Y={};Y[i.TEXTURE_2D]=Nt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(As),wt(!1),pt(jl),K(i.CULL_FACE),ee(fi);function K(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function dt(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Et(N,nt){return f[N]!==nt?(i.bindFramebuffer(N,nt),f[N]=nt,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=nt),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function St(N,nt){let ot=d,xt=!1;if(N){ot=h.get(nt),ot===void 0&&(ot=[],h.set(nt,ot));const J=N.textures;if(ot.length!==J.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let j=0,bt=J.length;j<bt;j++)ot[j]=i.COLOR_ATTACHMENT0+j;ot.length=J.length,xt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,xt=!0);xt&&i.drawBuffers(ot)}function Ht(N){return m!==N?(i.useProgram(N),m=N,!0):!1}const ie={[Ui]:i.FUNC_ADD,[dd]:i.FUNC_SUBTRACT,[pd]:i.FUNC_REVERSE_SUBTRACT};ie[md]=i.MIN,ie[gd]=i.MAX;const I={[_d]:i.ZERO,[rc]:i.ONE,[vd]:i.SRC_COLOR,[oc]:i.SRC_ALPHA,[wd]:i.SRC_ALPHA_SATURATE,[Sd]:i.DST_COLOR,[yd]:i.DST_ALPHA,[xd]:i.ONE_MINUS_SRC_COLOR,[cr]:i.ONE_MINUS_SRC_ALPHA,[bd]:i.ONE_MINUS_DST_COLOR,[Md]:i.ONE_MINUS_DST_ALPHA,[Ed]:i.CONSTANT_COLOR,[Td]:i.ONE_MINUS_CONSTANT_COLOR,[Ad]:i.CONSTANT_ALPHA,[Rd]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(N,nt,ot,xt,J,j,bt,Ft,se,jt){if(N===fi){_===!0&&(dt(i.BLEND),_=!1);return}if(_===!1&&(K(i.BLEND),_=!0),N!==rf){if(N!==g||jt!==b){if((p!==Ui||v!==Ui)&&(i.blendEquation(i.FUNC_ADD),p=Ui,v=Ui),jt)switch(N){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ar:i.blendFunc(i.ONE,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,y=null,M=null,E=null,w.set(0,0,0),R=0,g=N,b=jt}return}J=J||nt,j=j||ot,bt=bt||xt,(nt!==p||J!==v)&&(i.blendEquationSeparate(ie[nt],ie[J]),p=nt,v=J),(ot!==x||xt!==y||j!==M||bt!==E)&&(i.blendFuncSeparate(I[ot],I[xt],I[j],I[bt]),x=ot,y=xt,M=j,E=bt),(Ft.equals(w)===!1||se!==R)&&(i.blendColor(Ft.r,Ft.g,Ft.b,se),w.copy(Ft),R=se),g=N,b=!1}function At(N,nt){N.side===We?dt(i.CULL_FACE):K(i.CULL_FACE);let ot=N.side===Oe;nt&&(ot=!ot),wt(ot),N.blending===Es&&N.transparent===!1?ee(fi):ee(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const xt=N.stencilWrite;a.setTest(xt),xt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),gt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(N){S!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),S=N)}function pt(N){N!==ud?(K(i.CULL_FACE),N!==C&&(N===jl?i.cullFace(i.BACK):N===hd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),C=N}function Zt(N){N!==L&&(H&&i.lineWidth(N),L=N)}function gt(N,nt,ot){N?(K(i.POLYGON_OFFSET_FILL),(U!==nt||F!==ot)&&(i.polygonOffset(nt,ot),U=nt,F=ot)):dt(i.POLYGON_OFFSET_FILL)}function Ut(N){N?K(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function _e(N){N===void 0&&(N=i.TEXTURE0+O-1),rt!==N&&(i.activeTexture(N),rt=N)}function re(N,nt,ot){ot===void 0&&(rt===null?ot=i.TEXTURE0+O-1:ot=rt);let xt=ct[ot];xt===void 0&&(xt={type:void 0,texture:void 0},ct[ot]=xt),(xt.type!==N||xt.texture!==nt)&&(rt!==ot&&(i.activeTexture(ot),rt=ot),i.bindTexture(N,nt||Y[N]),xt.type=N,xt.texture=nt)}function D(){const N=ct[rt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(N){Vt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Vt.copy(N))}function ut(N){Xt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Xt.copy(N))}function ft(N,nt){let ot=l.get(nt);ot===void 0&&(ot=new WeakMap,l.set(nt,ot));let xt=ot.get(N);xt===void 0&&(xt=i.getUniformBlockIndex(nt,N.name),ot.set(N,xt))}function it(N,nt){const xt=l.get(nt).get(N);c.get(nt)!==xt&&(i.uniformBlockBinding(nt,xt,N.__bindingPointIndex),c.set(nt,xt))}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},rt=null,ct={},f={},h=new WeakMap,d=[],m=null,_=!1,g=null,p=null,x=null,y=null,v=null,M=null,E=null,w=new Lt(0,0,0),R=0,b=!1,S=null,C=null,L=null,U=null,F=null,Vt.set(0,0,i.canvas.width,i.canvas.height),Xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:dt,bindFramebuffer:Et,drawBuffers:St,useProgram:Ht,setBlending:ee,setMaterial:At,setFlipSided:wt,setCullFace:pt,setLineWidth:Zt,setPolygonOffset:gt,setScissorTest:Ut,activeTexture:_e,bindTexture:re,unbindTexture:D,compressedTexImage2D:T,compressedTexImage3D:k,texImage2D:vt,texImage3D:Q,updateUBOMapping:ft,uniformBlockBinding:it,texStorage2D:et,texStorage3D:_t,texSubImage2D:X,texSubImage3D:Z,compressedTexSubImage2D:q,compressedTexSubImage3D:yt,scissor:lt,viewport:ut,reset:Pt}}function pv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Bt,u=new WeakMap;let f;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,T){return d?new OffscreenCanvas(D,T):Lo("canvas")}function _(D,T,k){let X=1;const Z=re(D);if((Z.width>k||Z.height>k)&&(X=k/Math.max(Z.width,Z.height)),X<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const q=Math.floor(X*Z.width),yt=Math.floor(X*Z.height);f===void 0&&(f=m(q,yt));const et=T?m(q,yt):f;return et.width=q,et.height=yt,et.getContext("2d").drawImage(D,0,0,q,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+q+"x"+yt+")."),et}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(D,T,k,X,Z=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let q=T;if(T===i.RED&&(k===i.FLOAT&&(q=i.R32F),k===i.HALF_FLOAT&&(q=i.R16F),k===i.UNSIGNED_BYTE&&(q=i.R8)),T===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.R8UI),k===i.UNSIGNED_SHORT&&(q=i.R16UI),k===i.UNSIGNED_INT&&(q=i.R32UI),k===i.BYTE&&(q=i.R8I),k===i.SHORT&&(q=i.R16I),k===i.INT&&(q=i.R32I)),T===i.RG&&(k===i.FLOAT&&(q=i.RG32F),k===i.HALF_FLOAT&&(q=i.RG16F),k===i.UNSIGNED_BYTE&&(q=i.RG8)),T===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RG8UI),k===i.UNSIGNED_SHORT&&(q=i.RG16UI),k===i.UNSIGNED_INT&&(q=i.RG32UI),k===i.BYTE&&(q=i.RG8I),k===i.SHORT&&(q=i.RG16I),k===i.INT&&(q=i.RG32I)),T===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(q=i.RGB16UI),k===i.UNSIGNED_INT&&(q=i.RGB32UI),k===i.BYTE&&(q=i.RGB8I),k===i.SHORT&&(q=i.RGB16I),k===i.INT&&(q=i.RGB32I)),T===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),k===i.UNSIGNED_INT&&(q=i.RGBA32UI),k===i.BYTE&&(q=i.RGBA8I),k===i.SHORT&&(q=i.RGBA16I),k===i.INT&&(q=i.RGBA32I)),T===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),T===i.RGBA){const yt=Z?Co:$t.getTransfer(X);k===i.FLOAT&&(q=i.RGBA32F),k===i.HALF_FLOAT&&(q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(q=yt===Qt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(D,T){let k;return D?T===null||T===zi||T===hr?k=i.DEPTH24_STENCIL8:T===Dn?k=i.DEPTH32F_STENCIL8:T===ur&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===zi||T===hr?k=i.DEPTH_COMPONENT24:T===Dn?k=i.DEPTH_COMPONENT32F:T===ur&&(k=i.DEPTH_COMPONENT16),k}function M(D,T){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==qe&&D.minFilter!==hn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function E(D){const T=D.target;T.removeEventListener("dispose",E),R(T),T.isVideoTexture&&u.delete(T)}function w(D){const T=D.target;T.removeEventListener("dispose",w),S(T)}function R(D){const T=n.get(D);if(T.__webglInit===void 0)return;const k=D.source,X=h.get(k);if(X){const Z=X[T.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&b(D),Object.keys(X).length===0&&h.delete(k)}n.remove(D)}function b(D){const T=n.get(D);i.deleteTexture(T.__webglTexture);const k=D.source,X=h.get(k);delete X[T.__cacheKey],o.memory.textures--}function S(D){const T=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(T.__webglFramebuffer[X]))for(let Z=0;Z<T.__webglFramebuffer[X].length;Z++)i.deleteFramebuffer(T.__webglFramebuffer[X][Z]);else i.deleteFramebuffer(T.__webglFramebuffer[X]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[X])}else{if(Array.isArray(T.__webglFramebuffer))for(let X=0;X<T.__webglFramebuffer.length;X++)i.deleteFramebuffer(T.__webglFramebuffer[X]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let X=0;X<T.__webglColorRenderbuffer.length;X++)T.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[X]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const k=D.textures;for(let X=0,Z=k.length;X<Z;X++){const q=n.get(k[X]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(k[X])}n.remove(D)}let C=0;function L(){C=0}function U(){const D=C;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),C+=1,D}function F(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function O(D,T){const k=n.get(D);if(D.isVideoTexture&&Ut(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&k.__version!==D.version){const X=D.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(k,D,T);return}}else D.isExternalTexture&&(k.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+T)}function H(D,T){const k=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&k.__version!==D.version){Y(k,D,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+T)}function $(D,T){const k=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&k.__version!==D.version){Y(k,D,T);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+T)}function W(D,T){const k=n.get(D);if(D.version>0&&k.__version!==D.version){K(k,D,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+T)}const rt={[Oi]:i.REPEAT,[Bi]:i.CLAMP_TO_EDGE,[mc]:i.MIRRORED_REPEAT},ct={[qe]:i.NEAREST,[Od]:i.NEAREST_MIPMAP_NEAREST,[Sr]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[$o]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},st={[Vd]:i.NEVER,[$d]:i.ALWAYS,[Gd]:i.LESS,[pf]:i.LEQUAL,[Wd]:i.EQUAL,[Yd]:i.GEQUAL,[Xd]:i.GREATER,[qd]:i.NOTEQUAL};function Dt(D,T){if(T.type===Dn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===hn||T.magFilter===$o||T.magFilter===Sr||T.magFilter===ui||T.minFilter===hn||T.minFilter===$o||T.minFilter===Sr||T.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,rt[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,rt[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,rt[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ct[T.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ct[T.minFilter]),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,st[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===qe||T.minFilter!==Sr&&T.minFilter!==ui||T.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Vt(D,T){let k=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",E));const X=T.source;let Z=h.get(X);Z===void 0&&(Z={},h.set(X,Z));const q=F(T);if(q!==D.__cacheKey){Z[q]===void 0&&(Z[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Z[q].usedTimes++;const yt=Z[D.__cacheKey];yt!==void 0&&(Z[D.__cacheKey].usedTimes--,yt.usedTimes===0&&b(T)),D.__cacheKey=q,D.__webglTexture=Z[q].texture}return k}function Xt(D,T,k){return Math.floor(Math.floor(D/k)/T)}function Nt(D,T,k,X){const q=D.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,k,X,T.data);else{q.sort((Q,lt)=>Q.start-lt.start);let yt=0;for(let Q=1;Q<q.length;Q++){const lt=q[yt],ut=q[Q],ft=lt.start+lt.count,it=Xt(ut.start,T.width,4),Pt=Xt(lt.start,T.width,4);ut.start<=ft+1&&it===Pt&&Xt(ut.start+ut.count-1,T.width,4)===it?lt.count=Math.max(lt.count,ut.start+ut.count-lt.start):(++yt,q[yt]=ut)}q.length=yt+1;const et=i.getParameter(i.UNPACK_ROW_LENGTH),_t=i.getParameter(i.UNPACK_SKIP_PIXELS),vt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Q=0,lt=q.length;Q<lt;Q++){const ut=q[Q],ft=Math.floor(ut.start/4),it=Math.ceil(ut.count/4),Pt=ft%T.width,N=Math.floor(ft/T.width),nt=it,ot=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,Pt,N,nt,ot,k,X,T.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,et),i.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),i.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function Y(D,T,k){let X=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(X=i.TEXTURE_3D);const Z=Vt(D,T),q=T.source;e.bindTexture(X,D.__webglTexture,i.TEXTURE0+k);const yt=n.get(q);if(q.version!==yt.__version||Z===!0){e.activeTexture(i.TEXTURE0+k);const et=$t.getPrimaries($t.workingColorSpace),_t=T.colorSpace===Pn?null:$t.getPrimaries(T.colorSpace),vt=T.colorSpace===Pn||et===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Q=_(T.image,!1,s.maxTextureSize);Q=_e(T,Q);const lt=r.convert(T.format,T.colorSpace),ut=r.convert(T.type);let ft=y(T.internalFormat,lt,ut,T.colorSpace,T.isVideoTexture);Dt(X,T);let it;const Pt=T.mipmaps,N=T.isVideoTexture!==!0,nt=yt.__version===void 0||Z===!0,ot=q.dataReady,xt=M(T,Q);if(T.isDepthTexture)ft=v(T.format===dr,T.type),nt&&(N?e.texStorage2D(i.TEXTURE_2D,1,ft,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,ft,Q.width,Q.height,0,lt,ut,null));else if(T.isDataTexture)if(Pt.length>0){N&&nt&&e.texStorage2D(i.TEXTURE_2D,xt,ft,Pt[0].width,Pt[0].height);for(let J=0,j=Pt.length;J<j;J++)it=Pt[J],N?ot&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,it.width,it.height,lt,ut,it.data):e.texImage2D(i.TEXTURE_2D,J,ft,it.width,it.height,0,lt,ut,it.data);T.generateMipmaps=!1}else N?(nt&&e.texStorage2D(i.TEXTURE_2D,xt,ft,Q.width,Q.height),ot&&Nt(T,Q,lt,ut)):e.texImage2D(i.TEXTURE_2D,0,ft,Q.width,Q.height,0,lt,ut,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){N&&nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,ft,Pt[0].width,Pt[0].height,Q.depth);for(let J=0,j=Pt.length;J<j;J++)if(it=Pt[J],T.format!==rn)if(lt!==null)if(N){if(ot)if(T.layerUpdates.size>0){const bt=bu(it.width,it.height,T.format,T.type);for(const Ft of T.layerUpdates){const se=it.data.subarray(Ft*bt/it.data.BYTES_PER_ELEMENT,(Ft+1)*bt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,Ft,it.width,it.height,1,lt,se)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,it.width,it.height,Q.depth,lt,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,ft,it.width,it.height,Q.depth,0,it.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,it.width,it.height,Q.depth,lt,ut,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,ft,it.width,it.height,Q.depth,0,lt,ut,it.data)}else{N&&nt&&e.texStorage2D(i.TEXTURE_2D,xt,ft,Pt[0].width,Pt[0].height);for(let J=0,j=Pt.length;J<j;J++)it=Pt[J],T.format!==rn?lt!==null?N?ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,it.width,it.height,lt,it.data):e.compressedTexImage2D(i.TEXTURE_2D,J,ft,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ot&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,it.width,it.height,lt,ut,it.data):e.texImage2D(i.TEXTURE_2D,J,ft,it.width,it.height,0,lt,ut,it.data)}else if(T.isDataArrayTexture)if(N){if(nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,ft,Q.width,Q.height,Q.depth),ot)if(T.layerUpdates.size>0){const J=bu(Q.width,Q.height,T.format,T.type);for(const j of T.layerUpdates){const bt=Q.data.subarray(j*J/Q.data.BYTES_PER_ELEMENT,(j+1)*J/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,Q.width,Q.height,1,lt,ut,bt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,lt,ut,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ft,Q.width,Q.height,Q.depth,0,lt,ut,Q.data);else if(T.isData3DTexture)N?(nt&&e.texStorage3D(i.TEXTURE_3D,xt,ft,Q.width,Q.height,Q.depth),ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,lt,ut,Q.data)):e.texImage3D(i.TEXTURE_3D,0,ft,Q.width,Q.height,Q.depth,0,lt,ut,Q.data);else if(T.isFramebufferTexture){if(nt)if(N)e.texStorage2D(i.TEXTURE_2D,xt,ft,Q.width,Q.height);else{let J=Q.width,j=Q.height;for(let bt=0;bt<xt;bt++)e.texImage2D(i.TEXTURE_2D,bt,ft,J,j,0,lt,ut,null),J>>=1,j>>=1}}else if(Pt.length>0){if(N&&nt){const J=re(Pt[0]);e.texStorage2D(i.TEXTURE_2D,xt,ft,J.width,J.height)}for(let J=0,j=Pt.length;J<j;J++)it=Pt[J],N?ot&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,lt,ut,it):e.texImage2D(i.TEXTURE_2D,J,ft,lt,ut,it);T.generateMipmaps=!1}else if(N){if(nt){const J=re(Q);e.texStorage2D(i.TEXTURE_2D,xt,ft,J.width,J.height)}ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,ut,Q)}else e.texImage2D(i.TEXTURE_2D,0,ft,lt,ut,Q);g(T)&&p(X),yt.__version=q.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function K(D,T,k){if(T.image.length!==6)return;const X=Vt(D,T),Z=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+k);const q=n.get(Z);if(Z.version!==q.__version||X===!0){e.activeTexture(i.TEXTURE0+k);const yt=$t.getPrimaries($t.workingColorSpace),et=T.colorSpace===Pn?null:$t.getPrimaries(T.colorSpace),_t=T.colorSpace===Pn||yt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const vt=T.isCompressedTexture||T.image[0].isCompressedTexture,Q=T.image[0]&&T.image[0].isDataTexture,lt=[];for(let j=0;j<6;j++)!vt&&!Q?lt[j]=_(T.image[j],!0,s.maxCubemapSize):lt[j]=Q?T.image[j].image:T.image[j],lt[j]=_e(T,lt[j]);const ut=lt[0],ft=r.convert(T.format,T.colorSpace),it=r.convert(T.type),Pt=y(T.internalFormat,ft,it,T.colorSpace),N=T.isVideoTexture!==!0,nt=q.__version===void 0||X===!0,ot=Z.dataReady;let xt=M(T,ut);Dt(i.TEXTURE_CUBE_MAP,T);let J;if(vt){N&&nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Pt,ut.width,ut.height);for(let j=0;j<6;j++){J=lt[j].mipmaps;for(let bt=0;bt<J.length;bt++){const Ft=J[bt];T.format!==rn?ft!==null?N?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt,0,0,Ft.width,Ft.height,ft,Ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt,Pt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt,0,0,Ft.width,Ft.height,ft,it,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt,Pt,Ft.width,Ft.height,0,ft,it,Ft.data)}}}else{if(J=T.mipmaps,N&&nt){J.length>0&&xt++;const j=re(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Pt,j.width,j.height)}for(let j=0;j<6;j++)if(Q){N?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,lt[j].width,lt[j].height,ft,it,lt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Pt,lt[j].width,lt[j].height,0,ft,it,lt[j].data);for(let bt=0;bt<J.length;bt++){const se=J[bt].image[j].image;N?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt+1,0,0,se.width,se.height,ft,it,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt+1,Pt,se.width,se.height,0,ft,it,se.data)}}else{N?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ft,it,lt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Pt,ft,it,lt[j]);for(let bt=0;bt<J.length;bt++){const Ft=J[bt];N?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt+1,0,0,ft,it,Ft.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt+1,Pt,ft,it,Ft.image[j])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),q.__version=Z.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function dt(D,T,k,X,Z,q){const yt=r.convert(k.format,k.colorSpace),et=r.convert(k.type),_t=y(k.internalFormat,yt,et,k.colorSpace),vt=n.get(T),Q=n.get(k);if(Q.__renderTarget=T,!vt.__hasExternalTextures){const lt=Math.max(1,T.width>>q),ut=Math.max(1,T.height>>q);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,q,_t,lt,ut,T.depth,0,yt,et,null):e.texImage2D(Z,q,_t,lt,ut,0,yt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),gt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,Z,Q.__webglTexture,0,Zt(T)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,Z,Q.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(D,T,k){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer){const X=T.depthTexture,Z=X&&X.isDepthTexture?X.type:null,q=v(T.stencilBuffer,Z),yt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=Zt(T);gt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et,q,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,et,q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,q,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,D)}else{const X=T.textures;for(let Z=0;Z<X.length;Z++){const q=X[Z],yt=r.convert(q.format,q.colorSpace),et=r.convert(q.type),_t=y(q.internalFormat,yt,et,q.colorSpace),vt=Zt(T);k&&gt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,_t,T.width,T.height):gt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,_t,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,_t,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=n.get(T.depthTexture);X.__renderTarget=T,(!X.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),O(T.depthTexture,0);const Z=X.__webglTexture,q=Zt(T);if(T.depthTexture.format===fr)gt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(T.depthTexture.format===dr)gt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ht(D){const T=n.get(D),k=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const X=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),X){const Z=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,X.removeEventListener("dispose",Z)};X.addEventListener("dispose",Z),T.__depthDisposeCallback=Z}T.__boundDepthTexture=X}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const X=D.texture.mipmaps;X&&X.length>0?St(T.__webglFramebuffer[0],D):St(T.__webglFramebuffer,D)}else if(k){T.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[X]),T.__webglDepthbuffer[X]===void 0)T.__webglDepthbuffer[X]=i.createRenderbuffer(),Et(T.__webglDepthbuffer[X],D,!1);else{const Z=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=T.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,q)}}else{const X=D.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Et(T.__webglDepthbuffer,D,!1);else{const Z=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(D,T,k){const X=n.get(D);T!==void 0&&dt(X.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ht(D)}function I(D){const T=D.texture,k=n.get(D),X=n.get(T);D.addEventListener("dispose",w);const Z=D.textures,q=D.isWebGLCubeRenderTarget===!0,yt=Z.length>1;if(yt||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=T.version,o.memory.textures++),q){k.__webglFramebuffer=[];for(let et=0;et<6;et++)if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer[et]=[];for(let _t=0;_t<T.mipmaps.length;_t++)k.__webglFramebuffer[et][_t]=i.createFramebuffer()}else k.__webglFramebuffer[et]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer=[];for(let et=0;et<T.mipmaps.length;et++)k.__webglFramebuffer[et]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(yt)for(let et=0,_t=Z.length;et<_t;et++){const vt=n.get(Z[et]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&gt(D)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let et=0;et<Z.length;et++){const _t=Z[et];k.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[et]);const vt=r.convert(_t.format,_t.colorSpace),Q=r.convert(_t.type),lt=y(_t.internalFormat,vt,Q,_t.colorSpace,D.isXRRenderTarget===!0),ut=Zt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,lt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,k.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Et(k.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,T);for(let et=0;et<6;et++)if(T.mipmaps&&T.mipmaps.length>0)for(let _t=0;_t<T.mipmaps.length;_t++)dt(k.__webglFramebuffer[et][_t],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t);else dt(k.__webglFramebuffer[et],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);g(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let et=0,_t=Z.length;et<_t;et++){const vt=Z[et],Q=n.get(vt);let lt=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(lt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,Q.__webglTexture),Dt(lt,vt),dt(k.__webglFramebuffer,D,vt,i.COLOR_ATTACHMENT0+et,lt,0),g(vt)&&p(lt)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(et=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,X.__webglTexture),Dt(et,T),T.mipmaps&&T.mipmaps.length>0)for(let _t=0;_t<T.mipmaps.length;_t++)dt(k.__webglFramebuffer[_t],D,T,i.COLOR_ATTACHMENT0,et,_t);else dt(k.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,et,0);g(T)&&p(et),e.unbindTexture()}D.depthBuffer&&Ht(D)}function ee(D){const T=D.textures;for(let k=0,X=T.length;k<X;k++){const Z=T[k];if(g(Z)){const q=x(D),yt=n.get(Z).__webglTexture;e.bindTexture(q,yt),p(q),e.unbindTexture()}}}const At=[],wt=[];function pt(D){if(D.samples>0){if(gt(D)===!1){const T=D.textures,k=D.width,X=D.height;let Z=i.COLOR_BUFFER_BIT;const q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(D),et=T.length>1;if(et)for(let vt=0;vt<T.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer);const _t=D.texture.mipmaps;_t&&_t.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let vt=0;vt<T.length;vt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);const Q=n.get(T[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,k,X,0,0,k,X,Z,i.NEAREST),c===!0&&(At.length=0,wt.length=0,At.push(i.COLOR_ATTACHMENT0+vt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(At.push(q),wt.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,wt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,At))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let vt=0;vt<T.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);const Q=n.get(T[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const T=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Zt(D){return Math.min(s.maxSamples,D.samples)}function gt(D){const T=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ut(D){const T=o.render.frame;u.get(D)!==T&&(u.set(D,T),D.update())}function _e(D,T){const k=D.colorSpace,X=D.format,Z=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||k!==Ps&&k!==Pn&&($t.getTransfer(k)===Qt?(X!==rn||Z!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),T}function re(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=O,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=W,this.rebindTextures=ie,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=gt}function mv(i,t){function e(n,s=Pn){let r;const o=$t.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===of)return i.BYTE;if(n===af)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===vl)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===vr)return i.HALF_FLOAT;if(n===uf)return i.ALPHA;if(n===hf)return i.RGB;if(n===rn)return i.RGBA;if(n===fr)return i.DEPTH_COMPONENT;if(n===dr)return i.DEPTH_STENCIL;if(n===ff)return i.RED;if(n===Ml)return i.RED_INTEGER;if(n===df)return i.RG;if(n===Sl)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===yo||n===Mo||n===So||n===bo)if(o===Qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gc||n===_c||n===vc||n===xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yc||n===Mc||n===Sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yc||n===Mc)return o===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sc)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc||n===Dc||n===Ic||n===Uc||n===Nc||n===Fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bc)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wc)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ec)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tc)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ac)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rc)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cc)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pc)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lc)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dc)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ic)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uc)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nc)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fc)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bc||n===Oc||n===zc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bc)return o===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kc||n===Hc||n===Vc||n===Gc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_v=`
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

}`;class vv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Af(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new pn({vertexShader:gv,fragmentShader:_v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xe(new Ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xv extends Is{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,m=null;const _=typeof XRWebGLBinding<"u",g=new vv,p={},x=e.getContextAttributes();let y=null,v=null;const M=[],E=[],w=new Bt;let R=null;const b=new nn;b.viewport=new Kt;const S=new nn;S.viewport=new Kt;const C=[b,S],L=new Bp;let U=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=M[Y];return K===void 0&&(K=new _a,M[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=M[Y];return K===void 0&&(K=new _a,M[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=M[Y];return K===void 0&&(K=new _a,M[Y]=K),K.getHandSpace()};function O(Y){const K=E.indexOf(Y.inputSource);if(K===-1)return;const dt=M[K];dt!==void 0&&(dt.update(Y.inputSource,Y.frame,l||o),dt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let Y=0;Y<M.length;Y++){const K=E[Y];K!==null&&(E[Y]=null,M[Y].disconnect(K))}U=null,F=null,g.reset();for(const Y in p)delete p[Y];t.setRenderTarget(y),d=null,h=null,f=null,s=null,v=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),x.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Et=null,St=null;x.depth&&(St=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=x.stencil?dr:fr,Et=x.stencil?hr:zi);const Ht={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Ht),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new ki(h.textureWidth,h.textureHeight,{format:rn,type:En,depthTexture:new Tf(h.textureWidth,h.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const dt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ki(d.framebufferWidth,d.framebufferHeight,{format:rn,type:En,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(Y){for(let K=0;K<Y.removed.length;K++){const dt=Y.removed[K],Et=E.indexOf(dt);Et>=0&&(E[Et]=null,M[Et].disconnect(dt))}for(let K=0;K<Y.added.length;K++){const dt=Y.added[K];let Et=E.indexOf(dt);if(Et===-1){for(let Ht=0;Ht<M.length;Ht++)if(Ht>=E.length){E.push(dt),Et=Ht;break}else if(E[Ht]===null){E[Ht]=dt,Et=Ht;break}if(Et===-1)break}const St=M[Et];St&&St.connect(dt)}}const W=new P,rt=new P;function ct(Y,K,dt){W.setFromMatrixPosition(K.matrixWorld),rt.setFromMatrixPosition(dt.matrixWorld);const Et=W.distanceTo(rt),St=K.projectionMatrix.elements,Ht=dt.projectionMatrix.elements,ie=St[14]/(St[10]-1),I=St[14]/(St[10]+1),ee=(St[9]+1)/St[5],At=(St[9]-1)/St[5],wt=(St[8]-1)/St[0],pt=(Ht[8]+1)/Ht[0],Zt=ie*wt,gt=ie*pt,Ut=Et/(-wt+pt),_e=Ut*-wt;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(_e),Y.translateZ(Ut),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),St[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const re=ie+Ut,D=I+Ut,T=Zt-_e,k=gt+(Et-_e),X=ee*I/D*re,Z=At*I/D*re;Y.projectionMatrix.makePerspective(T,k,X,Z,re,D),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function st(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let K=Y.near,dt=Y.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(dt=g.depthFar)),L.near=S.near=b.near=K,L.far=S.far=b.far=dt,(U!==L.near||F!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,F=L.far),L.layers.mask=Y.layers.mask|6,b.layers.mask=L.layers.mask&3,S.layers.mask=L.layers.mask&5;const Et=Y.parent,St=L.cameras;st(L,Et);for(let Ht=0;Ht<St.length;Ht++)st(St[Ht],Et);St.length===2?ct(L,b,S):L.projectionMatrix.copy(b.projectionMatrix),Dt(Y,L,Et)};function Dt(Y,K,dt){dt===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(dt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Xc*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(Y){c=Y,h!==null&&(h.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Y){return p[Y]};let Vt=null;function Xt(Y,K){if(u=K.getViewerPose(l||o),m=K,u!==null){const dt=u.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Et=!1;dt.length!==L.cameras.length&&(L.cameras.length=0,Et=!0);for(let I=0;I<dt.length;I++){const ee=dt[I];let At=null;if(d!==null)At=d.getViewport(ee);else{const pt=f.getViewSubImage(h,ee);At=pt.viewport,I===0&&(t.setRenderTargetTextures(v,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(v))}let wt=C[I];wt===void 0&&(wt=new nn,wt.layers.enable(I),wt.viewport=new Kt,C[I]=wt),wt.matrix.fromArray(ee.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(ee.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(At.x,At.y,At.width,At.height),I===0&&(L.matrix.copy(wt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Et===!0&&L.cameras.push(wt)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();const I=f.getDepthInformation(dt[0]);I&&I.isValid&&I.texture&&g.init(I,s.renderState)}if(St&&St.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let I=0;I<dt.length;I++){const ee=dt[I].camera;if(ee){let At=p[ee];At||(At=new Af,p[ee]=At);const wt=f.getCameraImage(ee);At.sourceTexture=wt}}}}for(let dt=0;dt<M.length;dt++){const Et=E[dt],St=M[dt];Et!==null&&St!==void 0&&St.update(Et,K,l||o)}Vt&&Vt(Y,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}const Nt=new Pf;Nt.setAnimationLoop(Xt),this.setAnimationLoop=function(Y){Vt=Y},this.dispose=function(){}}}const wi=new Tn,yv=new Wt;function Mv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,yf(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,x,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Oe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Oe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=t.get(p),y=x.envMap,v=x.envMapRotation;y&&(g.envMap.value=y,wi.copy(v),wi.x*=-1,wi.y*=-1,wi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),g.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(wi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Oe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sv(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){const v=y.program;n.uniformBlockBinding(x,v)}function l(x,y){let v=s[x.id];v===void 0&&(m(x),v=u(x),s[x.id]=v,x.addEventListener("dispose",g));const M=y.program;n.updateUBOMapping(x,M);const E=t.render.frame;r[x.id]!==E&&(h(x),r[x.id]=E)}function u(x){const y=f();x.__bindingPointIndex=y;const v=i.createBuffer(),M=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const y=s[x.id],v=x.uniforms,M=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,w=v.length;E<w;E++){const R=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,S=R.length;b<S;b++){const C=R[b];if(d(C,E,b,M)===!0){const L=C.__offset,U=Array.isArray(C.value)?C.value:[C.value];let F=0;for(let O=0;O<U.length;O++){const H=U[O],$=_(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,L+F,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,F),F+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,y,v,M){const E=x.value,w=y+"_"+v;if(M[w]===void 0)return typeof E=="number"||typeof E=="boolean"?M[w]=E:M[w]=E.clone(),!0;{const R=M[w];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return M[w]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function m(x){const y=x.uniforms;let v=0;const M=16;for(let w=0,R=y.length;w<R;w++){const b=Array.isArray(y[w])?y[w]:[y[w]];for(let S=0,C=b.length;S<C;S++){const L=b[S],U=Array.isArray(L.value)?L.value:[L.value];for(let F=0,O=U.length;F<O;F++){const H=U[F],$=_(H),W=v%M,rt=W%$.boundary,ct=W+rt;v+=rt,ct!==0&&M-ct<$.storage&&(v+=M-ct),L.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=$.storage}}}const E=v%M;return E>0&&(v+=M-E),x.__size=v,x.__cache={},this}function _(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function g(x){const y=x.target;y.removeEventListener("dispose",g);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class bv{constructor(t={}){const{canvas:e=Kd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let M=!1;this._outputColorSpace=Le;let E=0,w=0,R=null,b=-1,S=null;const C=new Kt,L=new Kt;let U=null;const F=new Lt(0);let O=0,H=e.width,$=e.height,W=1,rt=null,ct=null;const st=new Kt(0,0,H,$),Dt=new Kt(0,0,H,$);let Vt=!1;const Xt=new Rl;let Nt=!1,Y=!1;const K=new Wt,dt=new P,Et=new Kt,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ht=!1;function ie(){return R===null?W:1}let I=n;function ee(A,B){return e.getContext(A,B)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_r}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",J,!1),I===null){const B="webgl2";if(I=ee(B,A),I===null)throw ee(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let At,wt,pt,Zt,gt,Ut,_e,re,D,T,k,X,Z,q,yt,et,_t,vt,Q,lt,ut,ft,it,Pt;function N(){At=new I0(I),At.init(),ft=new mv(I,At),wt=new T0(I,At,t,ft),pt=new dv(I,At),wt.reversedDepthBuffer&&h&&pt.buffers.depth.setReversed(!0),Zt=new F0(I),gt=new tv,Ut=new pv(I,At,pt,gt,wt,ft,Zt),_e=new R0(v),re=new D0(v),D=new Vp(I),it=new w0(I,D),T=new U0(I,D,Zt,it),k=new O0(I,T,D,Zt),Q=new B0(I,wt,Ut),et=new A0(gt),X=new Q_(v,_e,re,At,wt,it,et),Z=new Mv(v,gt),q=new nv,yt=new cv(At),vt=new b0(v,_e,re,pt,k,d,c),_t=new hv(v,k,wt),Pt=new Sv(I,Zt,wt,pt),lt=new E0(I,At,Zt),ut=new N0(I,At,Zt),Zt.programs=X.programs,v.capabilities=wt,v.extensions=At,v.properties=gt,v.renderLists=q,v.shadowMap=_t,v.state=pt,v.info=Zt}N();const nt=new xv(v,I);this.xr=nt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=At.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=At.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(H,$,!1))},this.getSize=function(A){return A.set(H,$)},this.setSize=function(A,B,V=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=A,$=B,e.width=Math.floor(A*W),e.height=Math.floor(B*W),V===!0&&(e.style.width=A+"px",e.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(H*W,$*W).floor()},this.setDrawingBufferSize=function(A,B,V){H=A,$=B,W=V,e.width=Math.floor(A*V),e.height=Math.floor(B*V),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(st)},this.setViewport=function(A,B,V,G){A.isVector4?st.set(A.x,A.y,A.z,A.w):st.set(A,B,V,G),pt.viewport(C.copy(st).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(Dt)},this.setScissor=function(A,B,V,G){A.isVector4?Dt.set(A.x,A.y,A.z,A.w):Dt.set(A,B,V,G),pt.scissor(L.copy(Dt).multiplyScalar(W).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(A){pt.setScissorTest(Vt=A)},this.setOpaqueSort=function(A){rt=A},this.setTransparentSort=function(A){ct=A},this.getClearColor=function(A){return A.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,V=!0){let G=0;if(A){let z=!1;if(R!==null){const tt=R.texture.format;z=tt===bl||tt===Sl||tt===Ml}if(z){const tt=R.texture.type,ht=tt===En||tt===zi||tt===ur||tt===hr||tt===xl||tt===yl,Mt=vt.getClearColor(),mt=vt.getClearAlpha(),Ct=Mt.r,It=Mt.g,Tt=Mt.b;ht?(m[0]=Ct,m[1]=It,m[2]=Tt,m[3]=mt,I.clearBufferuiv(I.COLOR,0,m)):(_[0]=Ct,_[1]=It,_[2]=Tt,_[3]=mt,I.clearBufferiv(I.COLOR,0,_))}else G|=I.COLOR_BUFFER_BIT}B&&(G|=I.DEPTH_BUFFER_BIT),V&&(G|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",J,!1),vt.dispose(),q.dispose(),yt.dispose(),gt.dispose(),_e.dispose(),re.dispose(),k.dispose(),it.dispose(),Pt.dispose(),X.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",An),nt.removeEventListener("sessionend",Gl),_i.stop()};function ot(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const A=Zt.autoReset,B=_t.enabled,V=_t.autoUpdate,G=_t.needsUpdate,z=_t.type;N(),Zt.autoReset=A,_t.enabled=B,_t.autoUpdate=V,_t.needsUpdate=G,_t.type=z}function J(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function j(A){const B=A.target;B.removeEventListener("dispose",j),bt(B)}function bt(A){Ft(A),gt.remove(A)}function Ft(A){const B=gt.get(A).programs;B!==void 0&&(B.forEach(function(V){X.releaseProgram(V)}),A.isShaderMaterial&&X.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,V,G,z,tt){B===null&&(B=St);const ht=z.isMesh&&z.matrixWorld.determinant()<0,Mt=sd(A,B,V,G,z);pt.setMaterial(G,ht);let mt=V.index,Ct=1;if(G.wireframe===!0){if(mt=T.getWireframeAttribute(V),mt===void 0)return;Ct=2}const It=V.drawRange,Tt=V.attributes.position;let Gt=It.start*Ct,Jt=(It.start+It.count)*Ct;tt!==null&&(Gt=Math.max(Gt,tt.start*Ct),Jt=Math.min(Jt,(tt.start+tt.count)*Ct)),mt!==null?(Gt=Math.max(Gt,0),Jt=Math.min(Jt,mt.count)):Tt!=null&&(Gt=Math.max(Gt,0),Jt=Math.min(Jt,Tt.count));const me=Jt-Gt;if(me<0||me===1/0)return;it.setup(z,G,Mt,V,mt);let oe,ne=lt;if(mt!==null&&(oe=D.get(mt),ne=ut,ne.setIndex(oe)),z.isMesh)G.wireframe===!0?(pt.setLineWidth(G.wireframeLinewidth*ie()),ne.setMode(I.LINES)):ne.setMode(I.TRIANGLES);else if(z.isLine){let Rt=G.linewidth;Rt===void 0&&(Rt=1),pt.setLineWidth(Rt*ie()),z.isLineSegments?ne.setMode(I.LINES):z.isLineLoop?ne.setMode(I.LINE_LOOP):ne.setMode(I.LINE_STRIP)}else z.isPoints?ne.setMode(I.POINTS):z.isSprite&&ne.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ne.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(At.get("WEBGL_multi_draw"))ne.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Rt=z._multiDrawStarts,fe=z._multiDrawCounts,Yt=z._multiDrawCount,Je=mt?D.get(mt).bytesPerElement:1,Gi=gt.get(G).currentProgram.getUniforms();for(let Qe=0;Qe<Yt;Qe++)Gi.setValue(I,"_gl_DrawID",Qe),ne.render(Rt[Qe]/Je,fe[Qe])}else if(z.isInstancedMesh)ne.renderInstances(Gt,me,z.count);else if(V.isInstancedBufferGeometry){const Rt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,fe=Math.min(V.instanceCount,Rt);ne.renderInstances(Gt,me,fe)}else ne.render(Gt,me)};function se(A,B,V){A.transparent===!0&&A.side===We&&A.forceSinglePass===!1?(A.side=Oe,A.needsUpdate=!0,Mr(A,B,V),A.side=wn,A.needsUpdate=!0,Mr(A,B,V),A.side=We):Mr(A,B,V)}this.compile=function(A,B,V=null){V===null&&(V=A),p=yt.get(V),p.init(B),y.push(p),V.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),A!==V&&A.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const G=new Set;return A.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const tt=z.material;if(tt)if(Array.isArray(tt))for(let ht=0;ht<tt.length;ht++){const Mt=tt[ht];se(Mt,V,z),G.add(Mt)}else se(tt,V,z),G.add(tt)}),p=y.pop(),G},this.compileAsync=function(A,B,V=null){const G=this.compile(A,B,V);return new Promise(z=>{function tt(){if(G.forEach(function(ht){gt.get(ht).currentProgram.isReady()&&G.delete(ht)}),G.size===0){z(A);return}setTimeout(tt,10)}At.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let jt=null;function Bn(A){jt&&jt(A)}function An(){_i.stop()}function Gl(){_i.start()}const _i=new Pf;_i.setAnimationLoop(Bn),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(A){jt=A,nt.setAnimationLoop(A),A===null?_i.stop():_i.start()},nt.addEventListener("sessionstart",An),nt.addEventListener("sessionend",Gl),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(B),B=nt.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,B,R),p=yt.get(A,y.length),p.init(B),y.push(p),K.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Xt.setFromProjectionMatrix(K,In,B.reversedDepth),Y=this.localClippingEnabled,Nt=et.init(this.clippingPlanes,Y),g=q.get(A,x.length),g.init(),x.push(g),nt.enabled===!0&&nt.isPresenting===!0){const tt=v.xr.getDepthSensingMesh();tt!==null&&qo(tt,B,-1/0,v.sortObjects)}qo(A,B,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(rt,ct),Ht=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Ht&&vt.addToRenderList(g,A),this.info.render.frame++,Nt===!0&&et.beginShadows();const V=p.state.shadowsArray;_t.render(V,A,B),Nt===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=g.opaque,z=g.transmissive;if(p.setupLights(),B.isArrayCamera){const tt=B.cameras;if(z.length>0)for(let ht=0,Mt=tt.length;ht<Mt;ht++){const mt=tt[ht];Xl(G,z,A,mt)}Ht&&vt.render(A);for(let ht=0,Mt=tt.length;ht<Mt;ht++){const mt=tt[ht];Wl(g,A,mt,mt.viewport)}}else z.length>0&&Xl(G,z,A,B),Ht&&vt.render(A),Wl(g,A,B);R!==null&&w===0&&(Ut.updateMultisampleRenderTarget(R),Ut.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(v,A,B),it.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],Nt===!0&&et.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function qo(A,B,V,G){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)V=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Xt.intersectsSprite(A)){G&&Et.setFromMatrixPosition(A.matrixWorld).applyMatrix4(K);const ht=k.update(A),Mt=A.material;Mt.visible&&g.push(A,ht,Mt,V,Et.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Xt.intersectsObject(A))){const ht=k.update(A),Mt=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Et.copy(A.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Et.copy(ht.boundingSphere.center)),Et.applyMatrix4(A.matrixWorld).applyMatrix4(K)),Array.isArray(Mt)){const mt=ht.groups;for(let Ct=0,It=mt.length;Ct<It;Ct++){const Tt=mt[Ct],Gt=Mt[Tt.materialIndex];Gt&&Gt.visible&&g.push(A,ht,Gt,V,Et.z,Tt)}}else Mt.visible&&g.push(A,ht,Mt,V,Et.z,null)}}const tt=A.children;for(let ht=0,Mt=tt.length;ht<Mt;ht++)qo(tt[ht],B,V,G)}function Wl(A,B,V,G){const z=A.opaque,tt=A.transmissive,ht=A.transparent;p.setupLightsView(V),Nt===!0&&et.setGlobalState(v.clippingPlanes,V),G&&pt.viewport(C.copy(G)),z.length>0&&yr(z,B,V),tt.length>0&&yr(tt,B,V),ht.length>0&&yr(ht,B,V),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Xl(A,B,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new ki(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float")?vr:En,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const tt=p.state.transmissionRenderTarget[G.id],ht=G.viewport||C;tt.setSize(ht.z*v.transmissionResolutionScale,ht.w*v.transmissionResolutionScale);const Mt=v.getRenderTarget(),mt=v.getActiveCubeFace(),Ct=v.getActiveMipmapLevel();v.setRenderTarget(tt),v.getClearColor(F),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),Ht&&vt.render(V);const It=v.toneMapping;v.toneMapping=di;const Tt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),Nt===!0&&et.setGlobalState(v.clippingPlanes,G),yr(A,V,G),Ut.updateMultisampleRenderTarget(tt),Ut.updateRenderTargetMipmap(tt),At.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Jt=0,me=B.length;Jt<me;Jt++){const oe=B[Jt],ne=oe.object,Rt=oe.geometry,fe=oe.material,Yt=oe.group;if(fe.side===We&&ne.layers.test(G.layers)){const Je=fe.side;fe.side=Oe,fe.needsUpdate=!0,ql(ne,V,G,Rt,fe,Yt),fe.side=Je,fe.needsUpdate=!0,Gt=!0}}Gt===!0&&(Ut.updateMultisampleRenderTarget(tt),Ut.updateRenderTargetMipmap(tt))}v.setRenderTarget(Mt,mt,Ct),v.setClearColor(F,O),Tt!==void 0&&(G.viewport=Tt),v.toneMapping=It}function yr(A,B,V){const G=B.isScene===!0?B.overrideMaterial:null;for(let z=0,tt=A.length;z<tt;z++){const ht=A[z],Mt=ht.object,mt=ht.geometry,Ct=ht.group;let It=ht.material;It.allowOverride===!0&&G!==null&&(It=G),Mt.layers.test(V.layers)&&ql(Mt,B,V,mt,It,Ct)}}function ql(A,B,V,G,z,tt){A.onBeforeRender(v,B,V,G,z,tt),A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),z.onBeforeRender(v,B,V,G,A,tt),z.transparent===!0&&z.side===We&&z.forceSinglePass===!1?(z.side=Oe,z.needsUpdate=!0,v.renderBufferDirect(V,B,G,z,A,tt),z.side=wn,z.needsUpdate=!0,v.renderBufferDirect(V,B,G,z,A,tt),z.side=We):v.renderBufferDirect(V,B,G,z,A,tt),A.onAfterRender(v,B,V,G,z,tt)}function Mr(A,B,V){B.isScene!==!0&&(B=St);const G=gt.get(A),z=p.state.lights,tt=p.state.shadowsArray,ht=z.state.version,Mt=X.getParameters(A,z.state,tt,B,V),mt=X.getProgramCacheKey(Mt);let Ct=G.programs;G.environment=A.isMeshStandardMaterial?B.environment:null,G.fog=B.fog,G.envMap=(A.isMeshStandardMaterial?re:_e).get(A.envMap||G.environment),G.envMapRotation=G.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Ct===void 0&&(A.addEventListener("dispose",j),Ct=new Map,G.programs=Ct);let It=Ct.get(mt);if(It!==void 0){if(G.currentProgram===It&&G.lightsStateVersion===ht)return $l(A,Mt),It}else Mt.uniforms=X.getUniforms(A),A.onBeforeCompile(Mt,v),It=X.acquireProgram(Mt,mt),Ct.set(mt,It),G.uniforms=Mt.uniforms;const Tt=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Tt.clippingPlanes=et.uniform),$l(A,Mt),G.needsLights=od(A),G.lightsStateVersion=ht,G.needsLights&&(Tt.ambientLightColor.value=z.state.ambient,Tt.lightProbe.value=z.state.probe,Tt.directionalLights.value=z.state.directional,Tt.directionalLightShadows.value=z.state.directionalShadow,Tt.spotLights.value=z.state.spot,Tt.spotLightShadows.value=z.state.spotShadow,Tt.rectAreaLights.value=z.state.rectArea,Tt.ltc_1.value=z.state.rectAreaLTC1,Tt.ltc_2.value=z.state.rectAreaLTC2,Tt.pointLights.value=z.state.point,Tt.pointLightShadows.value=z.state.pointShadow,Tt.hemisphereLights.value=z.state.hemi,Tt.directionalShadowMap.value=z.state.directionalShadowMap,Tt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Tt.spotShadowMap.value=z.state.spotShadowMap,Tt.spotLightMatrix.value=z.state.spotLightMatrix,Tt.spotLightMap.value=z.state.spotLightMap,Tt.pointShadowMap.value=z.state.pointShadowMap,Tt.pointShadowMatrix.value=z.state.pointShadowMatrix),G.currentProgram=It,G.uniformsList=null,It}function Yl(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=wo.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function $l(A,B){const V=gt.get(A);V.outputColorSpace=B.outputColorSpace,V.batching=B.batching,V.batchingColor=B.batchingColor,V.instancing=B.instancing,V.instancingColor=B.instancingColor,V.instancingMorph=B.instancingMorph,V.skinning=B.skinning,V.morphTargets=B.morphTargets,V.morphNormals=B.morphNormals,V.morphColors=B.morphColors,V.morphTargetsCount=B.morphTargetsCount,V.numClippingPlanes=B.numClippingPlanes,V.numIntersection=B.numClipIntersection,V.vertexAlphas=B.vertexAlphas,V.vertexTangents=B.vertexTangents,V.toneMapping=B.toneMapping}function sd(A,B,V,G,z){B.isScene!==!0&&(B=St),Ut.resetTextureUnits();const tt=B.fog,ht=G.isMeshStandardMaterial?B.environment:null,Mt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ps,mt=(G.isMeshStandardMaterial?re:_e).get(G.envMap||ht),Ct=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,It=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Tt=!!V.morphAttributes.position,Gt=!!V.morphAttributes.normal,Jt=!!V.morphAttributes.color;let me=di;G.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(me=v.toneMapping);const oe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ne=oe!==void 0?oe.length:0,Rt=gt.get(G),fe=p.state.lights;if(Nt===!0&&(Y===!0||A!==S)){const ke=A===S&&G.id===b;et.setState(G,A,ke)}let Yt=!1;G.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==fe.state.version||Rt.outputColorSpace!==Mt||z.isBatchedMesh&&Rt.batching===!1||!z.isBatchedMesh&&Rt.batching===!0||z.isBatchedMesh&&Rt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Rt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Rt.instancing===!1||!z.isInstancedMesh&&Rt.instancing===!0||z.isSkinnedMesh&&Rt.skinning===!1||!z.isSkinnedMesh&&Rt.skinning===!0||z.isInstancedMesh&&Rt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Rt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Rt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Rt.instancingMorph===!1&&z.morphTexture!==null||Rt.envMap!==mt||G.fog===!0&&Rt.fog!==tt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==et.numPlanes||Rt.numIntersection!==et.numIntersection)||Rt.vertexAlphas!==Ct||Rt.vertexTangents!==It||Rt.morphTargets!==Tt||Rt.morphNormals!==Gt||Rt.morphColors!==Jt||Rt.toneMapping!==me||Rt.morphTargetsCount!==ne)&&(Yt=!0):(Yt=!0,Rt.__version=G.version);let Je=Rt.currentProgram;Yt===!0&&(Je=Mr(G,B,z));let Gi=!1,Qe=!1,Bs=!1;const de=Je.getUniforms(),on=Rt.uniforms;if(pt.useProgram(Je.program)&&(Gi=!0,Qe=!0,Bs=!0),G.id!==b&&(b=G.id,Qe=!0),Gi||S!==A){pt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),de.setValue(I,"projectionMatrix",A.projectionMatrix),de.setValue(I,"viewMatrix",A.matrixWorldInverse);const $e=de.map.cameraPosition;$e!==void 0&&$e.setValue(I,dt.setFromMatrixPosition(A.matrixWorld)),wt.logarithmicDepthBuffer&&de.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&de.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,Qe=!0,Bs=!0)}if(z.isSkinnedMesh){de.setOptional(I,z,"bindMatrix"),de.setOptional(I,z,"bindMatrixInverse");const ke=z.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),de.setValue(I,"boneTexture",ke.boneTexture,Ut))}z.isBatchedMesh&&(de.setOptional(I,z,"batchingTexture"),de.setValue(I,"batchingTexture",z._matricesTexture,Ut),de.setOptional(I,z,"batchingIdTexture"),de.setValue(I,"batchingIdTexture",z._indirectTexture,Ut),de.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&de.setValue(I,"batchingColorTexture",z._colorsTexture,Ut));const an=V.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&Q.update(z,V,Je),(Qe||Rt.receiveShadow!==z.receiveShadow)&&(Rt.receiveShadow=z.receiveShadow,de.setValue(I,"receiveShadow",z.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(on.envMap.value=mt,on.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&B.environment!==null&&(on.envMapIntensity.value=B.environmentIntensity),Qe&&(de.setValue(I,"toneMappingExposure",v.toneMappingExposure),Rt.needsLights&&rd(on,Bs),tt&&G.fog===!0&&Z.refreshFogUniforms(on,tt),Z.refreshMaterialUniforms(on,G,W,$,p.state.transmissionRenderTarget[A.id]),wo.upload(I,Yl(Rt),on,Ut)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(wo.upload(I,Yl(Rt),on,Ut),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&de.setValue(I,"center",z.center),de.setValue(I,"modelViewMatrix",z.modelViewMatrix),de.setValue(I,"normalMatrix",z.normalMatrix),de.setValue(I,"modelMatrix",z.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const ke=G.uniformsGroups;for(let $e=0,Yo=ke.length;$e<Yo;$e++){const vi=ke[$e];Pt.update(vi,Je),Pt.bind(vi,Je)}}return Je}function rd(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function od(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,B,V){const G=gt.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),gt.get(A.texture).__webglTexture=B,gt.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){const V=gt.get(A);V.__webglFramebuffer=B,V.__useDefaultFramebuffer=B===void 0};const ad=I.createFramebuffer();this.setRenderTarget=function(A,B=0,V=0){R=A,E=B,w=V;let G=!0,z=null,tt=!1,ht=!1;if(A){const mt=gt.get(A);if(mt.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(I.FRAMEBUFFER,null),G=!1;else if(mt.__webglFramebuffer===void 0)Ut.setupRenderTarget(A);else if(mt.__hasExternalTextures)Ut.rebindTextures(A,gt.get(A.texture).__webglTexture,gt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Tt=A.depthTexture;if(mt.__boundDepthTexture!==Tt){if(Tt!==null&&gt.has(Tt)&&(A.width!==Tt.image.width||A.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(A)}}const Ct=A.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(ht=!0);const It=gt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(It[B])?z=It[B][V]:z=It[B],tt=!0):A.samples>0&&Ut.useMultisampledRTT(A)===!1?z=gt.get(A).__webglMultisampledFramebuffer:Array.isArray(It)?z=It[V]:z=It,C.copy(A.viewport),L.copy(A.scissor),U=A.scissorTest}else C.copy(st).multiplyScalar(W).floor(),L.copy(Dt).multiplyScalar(W).floor(),U=Vt;if(V!==0&&(z=ad),pt.bindFramebuffer(I.FRAMEBUFFER,z)&&G&&pt.drawBuffers(A,z),pt.viewport(C),pt.scissor(L),pt.setScissorTest(U),tt){const mt=gt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,mt.__webglTexture,V)}else if(ht){const mt=B;for(let Ct=0;Ct<A.textures.length;Ct++){const It=gt.get(A.textures[Ct]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ct,It.__webglTexture,V,mt)}}else if(A!==null&&V!==0){const mt=gt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,mt.__webglTexture,V)}b=-1},this.readRenderTargetPixels=function(A,B,V,G,z,tt,ht,Mt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=gt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ht!==void 0&&(mt=mt[ht]),mt){pt.bindFramebuffer(I.FRAMEBUFFER,mt);try{const Ct=A.textures[Mt],It=Ct.format,Tt=Ct.type;if(!wt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-G&&V>=0&&V<=A.height-z&&(A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Mt),I.readPixels(B,V,G,z,ft.convert(It),ft.convert(Tt),tt))}finally{const Ct=R!==null?gt.get(R).__webglFramebuffer:null;pt.bindFramebuffer(I.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(A,B,V,G,z,tt,ht,Mt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=gt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ht!==void 0&&(mt=mt[ht]),mt)if(B>=0&&B<=A.width-G&&V>=0&&V<=A.height-z){pt.bindFramebuffer(I.FRAMEBUFFER,mt);const Ct=A.textures[Mt],It=Ct.format,Tt=Ct.type;if(!wt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Gt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Gt),I.bufferData(I.PIXEL_PACK_BUFFER,tt.byteLength,I.STREAM_READ),A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Mt),I.readPixels(B,V,G,z,ft.convert(It),ft.convert(Tt),0);const Jt=R!==null?gt.get(R).__webglFramebuffer:null;pt.bindFramebuffer(I.FRAMEBUFFER,Jt);const me=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Zd(I,me,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Gt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,tt),I.deleteBuffer(Gt),I.deleteSync(me),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,V=0){const G=Math.pow(2,-V),z=Math.floor(A.image.width*G),tt=Math.floor(A.image.height*G),ht=B!==null?B.x:0,Mt=B!==null?B.y:0;Ut.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,ht,Mt,z,tt),pt.unbindTexture()};const cd=I.createFramebuffer(),ld=I.createFramebuffer();this.copyTextureToTexture=function(A,B,V=null,G=null,z=0,tt=null){tt===null&&(z!==0?(pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=z,z=0):tt=0);let ht,Mt,mt,Ct,It,Tt,Gt,Jt,me;const oe=A.isCompressedTexture?A.mipmaps[tt]:A.image;if(V!==null)ht=V.max.x-V.min.x,Mt=V.max.y-V.min.y,mt=V.isBox3?V.max.z-V.min.z:1,Ct=V.min.x,It=V.min.y,Tt=V.isBox3?V.min.z:0;else{const an=Math.pow(2,-z);ht=Math.floor(oe.width*an),Mt=Math.floor(oe.height*an),A.isDataArrayTexture?mt=oe.depth:A.isData3DTexture?mt=Math.floor(oe.depth*an):mt=1,Ct=0,It=0,Tt=0}G!==null?(Gt=G.x,Jt=G.y,me=G.z):(Gt=0,Jt=0,me=0);const ne=ft.convert(B.format),Rt=ft.convert(B.type);let fe;B.isData3DTexture?(Ut.setTexture3D(B,0),fe=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ut.setTexture2DArray(B,0),fe=I.TEXTURE_2D_ARRAY):(Ut.setTexture2D(B,0),fe=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);const Yt=I.getParameter(I.UNPACK_ROW_LENGTH),Je=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Gi=I.getParameter(I.UNPACK_SKIP_PIXELS),Qe=I.getParameter(I.UNPACK_SKIP_ROWS),Bs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,oe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,oe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ct),I.pixelStorei(I.UNPACK_SKIP_ROWS,It),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Tt);const de=A.isDataArrayTexture||A.isData3DTexture,on=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const an=gt.get(A),ke=gt.get(B),$e=gt.get(an.__renderTarget),Yo=gt.get(ke.__renderTarget);pt.bindFramebuffer(I.READ_FRAMEBUFFER,$e.__webglFramebuffer),pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Yo.__webglFramebuffer);for(let vi=0;vi<mt;vi++)de&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,gt.get(A).__webglTexture,z,Tt+vi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,gt.get(B).__webglTexture,tt,me+vi)),I.blitFramebuffer(Ct,It,ht,Mt,Gt,Jt,ht,Mt,I.DEPTH_BUFFER_BIT,I.NEAREST);pt.bindFramebuffer(I.READ_FRAMEBUFFER,null),pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(z!==0||A.isRenderTargetTexture||gt.has(A)){const an=gt.get(A),ke=gt.get(B);pt.bindFramebuffer(I.READ_FRAMEBUFFER,cd),pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,ld);for(let $e=0;$e<mt;$e++)de?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,an.__webglTexture,z,Tt+$e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,an.__webglTexture,z),on?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ke.__webglTexture,tt,me+$e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ke.__webglTexture,tt),z!==0?I.blitFramebuffer(Ct,It,ht,Mt,Gt,Jt,ht,Mt,I.COLOR_BUFFER_BIT,I.NEAREST):on?I.copyTexSubImage3D(fe,tt,Gt,Jt,me+$e,Ct,It,ht,Mt):I.copyTexSubImage2D(fe,tt,Gt,Jt,Ct,It,ht,Mt);pt.bindFramebuffer(I.READ_FRAMEBUFFER,null),pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else on?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(fe,tt,Gt,Jt,me,ht,Mt,mt,ne,Rt,oe.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(fe,tt,Gt,Jt,me,ht,Mt,mt,ne,oe.data):I.texSubImage3D(fe,tt,Gt,Jt,me,ht,Mt,mt,ne,Rt,oe):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,tt,Gt,Jt,ht,Mt,ne,Rt,oe.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,tt,Gt,Jt,oe.width,oe.height,ne,oe.data):I.texSubImage2D(I.TEXTURE_2D,tt,Gt,Jt,ht,Mt,ne,Rt,oe);I.pixelStorei(I.UNPACK_ROW_LENGTH,Yt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Je),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Gi),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Bs),tt===0&&B.generateMipmaps&&I.generateMipmap(fe),pt.unbindTexture()},this.initRenderTarget=function(A){gt.get(A).__webglFramebuffer===void 0&&Ut.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ut.setTextureCube(A,0):A.isData3DTexture?Ut.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ut.setTexture2DArray(A,0):Ut.setTexture2D(A,0),pt.unbindTexture()},this.resetState=function(){E=0,w=0,R=null,pt.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}const wv=Me.prototype.updateMatrixWorld;function Nf(i,t=!1){if(i.updateMatrixWorld!==wv){i.updateMatrixWorld(t);return}i.matrixAutoUpdate&&i.updateMatrix(),(i.matrixWorldNeedsUpdate||t)&&(i.matrixWorldAutoUpdate&&(i.parent===null?i.matrixWorld.copy(i.matrix):i.matrixWorld.multiplyMatrices(i.parent.matrixWorld,i.matrix)),i.matrixWorldNeedsUpdate=!1,t=!0);const e=i.children,n=i.isLOD;for(let s=0;s<e.length;s++){const r=e[s];if(r.visible||n||r.isBone){Nf(r,t);continue}r.matrixAutoUpdate&&r.updateMatrix(),r.matrixWorldAutoUpdate&&(t||r.matrixWorldNeedsUpdate)&&r.matrixWorld.multiplyMatrices(i.matrixWorld,r.matrix),r.matrixWorldNeedsUpdate=!0}}class Ev{map=new Map;taps=new Set;on(t,e){let n=this.map.get(t);return n||(n=new Set,this.map.set(t,n)),n.add(e),()=>this.off(t,e)}off(t,e){this.map.get(t)?.delete(e)}tap(t){this.taps.add(t),this.tapList=null}emit(t,e){let n=this.tapList;n||(n=this.tapList=[...this.taps]);for(let r=0;r<n.length;r++)n[r](t,e);const s=this.map.get(t);if(!(!s||s.size===0)){if(s.size===1){for(const r of s)r(e);return}for(const r of[...s])r(e)}}tapList=null;clear(){this.map.clear()}}const Ff=`layout(std140) uniform SgLights {
	PointLight point[ NUM_POINT_LIGHTS ];
	DirectionalLight dir[ NUM_DIR_LIGHTS ];
	HemisphereLight hemi[ NUM_HEMI_LIGHTS ];
} sgL;
#define pointLights sgL.point
#define directionalLights sgL.dir
#define hemisphereLights sgL.hemi`,Bf="#if NUM_POINT_LIGHTS > 0 && NUM_DIR_LIGHTS > 0 && NUM_HEMI_LIGHTS > 0",Tv=`${Bf}
struct DirectionalLight { vec3 direction; vec3 color; };
struct PointLight { vec3 position; vec3 color; float distance; float decay; };
struct HemisphereLight { vec3 direction; vec3 skyColor; vec3 groundColor; };
${Ff}
#elif NUM_POINT_LIGHTS > 0
struct PointLight { vec3 position; vec3 color; float distance; float decay; };
uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
#endif`;{const i=Ot;let t=i.lights_pars_begin;if(!t.includes("SgLights")){const e=n=>{if(!t.includes(n))throw new Error(`lightblock: three.js's lights_pars_begin has no "${n}"`);t=t.replace(n,`#ifndef SG_LIGHT_BLOCK
	${n}
	#endif`)};e("uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];"),e("uniform PointLight pointLights[ NUM_POINT_LIGHTS ];"),e("uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];"),i.lights_pars_begin=`${Bf}
#define SG_LIGHT_BLOCK
#endif
${t}
#ifdef SG_LIGHT_BLOCK
${Ff}
#endif
`}}const $u=4096;class Av{constructor(t,e){this.renderer=t,this.scene=e,this.gl=t.getContext(),this.bind();const n=this;gi.prototype.onBeforeRender=function(s,r){r===n.scene&&n.send(s)},t.domElement.addEventListener("webglcontextrestored",()=>{this.gl=t.getContext(),this.point=this.dir=this.hemi=null,this.restored=!0,this.sentFrame=-1,this.bind()})}gl;buffer=null;data=new Float32Array($u/4);point=null;dir=null;hemi=null;sentFrame=-1;restored=!1;bind(){const t=this.gl;this.buffer=t.createBuffer(),t.bindBuffer(t.UNIFORM_BUFFER,this.buffer),t.bufferData(t.UNIFORM_BUFFER,$u,t.DYNAMIC_DRAW),t.bindBufferBase(t.UNIFORM_BUFFER,0,this.buffer)}adopt(){let t=null;return this.scene.traverse(e=>{if(t)return;const n=e.material;for(const s of Array.isArray(n)?n:n?[n]:[]){const r=this.renderer.properties.get(s).uniforms;if(r?.pointLights&&r.directionalLights&&r.hemisphereLights){t=s,this.point=r.pointLights.value,this.dir=r.directionalLights.value,this.hemi=r.hemisphereLights.value;return}}}),t&&this.check(t),t!==null}check(t){const e=this.renderer.properties.get(t).currentProgram?.program;if(!e)return;const n=this.gl,s=["SgLights.point[0].color","SgLights.point[0].distance","SgLights.dir[0].direction","SgLights.hemi[0].groundColor"],r=n.getUniformIndices(e,s);if(!r||r.some(l=>l===n.INVALID_INDEX))return;const o=n.getActiveUniforms(e,r,n.UNIFORM_OFFSET),a=this.point.length,c=[16,28,48*a,48*a+32*this.dir.length+32];c.some((l,u)=>o[u]!==l)&&console.warn("lightblock: the driver lays the light block out otherwise",o,c)}send(t){const e=t.info.render.frame;if(e===this.sentFrame)return;if(this.sentFrame=e,this.restored){if(!this.adopt())return;this.restored=!1}const n=this.point,s=this.dir,r=this.hemi;if(!n||!s||!r)return;const o=this.data,a=48*n.length,c=a+32*s.length,l=c+48*r.length>>2;if(l>o.length)return;for(let f=0;f<n.length;f++){const h=n[f],d=f*12;o[d]=h.position.x,o[d+1]=h.position.y,o[d+2]=h.position.z,o[d+4]=h.color.r,o[d+5]=h.color.g,o[d+6]=h.color.b,o[d+7]=h.distance,o[d+8]=h.decay}for(let f=0;f<s.length;f++){const h=s[f],d=(a>>2)+f*8;o[d]=h.direction.x,o[d+1]=h.direction.y,o[d+2]=h.direction.z,o[d+4]=h.color.r,o[d+5]=h.color.g,o[d+6]=h.color.b}for(let f=0;f<r.length;f++){const h=r[f],d=(c>>2)+f*12;o[d]=h.direction.x,o[d+1]=h.direction.y,o[d+2]=h.direction.z,o[d+4]=h.skyColor.r,o[d+5]=h.skyColor.g,o[d+6]=h.skyColor.b,o[d+8]=h.groundColor.r,o[d+9]=h.groundColor.g,o[d+10]=h.groundColor.b}const u=this.gl;u.bindBuffer(u.UNIFORM_BUFFER,this.buffer),u.bufferSubData(u.UNIFORM_BUFFER,0,o,0,l)}}const mr=512;let Fn=mr;function bn(i,t,e){let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1274126177);return n=n^n>>>13|0,n=Math.imul(n,1274126177),((n^n>>>16)>>>0)/4294967295}function Rv(i,t,e,n){const s=Math.floor(i),r=Math.floor(t),o=i-s,a=t-r,c=o*o*(3-2*o),l=a*a*(3-2*a),u=M=>(M%e+e)%e,f=u(s),h=u(s+1),d=u(r),m=u(r+1),_=bn(f,d,n),g=bn(h,d,n),p=bn(f,m,n),x=bn(h,m,n),y=_+(g-_)*c,v=p+(x-p)*c;return y+(v-y)*l}function $c(i,t,e,n,s){let r=0,o=.5,a=n,c=0;for(let l=0;l<e;l++)r+=Rv(i*a/n,t*a/n,a,s+l*17)*o,c+=o,o*=.5,a*=2;return r/c}function pe(i,t,e,n,s){return $c(i*n/Fn,t*n/Fn,e,n,s)}function Cv(i,t,e,n,s){const r=Math.floor(i),o=Math.floor(t),a=i-r,c=t-o,l=a*a*(3-2*a),u=c*c*(3-2*c),f=w=>(w%e+e)%e,h=w=>(w%n+n)%n,d=f(r),m=f(r+1),_=h(o),g=h(o+1),p=bn(d,_,s),x=bn(m,_,s),y=bn(d,g,s),v=bn(m,g,s),M=p+(x-p)*l,E=y+(v-y)*l;return M+(E-M)*u}function Of(i,t,e,n,s,r){let o=0,a=.5,c=0,l=n,u=s;for(let f=0;f<e;f++)o+=Cv(i*l/Fn,t*u/Fn,l,u,r+f*17)*a,c+=a,a*=.5,l*=2,u*=2;return o/c}function zf(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function kf(i){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=i,t.height=i;const e=t.getContext("2d");return e?{c:t,ctx:e}:null}function Pv(i,t){const e=kf(t);if(!e)return null;Fn=t;const n=e.ctx.createImageData(t,t),s=new Float32Array(t*t);for(let r=0;r<t;r++)for(let o=0;o<t;o++){const{rgb:a,h:c}=i(o,r),l=(r*t+o)*4;n.data[l]=a[0],n.data[l+1]=a[1],n.data[l+2]=a[2],n.data[l+3]=255,s[r*t+o]=c}return e.ctx.putImageData(n,0,0),Fn=mr,{color:e.c,height:s}}function Lv(i,t,e){const n=kf(e);if(!n)return null;const s=n.ctx.createImageData(e,e),r=(o,a)=>i[(a%e+e)%e*e+(o%e+e)%e]??0;for(let o=0;o<e;o++)for(let a=0;a<e;a++){const c=r(a-1,o-1)+2*r(a-1,o)+r(a-1,o+1)-(r(a+1,o-1)+2*r(a+1,o)+r(a+1,o+1)),l=r(a-1,o-1)+2*r(a,o-1)+r(a+1,o-1)-(r(a-1,o+1)+2*r(a,o+1)+r(a+1,o+1));let u=c*t,f=l*t;const h=1,d=Math.hypot(u,f,h)||1;u/=d,f/=d;const m=(o*e+a)*4;s.data[m]=(u*.5+.5)*255,s.data[m+1]=(f*.5+.5)*255,s.data[m+2]=h/d*.5*255+128,s.data[m+3]=255}return n.ctx.putImageData(s,0,0),n.c}function ju(i,t){const e=new Cl(i);return e.wrapS=Oi,e.wrapT=Oi,e.anisotropy=16,e.colorSpace=t?Le:Pn,e}function qt(i){return i<0?0:i>255?255:i}function Dv(i){return i<0?0:i>1?1:i}function li(i){return i*Fn/mr}function Il(i){return Fn/i}function Iv(i,t){const e=Fn,n=e/4,s=e/2,r=Math.floor(i/n),o=Math.floor(t/s),a=i-r*n,c=t-o*s,l=(bn(r&3,o&1,71)-.5)*10,u=pe(i,t,2,96,3),f=pe(i,t,3,20,9),h=pe(i,t,3,5,21),d=Of(i,t,2,40,3,33);let m=190+(u-.5)*14+(f-.5)*12+(h-.5)*16+l;m-=Math.max(0,d-.55)*34;let _=.5+(u-.5)*.07+(f-.5)*.12;const g=Math.min(a,n-a,c,s-c),p=li(1.6);if(g<p){const w=1-g/p;m-=26*w,_+=.22*w}const x=a-n*.5,y=c-s*(c<s*.5?.25:.75),v=Math.hypot(x,y),M=e*.0065;if(v<M){const w=Math.min(1,(1-v/M)*1.8);m-=72*w,_-=.6*w}else if(v<M*1.7){const w=1-(v-M)/(M*.7);m+=7*w,_+=.08*w}const E=pe(i,t,2,64,44);if(E>.83){const w=(E-.83)*6;m-=40*w,_-=.7*w}return{rgb:[qt(m),qt(m*.995),qt(m*.982)],h:_}}function Uv(i,t){const e=Fn,n=e/4,s=Math.floor(t/n),r=e/2,o=(i+s%2*r*.5)%e,a=Math.floor(o/r),c=o-a*r,l=t-s*n,u=bn(a&1,s&3,19)-.5,f=pe(i,t,3,32,5),h=Of(i,t,2,4,72,15);let d=178+u*16+(f-.5)*9+(h-.5)*12,m=.62+(f-.5)*.06;const _=Math.min(c,r-c,l,n-l),g=li(2.6),p=li(4);if(_<g){const E=1-_/g;d-=62*E,m=.18}else if(_<g+p){const E=zf(0,1,(_-g)/p);m=.18+.44*E,d+=5*(1-E)}const x=Math.max(0,(l/n-.55)/.45)*(.4+pe(i,t,2,24,88));d-=x*16;const y=r/8,v=(c%y+y)%y-y/2,M=li(3.2);for(const E of[l-li(10),l-(n-li(10))]){const w=Math.hypot(v,E);if(w<M){const R=1-w/M;d+=30*R,m+=.34*R}}return{rgb:[qt(d),qt(d*.99),qt(d*.968)],h:m}}function Ku(i,t){const e=pe(i*.18,t*1.8,2,128,11),n=pe(i,t,3,24,31),s=176+(e-.5)*26+(n-.5)*26,r=.5+(e-.5)*.5;return{rgb:[qt(s*.96),qt(s*.98),qt(s*1.04)],h:r}}function Nv(i,t){const e=Il(16),n=i%e,s=t%e,r=li(9),o=n<r||s<r,a=pe(i,t,3,32,7);if(o){const l=168+(a-.5)*28;return{rgb:[qt(l*.97),qt(l),qt(l*1.03)],h:.95}}const c=28+(a-.5)*16;return{rgb:[qt(c),qt(c),qt(c*1.1)],h:.05}}function Fv(i,t){const e=Il(10.67),n=(i+t)%e/e,s=li(1.1)/e,r=.5+.5*Math.max(-1,Math.min(1,Math.sin(2*Math.PI*n)/(2*Math.PI*s))),o=pe(i,t,3,20,13),a=pe(i,t,3,6,29),c=pe(i,t,2,56,37),l=c>.79?Math.min(1,(c-.79)*12):0,u=o>.64?(o-.64)*2.4:0,f=34+(o-.5)*20+u*70,h=(206+(o-.5)*22)*(1-u*.25);let d=h+(f-h)*r,m=h*.72+(f*.96-h*.72)*r,_=h*.14+(f*.9-h*.14)*r;const g=1-Math.max(0,a-.5)*.35;d*=g,m*=g,_*=g;const p=96+(o-.5)*20;return d+=(p-d)*l,m+=(p-m)*l,_+=(p*1.02-_)*l,{rgb:[qt(d),qt(m),qt(_)],h:.55-r*.04+u*.1-l*.22}}function Bv(i,t){const e=pe(i,t,3,8,17),n=pe(i,t,2,16,29),s=Dv((e-.34)*2.4-(n-.5)*.5),r=s*s*(3-2*s),o=1-r,a=o*o,c=40+a*215,l=12+a*a*138,u=6+a*a*a*34,f=16+n*20,h=r;return{rgb:[qt(c*(1-h)+f*1.25*h),qt(l*(1-h)+f*.8*h),qt(u*(1-h)+f*.85*h)],h:.38+r*.42+n*.08}}function Ov(i,t){const e=pe(i*.25,t*4,3,16,23),n=pe(i,t,3,6,71),s=pe(i,t,2,40,83);let r=.84+(e-.5)*.26+(n-.5)*.16;const o=s>.76?(s-.76)*3.2:0,a=196*r,c=28*r,l=48*r,u=112*r;return{rgb:[qt(a+(u-a)*o),qt(c+(u-c)*o),qt(l+(u*1.04-l)*o)],h:.5+(e-.5)*.4-o*.25}}function zv(i,t){const e=pe(i,t,4,20,37),n=pe(i,t,2,5,91),s=pe(i*.3,t*3.2,2,32,101),r=46+(e-.5)*26+(n-.5)*12,o=.5+(e-.5)*.7+(n-.5)*.25+(s-.5)*.3;return{rgb:[qt(r),qt(r),qt(r*1.14)],h:o}}function kv(i,t){const e=Il(8),n=Math.floor(i/e),s=Math.floor(t/e),r=i-n*e,o=t-s*e,a=Math.min(r,e-r,o,e-o),c=Math.max(1.5,e*.032),l=e*.055,u=pe(i,t,3,48,41);if(a<c){const p=116+(u-.5)*18;return{rgb:[qt(p),qt(p*.99),qt(p*.97)],h:.1}}const f=bn(n&7,s&7,53)-.5,h=pe(i,t,2,150,61),d=pe(i,t,3,4,77);let m=205+f*18+(u-.5)*7-(d-.5)*12;h>.7?m-=(h-.7)*150:h<.28&&(m+=(.28-h)*55);const g=.1+.7*zf(0,1,(a-c)/l)+(u-.5)*.03;return{rgb:[qt(m*(1+f*.018)),qt(m*.992),qt(m*(.978-f*.018))],h:g}}const Hf={concrete:{fn:Iv,scale:.25,normalStrength:1.3},panel:{fn:Uv,scale:.18,normalStrength:2.6},metal:{fn:Ku,scale:.3,normalStrength:1.2},grate:{fn:Nv,scale:.4,normalStrength:3.4},hazard:{fn:Fv,scale:.25,normalStrength:1.2},lava:{fn:Bv,scale:.16,normalStrength:2.2},accent:{fn:Ov,scale:.3,normalStrength:1},dark:{fn:zv,scale:.3,normalStrength:1.2},tile:{fn:kv,scale:.2,normalStrength:2.4},padglow:{fn:Ku,scale:.3,normalStrength:1}},Zu=new Map;let Ju=null;function Hv(){const i=Ju;return Ju=null,i}function jc(i){const t=Zu.get(i);if(t)return t;const e=Hf[i],n=Pv(e.fn,mr),s={map:null,normalMap:null,scale:e.scale};if(n){s.map=ju(n.color,!0);const r=Lv(n.height,e.normalStrength,mr);r&&(s.normalMap=ju(r,!1))}return Zu.set(i,s),s}const Ds=Object.keys(Hf),Kc={concrete:{color:16777215,shininess:2,specular:460551},panel:{color:16777215,shininess:8,specular:1184276},metal:{color:16777215,shininess:22,specular:2369067},grate:{color:16777215,shininess:14,specular:1513757},hazard:{color:16777215,shininess:6,specular:921098},lava:{color:16777215,shininess:2,specular:0,emissive:16747052,emissiveIntensity:2.1},accent:{color:16777215,shininess:7,specular:1181449},dark:{color:16777215,shininess:11,specular:921105},tile:{color:16777215,shininess:18,specular:1710622},padglow:{color:16777215,shininess:2,specular:0,emissive:3992319,emissiveIntensity:2.6}},Zc=new Map;function Vv(i){for(const[t,e]of Zc)if(e===i)return t}function Gv(i){const t=Zc.get("lava");if(!t)return;const e=i*.013,n=i*.021;t.map&&t.map.offset.set(e,n),t.normalMap&&t.normalMap.offset.set(e,n),t.map?.updateMatrix(),t.normalMap?.updateMatrix();const s=Math.sin(i*1.1)*.5+Math.sin(i*.37)*.3;t.emissiveIntensity=2.1+s*.42;const r=Zc.get("padglow");r&&(r.emissiveIntensity=2.6+Math.sin(i*2.6)*.55)}function Wv(i){return jc(i).scale}const Xv=`
vec2 lvHash2( vec2 p ) {
  p = vec2( dot( p, vec2( 127.1, 311.7 ) ), dot( p, vec2( 269.5, 183.3 ) ) );
  return fract( sin( p ) * 43758.5453 );
}
float lvHash( vec2 p ) { return fract( sin( dot( p, vec2( 41.3, 289.1 ) ) ) * 45758.5453 ); }
float lvNoise( vec2 p ) {
  vec2 i = floor( p ), f = fract( p );
  f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( lvHash( i ), lvHash( i + vec2( 1.0, 0.0 ) ), f.x ), mix( lvHash( i + vec2( 0.0, 1.0 ) ), lvHash( i + vec2( 1.0, 1.0 ) ), f.x ), f.y );
}
float lvFbm( vec2 p ) { return 0.62 * lvNoise( p ) + 0.38 * lvNoise( p * 2.07 + 13.1 ); }
// The crust's cells: distance to the nearest plate centre, distance to the crack (second nearest minus nearest), the plate.
vec3 lvCells( vec2 p, float t ) {
  vec2 i = floor( p ), f = fract( p );
  float d1 = 8.0, d2 = 8.0, id = 0.0;
  for ( int y = -1; y <= 1; y ++ ) {
    for ( int x = -1; x <= 1; x ++ ) {
      vec2 g = vec2( float( x ), float( y ) );
      vec2 o = lvHash2( i + g );
      // Plates jostle: their centres wander a little, so the cracks open and close.
      o = 0.5 + 0.36 * sin( t * 0.3 + 6.2831 * o );
      vec2 r = g + o - f;
      float d = dot( r, r );
      if ( d < d1 ) { d2 = d1; d1 = d; id = lvHash( i + g ); } else if ( d < d2 ) { d2 = d; }
    }
  }
  return vec3( sqrt( d1 ), sqrt( d2 ) - sqrt( d1 ), id );
}
// p: metres on the surface. t: seconds. par: the line of sight's slant (how far it travels across per metre down).
void lvSurface( vec2 p, float t, vec2 par, out vec3 emis, out vec3 albedo, out float h ) {
  // The current: the whole skin drifts, warped so it moves like something thick rather than sliding as a sheet.
  vec2 warp = vec2( lvFbm( p * 0.19 + vec2( 0.0, t * 0.035 ) ), lvFbm( p * 0.19 + vec2( 5.2, -t * 0.03 ) ) );
  vec2 q = p * 0.55 + warp * 2.3 + vec2( t * 0.045, t * 0.028 );
  // Ragged edges: the cells are looked up through a fine jitter, so no crack runs straight.
  vec2 jag = vec2( lvNoise( q * 3.1 ), lvNoise( q * 3.1 + 7.7 ) ) - 0.5;
  vec3 c = lvCells( q + jag * 0.24, t );
  // Channels where the crust has torn open and the melt runs in rivers between broken bits of it.
  float chan = smoothstep( 0.56, 0.8, lvFbm( p * 0.11 + vec2( t * 0.018, -t * 0.011 ) ) );
  // The grain of the basalt: rough, pitted rock, not a smooth fill.
  float grain = lvFbm( q * 5.3 );
  // A few plates still soft, glowing through in patches, each on its own slow beat.
  float soft = smoothstep( 0.84, 1.0, c.z ) * ( 0.35 + 0.65 * lvNoise( q * 2.6 + t * 0.15 ) ) * ( 0.8 + 0.2 * sin( t * ( 0.6 + c.z ) + c.z * 40.0 ) );
  // The melt under the crust, seen at a depth along the view: it slides against the plates as you move.
  float m = lvFbm( q * 1.9 + par * 0.55 + vec2( t * 0.12, -t * 0.09 ) );
  // Cracks from hairlines to gaps, per plate and along their length; wide open in the channels.
  float crackW = ( 0.015 + 0.13 * lvNoise( q * 0.9 + c.z * 5.0 ) ) * ( 1.0 + 3.5 * chan );
  float crack = 1.0 - smoothstep( 0.0, crackW, c.y );
  // Just inside a plate's edge it is still red-hot.
  float rim = exp( -c.y * 13.0 ) * ( 1.0 - crack );
  vec3 melt = mix( vec3( 1.0, 0.2, 0.02 ), vec3( 1.0, 0.7, 0.22 ), m * m ) * ( 1.5 + 1.5 * m );
  emis = melt * ( crack * ( 0.7 + 0.6 * m ) + soft * 0.34 * ( 1.0 - crack ) ) + vec3( 0.9, 0.15, 0.02 ) * rim * 0.5;
  // Cooled basalt, a little warm where it is nearest the heat.
  albedo = mix( vec3( 0.03, 0.024, 0.022 ), vec3( 0.085, 0.065, 0.055 ), grain );
  albedo = mix( albedo, vec3( 0.16, 0.05, 0.02 ), max( rim, soft * 0.6 ) );
  // Plates proud, rounded off at their edges; soft ones sag; pitted all over; the cracks low.
  h = smoothstep( 0.0, 0.24, c.y ) * ( 1.0 - 0.6 * soft ) + 0.38 * grain;
}
// Relief from a height, per pixel, from the height's own screen derivatives (no tangents needed).
vec3 lvBump( vec3 surfPos, vec3 surfNorm, float height, float scale ) {
  vec3 sx = dFdx( surfPos ), sy = dFdy( surfPos );
  vec3 r1 = cross( sy, surfNorm ), r2 = cross( surfNorm, sx );
  float det = dot( sx, r1 );
  vec2 dh = vec2( dFdx( height ), dFdy( height ) ) * scale;
  vec3 grad = sign( det ) * ( dh.x * r1 + dh.y * r2 );
  return normalize( abs( det ) * surfNorm - grad );
}
`;function gr(i){return Ds.indexOf(i)}const Ke=Ds.length;let Ei=null;const Ne={uMapArray:{value:null},uNormalArray:{value:null},uSpecular:{value:Array.from({length:Ke},()=>new Lt(0,0,0))},uShininess:{value:Array.from({length:Ke},()=>30)},uEmissive:{value:Array.from({length:Ke},()=>new Lt(0,0,0))},uOffset:{value:Array.from({length:Ke},()=>new Bt(0,0))},uMean:{value:Array.from({length:Ke},()=>new Lt(.5,.5,.5))},uLavaTime:{value:0}},qv=1.15,Yv=.18,Ra=[[.89,.98,1.14],[1.11,1,.85],[.94,1.07,.93],[1,1,1],[1.1,.95,.95],[.9,1.04,1.07]],$v={concrete:1,panel:1,metal:.8,tile:.8,dark:.7,grate:.6};let Qu=[];function jv(i,t,e){const n=new Uint8Array(t*t*4),s=i?.image;if(!i||!s||typeof document>"u"){for(let c=0;c<n.length;c+=4)n[c]=e[0],n[c+1]=e[1],n[c+2]=e[2],n[c+3]=255;return n}const r=document.createElement("canvas");r.width=r.height=t;const o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(s,0,0,t,t);const a=o.getImageData(0,0,t,t).data;if(i.flipY){const c=t*4;for(let l=0;l<t;l++)n.set(a.subarray((t-1-l)*c,(t-l)*c),l*c)}else n.set(a);return n}function th(i,t,e){let n=0;for(const a of Ds){const c=i(a)?.image;c?.width&&(n=Math.max(n,c.width))}n===0&&(n=4);const s=n*n*4,r=new Uint8Array(s*Ke);Ds.forEach((a,c)=>r.set(jv(i(a),n,t),c*s));const o=new Al(r,n,n,Ke);return o.format=rn,o.type=En,o.wrapS=Oi,o.wrapT=Oi,o.magFilter=hn,o.minFilter=ui,o.generateMipmaps=!0,o.anisotropy=2,o.colorSpace=e?Le:Pn,o.needsUpdate=!0,o}function Kv(){Ds.forEach((i,t)=>{const e=Kc[i];Ne.uSpecular.value[t].set(e.specular),Ne.uShininess.value[t]=e.shininess,e.emissive!==void 0?Ne.uEmissive.value[t].set(e.emissive).multiplyScalar(e.emissiveIntensity??1):Ne.uEmissive.value[t].set(0)})}function Zv(){for(const e of Qu)e.dispose();const i=th(e=>jc(e).map,[200,200,200],!0),t=th(e=>jc(e).normalMap,[128,128,255],!1);Qu=[i,t],Jv(i),Ne.uMapArray.value=i,Ne.uNormalArray.value=t}function Jv(i){const t=i.image.data,e=i.image.width*i.image.height,n=r=>{const o=r/255;return o<=.04045?o/12.92:((o+.055)/1.055)**2.4},s=Math.max(1,Math.floor(e/4096));for(let r=0;r<Ke;r++){let o=0,a=0,c=0,l=0;for(let u=0;u<e;u+=s,l++){const f=(r*e+u)*4;o+=n(t[f]),a+=n(t[f+1]),c+=n(t[f+2])}Ne.uMean.value[r].setRGB(o/l,a/l,c/l)}}let Qv="";function tx(i){Object.assign(i.uniforms,Ne);const t=Ot;i.vertexShader=i.vertexShader.replace("void main() {",`attribute vec4 aSurface;
flat varying float vLayer;
flat varying vec2 vTone;
varying vec3 vPointDiffuse;
varying vec3 vLavaWorld;
${Tv}
void main() {
	vLayer = aSurface.x;
	vTone = aSurface.yz / 255.0;`).replace("#include <project_vertex>",`#include <project_vertex>
	vLavaWorld = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
	vPointDiffuse = vec3( 0.0 );
#if NUM_POINT_LIGHTS > 0
	{
		vec3 pn = normalize( transformedNormal );
		for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
			vec3 L = pointLights[ i ].position - mvPosition.xyz;
			float dd = dot( L, L );
			float range = pointLights[ i ].distance;
			// Out of its reach it lights nothing (its fall-off is zero there): the rest is not worked out.
			if ( range > 0.0 && dd >= range * range ) continue;
			float d = sqrt( dd );
			// (Its decay is 2 for every lamp the game makes: the square, not pow.)
			float fall = 1.0 / max( pointLights[ i ].decay == 2.0 ? dd : pow( d, pointLights[ i ].decay ), 0.01 );
			if ( range > 0.0 ) fall *= pow2( saturate( 1.0 - pow4( d / range ) ) );
			vPointDiffuse += pointLights[ i ].color * fall * saturate( dot( pn, L / d ) );
		}
	}
#endif`);const e=`
uniform highp sampler2DArray uMapArray;
uniform highp sampler2DArray uNormalArray;
uniform vec3 uSpecular[ ${Ke} ];
uniform float uShininess[ ${Ke} ];
uniform vec3 uEmissive[ ${Ke} ];
uniform vec2 uOffset[ ${Ke} ];
uniform vec3 uMean[ ${Ke} ];
const vec3 uTints[ ${Ra.length} ] = vec3[]( ${Ra.map(h=>`vec3( ${h.map(d=>d.toFixed(3)).join(", ")} )`).join(", ")} );
const float uTintAmount[ ${Ke} ] = float[]( ${Ds.map(h=>($v[h]??0).toFixed(2)).join(", ")} );
flat varying float vLayer;
flat varying vec2 vTone;
varying vec3 vPointDiffuse;
uniform float uLavaTime;
varying vec3 vLavaWorld;
const int LAVA_LAYER = ${gr("lava")};
${Xv}
`,n=t.normal_fragment_maps.replace(/texture2D\( normalMap, vNormalMapUv \)/g,"texture( uNormalArray, vec3( vNormalMapUv + uOffset[ li ], vLayer ) )"),s=t.lights_phong_fragment.replace("= specular;","= uSpecular[ li ];").replace("= shininess;","= uShininess[ li ];"),o=t.lights_phong_pars_fragment.replace("#define RE_Direct",`
void RE_Direct_Diffuse( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	reflectedLight.directDiffuse += dotNL * directLight.color * BRDF_Lambert( material.diffuseColor );
}
`+"#define RE_Direct");let a=t.lights_fragment_begin;const c=a.indexOf("#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )"),l=a.indexOf("#endif",a.indexOf("#pragma unroll_loop_end",c))+6;c>=0&&l>c&&(a=a.slice(0,c)+`#if ( NUM_POINT_LIGHTS > 0 )
	reflectedLight.directDiffuse += vPointDiffuse * BRDF_Lambert( material.diffuseColor );
#endif`+a.slice(l));const u=a.indexOf("getDirectionalLightInfo( directionalLight, directLight );"),f=a.indexOf("RE_Direct( directLight",u);if(u>=0&&f>=0){const h=a.indexOf(";",f)+1,d=a.slice(f,h);a=a.slice(0,f)+`if ( UNROLLED_LOOP_INDEX == 0 ) { ${d} } else { ${d.replace("RE_Direct(","RE_Direct_Diffuse(")} }`+a.slice(h)}i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
${e}`).replace("#include <map_fragment>",`int li = int( vLayer + 0.5 );
vec4 sampledDiffuseColor = texture( uMapArray, vec3( vMapUv + uOffset[ li ], vLayer ) );
vec3 texel = max( uMean[ li ] + ( sampledDiffuseColor.rgb - uMean[ li ] ) * ${qv.toFixed(3)}, 0.0 );
float shade = 1.0 + ( vTone.x - 0.5 ) * ${Yv.toFixed(3)};
vec3 tint = mix( vec3( 1.0 ), uTints[ int( vTone.y * ${(Ra.length-.001).toFixed(3)} ) ], uTintAmount[ li ] );
diffuseColor.rgb *= texel * shade * tint;
diffuseColor.a *= sampledDiffuseColor.a;
// Lava is not a picture: it is worked out here, in the world, every frame (lavaglsl.ts).
bool isLava = li == LAVA_LAYER;
vec3 lvEmis = vec3( 0.0 );
float lvH = 0.0;
if ( isLava ) {
	vec3 lvAlbedo;
	vec3 lvSight = vLavaWorld - cameraPosition;
	lvSurface( vLavaWorld.xz, uLavaTime, lvSight.xz / max( 0.25, -lvSight.y ), lvEmis, lvAlbedo, lvH );
	diffuseColor.rgb = lvAlbedo;
}`).replace("#include <normal_fragment_maps>",`${n}
// The crust's relief: plates proud of the glowing cracks, lit by the room.
if ( isLava ) normal = lvBump( - vViewPosition, normalize( vNormal ), lvH, 0.14 );`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance = isLava ? lvEmis : uEmissive[ li ] * sampledDiffuseColor.rgb;").replace("#include <lights_phong_fragment>",s).replace("#include <lights_phong_pars_fragment>",o).replace("#include <lights_fragment_begin>",a)}function sr(){if(Ei)return Ei;Kv(),Zv();const i=new Ef(new Uint8Array([255,255,255,255]),1,1);return i.needsUpdate=!0,Ei=new Rp({color:16777215,map:i,normalMap:i}),Ei.normalScale.set(.85,.85),Ei.onBeforeCompile=tx,Ei.customProgramCacheKey=()=>"level-surfaces-v8"+Qv,Ei}let Ti=null;function eh(){return Ti||(Ti=new zo({colorWrite:!1}),Ti.polygonOffset=!0,Ti.polygonOffsetFactor=1,Ti.polygonOffsetUnits=1,Ti)}function ex(i){sr(),Ne.uMapArray.value&&i.initTexture(Ne.uMapArray.value),Ne.uNormalArray.value&&i.initTexture(Ne.uNormalArray.value)}function nx(i){const t=gr("lava"),e=gr("padglow");if(Ne.uLavaTime.value=i,t>=0){Ne.uOffset.value[t].set(i*.013,i*.021);const n=Kc.lava,s=Math.sin(i*1.1)*.5+Math.sin(i*.37)*.3;Ne.uEmissive.value[t].set(n.emissive).multiplyScalar(2.1+s*.42)}if(e>=0){const n=Kc.padglow;Ne.uEmissive.value[e].set(n.emissive).multiplyScalar(2.6+Math.sin(i*2.6)*.55)}}const os=Math.PI/180;class Ho{id;name;tags=new Set;object=new Me;enabled=!0;removed=!1;transient=!1;settings={};world;isStatic=!0;needsUpdate=!1;get tickPerFrame(){return!1}frameOwed=0;get frameUrgent(){return!1}constructor(t){this.id=t.id??"",this.name=t.name??"";for(const e of t.tags??[])this.tags.add(e);t.pos&&this.object.position.fromArray(t.pos),t.rot&&this.object.rotation.set((t.rot[0]??0)*os,(t.rot[1]??0)*os,(t.rot[2]??0)*os),t.scale&&this.object.scale.fromArray(t.scale),this.object.updateMatrix(),this.object.matrixAutoUpdate=!this.isStatic}eventsFired(){return[]}eventsHeard(){return[]}onSpawn(){}onUpdate(t){}onDestroy(){}saveState(){}loadState(t){}restart(){return!1}serializeProps(){return{}}serialize(){const t={type:this.type,id:this.id};this.name&&(t.name=this.name),this.tags.size&&(t.tags=[...this.tags]);const e=this.object.position;(e.x!==0||e.y!==0||e.z!==0)&&(t.pos=[Gn(e.x),Gn(e.y),Gn(e.z)]);const n=this.object.rotation;(n.x!==0||n.y!==0||n.z!==0)&&(t.rot=[Gn(n.x/os),Gn(n.y/os),Gn(n.z/os)]);const s=this.object.scale;(s.x!==1||s.y!==1||s.z!==1)&&(t.scale=[Gn(s.x),Gn(s.y),Gn(s.z)]);const r={...this.serializeProps(),...this.settings};return Object.keys(r).length&&(t.props=r),t}}function Gn(i){return Math.round(i*1e4)/1e4}function Ca(i,t,e){const n=i?.[t];return typeof n=="number"&&Number.isFinite(n)?n:e}function Ss(i,t,e){const n=i?.[t];return typeof n=="string"?n:e}function Jc(i,t,e){const n=i?.[t];return typeof n=="boolean"?n:e}function Vf(i,t,e){const n=i?.[t];return Array.isArray(n)&&n.length===3&&n.every(s=>typeof s=="number")?[n[0],n[1],n[2]]:e}function ix(i){const[t,e]=i.count,n=new Float32Array(t*e*2);let s=0;for(let r=0;r<e;r++)for(let o=0;o<t;o++)n[s++]=(o+.5-t/2)*i.tile[0],n[s++]=(r+.5-e/2)*i.tile[2];return n}const bs=new Map,xn=new P,Pa=new Wt,La=new Us,nh=new P,Da=new P,sx=3;function Qc(i){return i.map(t=>{t.geometry.computeBoundingBox();const e=t.geometry.boundingBox.clone(),n=e.getSize(xn);return{box:e,surface:t.surface,volume:n.x*n.y*n.z}})}function Gf(i,t){i!==null&&t.length>0&&!bs.has(i)&&bs.set(i,Qc(t))}class tl extends Ho{solid=!0;movementOnly=!1;visible=!0;hazard=!1;molten=!1;size=new P(1,1,1);constructor(t){super(t)}bakeKey(){return null}bakeTiles(){return null}joinAxis(){return null}ends=0;ownBoxes=null;ownBoxesAt=new P;surfaceAt(t){const e=this.surfaceBoxes();if(e.length===0)return null;if(e.length===1)return e[0].surface;this.object.updateMatrixWorld(),this.object.worldToLocal(xn.copy(t));const n=this.bakeTiles();n&&this.intoTile(n,xn,0,0);let s=null,r=1/0;for(const o of e){const{min:a,max:c}=o.box,l=o.box.containsPoint(xn)?Math.min(xn.x-a.x,c.x-xn.x,xn.y-a.y,c.y-xn.y,xn.z-a.z,c.z-xn.z):o.box.distanceToPoint(xn);(l<r-1e-4||Math.abs(l-r)<=1e-4&&s&&o.volume<s.volume)&&(s=o,r=l)}return s?s.surface:null}holeAt(t,e,n,s){const r=this.surfaceBoxes();if(r.length===0)return!1;this.object.updateMatrixWorld(),Pa.copy(this.object.matrixWorld).invert();const o=La.direction.copy(e).transformDirection(Pa),a=La.origin.copy(t).applyMatrix4(Pa).addScaledVector(o,-.01);let c=sx,l=null;const u=this.bakeTiles(),f=u?1:0;Da.copy(a);let h=0,d=0;for(let v=-f;v<=f;v++)for(let M=-f;M<=f;M++){a.copy(Da);const[E,w]=u?this.intoTile(u,a,v,M):[0,0];for(const R of r){const b=R.box.containsPoint(a)?0:La.intersectBox(R.box,nh)?nh.distanceTo(a):1/0;b<c&&(c=b,l=R,h=E,d=w)}}if(a.copy(Da),!l)return!1;n.copy(a).addScaledVector(o,c);const{min:m,max:_}=l.box,g=n.x-h,p=n.z-d,x=[g-m.x,_.x-g,n.y-m.y,_.y-n.y,p-m.z,_.z-p];let y=0;for(let v=1;v<6;v++)Math.abs(x[v])<Math.abs(x[y])&&(y=v);return s.set(y===0?-1:y===1?1:0,y===2?-1:y===3?1:0,y===4?-1:y===5?1:0),n.applyMatrix4(this.object.matrixWorld),s.transformDirection(this.object.matrixWorld),!0}surfaceBoxes(){const t=this.bakeTiles();if(t){let n=bs.get(t.key);if(!n){const s=t.build();bs.set(t.key,n=Qc(s));for(const r of s)r.geometry.dispose()}return n}const e=this.bakeKey();if(e!==null){let n=bs.get(e);return n||bs.set(e,n=this.makeSurfaceBoxes()),n}return(!this.ownBoxes||!this.ownBoxesAt.equals(this.size))&&(this.ownBoxes=this.makeSurfaceBoxes(),this.ownBoxesAt.copy(this.size)),this.ownBoxes}surfaceParts(){return this.buildParts()}makeSurfaceBoxes(){const t=this.surfaceParts(),e=Qc(t);for(const n of t)n.geometry.dispose();return e}intoTile(t,e,n,s){const[r,o]=t.count,a=Math.min(r-1,Math.max(0,Math.floor(e.x/t.tile[0]+r/2)))+n,c=Math.min(o-1,Math.max(0,Math.floor(e.z/t.tile[2]+o/2)))+s,l=(Math.min(r-1,Math.max(0,a))+.5-r/2)*t.tile[0],u=(Math.min(o-1,Math.max(0,c))+.5-o/2)*t.tile[2];return e.x-=l,e.z-=u,[l,u]}computeAABB(t){this.object.updateMatrix();const e=this.object.matrix.elements,n=this.size.x/2,s=this.size.y/2,r=this.size.z/2,o=Math.abs(e[0])*n+Math.abs(e[4])*s+Math.abs(e[8])*r,a=Math.abs(e[1])*n+Math.abs(e[5])*s+Math.abs(e[9])*r,c=Math.abs(e[2])*n+Math.abs(e[6])*s+Math.abs(e[10])*r,l=this.object.position;return t.min.set(l.x-o,l.y-a,l.z-c),t.max.set(l.x+o,l.y+a,l.z+c),t}get displayName(){return this.name||this.id}}function Eo(i){return Math.round(i*1e4)/1e4}const Pe=1e-4,ih=6;function rx(i){const t=[];for(const o of i){if(o.leaf!==void 0)continue;const a=o.geometry;if(!(a instanceof Jn))continue;a.computeBoundingBox();const c=a.boundingBox,l=a.parameters;l.widthSegments!==1||l.heightSegments!==1||l.depthSegments!==1||Math.abs(c.max.x-c.min.x-l.width)>Pe||Math.abs(c.max.y-c.min.y-l.height)>Pe||Math.abs(c.max.z-c.min.z-l.depth)>Pe||t.push({geometry:a,min:[c.min.x,c.min.y,c.min.z],max:[c.max.x,c.max.y,c.max.z]})}if(t.length<2)return 0;const e=o=>Math.round(o*1e3),n=[new Map,new Map,new Map],s=[new Map,new Map,new Map];for(const o of t)for(let a=0;a<3;a++)for(const[c,l]of[[n[a],o.min[a]],[s[a],o.max[a]]]){const u=e(l),f=c.get(u);f?f.push(o):c.set(u,[o])}let r=0;for(const o of t){const a=[!1,!1,!1,!1,!1,!1];let c=!1;for(let f=0;f<6;f++){const h=f>>1,d=(f&1)===0,m=d?o.max[h]:o.min[h],_=(h+1)%3,g=(h+2)%3,p=o.min[_],x=o.max[_],y=o.min[g],v=o.max[g],M=[],E=d?n[h]:s[h],w=e(m);for(let R=-1;R<=1;R++){const b=E.get(w+R);if(b)for(const S of b){if(S===o||!(d?Math.abs(S.min[h]-m)<Pe:Math.abs(S.max[h]-m)<Pe))continue;const L=Math.max(p,S.min[_]),U=Math.min(x,S.max[_]),F=Math.max(y,S.min[g]),O=Math.min(v,S.max[g]);U-L>Pe&&O-F>Pe&&M.push([L,U,F,O])}}M.length>0&&ox(p,x,y,v,M)&&(a[f]=!0,c=!0)}if(!c)continue;const l=o.geometry.index.array,u=[];for(let f=0;f<6;f++){if(a[f]){r+=2;continue}for(let h=0;h<ih;h++)u.push(l[f*ih+h])}o.geometry.setIndex(u)}return r}function ox(i,t,e,n,s){for(const l of s)if(l[0]<=i+Pe&&l[1]>=t-Pe&&l[2]<=e+Pe&&l[3]>=n-Pe)return!0;const r=(t-i)*(n-e);let o=0;for(const l of s)o+=(l[1]-l[0])*(l[3]-l[2]);if(o<r-Pe*(t-i+n-e))return!1;if(s.length>ax)return cx(s)>=r-Pe*(t-i+n-e);const a=[i,t],c=[e,n];for(const l of s)a.push(l[0],l[1]),c.push(l[2],l[3]);a.sort((l,u)=>l-u),c.sort((l,u)=>l-u);for(let l=0;l+1<a.length;l++){if(a[l+1]-a[l]<Pe)continue;const u=(a[l]+a[l+1])/2;for(let f=0;f+1<c.length;f++){if(c[f+1]-c[f]<Pe)continue;const h=(c[f]+c[f+1])/2;let d=!1;for(const m of s)if(u>=m[0]&&u<=m[1]&&h>=m[2]&&h<=m[3]){d=!0;break}if(!d)return!1}}return!0}const ax=24;function cx(i){const t=[];for(const f of i)t.push(f[2],f[3]);t.sort((f,h)=>f-h);const e=[];for(const f of t)(e.length===0||f-e[e.length-1]>Pe*.01)&&e.push(f);const n=e.length-1;if(n<=0)return 0;const s=f=>{let h=0,d=e.length-1;for(;h<d;){const m=h+d>>1;e[m]<f-Pe*.01?h=m+1:d=m}return h},r=new Int32Array(4*n),o=new Float64Array(4*n),a=(f,h,d,m,_,g)=>{if(!(_<=h||d<=m)){if(m<=h&&d<=_)r[f]+=g;else{const p=h+d>>1;a(f*2,h,p,m,_,g),a(f*2+1,p,d,m,_,g)}r[f]>0?o[f]=e[d]-e[h]:d-h===1?o[f]=0:o[f]=o[f*2]+o[f*2+1]}},c=[];for(const f of i){const h=s(f[2]),d=s(f[3]);d<=h||c.push([f[0],1,h,d],[f[1],-1,h,d])}c.sort((f,h)=>f[0]-h[0]||h[1]-f[1]);let l=0,u=c.length?c[0][0]:0;for(const[f,h,d,m]of c)l+=o[1]*(f-u),u=f,a(1,0,n,d,m,h);return l}function el(i,t,e){let n=Math.imul(Math.round(i*2)|0,73856093)^Math.imul(Math.round(t*2)|0,19349663)^Math.imul(Math.round(e*2)|0,83492791);return n=Math.imul(n^n>>>16,2246822507),n=Math.imul(n^n>>>13,3266489909),(n^n>>>16)>>>0}const lx=1,Un=new Map,qr=new Map,Ul=1500;function sh(i){const t=i.buildParts();return Gf(i.bakeKey(),t),Wf(t)}function Wf(i){const t=rx(i),e=[];let n=0;for(const s of i){const r=s.geometry,o=r.attributes.position,a=r.attributes.normal,c=r.attributes.uv,l=r.index,u=new Int32Array(o.count).fill(-1);let f=0;const h=l?l.count:o.count;for(let v=0;v<h;v++){const M=l?l.getX(v):v;u[M]<0&&(u[M]=f++)}const d={surface:s.surface,fine:!1,pos:new Float32Array(f*3),nrm:new Float32Array(f*3),uv:new Float32Array(f*2),index:new Uint32Array(h),vertices:f};let m=1/0,_=1/0,g=1/0,p=-1/0,x=-1/0,y=-1/0;for(let v=0;v<o.count;v++){const M=u[v];if(M<0)continue;const E=o.getX(v),w=o.getY(v),R=o.getZ(v);d.pos[M*3]=E,d.pos[M*3+1]=w,d.pos[M*3+2]=R,d.nrm[M*3]=a.getX(v),d.nrm[M*3+1]=a.getY(v),d.nrm[M*3+2]=a.getZ(v),d.uv[M*2]=c.getX(v),d.uv[M*2+1]=c.getY(v),E<m&&(m=E),w<_&&(_=w),R<g&&(g=R),E>p&&(p=E),w>x&&(x=w),R>y&&(y=R)}for(let v=0;v<h;v++)d.index[v]=u[l?l.getX(v):v];d.fine=Math.max(p-m,x-_,y-g)<lx&&!s.core,n+=h/3,e.push(d),r.dispose()}return{parts:e,triangles:n,culled:t}}function Xf(i){let t=Un.get(i.key);if(!t){Un.size>=Ul&&Un.clear();const e=i.build();Gf(i.key,e),t=Wf(e),Un.set(i.key,t)}return t}function qf(i){const t=i.bakeKey();if(t===null)return sh(i);let e=Un.get(t);return e||(Un.size>=Ul&&Un.clear(),e=sh(i),Un.set(t,e)),e}const ux={structure:!0,detail:!0,collision:!0},Yr=new Wt,Ia=(()=>{const i=new Jn(1,1,1).toNonIndexed(),t=Array.from(i.attributes.position.array);return i.dispose(),t})();function hx(i){const t=i.bakeKey();if(t===null)return i.collisionBoxes();const e=`${t}|${i.solid?1:0}`;let n=qr.get(e);return n||(qr.size>=Ul&&qr.clear(),n=i.collisionBoxes(),qr.set(e,n)),n}function fx(i,t=1/0){const e=performance.now();let n=0;for(const s of i){const r=s.bakeTiles();if(r){if(Un.has(r.key))continue;if(Xf(r),n++,performance.now()-e>t)break;continue}const o=s.bakeKey();if(!(o===null||Un.has(o))&&(qf(s),n++,performance.now()-e>t))break}return n}function Ua(i,t,e=ux){const n=[],s=new Map;let r=0,o=0,a=0;for(const d of e.structure||e.detail?i:[]){d.object.updateMatrix();const m=d.bakeTiles(),_=m?Xf(m):qf(d);if(_.parts.length===0)continue;if(m){const p=d.object.position,x=el(p.x,p.y,p.z),y=ix(m);for(let v=0;v<y.length;v+=2)Yr.makeTranslation(y[v],0,y[v+1]).premultiply(d.object.matrix),n.push({template:_,e:Float32Array.from(Yr.elements),tone:x})}else{const p=Float32Array.from(d.object.matrix.elements);n.push({template:_,e:p,tone:el(p[12],p[13],p[14])})}const g=m?m.count[0]*m.count[1]:1;e.structure&&(a+=_.culled*g);for(const p of _.parts){if(p.fine?!e.detail:!e.structure)continue;const x=p.fine?"d":"s";let y=s.get(x);y||s.set(x,y={detail:p.fine,vertices:0,indices:0,filledVertices:0,filledIndices:0}),y.vertices+=p.vertices*g,y.indices+=p.index.length*g,r+=p.index.length/3*g,p.fine&&(o+=p.index.length/3*g)}}for(const d of s.values())d.pos=new Float32Array(d.vertices*3),d.nrm=new Int8Array(d.vertices*4),d.uv=new Float32Array(d.vertices*2),d.surf=new Uint8Array(d.vertices*4),d.idx=d.vertices<65536?new Uint16Array(d.indices):new Uint32Array(d.indices);for(const{template:d,e:m,tone:_}of n){const g=m[0],p=m[1],x=m[2],y=m[4],v=m[5],M=m[6],E=m[8],w=m[9],R=m[10],b=m[12],S=m[13],C=m[14];for(const L of d.parts){const U=s.get(L.fine?"d":"s");if(!U)continue;const F=gr(L.surface),O=U.filledVertices,H=U.pos,$=U.nrm,W=U.uv;for(let st=0;st<L.vertices;st++){const Dt=L.pos[st*3],Vt=L.pos[st*3+1],Xt=L.pos[st*3+2],Nt=(O+st)*3;H[Nt]=g*Dt+y*Vt+E*Xt+b,H[Nt+1]=p*Dt+v*Vt+w*Xt+S,H[Nt+2]=x*Dt+M*Vt+R*Xt+C;const Y=L.nrm[st*3],K=L.nrm[st*3+1],dt=L.nrm[st*3+2],Et=(O+st)*4;$[Et]=Math.round((g*Y+y*K+E*dt)*127),$[Et+1]=Math.round((p*Y+v*K+w*dt)*127),$[Et+2]=Math.round((x*Y+M*K+R*dt)*127),W[(O+st)*2]=L.uv[st*2],W[(O+st)*2+1]=L.uv[st*2+1],U.surf[(O+st)*4]=F,U.surf[(O+st)*4+1]=_&255,U.surf[(O+st)*4+2]=_>>>8&255}const rt=U.idx,ct=U.filledIndices;for(let st=0;st<L.index.length;st++)rt[ct+st]=L.index[st]+O;U.filledVertices+=L.vertices,U.filledIndices+=L.index.length}}const c=[];for(const d of s.values()){const m=new Ze;m.setAttribute("position",new he(d.pos,3)),m.setAttribute("normal",new he(d.nrm,4,!0)),m.setAttribute("uv",new he(d.uv,2)),m.setAttribute("aSurface",new he(d.surf,4)),m.setIndex(new he(d.idx,1)),m.computeBoundingBox(),m.computeBoundingSphere(),c.push({detail:d.detail,geometry:m,triangles:d.indices/3})}if(!e.collision)return{layers:c,collision:null,owners:new Uint32Array(0),movement:null,movementOwners:new Uint32Array(0),collisionTriangles:0,renderTriangles:r,detailTriangles:o,culledTriangles:a};const l={all:[],count:0},u={all:[],count:0};for(const d of i){const m=hx(d);if(m.length===0)continue;const _=d.movementOnly?u:l;_.count+=m.length,Yr.copy(d.object.matrix),_.all.push({boxes:m,owner:t(d),e:Float32Array.from(Yr.elements)})}const f=rh(l),h=rh(u);return{layers:c,collision:f.geometry,owners:f.owners,movement:h.geometry,movementOwners:h.owners,collisionTriangles:f.owners.length+h.owners.length,renderTriangles:r,detailTriangles:o,culledTriangles:a}}function rh(i){const t=new Uint32Array(i.count*12);if(i.count===0)return{geometry:null,owners:t};const e=new Float32Array(i.count*36*3);let n=0,s=0;for(const{boxes:o,owner:a,e:c}of i.all)for(const l of o){for(let u=0;u<36;u++){const f=Ia[u*3]*l.w+l.x,h=Ia[u*3+1]*l.h+l.y,d=Ia[u*3+2]*l.d+l.z;e[n++]=c[0]*f+c[4]*h+c[8]*d+c[12],e[n++]=c[1]*f+c[5]*h+c[9]*d+c[13],e[n++]=c[2]*f+c[6]*h+c[10]*d+c[14]}for(let u=0;u<12;u++)t[s++]=a}const r=new Ze;return r.setAttribute("position",new he(e,3)),{geometry:r,owners:t}}function Yf(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ze;let l=0;for(let u=0;u<i.length;++u){const f=i[u];let h=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0;const f=[];for(let h=0;h<i.length;++h){const d=i[h].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+u);u+=i[h].attributes.position.count}c.setIndex(f)}for(const u in r){const f=oh(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){const d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][h]);const m=oh(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function oh(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new he(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const f=c/e;for(let h=0,d=u.count;h<d;h++)for(let m=0;m<e;m++){const _=u.getComponent(h,m);a.setComponent(h+f,m,_)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const ah=96,dx=80,ch=-1e3,Na="#movement",lh=60,px=40,uh=12,mx=5,gx=60,hh=()=>new Promise(i=>setTimeout(i,0)),_x=new ue;class Nl{constructor(t,e){this.scene=t,this.collision=e}table=[];indexes=new Map;cells=new Map;cellList=[];focus=new P;lastCamera=null;drawDistance=600;depthScene=Nl.stillScene();static stillScene(){const t=new bf;return t.matrixAutoUpdate=!1,t.matrixWorldAutoUpdate=!1,t}mergeAllowed=!0;version=0;mergedVersion=-1;merged={structure:null,detail:null,depth:null};get isMerged(){return this.mergedVersion>=0}mergeNow(){if(!this.mergeAllowed||this.cellList.length===0||this.cellList.length>uh){this.unmerge();return}if(this.mergedVersion===this.version)return;this.unmerge();const t=[];for(const s of this.cellList)t.push(...s.entities);const e={};for(const s of["structure","detail"]){const o=Ua(t,this.indexOf,this.layerWant(s)).layers[0];o&&(e[s]=o.geometry)}if(e.structure){const s=this.levelMesh(e.structure.clone(),eh());s.renderOrder=ch,this.depthScene.add(s),this.merged.depth=s}const n=e.structure&&e.detail?Yf([e.structure,e.detail],!1):null;if(n){e.structure.dispose(),e.detail.dispose();const s=this.levelMesh(n,sr());this.scene.add(s),this.merged.structure=s}else for(const s of["structure","detail"]){const r=e[s];if(!r)continue;const o=this.levelMesh(r,sr());this.scene.add(o),this.merged[s]=o}this.mergedVersion=this.version,this.showCells(!1)}unmerge(){if(!(this.mergedVersion<0&&!this.merged.structure&&!this.merged.detail)){for(const t of["structure","detail","depth"]){const e=this.merged[t];e&&(e.parent?.remove(e),e.geometry.dispose(),this.merged[t]=null)}this.mergedVersion=-1,this.showCells(!0)}}showCells(t){for(const e of this.cellList)e.structure&&(e.structure.visible=t),e.detail&&(e.detail.visible=t),e.structureDepth&&(e.structureDepth.visible=t)}levelMesh(t,e){const n=new Xe(t,e);n.matrixAutoUpdate=!1,n.raycast=()=>{};for(const s of[...Object.values(t.attributes),t.index])s.onUpload(()=>void(s.array=null));return n}entityAt(t){return this.table[t]??null}indexOf=t=>{let e=this.indexes.get(t);return e===void 0&&(e=this.table.length,this.table.push(t),this.indexes.set(t,e)),e};get cellCount(){return this.cells.size}get hasCamera(){return this.lastCamera!==null}get builtCellCount(){let t=0;for(const e of this.cellList)e.structureReady&&t++;return t}sum(t){let e=0;for(const n of this.cellList)e+=t(n);return e}get renderTriangles(){return this.sum(t=>t.structureTriangles+t.detailTriangles)}get detailTriangles(){return this.sum(t=>t.detailTriangles)}get culledTriangles(){return this.sum(t=>t.culledTriangles)}get collisionTriangles(){return this.sum(t=>t.collisionTriangles)}clear(){this.unmerge(),this.version++;for(const t of this.cellList)this.disposeCell(t);this.cells.clear(),this.cellList=[],this.table.length=0,this.indexes.clear(),this.collision.clear(),this.lastCamera=null}disposeLayer(t,e){e==="structure"?t.structureReady=!1:t.detailReady=!1;const n=t[e];e==="structure"&&t.structureDepth&&(this.depthScene.remove(t.structureDepth),t.structureDepth=null),n&&(this.scene.remove(n),n.geometry.dispose(),t[e]=null,e==="structure"?t.structureTriangles=0:t.detailTriangles=0)}disposeCell(t){this.disposeLayer(t,"structure"),this.disposeLayer(t,"detail"),this.collision.removeChunk(t.key),this.collision.removeChunk(t.key+Na)}invalidateRender(){for(const t of this.cellList)this.disposeLayer(t,"structure"),this.disposeLayer(t,"detail")}plan(t){const e=new Map;for(const n of t){const s=n.object.position,r=`${Math.floor(s.x/ah)},${Math.floor(s.z/ah)}`;let o=e.get(r);o||e.set(r,o=[]),o.push(n)}return e}signature(t){const e=[];for(const n of t){const s=n.object.position,r=n.object.quaternion,o=n.bakeKey()??JSON.stringify(n.serialize());e.push(`${o}@${s.x},${s.y},${s.z}/${r.x},${r.y},${r.z},${r.w}/${n.solid?1:0}`)}return e.join(";")}diff(t){const e=this.plan(t),n=[];for(const[r,o]of e){const a=this.signature(o);this.cells.get(r)?.signature!==a&&n.push([r,o,a])}const s=[...this.cells.keys()].filter(r=>!e.has(r));return{todo:n,gone:s,total:e.size}}layerWant(t){return{structure:t==="structure",detail:t==="detail",collision:!1}}buildLayer(t,e){this.disposeLayer(t,e);const n=Ua(t.entities,this.indexOf,this.layerWant(e));e==="structure"?t.structureReady=!0:t.detailReady=!0;const s=n.layers[0];if(!s)return;const r=new Xe(s.geometry,sr());r.matrixAutoUpdate=!1,r.raycast=()=>{};for(const o of[...Object.values(s.geometry.attributes),s.geometry.index])o.onUpload(()=>void(o.array=null));if(this.scene.add(r),t[e]=r,r.visible=!this.isMerged,e==="structure"){const o=new Xe(s.geometry,eh());o.matrixAutoUpdate=!1,o.renderOrder=ch,o.raycast=r.raycast,o.visible=!this.isMerged,this.depthScene.add(o),t.structureDepth=o,t.structureTriangles=n.renderTriangles,t.culledTriangles=n.culledTriangles}else t.detailTriangles=n.renderTriangles}rebuild(t,e,n){this.version++;const s=this.cells.get(t),r=s??{key:t,signature:n,entities:e,bounds:new ue,structure:null,detail:null,structureDepth:null,structureReady:!1,detailReady:!1,structureTriangles:0,detailTriangles:0,culledTriangles:0,collisionTriangles:0};r.signature=n,r.entities=e,r.bounds.makeEmpty();for(const a of e)r.bounds.union(a.computeAABB(_x));const o=Ua(e,this.indexOf,{structure:!1,detail:!1,collision:!0});r.collisionTriangles=o.collisionTriangles,o.collision?this.collision.setChunk(t,o.collision,o.owners):this.collision.removeChunk(t),o.movement?this.collision.setChunk(t+Na,o.movement,o.movementOwners,!0):this.collision.removeChunk(t+Na),r.structureReady&&this.buildLayer(r,"structure"),r.detailReady&&this.buildLayer(r,"detail"),s||(this.cells.set(t,r),this.cellList.push(r))}removeGone(t){t.length>0&&this.version++;for(const e of t){const n=this.cells.get(e);this.disposeCell(n),this.cells.delete(e)}t.length>0&&(this.cellList=[...this.cells.values()])}get detailRange(){return this.mergeAllowed&&this.cellList.length>0&&this.cellList.length<=uh?1/0:dx}missing(){const t=[];for(const e of this.cellList){const n=e.bounds.distanceToPoint(this.focus);!e.structureReady&&n<this.drawDistance&&t.push({cell:e,layer:"structure",d:n}),!e.detailReady&&n<this.detailRange&&t.push({cell:e,layer:"detail",d:n})}return t.sort((e,n)=>e.d-n.d)}releaseFar(){for(const t of this.cellList){const e=t.bounds.distanceToPoint(this.focus);t.structureReady&&e>this.drawDistance+lh&&this.disposeLayer(t,"structure"),t.detailReady&&e>this.detailRange+lh&&this.disposeLayer(t,"detail")}}prime(){this.releaseFar();for(const t of this.missing())this.buildLayer(t.cell,t.layer)}async primeAsync(t,e=hh,n=14){this.releaseFar();const s=this.missing();let r=performance.now();for(let o=0;o<s.length;o++)this.buildLayer(s[o].cell,s[o].layer),t?.((o+1)/s.length),performance.now()-r>n&&(await e(),r=performance.now())}update(t){const e=this.lastCamera!==null&&this.lastCamera.distanceTo(t)>px;this.lastCamera=this.lastCamera??new P,this.lastCamera.copy(t),this.focus.copy(t),this.releaseFar(),this.mergeNow();const n=this.missing();if(n.length===0)return;const s=e?gx:mx,r=performance.now();for(const o of n)if(this.buildLayer(o.cell,o.layer),performance.now()-r>s)break}sync(t){const e=performance.now(),{todo:n,gone:s,total:r}=this.diff(t);this.removeGone(s);let o=0;for(const[a,c,l]of n){const u=performance.now();this.rebuild(a,c,l),o=Math.max(o,performance.now()-u)}return this.prime(),{cells:r,rebuilt:n.length,removed:s.length,ms:performance.now()-e,slowestCell:o}}async syncAsync(t,e,n=hh,s=14){const r=performance.now(),{todo:o,gone:a,total:c}=this.diff(t);this.removeGone(a);let l=performance.now();const u=t.filter(h=>h.bakeKey()!==null);for(let h=0;h<u.length;h+=64){const d=fx(u.slice(h,h+64),s);e?.(.15*Math.min(1,(h+64)/u.length)),d>0&&performance.now()-l>s&&(await n(),l=performance.now())}let f=0;for(let h=0;h<o.length;h++){const[d,m,_]=o[h],g=performance.now();this.rebuild(d,m,_),f=Math.max(f,performance.now()-g),e?.(.15+.45*((h+1)/o.length)),performance.now()-l>s&&(await n(),l=performance.now())}return await this.primeAsync(h=>e?.(.6+.4*h),n,s),e?.(1),{cells:c,rebuilt:o.length,removed:a.length,ms:performance.now()-r,slowestCell:f}}}const vx=3,xx=.25;class yx{constructor(t,e=vx){this.scene=t,this.max=e}sources=[];slots=[];wanted=[];scores=[];get sourceCount(){return this.sources.length}get liveCount(){return this.slots.length}register(t){if(this.sources.push(t),this.slots.length<this.max&&this.sources.length>this.slots.length){const e=new Ip(16777215,0,0);this.scene.add(e),this.slots.push({light:e,source:null,level:0,target:0,hex:-1})}this.sources.length<=this.slots.length&&this.assignDirect()}unregister(t){const e=this.sources.indexOf(t);if(!(e<0)){this.sources.splice(e,1);for(const n of this.slots)n.source===t&&(n.source=null,n.level=0,n.target=0,n.light.intensity=0);this.sources.length<=this.slots.length&&this.assignDirect()}}assignDirect(){for(let t=0;t<this.slots.length;t++){const e=this.slots[t],n=this.sources[t]??null;e.source!==n&&(e.source=n,e.level=n?1:0,e.target=n?1:0),this.apply(e)}}apply(t){const e=t.source;if(!e){t.light.intensity=0;return}t.light.position.copy(e.position),t.hex!==e.color&&(t.hex=e.color,t.light.color.setHex(e.color)),t.light.distance=e.distance,t.light.intensity=e.intensity*t.level}update(t,e=1/60){if(this.sources.length<=this.slots.length){for(const l of this.slots)this.apply(l);return}const n=this.slots.length,s=this.wanted,r=this.scores;s.length=0,r.length=0;const o=this.sources;for(let l=0;l<o.length;l++){const u=o[l],f=u.position.distanceTo(t)-(u.distance||40)*.5;if(s.length===n&&f>=r[n-1])continue;let h=s.length<n?s.length:n-1;for(;h>0&&r[h-1]>f;)r[h]=r[h-1],s[h]=s[h-1],h--;r[h]=f,s[h]=u}const a=this.slots;for(let l=0;l<n;l++){const u=a[l];u.source&&(u.target=s.includes(u.source)?1:0)}for(let l=0;l<s.length;l++){const u=s[l];let f=!1;for(let d=0;d<n;d++)a[d].source===u&&(f=!0);if(f)continue;let h=null;for(let d=0;d<n&&!h;d++){const m=a[d];(m.source===null||m.target===0&&m.level<=.02)&&(h=m)}h&&(h.source=u,h.level=0,h.target=1)}const c=e/xx;for(let l=0;l<n;l++){const u=a[l];u.level+=Math.max(-c,Math.min(c,u.target-u.level)),u.target===0&&u.level<=.02&&u.source&&!s.includes(u.source)&&(u.source=null,u.level=0),this.apply(u)}}}const Mx=new Set;function Sx(i){Mx.add(i)}const Rn=64,as=3,Io=1e-4;function bx(i,t,e,n,s,r){if(n>Io){const o=(1-Math.exp(-n*s))/n;r.set(i.x+t.x*o,i.y+t.y*o-e/n*(s-o),i.z+t.z*o)}else r.set(i.x+t.x*s,i.y+t.y*s-.5*e*s*s,i.z+t.z*s);return r}function fh(i,t,e,n,s){if(n>Io){const r=(1-Math.exp(-n*s))/n;return i+t*r-e/n*(s-r)}return i+t*s-.5*e*s*s}const wx=14;function Ex(i,t,e,n,s,r){if(i<=s)return t<0?0:-1;if(fh(i,t,e,n,r)>s)return-1;let o=0;t>0&&e>0&&(o=n>Io?Math.log(1+n*t/e)/n:t/e,o=Math.min(o,r));let a=r;if(n>Io){const c=1/n,l=e*c,u=t+l,f=i-s;for(let m=0;m<wx;m++){const _=(o+a)*.5;f+u*(1-Math.exp(-n*_))*c-l*_>0?o=_:a=_}const h=Math.exp(-n*a),d=u*h-l;if(d<0){const m=a-(f+u*(1-h)*c-l*a)/d;if(m>=o&&m<=a)return m}return a}for(let c=0;c<22;c++){const l=(o+a)*.5;fh(i,t,e,n,l)>s?o=l:a=l}return a}const Vo=`
vec3 ptTraj(vec3 p0, vec3 v0, float g, float k, float t) {
  if (k > 1e-4) {
    float f = (1.0 - exp(-k * t)) / k;
    return vec3(p0.x + v0.x * f, p0.y + v0.y * f - (g / k) * (t - f), p0.z + v0.z * f);
  }
  return vec3(p0.x + v0.x * t, p0.y + v0.y * t - 0.5 * g * t * t, p0.z + v0.z * t);
}
vec3 ptVel(vec3 v0, float g, float k, float t) {
  if (k > 1e-4) {
    float e = exp(-k * t);
    return vec3(v0.x * e, v0.y * e - (g / k) * (1.0 - e), v0.z * e);
  }
  return vec3(v0.x, v0.y - g * t, v0.z);
}
`,Go=`
uniform highp sampler2D uRamp;
vec4 ptRamp(float row, float a) {
  float x = clamp(a, 0.0, 1.0) * ${Rn-1}.0;
  int x0 = int(floor(x));
  int x1 = min(x0 + 1, ${Rn-1});
  int r = int(row + 0.5);
  return mix(texelFetch(uRamp, ivec2(x0, r), 0), texelFetch(uRamp, ivec2(x1, r), 0), fract(x));
}
vec4 ptConst(float row, int i) {
  return texelFetch(uRamp, ivec2(i, int(row + 0.5) + 2), 0);
}
`,sn=(i,t,e)=>i+(t-i)*e,Fa=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4);function Ba(i,t){const e=[[0,1,.96,.82],[.12,1,.82,.38],[.38,1,.5,.12],[.7,.78,.2,.05],[1,.35,.06,.02]];let n=0;for(;n<e.length-2&&i>e[n+1][0];)n++;const[s,r,o,a]=e[n],[c,l,u,f]=e[n+1],h=Math.min(1,Math.max(0,(i-s)/(c-s)));t.r=sn(r,l,h),t.g=sn(o,u,h),t.b=sn(a,f,h)}const dh={puff(i,t,e){const n=1-i;e.r=sn(t.color.r,t.colorEnd.r,i),e.g=sn(t.color.g,t.colorEnd.g,i),e.b=sn(t.color.b,t.colorEnd.b,i),e.a=t.alpha*Math.min(1,i/Math.max(.001,t.fadeIn))*Math.pow(n,1.25),e.size=1+(t.grow-1)*(1-n*n),e.width=1},spark(i,t,e){const n=1-i,s=Math.max(0,1-i*4.5),r=.25+.75*Math.min(1,n*1.6);e.r=(t.color.r+(1-t.color.r)*s*.7)*r,e.g=(t.color.g+(1-t.color.g)*s*.7)*r*(.55+.45*n),e.b=(t.color.b+(1-t.color.b)*s*.7)*r*(.35+.65*n),e.a=t.alpha*Math.min(1,i/.04)*Math.min(1,n*2.2),e.width=.55*(.35+.65*n),e.size=1},flame(i,t,e){Ba(i,e),e.r=Fa(e.r),e.g=Fa(e.g),e.b=Fa(e.b);const n=i<.08?i/.08:1-Math.pow((i-.08)/.92,1.6);e.a=t.alpha*n,e.size=(.32+i*1.25)/.32,e.width=1},smoke(i,t,e){e.r=sn(t.color.r,t.colorEnd.r,i),e.g=sn(t.color.g,t.colorEnd.g,i),e.b=sn(t.color.b,t.colorEnd.b,i),e.a=t.alpha*(i<.2?i/.2:1-(i-.2)/.8),e.size=1+(t.grow-1)*i,e.width=1},"fireball-core"(i,t,e){const n=1-Math.pow(1-i,3);Ba(Math.min(1,i*1.2),e),e.a=t.alpha*(1-i),e.size=(.25+.55*n)/.25,e.width=1},"fireball-shell"(i,t,e){const n=1-Math.pow(1-i,3);Ba(Math.min(1,i*1.2),e),e.r*=.9,e.g*=.5,e.b*=.3,e.a=t.alpha*(1-i)*(1-i),e.size=(.35+.85*n)/.35,e.width=1},constant(i,t,e){e.r=t.color.r,e.g=t.color.g,e.b=t.color.b,e.a=t.alpha,e.size=1,e.width=1}};function ph(i,t){if(i.length===0)return 1;if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++){const[n,s]=i[e];if(t<=n){const[r,o]=i[e-1];return sn(o,s,(t-r)/Math.max(1e-6,n-r))}}return i[i.length-1][1]}const $r=new Lt,jr=new Lt;function Tx(i,t,e){if(i.length===0)return;let n=1;for(;n<i.length-1&&t>i[n][0];)n++;const[s,r]=i[Math.max(0,n-1)],[o,a]=i[Math.min(i.length-1,n)];$r.set(r),jr.set(a);const c=o>s?Math.min(1,Math.max(0,(t-s)/(o-s))):0;e.r=sn($r.r,jr.r,c),e.g=sn($r.g,jr.g,c),e.b=sn($r.b,jr.b,c)}const ce=16,Ax=`
float ptSeed(float id) { return fract(sin(id * 12.9898 + 78.233) * 43758.5453); }
`;class $f{constructor(t){this.capacity=t,this.data=new Float32Array(t*ce)}data;object;written=0;lastDeath=-1;deathStale=!1;dirtyLo=-1;dirtyHi=-1;claim(){const t=this.written%this.capacity;return this.written++,this.dirtyLo<0&&(this.dirtyLo=this.written-1),this.dirtyHi=this.written,t*ce}slotOf(t){return t<0||t>=this.written||t<this.written-this.capacity?-1:t%this.capacity}touch(t){const e=this.buffer;e.addUpdateRange(t*ce,ce),e.needsUpdate=!0}flush(t){if(this.dirtyLo<0&&!this.object.visible&&t>=this.lastDeath)return;const e=this.buffer;if(this.dirtyLo>=0){const s=this.dirtyHi-this.dirtyLo;if(s>=this.capacity)e.addUpdateRange(0,this.capacity*ce);else{const r=this.dirtyLo%this.capacity,o=r+s;o<=this.capacity?e.addUpdateRange(r*ce,s*ce):(e.addUpdateRange(r*ce,(this.capacity-r)*ce),e.addUpdateRange(0,(o-this.capacity)*ce))}e.needsUpdate=!0,this.dirtyLo=this.dirtyHi=-1}if(this.deathStale){let s=-1;const r=this.data;for(let o=3,a=Math.min(this.written,this.capacity)*ce;o<a;o+=ce){const c=r[o]+r[o+4];c>s&&(s=c)}this.lastDeath=s,this.deathStale=!1}const n=t<this.lastDeath;this.object.visible=n,n&&this.setDrawCount(Math.min(this.written,this.capacity))}rebase(t){const e=Math.min(this.written,this.capacity);for(let n=0;n<e;n++)this.data[n*ce+3]-=t;this.lastDeath>0&&(this.lastDeath-=t),this.buffer.addUpdateRange(0,e*ce),this.buffer.needsUpdate=!0}clear(){const t=Math.min(this.written,this.capacity);for(let e=0;e<t;e++)this.data[e*ce+7]=0;t>0&&(this.buffer.addUpdateRange(0,t*ce),this.buffer.needsUpdate=!0),this.lastDeath=-1,this.deathStale=!1,this.object.visible=!1}}function Kr(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function Oa(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r),c=Kr(e,n),l=Kr(e+1,n),u=Kr(e,n+1),f=Kr(e+1,n+1);return c+(l-c)*o+(u-c)*a+(c-l-u+f)*o*a}let cs;function Rx(){if(cs!==void 0)return cs;if(cs=null,typeof document>"u")return null;const i=128,t=document.createElement("canvas");t.width=i*2,t.height=i;const e=t.getContext("2d");if(!e)return null;const n=e.createImageData(i*2,i);for(let s=0;s<i;s++)for(let r=0;r<i;r++){const o=(r+.5)/i-.5,a=(s+.5)/i-.5,c=Math.hypot(o,a)*2,u=.5+.5*(Oa(r*.09,s*.09)*.5+Oa(r*.19+7,s*.19+3)*.3+Oa(r*.41+1,s*.41+9)*.2),f=Math.min(1,Math.max(0,(u-c)/.4)),h=f*f*(3-2*f)*(.82+.18*Math.exp(-c*c*3)),d=.12*Math.sin(Math.atan2(a,o)*5+1.3),m=Math.min(1,Math.max(0,(c-(.35+d))/(1-(.35+d)))),_=c>=1?0:1-m*m*(3-2*m),g=(s*i*2+r)*4;n.data[g]=n.data[g+1]=n.data[g+2]=255,n.data[g+3]=Math.round(255*Math.min(1,h));const p=(s*i*2+r+i)*4;n.data[p]=n.data[p+1]=n.data[p+2]=255,n.data[p+3]=Math.round(255*Math.min(1,_))}return e.putImageData(n,0,0),cs=new Cl(t),cs.colorSpace=Le,cs}const Cx=`
attribute float aBirth;
attribute vec4 aVel;    // xyz velocity, w life
attribute vec4 aPhys;   // gravity, drag, size, row
attribute vec4 aMisc;   // rotation, spin, alpha, bearing from the emitter's axis
uniform float uTime;
uniform float uScale;
uniform float uMaxPx;
varying vec3 vColor;
varying float vAlpha;
varying vec2 vRot;
varying float vCell;
varying vec2 vMode;
${Go}
${Vo}
${Ax}
void main() {
  float age = uTime - aBirth;
  float life = aVel.w;
  if (age < 0.0 || age >= life) {
    // Unborn or dead: outside the clip volume, no raster.
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    vAlpha = 0.0;
    return;
  }
  float a = age / life;
  float row = aPhys.w;
  vec3 p = ptTraj(position, aVel.xyz, aPhys.x, aPhys.y, age);
  vec4 k = ptConst(row, 0);
  if (k.x > 0.0) {
    // Wander, growing over the life, out of phase per particle.
    float s = ptSeed(float(gl_VertexID)) * 40.0;
    float w = 6.2832 * k.y * age;
    p.xz += k.x * a * vec2(sin(w + s), cos(w * 0.87 + s * 1.3));
  }
  vec4 k1 = ptConst(row, 1);
  if (k1.w > 0.0) {
    // Billow: thrown out from the column's axis, slowly and then faster, as a rising flame or plume spreads.
    p.xz += k1.w * a * a * vec2(cos(aMisc.w), sin(aMisc.w));
  }
  vec4 look = ptRamp(row, a);
  vec4 sz = ptRamp(row + 1.0, a);
  vCell = k1.z * 0.5;
  // (Mixed batch) added on, and lit from above: the layer's own (effects.ts RampTable.bake).
  vMode = ptConst(row, 2).zw;
  // Everything that is the same over a whole sprite is done here, once, not per pixel.
  vColor = pow(max(look.rgb, vec3(0.0)), vec3(0.4545));
  float rot = aMisc.x + aMisc.y * age;
  vRot = vec2(cos(rot), sin(rot));
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float px = aPhys.z * sz.x * uScale / max(-mv.z, 0.001);
  // A sprite swollen to a large part of the screen is nothing but overdraw: it thins out
  // as it nears the cap and is never drawn larger.
  vAlpha = look.a * aMisc.z * (1.0 - smoothstep(uMaxPx * 0.45, uMaxPx, px));
  gl_PointSize = min(px, uMaxPx);
  gl_Position = projectionMatrix * mv;
  if (vAlpha < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`,Px=`
uniform sampler2D uMap;
varying vec3 vColor;
varying float vAlpha;
varying vec2 vRot;
varying float vCell;
varying vec2 vMode;
void main() {
  vec2 q = gl_PointCoord - 0.5;
  vec2 p = vec2(vRot.x * q.x - vRot.y * q.y, vRot.y * q.x + vRot.x * q.y) + 0.5;
  // Rotation can carry a corner outside the cell; clamp so it never reads the neighbouring sprite.
  p = clamp(p, 0.004, 0.996);
  float a = texture2D(uMap, vec2(vCell + p.x * 0.5, p.y)).a * vAlpha;
#ifdef MIXED
  // Every sprite style in one draw: colour premultiplied by its alpha, blended ONE / ONE_MINUS_SRC_ALPHA — which is the
  // ordinary blend for dust and smoke, and an added glow when the alpha written is 0.
  float lit = vMode.y > 0.5 ? mix(1.18, 0.62, smoothstep(-0.45, 0.45, q.y)) : 1.0;
  gl_FragColor = vec4(vColor * lit * a, vMode.x > 0.5 ? 0.0 : a);
#elif defined(SHADED)
  // Smoke is a volume lit from above: brighter at the top of each puff, darker underneath,
  // denser in the middle. Unrotated coordinates, so the light stays overhead as it spins.
  float lit = mix(1.18, 0.62, smoothstep(-0.45, 0.45, q.y));
  gl_FragColor = vec4(vColor * lit, a);
#else
  gl_FragColor = vec4(vColor, a);
#endif
}`,nl=-1;class Lx extends $f{constructor(t,e,n,s,r){super(t),this.shared=e,this.blending=n,this.shaded=s,this.order=r,this.object=this.build()}buffer;geometry;material;build(){this.buffer=new wf(this.data,ce).setUsage(El);const t=new Ze;t.setAttribute("position",new Sn(this.buffer,3,0)),t.setAttribute("aBirth",new Sn(this.buffer,1,3)),t.setAttribute("aVel",new Sn(this.buffer,4,4)),t.setAttribute("aPhys",new Sn(this.buffer,4,8)),t.setAttribute("aMisc",new Sn(this.buffer,4,12)),t.setDrawRange(0,0),t.boundingSphere=new Hi(new P,1e6),this.geometry=t,this.material=new pn({uniforms:{uTime:this.shared.uTime,uRamp:this.shared.uRamp,uMap:{value:Rx()},uScale:{value:600},uMaxPx:{value:400}},defines:this.blending===nl?{MIXED:""}:this.shaded?{SHADED:""}:{},vertexShader:Cx,fragmentShader:Px,transparent:!0,depthWrite:!1,blending:this.blending===nl?rf:this.blending,blendSrc:rc,blendDst:cr,blendSrcAlpha:rc,blendDstAlpha:cr});const e=new Tp(t,this.material);return e.frustumCulled=!1,e.renderOrder=this.order,e.visible=!1,e.onBeforeRender=(n,s,r)=>Dx(n,r,this.material),e}setDrawCount(t){this.geometry.setDrawRange(0,t)}}const jf=new Bt;function Dx(i,t,e){const n=t;if(!n.isPerspectiveCamera)return;const s=i.getRenderTarget(),r=s?s.height:i.getDrawingBufferSize(jf).y,o=n.view&&n.view.enabled?n.view.fullHeight/n.view.height:1,a=r*o/(2*Math.tan(n.fov*Math.PI/360)/n.zoom),c=e.uniforms;c.uScale.value=a,c.uMaxPx.value=r*.4}const Ix=`
attribute vec4 iA;   // birth position, birth
attribute vec4 iB;   // velocity, life
attribute vec4 iC;   // gravity, drag, size, row
attribute vec4 iD;   // -, -, alpha, floor-hit age
uniform float uTime;
varying vec3 vCol;
varying vec2 vUv;
varying float vA;
${Go}
${Vo}
void main() {
  float age = uTime - iA.w;
  float life = iB.w;
  if (age < 0.0 || age >= life) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vA = 0.0; return; }
  float row = iC.w;
  float a = age / life;
  vec3 p; vec3 v;
  float th = iD.w;
  if (th >= 0.0 && age > th) {
    // Off the floor: where and how fast it hit, the bounce, then the same motion again.
    vec3 p1 = ptTraj(iA.xyz, iB.xyz, iC.x, iC.y, th);
    vec3 v1 = ptVel(iB.xyz, iC.x, iC.y, th);
    float keep = ptConst(row, 0).w;
    v1 = vec3(v1.x * 0.72, -v1.y * keep, v1.z * 0.72);
    p = ptTraj(p1, v1, iC.x, iC.y, age - th);
    v = ptVel(v1, iC.x, iC.y, age - th);
    // One bounce is drawn; after it, it slides rather than sinking through.
    if (p.y < p1.y) { p.y = p1.y; v.y = 0.0; }
  } else {
    p = ptTraj(iA.xyz, iB.xyz, iC.x, iC.y, age);
    v = ptVel(iB.xyz, iC.x, iC.y, age);
  }
  vec4 look = ptRamp(row, a);
  float width = iC.z * ptRamp(row + 1.0, a).y;
  float stretch = ptConst(row, 0).z;
  vec4 vp = viewMatrix * vec4(p, 1.0);
  vec3 vv = (viewMatrix * vec4(v, 0.0)).xyz;
  // Only motion across the screen draws as length: a spark flying at you is a dot.
  float sp = length(vv.xy);
  vec2 d = sp > 1e-4 ? vv.xy / sp : vec2(0.0, 1.0);
  float len = max(width * 1.4, sp * stretch);
  vec2 perp = vec2(-d.y, d.x);
  vp.xy += perp * position.x * width + d * (position.y - 0.5) * len;
  gl_Position = projectionMatrix * vp;
  vCol = look.rgb;
  vUv = uv;
  vA = look.a * iD.z;
}`,Ux=`
varying vec3 vCol;
varying vec2 vUv;
varying float vA;
void main() {
  float h = vUv.y;
  float across = smoothstep(0.0, 0.7, 1.0 - abs(vUv.x * 2.0 - 1.0));
  float along = pow(h, 1.5);
  float core = smoothstep(0.72, 1.0, h) * across;
  vec3 c = vCol * (0.55 + along) + vec3(core) * 0.55;
  // Linear to sRGB by square root: within a few percent for hot colours, far cheaper than pow.
  gl_FragColor = vec4(sqrt(max(c, vec3(0.0))), vA * along * across);
}`;class Fl extends $f{buffer;geometry;material;instanced(t,e,n){this.buffer=new Op(this.data,ce).setUsage(El);const s=new Fp;s.index=t.index,s.setAttribute("position",t.attributes.position),t.attributes.uv&&s.setAttribute("uv",t.attributes.uv),t.attributes.normal&&s.setAttribute("normal",t.attributes.normal),s.setAttribute("iA",new Sn(this.buffer,4,0)),s.setAttribute("iB",new Sn(this.buffer,4,4)),s.setAttribute("iC",new Sn(this.buffer,4,8)),s.setAttribute("iD",new Sn(this.buffer,4,12)),s.instanceCount=0,s.boundingSphere=new Hi(new P,1e6),this.geometry=s,this.material=e;const r=new Xe(s,e);return r.frustumCulled=!1,r.renderOrder=n,r.visible=!1,r}setDrawCount(t){this.geometry.instanceCount=t}}class Nx extends Fl{constructor(t,e){super(t),this.shared=e,this.object=this.build()}build(){return this.instanced(new Ns(1,1),new pn({uniforms:{uTime:this.shared.uTime,uRamp:this.shared.uRamp},vertexShader:Ix,fragmentShader:Ux,transparent:!0,depthWrite:!1,blending:ar,side:We,forceSinglePass:!0}),5)}}const Fx=`
attribute vec4 iA;   // birth position, birth
attribute vec4 iB;   // velocity, life
attribute vec4 iC;   // gravity, drag, width, row
attribute vec4 iD;   // drawn-from point (muzzle), alpha
uniform float uTime;
uniform float uViewH;  // pixel height of what it is drawn into
varying vec3 vCol;
varying vec2 vQ;       // along the streak from its tail, and across it, in core widths
varying float vL;      // the streak's length, in core widths
varying float vA;
${Go}
${Vo}
// Distance flown along the line and the speed now, under drag that goes as v² (a round's).
vec2 quadFlight(float v0, float d, float t) {
  if (d < 1e-6) return vec2(v0 * t, v0);
  float q = 1.0 + d * v0 * t;
  return vec2(log(q) / d, v0 / q);
}
// Where the round is at time t, which way it is going, how far it has come and how fast it is going now.
void flight(float t, float quad, out vec3 head, out vec3 dir, out float flown, out float speed) {
  float v0 = length(iB.xyz);
  vec3 d0 = iB.xyz / max(v0, 1e-4);
  if (quad > 0.5) {
    // A round: drag as v² along the line, gravity across it.
    vec2 f = quadFlight(v0, iC.y, t);
    head = iA.xyz + d0 * f.x - vec3(0.0, 0.5 * iC.x * t * t, 0.0);
    vec3 v = d0 * f.y - vec3(0.0, iC.x * t, 0.0);
    dir = normalize(v);
    flown = f.x;
    speed = length(v);
  } else {
    head = ptTraj(iA.xyz, iB.xyz, iC.x, iC.y, t);
    vec3 v = ptVel(iB.xyz, iC.x, iC.y, t);
    dir = normalize(v);
    flown = length(head - iA.xyz);
    speed = length(v);
  }
}
const float LINGER = 0.09;
const float TR = 3.0;   // the glow's reach round the line, in core widths
/** Metres in front of the eye a tracer is cut at (see the cut below). */
const float NEAR_CUT = 0.3;
void main() {
  float age = uTime - iA.w;
  float life = iB.w;
  if (age < 0.0 || age >= life) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vA = 0.0; return; }
  float row = iC.w;
  vec4 k1 = ptConst(row, 1);
  vec4 k2 = ptConst(row, 2);
  vec3 head; vec3 dir; float flown; float speed;
  // Ended (negative alpha): the round stopped at life - LINGER. The head stays there; the tail keeps coming.
  bool ended = iD.w < 0.0;
  float stopAt = ended ? max(0.0, life - LINGER) : 1e9;
  flight(min(age, stopAt), k1.y, head, dir, flown, speed);
  // As long as the effect says, and never shorter than the stretch of flight the eye keeps between frames.
  float len = max(k1.x, speed * k2.y);
  float tailLen = min(len, flown);
  float burn = 1.0;
  if (ended && age > stopAt) {
    // Stopped: the tail draws in to the head over LINGER and burns out. Slower than the round itself would run it
    // in, on purpose: a round reaches a wall ten metres off in a hundredth of a second, and the streak the eye
    // keeps of it is the only tracer anyone sees.
    float k = (age - stopAt) / LINGER;
    tailLen *= 1.0 - k;
    burn = 1.0 - k * k;
  }
  // Tumbling (a ricochet): brightest each time it turns side-on, a dull spark end-on; fatter as it flares.
  float flare = 1.0;
  if (k2.x > 0.0) {
    float turn = abs(sin(age * k2.x * 3.14159 + fract(iA.w * 7.31) * 6.2832));
    flare = 0.25 + 0.75 * turn * turn;
  }
  vec3 tail = head - dir * tailLen;
  // For the first few metres the tail is drawn back to where it was fired from — a muzzle —
  // so a round that really left the eye still appears to leave the barrel.
  tail = mix(iD.xyz, tail, clamp(flown / 6.0, 0.0, 1.0));
  vec4 vh = viewMatrix * vec4(head, 1.0);
  vec4 vt = viewMatrix * vec4(tail, 1.0);
  // A round that has flown past you has one end behind the eye. The width is held to a few pixels at the two ENDS
  // only, and between them it is blended — so a streak running from in front of you to behind you was blended through
  // the space just in front of the eye, where a few centimetres fill the screen: a round whipping past drew as a bar
  // fanning across the whole view. The streak is cut where it comes within NEAR_CUT of the eye, so both ends are
  // always in front and the width holds along all of it; one wholly behind the eye is not drawn.
  if (vh.z > -NEAR_CUT && vt.z > -NEAR_CUT) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vA = 0.0; return; }
  if (vh.z > -NEAR_CUT) vh.xyz = mix(vt.xyz, vh.xyz, (-NEAR_CUT - vt.z) / (vh.z - vt.z));
  else if (vt.z > -NEAR_CUT) vt.xyz = mix(vh.xyz, vt.xyz, (-NEAR_CUT - vh.z) / (vt.z - vh.z));
  float w = iC.z * ptRamp(row + 1.0, age / life).y * (0.75 + 0.5 * flare);
  // A round coming straight at you is end-on: it is drawn as what it is then, a burning point growing toward you (the
  // rod's round end seen face on; see below). It used to be stretched into a short streak pointing whichever way its
  // flight happened to project, which read as a stray dash, not as fire coming in.
  // A rod of burning light, not a strip: the quad turned about the streak's own 3D line to face the eye, carried past
  // both ends so they are round, and shaded by distance from the line (TRACER_FRAG). The old flat strip, faced to the
  // screen by its 2D direction and square at both ends, read as a sticker in the air from every side.
  float t = position.y + 0.5;
  vec3 a3 = vt.xyz;
  vec3 b3 = vh.xyz;
  vec3 d3 = b3 - a3;
  float len3 = length(d3);
  d3 = len3 > 1e-5 ? d3 / len3 : vec3(0.0, 1.0, 0.0);
  vec3 vp = mix(a3, b3, t);
  // Never thinner than a couple of pixels wherever it is: a far tracer stays a thin bright line instead of breaking
  // up into crawling dots. A widened one is dimmed by as much, so it does not get brighter for being far away.
  float px = 2.0 * max(-vp.z, 0.05) / (projectionMatrix[1][1] * uViewH);
  // And never fatter than several pixels either: a round whipping past a metre from the eye is a fast streak, not a
  // flame filling a corner of the screen (its width is real metres, and that close a centimetre is huge). Between the
  // two it keeps its real width, each end by its own distance: one near is fatter than one far, and one running away
  // from you narrows down its length — held to the same few pixels everywhere, they read as strokes on the glass.
  float core = clamp(w, px * 1.8, px * 9.0);
  vec3 eye3 = normalize(-vp);
  vec3 side3 = cross(d3, eye3);
  float sl = length(side3);
  side3 = sl > 1e-4 ? side3 / sl : vec3(1.0, 0.0, 0.0);
  // The quad's other axis across the line of sight too (the streak as the eye sees it): end on, a round point.
  vec3 along3 = normalize(cross(eye3, side3));
  float seen = len3 * sqrt(max(0.0, 1.0 - dot(d3, eye3) * dot(d3, eye3)));
  float ext = TR * core;
  vp = mix(a3, b3, t) + along3 * (t * 2.0 - 1.0) * ext + side3 * position.x * 2.0 * ext;
  gl_Position = projectionMatrix * vec4(vp, 1.0);
  vec4 look = ptRamp(row, age / life);
  vCol = look.rgb;
  vQ = vec2((t * (seen + 2.0 * ext) - ext) / core, position.x * 2.0 * TR);
  vL = seen / core;
  vA = look.a * abs(iD.w) * min(1.0, sqrt(w / core)) * burn * flare;
}`,Bx=`
varying vec3 vCol;
varying vec2 vQ;
varying float vL;
varying float vA;
const float TR = 3.0;
void main() {
  // Distance from the streak's line (the segment, so the head and tail are round), in core widths.
  float dA = vQ.x < 0.0 ? -vQ.x : max(0.0, vQ.x - vL);
  float d = length(vec2(dA, vQ.y));
  float u = d / TR;                     // 0 on the line, 1 at the edge of the glow
  if (u >= 1.0) discard;
  float t = 1.0 - clamp(vQ.x / max(vL, 1e-3), 0.0, 1.0);   // 0 at the head, 1 at the tail
  // A comet, not a stroke: the rod is fattest at its head and narrows to its tail (the burning compound and the hot
  // gas it leaves, thinning as it cools), so it has a shape the eye reads as a solid thing flying, nose first.
  float r = mix(1.15, 0.4, t);
  float dr = d / r;
  // A white-hot thread, a round tube of the tracer's colour (brightest down its middle, rounding off to its sides,
  // as light through a burning rod does), and a faint halo.
  float thread = exp(-dr * dr * 4.5);
  float tube = 1.4;
  float body = dr < tube ? sqrt(1.0 - (dr / tube) * (dr / tube)) : 0.0;
  float halo = exp(-u * u * 4.0) * (1.0 - u * u);
  // Brightest at the head, the burning compound, then trailing off; the very end of the tail feathers out.
  float head = exp(-t * 9.0);
  float trail = pow(1.0 - t, 1.6) * smoothstep(1.0, 0.86, t);
  // The burning compound itself: a white-hot ball at the nose, a little fatter than the rod behind it.
  vec2 nose = vec2(vQ.x - vL, vQ.y);
  float bulb = exp(-dot(nose, nose) * 1.1);
  float hot = thread * (0.6 + 0.9 * head) * (0.35 + trail) + bulb * 0.9;
  float glow = body * (0.55 + 0.9 * head) * trail + halo * 0.3 * (0.4 + trail) + bulb * 0.5;
  float a = min(1.0, hot * 1.5 + glow) * vA;
  vec3 c = mix(vCol, vec3(1.0, 0.96, 0.86), clamp(hot * 1.3, 0.0, 1.0));
  gl_FragColor = vec4(sqrt(max(c, vec3(0.0))), a);
}`;class Ox extends Fl{constructor(t,e){super(t),this.shared=e,this.object=this.build()}build(){return this.instanced(new Ns(1,1),new pn({uniforms:{uTime:this.shared.uTime,uRamp:this.shared.uRamp,uViewH:{value:760}},vertexShader:Fx,fragmentShader:Bx,transparent:!0,depthWrite:!1,blending:ar,side:We,forceSinglePass:!0}),4)}instanced(t,e,n){const s=super.instanced(t,e,n);return s.onBeforeRender=r=>{const o=r.getRenderTarget();e.uniforms.uViewH.value=o?o.height:r.getDrawingBufferSize(jf).y},s}}const Kf=`
float fbHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float fbNoise(vec3 x) {
  vec3 i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(fbHash(i), fbHash(i + vec3(1, 0, 0)), f.x), mix(fbHash(i + vec3(0, 1, 0)), fbHash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(fbHash(i + vec3(0, 0, 1)), fbHash(i + vec3(1, 0, 1)), f.x), mix(fbHash(i + vec3(0, 1, 1)), fbHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float fbFbm(vec3 p) { return 0.6 * fbNoise(p) + 0.3 * fbNoise(p * 2.1 + 7.3) + 0.1 * fbNoise(p * 4.3 + 3.1); }`,zx=`
attribute vec4 iA;
attribute vec4 iB;
attribute vec4 iC;
attribute vec4 iD;
uniform float uTime;
varying vec3 vCol;
varying float vA;
varying float vAge;
varying vec3 vNoiseAt;
varying vec3 vNormalV;
varying vec3 vViewV;
${Go}
${Vo}
${Kf}
void main() {
  float age = uTime - iA.w;
  float life = iB.w;
  if (age < 0.0 || age >= life) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vA = 0.0; return; }
  float a = age / life;
  float row = iC.w;
  vec3 c = ptTraj(iA.xyz, iB.xyz, iC.x, iC.y, age);
  float r = iC.z * ptRamp(row + 1.0, a).x;
  vec4 look = ptRamp(row, a);
  // Its own pattern: seeded from where and when it was born.
  vec3 seed = vec3(fbHash(iA.xyz + iA.w), fbHash(iA.zxy - iA.w), fbHash(iA.yzx + 3.7)) * 40.0;
  vec3 n = normalize(position);
  vec3 at = n * 1.8 + seed + vec3(0.0, -age * 1.6, 0.0);
  // Lumpy from the start, more so as it billows out.
  float bulge = (fbFbm(at) - 0.5) * (0.45 + 0.35 * a);
  vec3 wp = c + n * r * (1.0 + bulge);
  vec4 mv = modelViewMatrix * vec4(wp, 1.0);
  gl_Position = projectionMatrix * mv;
  vNormalV = normalize((modelViewMatrix * vec4(n, 0.0)).xyz);
  vViewV = -mv.xyz;
  vNoiseAt = n * 3.2 + seed + vec3(0.0, -age * 2.4, 0.0);
  vAge = a;
  vCol = look.rgb;
  vA = look.a * iD.z;
}`,kx=`
varying vec3 vCol;
varying float vA;
varying float vAge;
varying vec3 vNoiseAt;
varying vec3 vNormalV;
varying vec3 vViewV;
${Kf}
void main() {
  // Facing you: looking deep into the fire. Toward the rim: a thin skin of it, fading out softly.
  float facing = abs(dot(normalize(vNormalV), normalize(vViewV)));
  float depth = pow(facing, 1.3);
  float churn = fbFbm(vNoiseAt);
  // Soot spreading through it as it cools: the fire is left in ragged tongues, then goes out.
  float soot = smoothstep(0.62 - 0.55 * vAge, 0.95 - 0.5 * vAge, 1.0 - churn);
  float heat = (0.45 + 0.9 * churn) * (0.35 + 0.65 * depth);
  vec3 col = vCol * heat * (1.0 - 0.85 * soot);
  // The hottest folds burn toward white.
  col += vec3(1.0, 0.85, 0.55) * pow(max(churn - 0.55, 0.0) * 2.2, 2.0) * (1.0 - vAge) * depth;
  float a = vA * smoothstep(0.0, 0.45, facing) * (1.0 - 0.7 * soot);
  gl_FragColor = vec4(sqrt(max(col, vec3(0.0))), a);
}`;class Hx extends Fl{constructor(t,e){super(t),this.shared=e,this.object=this.build()}build(){return this.instanced(new Pl(1,28,18),new pn({uniforms:{uTime:this.shared.uTime,uRamp:this.shared.uRamp},vertexShader:zx,fragmentShader:kx,transparent:!0,depthWrite:!1,blending:ar}),6)}}const Vx={soft:"puff",smoke:"puff",glow:"puff",streak:"spark",tracer:"constant",fireball:"fireball-core",chunk:"constant"};function Se(i,t,e){return i===void 0?e:typeof i=="number"?i:i[0]+(i[1]-i[0])*t}class Gx{constructor(t){this.maxLayers=t,this.data=new Float32Array(Rn*t*as*4),this.texture=new Ef(this.data,Rn,t*as,rn,Dn),this.texture.minFilter=qe,this.texture.magFilter=qe,this.texture.generateMipmaps=!1,this.texture.needsUpdate=!0}texture;data;rowsUsed=0;allocate(){if(this.rowsUsed+as>this.maxLayers*as)throw new Error("particles: out of effect layers");const t=this.rowsUsed;return this.rowsUsed+=as,t}spriteStyle(t){const e=(Math.round(t)+2)*Rn*4;return this.data[e+10]>.5?"glow":this.data[e+11]>.5?"smoke":"soft"}get layersUsed(){return this.rowsUsed/as}bake(t,e,n){const s=dh[e.model??Vx[n]]??dh.puff,r={color:new Lt(e.color??16777215),colorEnd:new Lt(e.colorEnd??e.color??16777215),alpha:1,grow:e.grow??1.8,fadeIn:e.fadeIn??.08},o={r:0,g:0,b:0,a:0,size:1,width:1},a=this.data;for(let l=0;l<Rn;l++){const u=l/(Rn-1);s(u,r,o),e.colorCurve&&Tx(e.colorCurve,u,o),e.alphaCurve&&(o.a=ph(e.alphaCurve,u)),e.sizeCurve&&(o.size=ph(e.sizeCurve,u));const f=(t*Rn+l)*4;a[f]=o.r,a[f+1]=o.g,a[f+2]=o.b,a[f+3]=o.a;const h=((t+1)*Rn+l)*4;a[h]=o.size,a[h+1]=o.width,a[h+2]=0,a[h+3]=0}const c=(t+2)*Rn*4;a[c]=e.turbulence??0,a[c+1]=e.turbulenceFreq??1.4,a[c+2]=e.stretch??.045,a[c+3]=e.bounce??0,a[c+4]=e.length??4.2,a[c+5]=e.quadraticDrag?1:0,a[c+6]=e.sprite==="lick"?1:0,a[c+7]=e.billow??0,a[c+8]=e.tumble??0,a[c+9]=e.lengthTime??0,a[c+10]=n==="glow"?1:0,a[c+11]=n==="smoke"?1:0,this.texture.needsUpdate=!0}}class Wx{constructor(t){this.ramps=t}effects=new Map;rows=new Map;register(t,e){const n=this.rows.get(t)??[],s=[],r=e.layers.map((c,l)=>{const u=n[l]??this.ramps.allocate();return s.push(u),c.style!=="chunk"&&this.ramps.bake(u,c,c.style),{def:c,style:c.style,row:u}});for(let c=s.length;c<n.length;c++)s.push(n[c]);this.rows.set(t,s);const o=e.cullDistance??150,a={name:t,def:e,layers:r,cullDistanceSq:o*o};return this.effects.set(t,a),a}get(t){return this.effects.get(t)}has(t){return this.effects.has(t)}names(){return[...this.effects.keys()].sort()}}class Xx{constructor(t){this.effect=t}position=new P;direction=new P(0,1,0);follow=null;rate=1;intensity=1;active=!0;range=80;radius=null;extent=null;velocity=new P;floor=null;carry=[]}const qx=new P,mh=new P,gh=new P,za=new P,ls=new P,Zr=new P,Yx=new P,$x={},_h=new P(0,1,0),vh={},jx={},xh=.09;function Kx(i){const t=Math.floor(i);return t+(Math.random()<i-t?1:0)}const Zx=15,Jx={soft:1024,smoke:512,glow:2048,streak:1024,tracer:128,fireball:32};class Qx{ramps=new Gx(320);effects=new Wx(this.ramps);root=new nr;focus=new P;density=1;time=0;shared;batches;batchList;chunkList=[];chunks=new Map;emitters=new Set;seenView=!1;constructor(t,e,n={}){const s={...Jx,...n};this.shared={uTime:{value:0},uRamp:{value:this.ramps.texture}};const r=new Lx(s.smoke+s.soft+s.glow,this.shared,nl,!1,5);this.batches={smoke:r,soft:r,glow:r,streak:new Nx(s.streak,this.shared),tracer:new Ox(s.tracer,this.shared),fireball:new Hx(s.fireball,this.shared)},this.batchList=[...new Set(Object.values(this.batches))];let o=0;for(const a of this.batchList)o+=a.capacity;this.countPer=Math.ceil(o/Zx),this.root.name="particles";for(const a of this.batchList)this.root.add(a.object);t.add(this.root),this.root.matrixAutoUpdate=!1,this.root.matrixWorldAutoUpdate=!1,Sx(this.root),e.tap((a,c)=>{a==="fx"&&this.onEvent(c)})}register(t,e){this.effects.register(t,e)}has(t){return this.effects.get(t)!==void 0}registerChunk(t,e){const n=this.chunks.get(t);n&&(this.root.remove(n.mesh),this.chunkList.splice(this.chunkList.indexOf(n),1)),this.chunks.set(t,e),this.chunkList.push(e),this.root.add(e.mesh)}chunkPool(t){return this.chunks.get(t)}fire(t,e,n=vh){return this.fireDelayed(t,e,n,0)}fireDelayed(t,e,n,s){const r=this.effects.get(t);if(!r||this.seenView&&e.distanceToSquared(this.focus)>r.cullDistanceSq)return!1;const o=n.intensity??1,a=(n.count??1)*this.density;for(const c of r.layers){const l=c.def;if(l.minIntensity!==void 0&&o<l.minIntensity)continue;const u=Kx(Se(l.count,o,1)*a);u<=0||(c.style==="chunk"?this.burstChunks(c,e,n,u,o):this.spawnLayer(c,e,n,o,u,s+(l.delay??0),null,-1))}return!0}emitter(t){const e=new Xx(t);return this.emitters.add(e),e}removeEmitter(t){this.emitters.delete(t)}get emitterCount(){return this.emitters.size}tracer(t,e,n,s,r,o,a){const l=this.effects.get(t)?.layers.find(m=>m.style==="tracer");if(!l)return-1;const u=this.batches.tracer,f=u.written,h=u.claim(),d=u.data;return d[h]=e.x,d[h+1]=e.y,d[h+2]=e.z,d[h+3]=this.time,d[h+4]=n.x,d[h+5]=n.y,d[h+6]=n.z,d[h+7]=a,d[h+8]=r,d[h+9]=o,d[h+10]=Se(l.def.size,1,.085),d[h+11]=l.row,d[h+12]=s.x,d[h+13]=s.y,d[h+14]=s.z,d[h+15]=Se(l.def.alpha,1,1),u.lastDeath=Math.max(u.lastDeath,this.time+a),f}endTracer(t,e){const n=this.batches.tracer,s=n.slotOf(t);if(s<0)return;const r=s*ce,o=this.time-n.data[r+3];if(n.data[r+15]<0||o>=n.data[r+7])return;const a=Math.max(0,e??o);n.data[r+3]+n.data[r+7]>=n.lastDeath-.001&&(n.deathStale=!0),n.data[r+7]=a+xh,n.data[r+15]=-Math.abs(n.data[r+15]),n.lastDeath=Math.max(n.lastDeath,n.data[r+3]+a+xh),n.touch(s)}spawnLayer(t,e,n,s,r,o,a,c){const l=t.def,u=t.style,f=this.batches[u],h=f.data,d=t.row,m=l.offsetY,_=l.shape??"point",g=_==="ring"?1:_==="disc"?2:_==="box"?3:0,p=g===1?a?.radius??Se(l.radius,s,.28):g===2?a?.radius??Se(l.radius,s,.5):0,x=l.lift??.07,y=a?.extent,v=g===3?y?y.x:l.extent?.[0]??.5:0,M=g===3?y?y.y:l.extent?.[1]??.5:0,E=g===3?y?y.z:l.extent?.[2]??.5:0,w=Se(l.jitter,s,0);let R=0,b=0,S=0;if(l.dir)R=l.dir[0],b=l.dir[1],S=l.dir[2];else{const I=n.dir??_h;R=I.x,b=I.y,S=I.z}const C=Se(l.spread,s,g===1?.1:.5),L=1-C,U=l.speedVariance??.45,F=Se(l.speed,s,0),O=1-U,H=l.inherit??1,$=n.velocity&&H!==0?n.velocity:null,W=l.pinch,rt=Se(l.life,s,1),ct=l.lifeVariance??.35,st=Se(l.size,s,.1),Dt=l.sizeVariance??.4,Vt=Se(l.gravity,s,0),Xt=Se(l.drag,s,1.4),Nt=u==="soft"||u==="smoke"||u==="glow",Y=Se(l.alpha,s,Nt?.75:1),K=u==="streak",dt=u==="tracer",Et=K?n.floor??a?.floor??null:null,St=K&&l.bounce!==void 0&&Et!==null?Et+(l.floorOffset??0):null,Ht=l.spin??1.1,ie=l.onDeath;for(let I=0;I<r;I++){const ee=c>=0?-c*((I+Math.random())/r):o;let At=e.x,wt=e.y,pt=e.z;m&&(wt+=m);let Zt=R,gt=b,Ut=S;if(g===1){const ft=(I+Math.random()*.8)/r*Math.PI*2,it=Math.cos(ft),Pt=Math.sin(ft);At+=it*p,pt+=Pt*p,Zt=it,gt=x,Ut=Pt}else if(g===2){const ft=Math.random()*Math.PI*2,it=Math.sqrt(Math.random())*p;At+=Math.cos(ft)*it,pt+=Math.sin(ft)*it}else g===3&&(At+=(Math.random()*2-1)*v,wt+=(Math.random()*2-1)*M,pt+=(Math.random()*2-1)*E);w>0&&(At+=(Math.random()-.5)*w,wt+=(Math.random()-.5)*w,pt+=(Math.random()-.5)*w);const _e=Math.random()*Math.PI*2,re=Math.random()*2-1,D=Math.sqrt(Math.max(0,1-re*re));let T=D*Math.cos(_e),k=D*Math.sin(_e),X=re;T*=C,k*=C,X*=C,T+=Zt*L,k+=gt*L,X+=Ut*L,T*T+k*k+X*X<1e-8&&(T=Zt,k=gt,X=Ut);const Z=1/(Math.sqrt(T*T+k*k+X*X)||1);T*=Z,k*=Z,X*=Z;const q=F*(O+Math.random()*2*U);let yt=T*q,et=k*q,_t=X*q;if($&&(yt+=$.x*H,et+=$.y*H,_t+=$.z*H),W){let ft=At-e.x,it=wt-e.y,Pt=pt-e.z;const N=-(ft*T+it*k+Pt*X);ft+=T*N,it+=k*N,Pt+=X*N,yt+=ft*-W,et+=it*-W,_t+=Pt*-W}const vt=rt*(1-ct*Math.random()),Q=st*(1-Dt*Math.random()),lt=this.time+ee,ut=f.claim();if(h[ut]=At,h[ut+1]=wt,h[ut+2]=pt,h[ut+3]=lt,h[ut+4]=yt,h[ut+5]=et,h[ut+6]=_t,h[ut+7]=vt,h[ut+8]=Vt,h[ut+9]=Xt,h[ut+10]=Q,h[ut+11]=d,K)h[ut+12]=0,h[ut+13]=0,h[ut+14]=Y,h[ut+15]=St!==null?Ex(wt,et,Vt,Xt,St,vt):-1;else if(dt)h[ut+12]=At,h[ut+13]=wt,h[ut+14]=pt,h[ut+15]=Y;else{h[ut+12]=Math.random()*Math.PI*2,h[ut+13]=(Math.random()*2-1)*Ht,h[ut+14]=Y;const ft=At-e.x,it=pt-e.z;h[ut+15]=ft*ft+it*it>1e-6?Math.atan2(it,ft):Math.random()*Math.PI*2}f.lastDeath=Math.max(f.lastDeath,lt+vt),ie&&Math.random()<(ie.chance??1)&&(gh.set(At,wt,pt),mh.set(yt,et,_t),bx(gh,mh,Vt,Xt,vt,za),(ie.minRise===void 0||za.y-e.y>=ie.minRise)&&this.fireDelayed(ie.effect,Yx.copy(za),vh,ee+vt))}}burstChunks(t,e,n,s,r){const o=t.def,a=this.chunks.get(o.chunk??"");a&&a.burst(e,{count:s,normal:o.dir?qx.set(o.dir[0],o.dir[1],o.dir[2]):n.dir??_h,speed:Se(o.speed,r,6),spread:Se(o.spread,r,.3),minSize:Se(o.minSize,r,.05),maxSize:Se(o.maxSize,r,.15),restY:(n.floor??e.y)+(o.floorOffset??0),life:Se(o.life,r,2.6)})}onEvent(t){const e=t;if(!e||typeof e.effect!="string")return;const n=yh(e.at,ls);if(!n)return;const s=yh(e.dir,Zr),r=jx;r.dir=s?s.normalize():void 0,r.intensity=typeof e.intensity=="number"?e.intensity:void 0,this.fire(e.effect,n,r)}streamDt=0;streamEach(t){this.stream(t,this.streamDt)}update(t,e){if(this.time+=t,this.streamDt=t,this.time>2048){for(const n of this.batchList)n.rebase(1024);this.time-=1024}this.shared.uTime.value=this.time,e&&(e.getWorldPosition(this.focus),this.seenView=!0),this.emitters.size>0&&this.emitters.forEach(this.streamEach,this);for(let n=0;n<this.chunkList.length;n++){const s=this.chunkList[n];s.active>0&&s.update(t)}for(let n=0;n<this.batchList.length;n++)this.batchList[n].flush(this.time);this.countSlice()}countSlice(){const t=this.time;let e=this.countPer;for(;e>0;){const n=this.batchList[this.countBatch];if(!n){let c=this.countSum;for(let l=0;l<this.chunkList.length;l++)c+=this.chunkList[l].active;this.activeCount=c,this.countBatch=0,this.countAt=0,this.countSum=0;return}const s=Math.min(n.written,n.capacity);if(t>=n.lastDeath||this.countAt>=s){this.countBatch++,this.countAt=0;continue}const r=Math.min(s,this.countAt+e),o=n.data;let a=0;for(let c=this.countAt*ce+3,l=r*ce+3;c<l;c+=ce){const u=t-o[c];u>=0&&u<o[c+4]&&a++}this.countSum+=a,e-=r-this.countAt,this.countAt=r}}stream(t,e){if(!t.active||t.rate<=0)return;const n=this.effects.get(t.effect);if(!n)return;if(t.follow?(ls.copy(t.position).applyMatrix4(t.follow.matrixWorld),Zr.copy(t.direction).transformDirection(t.follow.matrixWorld)):(ls.copy(t.position),Zr.copy(t.direction).normalize()),this.seenView&&ls.distanceToSquared(this.focus)>t.range*t.range){t.carry.length=0;return}const s=$x;s.dir=Zr,s.intensity=t.intensity,s.velocity=t.velocity,s.floor=t.floor??void 0;const r=t.rate*this.density;for(let o=0;o<n.layers.length;o++){const a=n.layers[o],c=Se(a.def.rate,t.intensity,0)*r;if(c<=0)continue;const l=(t.carry[o]??0)+c*e,u=Math.floor(l);if(t.carry[o]=l-u,!(u<=0)){if(a.style==="chunk"){this.burstChunks(a,ls,s,u,t.intensity);continue}this.spawnLayer(a,ls,s,t.intensity,u,0,t,e)}}}clear(){for(const t of this.batchList)t.clear();for(const t of this.chunkList)t.clear();this.activeCount=0,this.countBatch=0,this.countAt=0,this.countSum=0}live(){const t={soft:0,smoke:0,glow:0,streak:0,tracer:0,fireball:0,chunk:0},e=new Set;for(const[n,s]of Object.entries(this.batches)){if(e.has(s))continue;e.add(s);const r=s===this.batches.soft,o=Math.min(s.written,s.capacity);let a=0;for(let c=0;c<o;c++){const l=this.time-s.data[c*ce+3];l>=0&&l<s.data[c*ce+7]&&(r?t[this.ramps.spriteStyle(s.data[c*ce+11])]++:a++)}r||(t[n]=a)}for(const n of this.chunks.values())t.chunk+=n.active;return t}get active(){return this.activeCount}activeCount=0;countBatch=0;countAt=0;countSum=0;countPer;batch(t){return this.batches[t]}warm(t){const e="__warm";this.effects.has(e)||this.register(e,{cullDistance:1e9,layers:[{style:"soft",count:1,life:1,size:.3},{style:"smoke",count:1,life:1,size:.3},{style:"glow",count:1,life:1,size:.3},{style:"streak",count:1,life:1,size:.05,speed:1},{style:"tracer",count:1,life:1,size:.05,speed:1},{style:"fireball",count:1,life:1,size:.1},...[...this.chunks.keys()].map(s=>({style:"chunk",chunk:s,count:1,life:1,speed:.1}))]});const n=this.density;this.density=1,this.fire(e,t),this.density=n,this.update(.001)}}function yh(i,t){return i instanceof P?t.copy(i):Array.isArray(i)&&i.length===3&&i.every(e=>typeof e=="number")?t.set(i[0],i[1],i[2]):null}new Wt;new P;new P;new P;function Uo(i){return!!i&&!i.isInterleavedBufferAttribute&&!i.normalized}const ty=new zt;function ey(i,t){const e=i.attributes.position,n=i.attributes.normal;if(i.attributes.tangent||i.boundingBox||i.boundingSphere||e&&!Uo(e)||n&&!Uo(n))return i.applyMatrix4(t);const s=t.elements;if(e){const r=e.array,o=e.itemSize;for(let a=0,c=e.count*o;a<c;a+=o){const l=r[a],u=r[a+1],f=r[a+2],h=1/(s[3]*l+s[7]*u+s[11]*f+s[15]);r[a]=(s[0]*l+s[4]*u+s[8]*f+s[12])*h,r[a+1]=(s[1]*l+s[5]*u+s[9]*f+s[13])*h,r[a+2]=(s[2]*l+s[6]*u+s[10]*f+s[14])*h}e.needsUpdate=!0}if(n){const r=ty.getNormalMatrix(t).elements,o=n.array,a=n.itemSize;for(let c=0,l=n.count*a;c<l;c+=a){const u=o[c],f=o[c+1],h=o[c+2];let d=r[0]*u+r[3]*f+r[6]*h,m=r[1]*u+r[4]*f+r[7]*h,_=r[2]*u+r[5]*f+r[8]*h;const g=1/(Math.sqrt(d*d+m*m+_*_)||1);d*=g,m*=g,_*=g,o[c]=d,o[c+1]=m,o[c+2]=_}n.needsUpdate=!0}return i}function ny(i,t){const e=i.clone();return e.boundingBox=null,e.boundingSphere=null,ey(e,t)}function iy(i,t){const e=i.attributes.position;if(!e||!Uo(e)||e.itemSize!==3)return e?t.setFromBufferAttribute(e):t.makeEmpty();const n=e.array;let s=1/0,r=1/0,o=1/0,a=-1/0,c=-1/0,l=-1/0;for(let u=0;u<n.length;u+=3){const f=n[u],h=n[u+1],d=n[u+2];f<s&&(s=f),h<r&&(r=h),d<o&&(o=d),f>a&&(a=f),h>c&&(c=h),d>l&&(l=d)}return t.min.set(s,r,o),t.max.set(a,c,l),t}function sy(i){const t=i.attributes.position;if(!t||!Uo(t)||t.itemSize!==3||Object.keys(i.morphAttributes).length){i.computeBoundingSphere();return}const e=t.array;let n=1/0,s=1/0,r=1/0,o=-1/0,a=-1/0,c=-1/0;for(let m=0;m<e.length;m+=3){const _=e[m],g=e[m+1],p=e[m+2];_<n&&(n=_),g<s&&(s=g),p<r&&(r=p),_>o&&(o=_),g>a&&(a=g),p>c&&(c=p)}const l=i.boundingSphere??=new Hi;if(n>o){l.center.set(0,0,0),l.radius=-1;return}const u=(n+o)*.5,f=(s+a)*.5,h=(r+c)*.5;let d=0;for(let m=0;m<e.length;m+=3){const _=e[m]-u,g=e[m+1]-f,p=e[m+2]-h,x=_*_+g*g+p*p;x>d&&(d=x)}l.center.set(u,f,h),l.radius=Math.sqrt(d)}new Wt;const ry=["color","aPaintRM","aPaintGlow"];function oy(i){const t=i;return!(!t.isMeshStandardMaterial||t.isMeshPhysicalMaterial||t.map||t.emissiveMap||t.normalMap||t.roughnessMap||t.metalnessMap||t.aoMap||t.lightMap||t.alphaMap||t.bumpMap||t.displacementMap||t.envMap||t.vertexColors||t.transparent||t.opacity<1||t.alphaTest>0||t.wireframe)}const ay=typeof location<"u"&&new URLSearchParams(location.search).get("paint")==="0";function cy(i){if(ay||i.userData.paint!==!0||!oy(i))return null;const t=i.color,e=i.emissive,n=i.emissiveIntensity;return new Float32Array([t.r,t.g,t.b,i.roughness,i.metalness,e.r*n,e.g*n,e.b*n])}const Mh=new Map;function ly(i){const t=i,e=`${t.customProgramCacheKey()}|${t.side}|${t.flatShading}|${t.depthTest}|${t.depthWrite}|${t.colorWrite}|${t.polygonOffset}|${t.toneMapped}|${t.fog}`;let n=Mh.get(e);if(n)return n;n=new Ap({name:"paint-shared",color:16777215,roughness:1,metalness:0,emissive:0,vertexColors:!0}),n.side=t.side,n.flatShading=t.flatShading,n.depthTest=t.depthTest,n.depthWrite=t.depthWrite,n.colorWrite=t.colorWrite,n.polygonOffset=t.polygonOffset,n.polygonOffsetFactor=t.polygonOffsetFactor,n.polygonOffsetUnits=t.polygonOffsetUnits,n.toneMapped=t.toneMapped,n.fog=t.fog;const s=t.onBeforeCompile.bind(t);n.onBeforeCompile=(o,a)=>{s(o,a),o.vertexShader=o.vertexShader.replace("void main() {",`attribute vec2 aPaintRM;
attribute vec3 aPaintGlow;
varying vec2 vPaintRM;
varying vec3 vPaintGlow;
void main() {
	vPaintRM = aPaintRM;
	vPaintGlow = aPaintGlow;`),o.fragmentShader=o.fragmentShader.replace("void main() {",`varying vec2 vPaintRM;
varying vec3 vPaintGlow;
void main() {`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vPaintRM.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vPaintRM.y;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance = vPaintGlow;")};const r=t.customProgramCacheKey.bind(t);return n.customProgramCacheKey=()=>r()+"|paint",Mh.set(e,n),n}const uy=new ue;function Sh(i){for(let t=i;t;t=t.parent)if(!t.visible)return!1;return!0}class hy{constructor(t,e,n,s,r=-1,o=!1,a=null){this.batch=t,this.geometry=e,this.placer=n,this.onRebuilt=s,this.layer=r,this.between=o,this.paint=a,this.count=e.index?e.index.count:0}start=-1;count;placedAt=new Wt;shown=!0;part=null;setRange(t,e,n){this.batch.setRange(this,t,e,n)}}class fy{constructor(t,e){this.material=t,this.scene=e}slots=[];parts=[];dirty=!0;cellsVersion=-1;get built(){return this.parts.length>0}rebuild(t=null){this.dirty=!1,this.cellsVersion=t?t.version():-1;for(const n of this.parts)this.scene.remove(n.mesh),n.mesh.geometry.dispose();this.parts.length=0;const e=new Map;for(const n of this.slots){if(n.start=-1,n.part=null,n.count===0)continue;n.placer.updateWorldMatrix(!0,!1),n.placedAt.copy(n.placer.matrixWorld);const s=ny(n.geometry,n.placer.matrixWorld);if(n.layer>=0){const a=s.attributes.position.count,c=new Float32Array(a*4),l=n.placer.matrixWorld.elements,u=el(l[12],l[13],l[14]);for(let f=0;f<a;f++)c[f*4]=n.layer,c[f*4+1]=u&255,c[f*4+2]=u>>>8&255;s.setAttribute("aSurface",new he(c,4));for(const f of Object.keys(s.attributes))f!=="position"&&f!=="normal"&&f!=="uv"&&f!=="aSurface"&&s.deleteAttribute(f);s.attributes.uv||s.setAttribute("uv",new dn(new Float32Array(a*2),2))}if(n.paint){const a=s.attributes.position.count,[c,l,u]=ry,f=new Float32Array(a*3),h=new Float32Array(a*2),d=new Float32Array(a*3),m=n.paint;for(let _=0;_<a;_++)f[_*3]=m[0],f[_*3+1]=m[1],f[_*3+2]=m[2],h[_*2]=m[3],h[_*2+1]=m[4],d[_*3]=m[5],d[_*3+1]=m[6],d[_*3+2]=m[7];for(const _ of Object.keys(s.attributes))_!=="position"&&_!=="normal"&&_!=="uv"&&s.deleteAttribute(_);s.attributes.uv||s.setAttribute("uv",new dn(new Float32Array(a*2),2)),s.setAttribute(c,new he(f,3)),s.setAttribute(l,new he(h,2)),s.setAttribute(u,new he(d,3))}const r=t&&!n.between?t.of(iy(s,uy)):null;let o=e.get(r);o||e.set(r,o={geos:[],used:[]}),o.geos.push(s),o.used.push(n)}for(const[n,{geos:s,used:r}]of e){const o=s.length===1?s[0]:Yf(s,!1);if(s.length>1)for(const u of s)u.dispose();if(!o||!o.index)continue;let a=0;for(const u of r)u.start=a,a+=u.count;o.index.setUsage(El),sy(o);const c=new Xe(o,this.material);c.matrixAutoUpdate=!1,c.name="static-batch",c.userData.cell=n,this.scene.add(c);const l={mesh:c,original:o.index.array.slice()};this.parts.push(l);for(const u of r)u.part=l;for(const u of r)u.shown=Sh(u.placer),u.shown?u.onRebuilt():this.setRange(u,0,u.count,!1)}}syncShown(){const t=this.slots;for(let e=0;e<t.length;e++)this.syncOne(t[e])}syncOne(t){const e=Sh(t.placer);e!==t.shown&&(t.shown=e,this.setRange(t,0,t.count,t.shown),t.shown&&t.onRebuilt())}setRange(t,e,n,s){const r=t.part,o=r?.mesh.geometry.index;if(!r||!o||t.start<0||n<=0)return;const a=t.start+e,c=o.array;s?c.set(r.original.subarray(a,a+n),a):c.fill(c[a]??0,a,a+n),o.addUpdateRange(a,n),o.needsUpdate=!0}}class dy{constructor(t){this.scene=t}batches=new Map;batchList=[];cells=null;add(t,e,n,s,r=!1){const o=Vv(t),a=o?null:cy(t),c=o?sr():a?ly(t):t;let l=this.batches.get(c);l||(this.batches.set(c,l=new fy(c,this.scene)),this.batchList.push(l));const u=new hy(l,e,n,s,o?gr(o):-1,r,a);return l.slots.push(u),l.dirty=!0,u}syncNow(t){t.batch.syncOne(t)}remove(t){const e=t.batch,n=e.slots.indexOf(t);if(!(n<0)){if(e.slots.splice(n,1),t.geometry.dispose(),!this.building&&e.built&&!e.dirty&&t.start>=0){e.setRange(t,0,t.count,!1);return}e.dirty=!0}}update(t=!0){const e=this.batchList,n=this.cells,s=n?n.version():-1;for(let r=0;r<e.length;r++){const o=e[r];if(o.cellsVersion!==s&&(o.dirty=!0),!o.dirty&&t)for(let a=0;a<o.slots.length;a++){const c=o.slots[a];if(c.placer.updateWorldMatrix(!0,!1),!c.placer.matrixWorld.equals(c.placedAt)){o.dirty=!0;break}}o.dirty?o.rebuild(n):o.syncShown()}}async updateAsync(t){const e=this.batchList,n=this.cells,s=n?n.version():-1;for(let r=0;r<e.length;r++){const o=e[r];o.cellsVersion!==s&&(o.dirty=!0),o.dirty?(o.rebuild(n),await t()):o.syncShown()}}sinceChecked=0;building=!1;tick(t){this.building=t,this.sinceChecked++;const e=t||this.sinceChecked>=30;e&&(this.sinceChecked=0),this.update(e)}stats(){let t=0,e=0;for(const n of this.batches.values())t+=n.parts.length,e+=n.slots.length;return{batches:t,slots:e}}levelSlots(t){return this.batches.get(t)?.slots??[]}clear(){for(const t of this.batchList){for(const e of t.slots)e.geometry.dispose();t.slots.length=0,t.rebuild()}this.batches.clear(),this.batchList.length=0}}const Zf=0,py=1,my=2,bh=2,ka=1.25,wh=1,Fe=32,be=Fe/4,Jf=65535,To=Math.pow(2,-24),Bl=Symbol("SKIP_GENERATION"),Qf={strategy:Zf,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Bl]:!1};function ge(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function il(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){const s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function Eh(i,t){t.set(i)}function Th(i,t,e){let n,s;for(let r=0;r<3;r++){const o=r+3;n=i[r],s=t[r],e[r]=n<s?n:s,n=i[o],s=t[o],e[o]=n>s?n:s}}function Jr(i,t,e){for(let n=0;n<3;n++){const s=t[i+2*n],r=t[i+2*n+1],o=s-r,a=s+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function Gs(i){const t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}function ve(i,t){return t[i+15]===Jf}function Ce(i,t){return t[i+6]}function Be(i,t){return t[i+14]}function we(i){return i+be}function Ee(i,t){const e=t[i+6];return i+e*be}function Ol(i,t){return t[i+7]}function Ha(i,t,e,n,s){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0,f=1/0,h=1/0,d=1/0,m=-1/0,_=-1/0,g=-1/0;const p=i.offset||0;for(let x=(t-p)*6,y=(t+e-p)*6;x<y;x+=6){const v=i[x+0],M=i[x+1],E=v-M,w=v+M;E<r&&(r=E),w>c&&(c=w),v<f&&(f=v),v>m&&(m=v);const R=i[x+2],b=i[x+3],S=R-b,C=R+b;S<o&&(o=S),C>l&&(l=C),R<h&&(h=R),R>_&&(_=R);const L=i[x+4],U=i[x+5],F=L-U,O=L+U;F<a&&(a=F),O>u&&(u=O),L<d&&(d=L),L>g&&(g=L)}n[0]=r,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=u,s[0]=f,s[1]=h,s[2]=d,s[3]=m,s[4]=_,s[5]=g}const Yn=32,gy=(i,t)=>i.candidate-t.candidate,ri=new Array(Yn).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),Qr=new Float32Array(6);function _y(i,t,e,n,s,r){let o=-1,a=0;if(r===Zf)o=il(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===py)o=il(i),o!==-1&&(a=vy(e,n,s,o));else if(r===my){const c=Gs(i);let l=ka*s;const u=e.offset||0,f=(n-u)*6,h=(n+s-u)*6;for(let d=0;d<3;d++){const m=t[d],p=(t[d+3]-m)/Yn;if(s<Yn/4){const x=[...ri];x.length=s;let y=0;for(let M=f;M<h;M+=6,y++){const E=x[y];E.candidate=e[M+2*d],E.count=0;const{bounds:w,leftCacheBounds:R,rightCacheBounds:b}=E;for(let S=0;S<3;S++)b[S]=1/0,b[S+3]=-1/0,R[S]=1/0,R[S+3]=-1/0,w[S]=1/0,w[S+3]=-1/0;Jr(M,e,w)}x.sort(gy);let v=s;for(let M=0;M<v;M++){const E=x[M];for(;M+1<v&&x[M+1].candidate===E.candidate;)x.splice(M+1,1),v--}for(let M=f;M<h;M+=6){const E=e[M+2*d];for(let w=0;w<v;w++){const R=x[w];E>=R.candidate?Jr(M,e,R.rightCacheBounds):(Jr(M,e,R.leftCacheBounds),R.count++)}}for(let M=0;M<v;M++){const E=x[M],w=E.count,R=s-E.count,b=E.leftCacheBounds,S=E.rightCacheBounds;let C=0;w!==0&&(C=Gs(b)/c);let L=0;R!==0&&(L=Gs(S)/c);const U=wh+ka*(C*w+L*R);U<l&&(o=d,l=U,a=E.candidate)}}else{for(let v=0;v<Yn;v++){const M=ri[v];M.count=0,M.candidate=m+p+v*p;const E=M.bounds;for(let w=0;w<3;w++)E[w]=1/0,E[w+3]=-1/0}for(let v=f;v<h;v+=6){let w=~~((e[v+2*d]-m)/p);w>=Yn&&(w=Yn-1);const R=ri[w];R.count++,Jr(v,e,R.bounds)}const x=ri[Yn-1];Eh(x.bounds,x.rightCacheBounds);for(let v=Yn-2;v>=0;v--){const M=ri[v],E=ri[v+1];Th(M.bounds,E.rightCacheBounds,M.rightCacheBounds)}let y=0;for(let v=0;v<Yn-1;v++){const M=ri[v],E=M.count,w=M.bounds,b=ri[v+1].rightCacheBounds;E!==0&&(y===0?Eh(w,Qr):Th(w,Qr,Qr)),y+=E;let S=0,C=0;y!==0&&(S=Gs(Qr)/c);const L=s-y;L!==0&&(C=Gs(b)/c);const U=wh+ka*(S*y+C*L);U<l&&(o=d,l=U,a=M.candidate)}}}}else console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function vy(i,t,e,n){let s=0;const r=i.offset;for(let o=t,a=t+e;o<a;o++)s+=i[(o-r)*6+n*2];return s/e}class Va{constructor(){this.boundingData=new Float32Array(6)}}function xy(i,t,e,n,s,r){let o=n,a=n+s-1;const c=r.pos,l=r.axis*2,u=e.offset||0;for(;;){for(;o<=a&&e[(o-u)*6+l]<c;)o++;for(;o<=a&&e[(a-u)*6+l]>=c;)a--;if(o<a){for(let f=0;f<t;f++){let h=i[o*t+f];i[o*t+f]=i[a*t+f],i[a*t+f]=h}for(let f=0;f<6;f++){const h=o-u,d=a-u,m=e[h*6+f];e[h*6+f]=e[d*6+f],e[d*6+f]=m}o++,a--}else return o}}let td,Ao,sl,ed;const yy=Math.pow(2,32);function rl(i){return"count"in i?1:1+rl(i.left)+rl(i.right)}function My(i,t,e){return td=new Float32Array(e),Ao=new Uint32Array(e),sl=new Uint16Array(e),ed=new Uint8Array(e),ol(i,t)}function ol(i,t){const e=i/4,n=i/2,s="count"in t,r=t.boundingData;for(let o=0;o<6;o++)td[e+o]=r[o];if(s)return t.buffer?(ed.set(new Uint8Array(t.buffer),i),i+t.buffer.byteLength):(Ao[e+6]=t.offset,sl[n+14]=t.count,sl[n+15]=Jf,i+Fe);{const{left:o,right:a,splitAxis:c}=t,l=i+Fe;let u=ol(l,o);const f=i/Fe,d=u/Fe-f;if(d>yy)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");return Ao[e+6]=d,Ao[e+7]=c,ol(u,a)}}function Sy(i,t,e,n,s,r){const{maxDepth:o,verbose:a,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:u,onProgress:f}=s,h=i.primitiveBuffer,d=i.primitiveBufferStride,m=new Float32Array(6);let _=!1;const g=new Va;return Ha(t,e,n,g.boundingData,m),x(g,e,n,m),g;function p(y){f&&f((y-r.offset)/r.count)}function x(y,v,M,E=null,w=0){!_&&w>=o&&(_=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));const R=M>l;if(M<=c&&!R||w>=o)return p(v+M),y.offset=v,y.count=M,y;const b=_y(y.boundingData,E,t,v,M,u);let S=b.axis===-1?-1:xy(h,d,t,v,M,b);if(b.axis===-1||S===v||S===v+M){if(!R)return p(v+M),y.offset=v,y.count=M,y;b.axis=Math.max(0,il(y.boundingData)),S=v+Math.max(1,Math.floor(M/2))}y.splitAxis=b.axis;const C=new Va,L=v,U=S-v;y.left=C,Ha(t,L,U,C.boundingData,m),x(C,L,U,m,w+1);const F=new Va,O=S,H=M-U;return y.right=F,Ha(t,O,H,F.boundingData,m),x(F,O,H,m,w+1),y}}function by(i,t){const e=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,n=i.getRootRanges(t.range),s=n[0],r=n[n.length-1],o={offset:s.offset,count:r.offset+r.count-s.offset},a=new Float32Array(6*o.count);a.offset=o.offset,i.computePrimitiveBounds(o.offset,o.count,a),i._roots=n.map(c=>{const l=Sy(i,a,c.offset,c.count,t,o),u=rl(l),f=new e(Fe*u);return My(0,l,f),f})}class zl{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){const t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}}class wy{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;const t=[];let e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}}const le=new wy;let hi,ws;const us=[],to=new zl(()=>new ue);function Ey(i,t,e,n,s,r){hi=to.getPrimitive(),ws=to.getPrimitive(),us.push(hi,ws),le.setBuffer(i._roots[t]);const o=al(0,i.geometry,e,n,s,r);le.clearBuffer(),to.releasePrimitive(hi),to.releasePrimitive(ws),us.pop(),us.pop();const a=us.length;return a>0&&(ws=us[a-1],hi=us[a-2]),o}function al(i,t,e,n,s=null,r=0,o=0){const{float32Array:a,uint16Array:c,uint32Array:l}=le;let u=i*2;if(ve(u,c)){const m=Ce(i,l),_=Be(u,c);return ge(i,a,hi),n(m,_,!1,o,r+i/be,hi)}else{let L=function(F){const{uint16Array:O,uint32Array:H}=le;let $=F*2;for(;!ve($,O);)F=we(F),$=F*2;return Ce(F,H)},U=function(F){const{uint16Array:O,uint32Array:H}=le;let $=F*2;for(;!ve($,O);)F=Ee(F,H),$=F*2;return Ce(F,H)+Be($,O)};var h=L,d=U;const m=we(i),_=Ee(i,l);let g=m,p=_,x,y,v,M;if(s&&(v=hi,M=ws,ge(g,a,v),ge(p,a,M),x=s(v),y=s(M),y<x)){g=_,p=m;const F=x;x=y,y=F,v=M}v||(v=hi,ge(g,a,v));const E=ve(g*2,c),w=e(v,E,x,o+1,r+g/be);let R;if(w===bh){const F=L(g),H=U(g)-F;R=n(F,H,!0,o+1,r+g/be,v)}else R=w&&al(g,t,e,n,s,r,o+1);if(R)return!0;M=ws,ge(p,a,M);const b=ve(p*2,c),S=e(M,b,y,o+1,r+p/be);let C;if(S===bh){const F=L(p),H=U(p)-F;C=n(F,H,!0,o+1,r+p/be,M)}else C=S&&al(p,t,e,n,s,r,o+1);return!!C}}const rr=new le.constructor,No=new le.constructor,ci=new zl(()=>new ue),hs=new ue,fs=new ue,Ga=new ue,Wa=new ue;let Xa=!1;function Ty(i,t,e,n){if(Xa)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Xa=!0;const s=i._roots,r=t._roots;let o,a=0,c=0;const l=new Wt().copy(e).invert();for(let u=0,f=s.length;u<f;u++){rr.setBuffer(s[u]),c=0;const h=ci.getPrimitive();ge(0,rr.float32Array,h),h.applyMatrix4(l);for(let d=0,m=r.length;d<m&&(No.setBuffer(r[d]),o=yn(0,0,e,l,n,a,c,0,0,h),No.clearBuffer(),c+=r[d].byteLength/Fe,!o);d++);if(ci.releasePrimitive(h),rr.clearBuffer(),a+=s[u].byteLength/Fe,o)break}return Xa=!1,o}function yn(i,t,e,n,s,r=0,o=0,a=0,c=0,l=null,u=!1){let f,h;u?(f=No,h=rr):(f=rr,h=No);const d=f.float32Array,m=f.uint32Array,_=f.uint16Array,g=h.float32Array,p=h.uint32Array,x=h.uint16Array,y=i*2,v=t*2,M=ve(y,_),E=ve(v,x);let w=!1;if(E&&M)u?w=s(Ce(t,p),Be(t*2,x),Ce(i,m),Be(i*2,_),c,o+t/be,a,r+i/be):w=s(Ce(i,m),Be(i*2,_),Ce(t,p),Be(t*2,x),a,r+i/be,c,o+t/be);else if(E){const R=ci.getPrimitive();ge(t,g,R),R.applyMatrix4(e);const b=we(i),S=Ee(i,m);ge(b,d,hs),ge(S,d,fs);const C=R.intersectsBox(hs),L=R.intersectsBox(fs);w=C&&yn(t,b,n,e,s,o,r,c,a+1,R,!u)||L&&yn(t,S,n,e,s,o,r,c,a+1,R,!u),ci.releasePrimitive(R)}else{const R=we(t),b=Ee(t,p);ge(R,g,Ga),ge(b,g,Wa);const S=l.intersectsBox(Ga),C=l.intersectsBox(Wa);if(S&&C)w=yn(i,R,e,n,s,r,o,a,c+1,l,u)||yn(i,b,e,n,s,r,o,a,c+1,l,u);else if(S)if(M)w=yn(i,R,e,n,s,r,o,a,c+1,l,u);else{const L=ci.getPrimitive();L.copy(Ga).applyMatrix4(e);const U=we(i),F=Ee(i,m);ge(U,d,hs),ge(F,d,fs);const O=L.intersectsBox(hs),H=L.intersectsBox(fs);w=O&&yn(R,U,n,e,s,o,r,c,a+1,L,!u)||H&&yn(R,F,n,e,s,o,r,c,a+1,L,!u),ci.releasePrimitive(L)}else if(C)if(M)w=yn(i,b,e,n,s,r,o,a,c+1,l,u);else{const L=ci.getPrimitive();L.copy(Wa).applyMatrix4(e);const U=we(i),F=Ee(i,m);ge(U,d,hs),ge(F,d,fs);const O=L.intersectsBox(hs),H=L.intersectsBox(fs);w=O&&yn(b,U,n,e,s,o,r,c,a+1,L,!u)||H&&yn(b,F,n,e,s,o,r,c,a+1,L,!u),ci.releasePrimitive(L)}}return w}const qa=new class{constructor(){let i=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=i=r._roots[o],this.uint16Array=e=new Uint16Array(i),this.uint32Array=t=new Uint32Array(i)},this.reset=()=>{this.root=null,this.buffer=i=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=r=>{let o=r*2;for(;!ve(o,e);)r=we(r),o=r*2;return Ce(r,t)},this.getRangeEnd=r=>{let o=r*2;for(;!ve(o,e);)r=Ee(r,t),o=r*2;return Ce(r,t)+Be(o,e)};const s=(r,o,a)=>{const c=o*2,l=ve(c,e);if(!r(a,l,o)&&!l){const f=we(o),h=Ee(o,t);s(r,f,a+1),s(r,h,a+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{s(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((o,a,c)=>{if(a){const l=c*2,u=t[c+6],f=e[l+14];return r(o,a,new Float32Array(i,c*4,6),u,f)}else{const l=Ol(c,t);return r(o,a,new Float32Array(i,c*4,6),l)}})}}},Ah=new ue,ds=new Float32Array(6);class Ay{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...Qf,...t},"maxLeafSize"in t&&(console.warn('BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.'),t={...t,targetLeafSize:t.maxLeafSize}),by(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,s){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0;for(let f=t,h=t+e;f<h;f++){this.writePrimitiveBounds(f,ds,0);const[d,m,_,g,p,x]=ds;d<r&&(r=d),g>c&&(c=g),m<o&&(o=m),p>l&&(l=p),_<a&&(a=_),x>u&&(u=x)}return n[s+0]=r,n[s+1]=o,n[s+2]=a,n[s+3]=c,n[s+4]=l,n[s+5]=u,n}computePrimitiveBounds(t,e,n){const s=n.offset||0;for(let r=t,o=t+e;r<o;r++){this.writePrimitiveBounds(r,ds,0);const[a,c,l,u,f,h]=ds,d=(a+u)/2,m=(c+f)/2,_=(l+h)/2,g=(u-a)/2,p=(f-c)/2,x=(h-l)/2,y=(r-s)*6;n[y+0]=d,n[y+1]=g+(Math.abs(d)+g)*To,n[y+2]=m,n[y+3]=p+(Math.abs(m)+p)*To,n[y+4]=_,n[y+5]=x+(Math.abs(_)+x)*To}return n}shiftPrimitiveOffsets(t){const e=this._indirectBuffer;if(e)for(let n=0,s=e.length;n<s;n++)e[n]+=t;else{const n=this._roots;for(let s=0;s<n.length;s++){const r=n[s],o=new Uint32Array(r),a=new Uint16Array(r),c=r.byteLength/Fe;for(let l=0;l<c;l++){const u=be*l,f=2*u;ve(f,a)&&(o[u+6]+=t)}}}}traverse(t,e=0){qa.setBVH(this,e),qa.traverse(t),qa.reset()}refit(){const t=this._roots;for(let e=0,n=t.length;e<n;e++){const s=t[e],r=new Uint32Array(s),o=new Uint16Array(s),a=new Float32Array(s),c=s.byteLength/Fe;for(let l=c-1;l>=0;l--){const u=l*be,f=u*2;if(ve(f,o)){const d=Ce(u,r),m=Be(f,o);this.writePrimitiveRangeBounds(d,m,ds,0),a.set(ds,u)}else{const d=we(u),m=Ee(u,r);for(let _=0;_<3;_++){const g=a[d+_],p=a[d+_+3],x=a[m+_],y=a[m+_+3];a[u+_]=g<x?g:x,a[u+_+3]=p>y?p:y}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{ge(0,new Float32Array(n),Ah),t.union(Ah)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=t;if(s&&r){const f=s;s=(h,d,m,_,g)=>f(h,d,m,_,g)?!0:a(h,d,this,r,m,_,o)}else s||(r?s=(f,h,d,m)=>a(f,h,this,r,d,m,o):s=(f,h,d)=>d);let c=!1,l=0;const u=this._roots;for(let f=0,h=u.length;f<h;f++){const d=u[f];if(c=Ey(this,f,n,s,e,l),c)break;l+=d.byteLength/Fe}return c}bvhcast(t,e,n){let{intersectsRanges:s}=n;return Ty(this,t,e,s)}}function Ry(){return typeof SharedArrayBuffer<"u"}function kl(i){return i.index?i.index.count:i.attributes.position.count}function Wo(i){return kl(i)/3}function Cy(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function Py(i,t){if(!i.index){const e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=Cy(e,n);i.setIndex(new he(s,1));for(let r=0;r<e;r++)s[r]=r}}function Ly(i,t,e){const n=kl(i)/e,s=t||i.drawRange,r=s.start/e,o=(s.start+s.count)/e,a=Math.max(0,r),c=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(c)}}function Dy(i,t){return i.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function Rh(i,t,e){const n=Ly(i,t,e),s=Dy(i,e);if(!s.length)return[n];const r=[],o=n.offset,a=n.offset+n.count,c=kl(i)/e,l=[];for(const h of s){const{offset:d,count:m}=h,_=d,g=isFinite(m)?m:c-d,p=d+g;_<a&&p>o&&(l.push({pos:Math.max(o,_),isStart:!0}),l.push({pos:Math.min(a,p),isStart:!1}))}l.sort((h,d)=>h.pos!==d.pos?h.pos-d.pos:h.type==="end"?-1:1);let u=0,f=null;for(const h of l){const d=h.pos;u!==0&&d!==f&&r.push({offset:f,count:d-f}),u+=h.isStart?1:-1,f=d}return r}function Iy(i,t){const e=i[i.length-1],n=e.offset+e.count>2**16,s=i.reduce((l,u)=>l+u.count,0),r=n?4:2,o=t?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),a=n?new Uint32Array(o):new Uint16Array(o);let c=0;for(let l=0;l<i.length;l++){const{offset:u,count:f}=i[l];for(let h=0;h<f;h++)a[c+h]=u+h;c+=f}return a}class Uy extends Ay{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!Ry())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...Qf,...e},e[Bl]||this.init(e)}init(t){const{geometry:e,primitiveStride:n}=this;if(t.indirect){const s=Rh(e,t.range,n),r=Iy(s,t.useSharedArrayBuffer);this._indirectBuffer=r}else Py(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new ue))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Rh(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}}class Zn{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){const c=t[r][e];n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){const a=e[r],c=t.dot(a);n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}}Zn.prototype.setFromBox=(function(){const i=new P;return function(e,n){const s=n.min,r=n.max;let o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let u=0;u<=1;u++){i.x=s.x*c+r.x*(1-c),i.y=s.y*l+r.y*(1-l),i.z=s.z*u+r.z*(1-u);const f=e.dot(i);o=Math.min(f,o),a=Math.max(f,a)}this.min=o,this.max=a}})();const Ny=(function(){const i=new P,t=new P,e=new P;return function(s,r,o){const a=s.start,c=i,l=r.start,u=t;e.subVectors(a,l),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);const f=e.dot(u),h=u.dot(c),d=u.dot(u),m=e.dot(c),g=c.dot(c)*d-h*h;let p,x;g!==0?p=(f*h-m*d)/g:p=0,x=(f+p*h)/d,o.x=p,o.y=x}})(),Hl=(function(){const i=new Bt,t=new P,e=new P;return function(s,r,o,a){Ny(s,r,i);let c=i.x,l=i.y;if(c>=0&&c<=1&&l>=0&&l<=1){s.at(c,o),r.at(l,a);return}else if(c>=0&&c<=1){l<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;c<0?u=s.start:u=s.end;let f;l<0?f=r.start:f=r.end;const h=t,d=e;if(s.closestPointToPoint(f,!0,t),r.closestPointToPoint(u,!0,e),h.distanceToSquared(f)<=d.distanceToSquared(u)){o.copy(h),a.copy(f);return}else{o.copy(u),a.copy(d);return}}}})(),Fy=(function(){const i=new P,t=new P,e=new $n,n=new Nn;return function(r,o){const{radius:a,center:c}=r,{a:l,b:u,c:f}=o;if(n.start=l,n.end=u,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a||(n.start=l,n.end=f,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a)||(n.start=u,n.end=f,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a))return!0;const _=o.getPlane(e);if(Math.abs(_.distanceToPoint(c))<=a){const p=_.projectPoint(c,t);if(o.containsPoint(p))return!0}return!1}})(),By=["x","y","z"],jn=1e-15,Ch=jn*jn;function ln(i){return Math.abs(i)<jn}class mn extends De{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new P),this.satBounds=new Array(4).fill().map(()=>new Zn),this.points=[this.a,this.b,this.c],this.plane=new $n,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Nn,this.needsUpdate=!0}intersectsSphere(t){return Fy(t,this)}update(){const t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],c=o[0];this.getNormal(a),c.setFromPoints(a,s);const l=r[1],u=o[1];l.subVectors(t,e),u.setFromPoints(l,s);const f=r[2],h=o[2];f.subVectors(e,n),h.setFromPoints(f,s);const d=r[3],m=o[3];d.subVectors(n,t),m.setFromPoints(d,s);const _=l.length(),g=f.length(),p=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,_<jn?g<jn||p<jn?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):g<jn?p<jn?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):p<jn&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}}mn.prototype.closestPointToSegment=(function(){const i=new P,t=new P,e=new Nn;return function(s,r=null,o=null){const{start:a,end:c}=s,l=this.points;let u,f=1/0;for(let h=0;h<3;h++){const d=(h+1)%3;e.start.copy(l[h]),e.end.copy(l[d]),Hl(e,s,i,t),u=i.distanceToSquared(t),u<f&&(f=u,r&&r.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<f&&(f=u,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(c,i),u=c.distanceToSquared(i),u<f&&(f=u,r&&r.copy(i),o&&o.copy(c)),Math.sqrt(f)}})();mn.prototype.intersectsTriangle=(function(){const i=new mn,t=new Zn,e=new Zn,n=new P,s=new P,r=new P,o=new P,a=new Nn,c=new Nn,l=new P,u=new Bt,f=new Bt;function h(y,v,M,E){const w=n;!y.isDegenerateIntoPoint&&!y.isDegenerateIntoSegment?w.copy(y.plane.normal):w.copy(v.plane.normal);const R=y.satBounds,b=y.satAxes;for(let L=1;L<4;L++){const U=R[L],F=b[L];if(t.setFromPoints(F,v.points),U.isSeparated(t)||(o.copy(w).cross(F),t.setFromPoints(o,y.points),e.setFromPoints(o,v.points),t.isSeparated(e)))return!1}const S=v.satBounds,C=v.satAxes;for(let L=1;L<4;L++){const U=S[L],F=C[L];if(t.setFromPoints(F,y.points),U.isSeparated(t)||(o.crossVectors(w,F),t.setFromPoints(o,y.points),e.setFromPoints(o,v.points),t.isSeparated(e)))return!1}return M&&(E||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),M.start.set(0,0,0),M.end.set(0,0,0)),!0}function d(y,v,M,E,w,R,b,S,C,L,U){let F=b/(b-S);L.x=E+(w-E)*F,U.start.subVectors(v,y).multiplyScalar(F).add(y),F=b/(b-C),L.y=E+(R-E)*F,U.end.subVectors(M,y).multiplyScalar(F).add(y)}function m(y,v,M,E,w,R,b,S,C,L,U){if(w>0)d(y.c,y.a,y.b,E,v,M,C,b,S,L,U);else if(R>0)d(y.b,y.a,y.c,M,v,E,S,b,C,L,U);else if(S*C>0||b!=0)d(y.a,y.b,y.c,v,M,E,b,S,C,L,U);else if(S!=0)d(y.b,y.a,y.c,M,v,E,S,b,C,L,U);else if(C!=0)d(y.c,y.a,y.b,E,v,M,C,b,S,L,U);else return!0;return!1}function _(y,v,M,E){const w=v.degenerateSegment,R=y.plane.distanceToPoint(w.start),b=y.plane.distanceToPoint(w.end);return ln(R)?ln(b)?h(y,v,M,E):(M&&(M.start.copy(w.start),M.end.copy(w.start)),y.containsPoint(w.start)):ln(b)?(M&&(M.start.copy(w.end),M.end.copy(w.end)),y.containsPoint(w.end)):y.plane.intersectLine(w,n)!=null?(M&&(M.start.copy(n),M.end.copy(n)),y.containsPoint(n)):!1}function g(y,v,M){const E=v.a;return ln(y.plane.distanceToPoint(E))&&y.containsPoint(E)?(M&&(M.start.copy(E),M.end.copy(E)),!0):!1}function p(y,v,M){const E=y.degenerateSegment,w=v.a;return E.closestPointToPoint(w,!0,n),w.distanceToSquared(n)<Ch?(M&&(M.start.copy(w),M.end.copy(w)),!0):!1}function x(y,v,M,E){if(y.isDegenerateIntoSegment)if(v.isDegenerateIntoSegment){const w=y.degenerateSegment,R=v.degenerateSegment,b=s,S=r;w.delta(b),R.delta(S);const C=n.subVectors(R.start,w.start),L=b.x*S.y-b.y*S.x;if(ln(L))return!1;const U=(C.x*S.y-C.y*S.x)/L,F=-(b.x*C.y-b.y*C.x)/L;if(U<0||U>1||F<0||F>1)return!1;const O=w.start.z+b.z*U,H=R.start.z+S.z*F;return ln(O-H)?(M&&(M.start.copy(w.start).addScaledVector(b,U),M.end.copy(w.start).addScaledVector(b,U)),!0):!1}else return v.isDegenerateIntoPoint?p(y,v,M):_(v,y,M,E);else{if(y.isDegenerateIntoPoint)return v.isDegenerateIntoPoint?v.a.distanceToSquared(y.a)<Ch?(M&&(M.start.copy(y.a),M.end.copy(y.a)),!0):!1:v.isDegenerateIntoSegment?p(v,y,M):g(v,y,M);if(v.isDegenerateIntoPoint)return g(y,v,M);if(v.isDegenerateIntoSegment)return _(y,v,M,E)}}return function(v,M=null,E=!1){this.needsUpdate&&this.update(),v.isExtendedTriangle?v.needsUpdate&&v.update():(i.copy(v),i.update(),v=i);const w=x(this,v,M,E);if(w!==void 0)return w;const R=this.plane,b=v.plane;let S=b.distanceToPoint(this.a),C=b.distanceToPoint(this.b),L=b.distanceToPoint(this.c);ln(S)&&(S=0),ln(C)&&(C=0),ln(L)&&(L=0);const U=S*C,F=S*L;if(U>0&&F>0)return!1;let O=R.distanceToPoint(v.a),H=R.distanceToPoint(v.b),$=R.distanceToPoint(v.c);ln(O)&&(O=0),ln(H)&&(H=0),ln($)&&($=0);const W=O*H,rt=O*$;if(W>0&&rt>0)return!1;s.copy(R.normal),r.copy(b.normal);const ct=s.cross(r);let st=0,Dt=Math.abs(ct.x);const Vt=Math.abs(ct.y);Vt>Dt&&(Dt=Vt,st=1),Math.abs(ct.z)>Dt&&(st=2);const Nt=By[st],Y=this.a[Nt],K=this.b[Nt],dt=this.c[Nt],Et=v.a[Nt],St=v.b[Nt],Ht=v.c[Nt];if(m(this,Y,K,dt,U,F,S,C,L,u,a))return h(this,v,M,E);if(m(v,Et,St,Ht,W,rt,O,H,$,f,c))return h(this,v,M,E);if(u.y<u.x){const ie=u.y;u.y=u.x,u.x=ie,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(f.y<f.x){const ie=f.y;f.y=f.x,f.x=ie,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<f.x||f.y<u.x?!1:(M&&(f.x>u.x?M.start.copy(c.start):M.start.copy(a.start),f.y<u.y?M.end.copy(c.end):M.end.copy(a.end)),!0)}})();mn.prototype.distanceToPoint=(function(){const i=new P;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();mn.prototype.distanceToTriangle=(function(){const i=new P,t=new P,e=["a","b","c"],n=new Nn,s=new Nn;return function(o,a=null,c=null){const l=a||c?n:null;if(this.intersectsTriangle(o,l,!0))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let u=1/0;for(let f=0;f<3;f++){let h;const d=e[f],m=o[d];this.closestPointToPoint(m,i),h=m.distanceToSquared(i),h<u&&(u=h,a&&a.copy(i),c&&c.copy(m));const _=this[d];o.closestPointToPoint(_,i),h=_.distanceToSquared(i),h<u&&(u=h,a&&a.copy(_),c&&c.copy(i))}for(let f=0;f<3;f++){const h=e[f],d=e[(f+1)%3];n.set(this[h],this[d]);for(let m=0;m<3;m++){const _=e[m],g=e[(m+1)%3];s.set(o[_],o[g]),Hl(n,s,i,t);const p=i.distanceToSquared(t);p<u&&(u=p,a&&a.copy(i),c&&c.copy(t))}}return Math.sqrt(u)}})();class Ye{constructor(t,e,n){this.isOrientedBox=!0,this.min=new P,this.max=new P,this.matrix=new Wt,this.invMatrix=new Wt,this.points=new Array(8).fill().map(()=>new P),this.satAxes=new Array(3).fill().map(()=>new P),this.satBounds=new Array(3).fill().map(()=>new Zn),this.alignedSatBounds=new Array(3).fill().map(()=>new Zn),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}}Ye.prototype.update=(function(){return function(){const t=this.matrix,e=this.min,n=this.max,s=this.points;for(let l=0;l<=1;l++)for(let u=0;u<=1;u++)for(let f=0;f<=1;f++){const h=1*l|2*u|4*f,d=s[h];d.x=l?n.x:e.x,d.y=u?n.y:e.y,d.z=f?n.z:e.z,d.applyMatrix4(t)}const r=this.satBounds,o=this.satAxes,a=s[0];for(let l=0;l<3;l++){const u=o[l],f=r[l],h=1<<l,d=s[h];u.subVectors(a,d),f.setFromPoints(u,s)}const c=this.alignedSatBounds;c[0].setFromPointsField(s,"x"),c[1].setFromPointsField(s,"y"),c[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Ye.prototype.intersectsBox=(function(){const i=new Zn;return function(e){this.needsUpdate&&this.update();const n=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let c=0;c<3;c++){const l=o[c],u=r[c];if(i.setFromBox(l,e),u.isSeparated(i))return!1}return!0}})();Ye.prototype.intersectsTriangle=(function(){const i=new mn,t=new Array(3),e=new Zn,n=new Zn,s=new P;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);const a=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let h=0;h<3;h++){const d=a[h],m=c[h];if(e.setFromPoints(m,t),d.isSeparated(e))return!1}const l=o.satBounds,u=o.satAxes,f=this.points;for(let h=0;h<3;h++){const d=l[h],m=u[h];if(e.setFromPoints(m,f),d.isSeparated(e))return!1}for(let h=0;h<3;h++){const d=c[h];for(let m=0;m<4;m++){const _=u[m];if(s.crossVectors(d,_),e.setFromPoints(s,t),n.setFromPoints(s,f),e.isSeparated(n))return!1}}return!0}})();Ye.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();Ye.prototype.distanceToPoint=(function(){const i=new P;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Ye.prototype.distanceToBox=(function(){const i=["x","y","z"],t=new Array(12).fill().map(()=>new Nn),e=new Array(12).fill().map(()=>new Nn),n=new P,s=new P;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.closestPointToPoint(n,s),c&&c.copy(n),l&&l.copy(s)),0;const u=a*a,f=o.min,h=o.max,d=this.points;let m=1/0;for(let g=0;g<8;g++){const p=d[g];s.copy(p).clamp(f,h);const x=p.distanceToSquared(s);if(x<m&&(m=x,c&&c.copy(p),l&&l.copy(s),x<u))return Math.sqrt(x)}let _=0;for(let g=0;g<3;g++)for(let p=0;p<=1;p++)for(let x=0;x<=1;x++){const y=(g+1)%3,v=(g+2)%3,M=p<<y|x<<v,E=1<<g|p<<y|x<<v,w=d[M],R=d[E];t[_].set(w,R);const S=i[g],C=i[y],L=i[v],U=e[_],F=U.start,O=U.end;F[S]=f[S],F[C]=p?f[C]:h[C],F[L]=x?f[L]:h[C],O[S]=h[S],O[C]=p?f[C]:h[C],O[L]=x?f[L]:h[C],_++}for(let g=0;g<=1;g++)for(let p=0;p<=1;p++)for(let x=0;x<=1;x++){s.x=g?h.x:f.x,s.y=p?h.y:f.y,s.z=x?h.z:f.z,this.closestPointToPoint(s,n);const y=s.distanceToSquared(n);if(y<m&&(m=y,c&&c.copy(n),l&&l.copy(s),y<u))return Math.sqrt(y)}for(let g=0;g<12;g++){const p=t[g];for(let x=0;x<12;x++){const y=e[x];Hl(p,y,n,s);const v=n.distanceToSquared(s);if(v<m&&(m=v,c&&c.copy(n),l&&l.copy(s),v<u))return Math.sqrt(v)}}return Math.sqrt(m)}})();class Oy extends zl{constructor(){super(()=>new mn)}}const fn=new Oy,Ws=new P,Ya=new P;function zy(i,t,e={},n=0,s=1/0){const r=n*n,o=s*s;let a=1/0,c=null;if(i.shapecast({boundsTraverseOrder:u=>(Ws.copy(t).clamp(u.min,u.max),Ws.distanceToSquared(t)),intersectsBounds:(u,f,h)=>h<a&&h<o,intersectsTriangle:(u,f)=>{u.closestPointToPoint(t,Ws);const h=t.distanceToSquared(Ws);return h<a&&(Ya.copy(Ws),a=h,c=f),h<r}}),a===1/0)return null;const l=Math.sqrt(a);return e.point?e.point.copy(Ya):e.point=Ya.clone(),e.distance=l,e.faceIndex=c,e}const eo=parseInt(_r)>=169,ky=parseInt(_r)<=161,Ai=new P,Ri=new P,Ci=new P,no=new Bt,io=new Bt,so=new Bt,Ph=new P,Lh=new P,Dh=new P,Xs=new P;function Hy(i,t,e,n,s,r,o,a){let c;if(r===Oe?c=i.intersectTriangle(n,e,t,!0,s):c=i.intersectTriangle(t,e,n,r!==We,s),c===null)return null;const l=i.origin.distanceTo(s);return l<o||l>a?null:{distance:l,point:s.clone()}}function Ih(i,t,e,n,s,r,o,a,c,l,u){Ai.fromBufferAttribute(t,r),Ri.fromBufferAttribute(t,o),Ci.fromBufferAttribute(t,a);const f=Hy(i,Ai,Ri,Ci,Xs,c,l,u);if(f){if(n){no.fromBufferAttribute(n,r),io.fromBufferAttribute(n,o),so.fromBufferAttribute(n,a),f.uv=new Bt;const d=De.getInterpolation(Xs,Ai,Ri,Ci,no,io,so,f.uv);eo||(f.uv=d)}if(s){no.fromBufferAttribute(s,r),io.fromBufferAttribute(s,o),so.fromBufferAttribute(s,a),f.uv1=new Bt;const d=De.getInterpolation(Xs,Ai,Ri,Ci,no,io,so,f.uv1);eo||(f.uv1=d),ky&&(f.uv2=f.uv1)}if(e){Ph.fromBufferAttribute(e,r),Lh.fromBufferAttribute(e,o),Dh.fromBufferAttribute(e,a),f.normal=new P;const d=De.getInterpolation(Xs,Ai,Ri,Ci,Ph,Lh,Dh,f.normal);f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1),eo||(f.normal=d)}const h={a:r,b:o,c:a,normal:new P,materialIndex:0};if(De.getNormal(Ai,Ri,Ci,h.normal),f.face=h,f.faceIndex=r,eo){const d=new P;De.getBarycoord(Xs,Ai,Ri,Ci,d),f.barycoord=d}}return f}function Uh(i){return i&&i.isMaterial?i.side:i}function Xo(i,t,e,n,s,r,o){const a=n*3;let c=a+0,l=a+1,u=a+2;const{index:f,groups:h}=i;i.index&&(c=f.getX(c),l=f.getX(l),u=f.getX(u));const{position:d,normal:m,uv:_,uv1:g}=i.attributes;if(Array.isArray(t)){const p=n*3;for(let x=0,y=h.length;x<y;x++){const{start:v,count:M,materialIndex:E}=h[x];if(p>=v&&p<v+M){const w=Uh(t[E]),R=Ih(e,d,m,_,g,c,l,u,w,r,o);if(R)if(R.faceIndex=n,R.face.materialIndex=E,s)s.push(R);else return R}}}else{const p=Uh(t),x=Ih(e,d,m,_,g,c,l,u,p,r,o);if(x)if(x.faceIndex=n,x.face.materialIndex=0,s)s.push(x);else return x}return null}function ye(i,t,e,n){const s=i.a,r=i.b,o=i.c;let a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(c),r.y=n.getY(c),r.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}function Vy(i,t,e,n,s,r,o,a){const{geometry:c,_indirectBuffer:l}=i;for(let u=n,f=n+s;u<f;u++)Xo(c,t,e,u,r,o,a)}function Gy(i,t,e,n,s,r,o){const{geometry:a,_indirectBuffer:c}=i;let l=1/0,u=null;for(let f=n,h=n+s;f<h;f++){let d;d=Xo(a,t,e,f,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function Wy(i,t,e,n,s,r,o){const{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,f=t+i;u<f;u++){let h;if(h=u,ye(o,h*3,c,l),o.needsUpdate=!0,n(o,h,s,r))return!0}return!1}function Xy(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position;let r,o,a,c,l=0;const u=i._roots;for(let h=0,d=u.length;h<d;h++)r=u[h],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),f(0,l),l+=r.byteLength;function f(h,d,m=!1){const _=h*2;if(ve(_,a)){const g=Ce(h,o),p=Be(_,a);let x=1/0,y=1/0,v=1/0,M=-1/0,E=-1/0,w=-1/0;for(let R=3*g,b=3*(g+p);R<b;R++){let S=n[R];const C=s.getX(S),L=s.getY(S),U=s.getZ(S);C<x&&(x=C),C>M&&(M=C),L<y&&(y=L),L>E&&(E=L),U<v&&(v=U),U>w&&(w=U)}return c[h+0]!==x||c[h+1]!==y||c[h+2]!==v||c[h+3]!==M||c[h+4]!==E||c[h+5]!==w?(c[h+0]=x,c[h+1]=y,c[h+2]=v,c[h+3]=M,c[h+4]=E,c[h+5]=w,!0):!1}else{const g=we(h),p=Ee(h,o);let x=m,y=!1,v=!1;if(t){if(!x){const S=g/be+d/Fe,C=p/be+d/Fe;y=t.has(S),v=t.has(C),x=!y&&!v}}else y=!0,v=!0;const M=x||y,E=x||v;let w=!1;M&&(w=f(g,d,x));let R=!1;E&&(R=f(p,d,x));const b=w||R;if(b)for(let S=0;S<3;S++){const C=g+S,L=p+S,U=c[C],F=c[C+3],O=c[L],H=c[L+3];c[h+S]=U<O?U:O,c[h+S+3]=F>H?F:H}return b}}}function mi(i,t,e,n,s){let r,o,a,c,l,u;const f=1/e.direction.x,h=1/e.direction.y,d=1/e.direction.z,m=e.origin.x,_=e.origin.y,g=e.origin.z;let p=t[i],x=t[i+3],y=t[i+1],v=t[i+3+1],M=t[i+2],E=t[i+3+2];return f>=0?(r=(p-m)*f,o=(x-m)*f):(r=(x-m)*f,o=(p-m)*f),h>=0?(a=(y-_)*h,c=(v-_)*h):(a=(v-_)*h,c=(y-_)*h),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),d>=0?(l=(M-g)*d,u=(E-g)*d):(l=(E-g)*d,u=(M-g)*d),r>u||l>o)?!1:((l>r||r!==r)&&(r=l),(u<o||o!==o)&&(o=u),r<=s&&o>=n)}function qy(i,t,e,n,s,r,o,a){const{geometry:c,_indirectBuffer:l}=i;for(let u=n,f=n+s;u<f;u++){let h=l?l[u]:u;Xo(c,t,e,h,r,o,a)}}function Yy(i,t,e,n,s,r,o){const{geometry:a,_indirectBuffer:c}=i;let l=1/0,u=null;for(let f=n,h=n+s;f<h;f++){let d;d=Xo(a,t,e,c?c[f]:f,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function $y(i,t,e,n,s,r,o){const{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,f=t+i;u<f;u++){let h;if(h=e.resolveTriangleIndex(u),ye(o,h*3,c,l),o.needsUpdate=!0,n(o,h,s,r))return!0}return!1}function jy(i,t,e,n,s,r,o){le.setBuffer(i._roots[t]),cl(0,i,e,n,s,r,o),le.clearBuffer()}function cl(i,t,e,n,s,r,o){const{float32Array:a,uint16Array:c,uint32Array:l}=le,u=i*2;if(ve(u,c)){const h=Ce(i,l),d=Be(u,c);Vy(t,e,n,h,d,s,r,o)}else{const h=we(i);mi(h,a,n,r,o)&&cl(h,t,e,n,s,r,o);const d=Ee(i,l);mi(d,a,n,r,o)&&cl(d,t,e,n,s,r,o)}}const Ky=["x","y","z"];function Zy(i,t,e,n,s,r){le.setBuffer(i._roots[t]);const o=ll(0,i,e,n,s,r);return le.clearBuffer(),o}function ll(i,t,e,n,s,r){const{float32Array:o,uint16Array:a,uint32Array:c}=le;let l=i*2;if(ve(l,a)){const f=Ce(i,c),h=Be(l,a);return Gy(t,e,n,f,h,s,r)}else{const f=Ol(i,c),h=Ky[f],m=n.direction[h]>=0;let _,g;m?(_=we(i),g=Ee(i,c)):(_=Ee(i,c),g=we(i));const x=mi(_,o,n,s,r)?ll(_,t,e,n,s,r):null;if(x){const M=x.point[h];if(m?M<=o[g+f]:M>=o[g+f+3])return x}const v=mi(g,o,n,s,r)?ll(g,t,e,n,s,r):null;return x&&v?x.distance<=v.distance?x:v:x||v||null}}const ro=new ue,ps=new mn,ms=new mn,qs=new Wt,Nh=new Ye,oo=new Ye;function Jy(i,t,e,n){le.setBuffer(i._roots[t]);const s=ul(0,i,e,n);return le.clearBuffer(),s}function ul(i,t,e,n,s=null){const{float32Array:r,uint16Array:o,uint32Array:a}=le;let c=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Nh.set(e.boundingBox.min,e.boundingBox.max,n),s=Nh),ve(c,o)){const u=t.geometry,f=u.index,h=u.attributes.position,d=e.index,m=e.attributes.position,_=Ce(i,a),g=Be(c,o);if(qs.copy(n).invert(),e.boundsTree)return ge(i,r,oo),oo.matrix.copy(qs),oo.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:x=>oo.intersectsBox(x),intersectsTriangle:x=>{x.a.applyMatrix4(n),x.b.applyMatrix4(n),x.c.applyMatrix4(n),x.needsUpdate=!0;for(let y=_*3,v=(g+_)*3;y<v;y+=3)if(ye(ms,y,f,h),ms.needsUpdate=!0,x.intersectsTriangle(ms))return!0;return!1}});{const p=Wo(e);for(let x=_*3,y=(g+_)*3;x<y;x+=3){ye(ps,x,f,h),ps.a.applyMatrix4(qs),ps.b.applyMatrix4(qs),ps.c.applyMatrix4(qs),ps.needsUpdate=!0;for(let v=0,M=p*3;v<M;v+=3)if(ye(ms,v,d,m),ms.needsUpdate=!0,ps.intersectsTriangle(ms))return!0}}}else{const u=we(i),f=Ee(i,a);return ge(u,r,ro),!!(s.intersectsBox(ro)&&ul(u,t,e,n,s)||(ge(f,r,ro),s.intersectsBox(ro)&&ul(f,t,e,n,s)))}}const ao=new Wt,$a=new Ye,Ys=new Ye,Qy=new P,tM=new P,eM=new P,nM=new P;function iM(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),$a.set(t.boundingBox.min,t.boundingBox.max,e),$a.needsUpdate=!0;const a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,f=t.index,h=fn.getPrimitive(),d=fn.getPrimitive();let m=Qy,_=tM,g=null,p=null;s&&(g=eM,p=nM);let x=1/0,y=null,v=null;return ao.copy(e).invert(),Ys.matrix.copy(ao),i.shapecast({boundsTraverseOrder:M=>$a.distanceToBox(M),intersectsBounds:(M,E,w)=>w<x&&w<o?(E&&(Ys.min.copy(M.min),Ys.max.copy(M.max),Ys.needsUpdate=!0),!0):!1,intersectsRange:(M,E)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:R=>Ys.distanceToBox(R),intersectsBounds:(R,b,S)=>S<x&&S<o,intersectsRange:(R,b)=>{for(let S=R,C=R+b;S<C;S++){ye(d,3*S,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let L=M,U=M+E;L<U;L++){ye(h,3*L,l,c),h.needsUpdate=!0;const F=h.distanceToTriangle(d,m,g);if(F<x&&(_.copy(m),p&&p.copy(g),x=F,y=L,v=S),F<r)return!0}}}});{const w=Wo(t);for(let R=0,b=w;R<b;R++){ye(d,3*R,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let S=M,C=M+E;S<C;S++){ye(h,3*S,l,c),h.needsUpdate=!0;const L=h.distanceToTriangle(d,m,g);if(L<x&&(_.copy(m),p&&p.copy(g),x=L,y=S,v=R),L<r)return!0}}}}}),fn.releasePrimitive(h),fn.releasePrimitive(d),x===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=x,n.faceIndex=y,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(ao),_.applyMatrix4(ao),s.distance=_.sub(s.point).length(),s.faceIndex=v),n)}function sM(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position;let r,o,a,c,l=0;const u=i._roots;for(let h=0,d=u.length;h<d;h++)r=u[h],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),f(0,l),l+=r.byteLength;function f(h,d,m=!1){const _=h*2;if(ve(_,a)){const g=Ce(h,o),p=Be(_,a);let x=1/0,y=1/0,v=1/0,M=-1/0,E=-1/0,w=-1/0;for(let R=g,b=g+p;R<b;R++){const S=3*i.resolveTriangleIndex(R);for(let C=0;C<3;C++){let L=S+C;L=n?n[L]:L;const U=s.getX(L),F=s.getY(L),O=s.getZ(L);U<x&&(x=U),U>M&&(M=U),F<y&&(y=F),F>E&&(E=F),O<v&&(v=O),O>w&&(w=O)}}return c[h+0]!==x||c[h+1]!==y||c[h+2]!==v||c[h+3]!==M||c[h+4]!==E||c[h+5]!==w?(c[h+0]=x,c[h+1]=y,c[h+2]=v,c[h+3]=M,c[h+4]=E,c[h+5]=w,!0):!1}else{const g=we(h),p=Ee(h,o);let x=m,y=!1,v=!1;if(t){if(!x){const S=g/be+d/Fe,C=p/be+d/Fe;y=t.has(S),v=t.has(C),x=!y&&!v}}else y=!0,v=!0;const M=x||y,E=x||v;let w=!1;M&&(w=f(g,d,x));let R=!1;E&&(R=f(p,d,x));const b=w||R;if(b)for(let S=0;S<3;S++){const C=g+S,L=p+S,U=c[C],F=c[C+3],O=c[L],H=c[L+3];c[h+S]=U<O?U:O,c[h+S+3]=F>H?F:H}return b}}}function rM(i,t,e,n,s,r,o){le.setBuffer(i._roots[t]),hl(0,i,e,n,s,r,o),le.clearBuffer()}function hl(i,t,e,n,s,r,o){const{float32Array:a,uint16Array:c,uint32Array:l}=le,u=i*2;if(ve(u,c)){const h=Ce(i,l),d=Be(u,c);qy(t,e,n,h,d,s,r,o)}else{const h=we(i);mi(h,a,n,r,o)&&hl(h,t,e,n,s,r,o);const d=Ee(i,l);mi(d,a,n,r,o)&&hl(d,t,e,n,s,r,o)}}const oM=["x","y","z"];function aM(i,t,e,n,s,r){le.setBuffer(i._roots[t]);const o=fl(0,i,e,n,s,r);return le.clearBuffer(),o}function fl(i,t,e,n,s,r){const{float32Array:o,uint16Array:a,uint32Array:c}=le;let l=i*2;if(ve(l,a)){const f=Ce(i,c),h=Be(l,a);return Yy(t,e,n,f,h,s,r)}else{const f=Ol(i,c),h=oM[f],m=n.direction[h]>=0;let _,g;m?(_=we(i),g=Ee(i,c)):(_=Ee(i,c),g=we(i));const x=mi(_,o,n,s,r)?fl(_,t,e,n,s,r):null;if(x){const M=x.point[h];if(m?M<=o[g+f]:M>=o[g+f+3])return x}const v=mi(g,o,n,s,r)?fl(g,t,e,n,s,r):null;return x&&v?x.distance<=v.distance?x:v:x||v||null}}const co=new ue,gs=new mn,_s=new mn,$s=new Wt,Fh=new Ye,lo=new Ye;function cM(i,t,e,n){le.setBuffer(i._roots[t]);const s=dl(0,i,e,n);return le.clearBuffer(),s}function dl(i,t,e,n,s=null){const{float32Array:r,uint16Array:o,uint32Array:a}=le;let c=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Fh.set(e.boundingBox.min,e.boundingBox.max,n),s=Fh),ve(c,o)){const u=t.geometry,f=u.index,h=u.attributes.position,d=e.index,m=e.attributes.position,_=Ce(i,a),g=Be(c,o);if($s.copy(n).invert(),e.boundsTree)return ge(i,r,lo),lo.matrix.copy($s),lo.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:x=>lo.intersectsBox(x),intersectsTriangle:x=>{x.a.applyMatrix4(n),x.b.applyMatrix4(n),x.c.applyMatrix4(n),x.needsUpdate=!0;for(let y=_,v=g+_;y<v;y++)if(ye(_s,3*t.resolveTriangleIndex(y),f,h),_s.needsUpdate=!0,x.intersectsTriangle(_s))return!0;return!1}});{const p=Wo(e);for(let x=_,y=g+_;x<y;x++){const v=t.resolveTriangleIndex(x);ye(gs,3*v,f,h),gs.a.applyMatrix4($s),gs.b.applyMatrix4($s),gs.c.applyMatrix4($s),gs.needsUpdate=!0;for(let M=0,E=p*3;M<E;M+=3)if(ye(_s,M,d,m),_s.needsUpdate=!0,gs.intersectsTriangle(_s))return!0}}}else{const u=we(i),f=Ee(i,a);return ge(u,r,co),!!(s.intersectsBox(co)&&dl(u,t,e,n,s)||(ge(f,r,co),s.intersectsBox(co)&&dl(f,t,e,n,s)))}}const uo=new Wt,ja=new Ye,js=new Ye,lM=new P,uM=new P,hM=new P,fM=new P;function dM(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),ja.set(t.boundingBox.min,t.boundingBox.max,e),ja.needsUpdate=!0;const a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,f=t.index,h=fn.getPrimitive(),d=fn.getPrimitive();let m=lM,_=uM,g=null,p=null;s&&(g=hM,p=fM);let x=1/0,y=null,v=null;return uo.copy(e).invert(),js.matrix.copy(uo),i.shapecast({boundsTraverseOrder:M=>ja.distanceToBox(M),intersectsBounds:(M,E,w)=>w<x&&w<o?(E&&(js.min.copy(M.min),js.max.copy(M.max),js.needsUpdate=!0),!0):!1,intersectsRange:(M,E)=>{if(t.boundsTree){const w=t.boundsTree;return w.shapecast({boundsTraverseOrder:R=>js.distanceToBox(R),intersectsBounds:(R,b,S)=>S<x&&S<o,intersectsRange:(R,b)=>{for(let S=R,C=R+b;S<C;S++){const L=w.resolveTriangleIndex(S);ye(d,3*L,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let U=M,F=M+E;U<F;U++){const O=i.resolveTriangleIndex(U);ye(h,3*O,l,c),h.needsUpdate=!0;const H=h.distanceToTriangle(d,m,g);if(H<x&&(_.copy(m),p&&p.copy(g),x=H,y=U,v=S),H<r)return!0}}}})}else{const w=Wo(t);for(let R=0,b=w;R<b;R++){ye(d,3*R,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let S=M,C=M+E;S<C;S++){const L=i.resolveTriangleIndex(S);ye(h,3*L,l,c),h.needsUpdate=!0;const U=h.distanceToTriangle(d,m,g);if(U<x&&(_.copy(m),p&&p.copy(g),x=U,y=S,v=R),U<r)return!0}}}}}),fn.releasePrimitive(h),fn.releasePrimitive(d),x===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=x,n.faceIndex=y,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(uo),_.applyMatrix4(uo),s.distance=_.sub(s.point).length(),s.faceIndex=v),n)}function Bh(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}const ho=new Ye,fo=new Us,Oh=new P,zh=new Wt,kh=new P,Ka=["getX","getY","getZ"];class Fo extends Uy{static serialize(t,e={}){e={cloneBuffers:!0,...e};const n=t.geometry,s=t._roots,r=t._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=s.map(c=>c.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=s,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};const{index:s,roots:r,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),c(r));const a=new Fo(e,{...n,[Bl]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){const l=e.getIndex();if(l===null){const u=new he(t.index,1,!1);e.setIndex(u)}else l.array!==s&&(l.array.set(s),l.needsUpdate=!0)}return a;function c(l){for(let u=0;u<l.length;u++){const f=l[u],h=new Uint32Array(f),d=new Uint16Array(f);for(let m=0,_=f.byteLength/Fe;m<_;m++){const g=be*m,p=2*g;ve(p,d)||(h[g+6]=h[g+6]/be-m)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(t,e={}){e.maxLeafTris&&(console.warn('MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.'),e={...e,targetLeafSize:e.maxLeafTris}),super(t,e)}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){const s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,l=(r?r[t]:t)*3;let u=l+0,f=l+1,h=l+2;a&&(u=a[u],f=a[f],h=a[h]);for(let d=0;d<3;d++){const m=o[Ka[d]](u),_=o[Ka[d]](f),g=o[Ka[d]](h);let p=m;_<p&&(p=_),g<p&&(p=g);let x=m;_>x&&(x=_),g>x&&(x=g),e[n+d]=p,e[n+d+3]=x}return e}computePrimitiveBounds(t,e,n){const s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,c=o.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");const l=o.array,u=o.offset||0;let f=3;o.isInterleavedBufferAttribute&&(f=o.data.stride);const h=["getX","getY","getZ"],d=n.offset;for(let m=t,_=t+e;m<_;m++){const p=(r?r[m]:m)*3,x=(m-d)*6;let y=p+0,v=p+1,M=p+2;a&&(y=a[y],v=a[v],M=a[M]),c||(y=y*f+u,v=v*f+u,M=M*f+u);for(let E=0;E<3;E++){let w,R,b;c?(w=o[h[E]](y),R=o[h[E]](v),b=o[h[E]](M)):(w=l[y+E],R=l[v+E],b=l[M+E]);let S=w;R<S&&(S=R),b<S&&(S=b);let C=w;R>C&&(C=R),b>C&&(C=b);const L=(C-S)/2,U=E*2;n[x+U+0]=S+L,n[x+U+1]=L+(Math.abs(S)+L)*To}}return n}raycastObject3D(t,e,n=[]){const{material:s}=t;if(s===void 0)return;zh.copy(t.matrixWorld).invert(),fo.copy(e.ray).applyMatrix4(zh),kh.setFromMatrixScale(t.matrixWorld),Oh.copy(fo.direction).multiply(kh);const r=Oh.length(),o=e.near/r,a=e.far/r;if(e.firstHitOnly===!0){let c=this.raycastFirst(fo,s,o,a);c=Bh(c,t,e),c&&n.push(c)}else{const c=this.raycast(fo,s,o,a);for(let l=0,u=c.length;l<u;l++){const f=Bh(c[l],t,e);f&&n.push(f)}}return n}refit(t=null){return(this.indirect?sM:Xy)(this,t)}raycast(t,e=wn,n=0,s=1/0){const r=this._roots,o=[],a=this.indirect?rM:jy;for(let c=0,l=r.length;c<l;c++)a(this,c,e,t,o,n,s);return o}raycastFirst(t,e=wn,n=0,s=1/0){const r=this._roots;let o=null;const a=this.indirect?aM:Zy;for(let c=0,l=r.length;c<l;c++){const u=a(this,c,e,t,n,s);u!=null&&(o==null||u.distance<o.distance)&&(o=u)}return o}intersectsGeometry(t,e){let n=!1;const s=this._roots,r=this.indirect?cM:Jy;for(let o=0,a=s.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){const e=fn.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?$y:Wy});return fn.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n;const o=fn.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?m=>{const _=this.resolveTriangleIndex(m);ye(o,_*3,a,c)}:m=>{ye(o,m*3,a,c)},u=fn.getPrimitive(),f=t.geometry.index,h=t.geometry.attributes.position,d=t.indirect?m=>{const _=t.resolveTriangleIndex(m);ye(u,_*3,f,h)}:m=>{ye(u,m*3,f,h)};if(r){if(!(t instanceof Fo))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');const m=(_,g,p,x,y,v,M,E)=>{for(let w=p,R=p+x;w<R;w++){d(w),u.a.applyMatrix4(e),u.b.applyMatrix4(e),u.c.applyMatrix4(e),u.needsUpdate=!0;for(let b=_,S=_+g;b<S;b++)if(l(b),o.needsUpdate=!0,r(o,u,b,w,y,v,M,E))return!0}return!1};if(s){const _=s;s=function(g,p,x,y,v,M,E,w){return _(g,p,x,y,v,M,E,w)?!0:m(g,p,x,y,v,M,E,w)}}else s=m}return super.bvhcast(t,e,{intersectsRanges:s})}intersectsBox(t,e){return ho.set(t.min,t.max,e),ho.needsUpdate=!0,this.shapecast({intersectsBounds:n=>ho.intersectsBox(n),intersectsTriangle:n=>ho.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,o=1/0){return(this.indirect?dM:iM)(this,t,e,n,s,r,o)}closestPointToPoint(t,e={},n=0,s=1/0){return zy(this,t,e,n,s)}}const Mn=new P,Ks={normal:Mn,depth:0};function po(i,t,e){return i<t?t:i>e?e:i}function pM(i,t,e,n=Number.POSITIVE_INFINITY){const s=i.start.x,r=i.start.z,o=Math.min(i.start.y,i.end.y),a=Math.max(i.start.y,i.end.y),c=po(s,e.min.x,e.max.x),l=po(r,e.min.z,e.max.z);let u,f;a<e.min.y?(u=a,f=e.min.y):o>e.max.y?(u=o,f=e.max.y):(u=po((o+a)*.5,e.min.y,e.max.y),f=u);const h=s-c,d=u-f,m=r-l,_=h*h+d*d+m*m;if(_>=t*t)return null;if(_>1e-10){const p=Math.sqrt(_);Mn.set(h/p,d/p,m/p),Ks.depth=t-p}else{const p=po((o+a)*.5,e.min.y,e.max.y),x=s-e.min.x+t,y=e.max.x-s+t,v=p-e.min.y+t,M=e.max.y-p+t,E=r-e.min.z+t,w=e.max.z-r+t;let R=x;Mn.set(-1,0,0),y<R&&(R=y,Mn.set(1,0,0)),v<R&&(R=v,Mn.set(0,-1,0)),M<R&&(R=M,Mn.set(0,1,0)),E<R&&(R=E,Mn.set(0,0,-1)),w<R&&(R=w,Mn.set(0,0,1)),Ks.depth=R}const g=Math.min(Ks.depth,n);return i.start.addScaledVector(Mn,g),i.end.addScaledVector(Mn,g),Ks.normal=Mn,Ks}const Za=.6,mM=.45,Pi=4,gM=24,Hh=.35,Vh=(i,t)=>(i+4096)*8192+(t+4096);function _M(){return{hit:!1,grounded:!1,onWall:!1,groundNormal:new P,wallNormal:new P,groundBody:null,brushIndex:-1,ceiling:!1,ceilingBody:null}}const Gh=new ue,un=new ue,vM=new ue,Wh=new P,Xh=new P,Li=new P,xM=new P,yM=new P,Zs=new P,MM=1.25,Js=new mn,Ja=new Us,Bo=new P,Ro=new P,qh={distance:0,point:Bo,normal:Ro},Qa=new Us,tc=new P,Qs=new P,je={distance:0,point:new P,normal:new P,body:null,faceIndex:-1};function SM(i,t,e){let n=0,s=e,r=-1,o=1;for(let a=0;a<3;a++){const c=i.origin.getComponent(a),l=i.direction.getComponent(a),u=t.min.getComponent(a),f=t.max.getComponent(a);if(Math.abs(l)<1e-9){if(c<u||c>f)return null;continue}const h=1/l;let d=(u-c)*h,m=(f-c)*h,_=-1;if(d>m){const g=d;d=m,m=g,_=1}if(d>n&&(n=d,r=a,o=_),m<s&&(s=m),n>s)return null}return n<0||n>e?null:(qh.distance=n,Bo.copy(i.origin).addScaledVector(i.direction,n),Ro.set(0,0,0),r<0?Ro.copy(i.direction).negate():Ro.setComponent(r,o),qh)}const ec=1<<21;class bM{chunkMap=new Map;chunkById=new Map;chunkList=[];rayList=[];nextChunkId=1;dynamics=[];get hasStatic(){return this.chunkList.length>0}get chunkCount(){return this.chunkList.length}get triangleCount(){let t=0;for(const e of this.chunkList)t+=e.owners.length;return t}setChunk(t,e,n,s=!1){this.removeChunk(t),e.computeBoundingBox();const r=new Fo(e),o={id:this.nextChunkId++,bounds:e.boundingBox.clone(),bvh:r,movementOnly:s,owners:n,geometryIndex:e.index.array};this.chunkMap.set(t,o),this.chunkById.set(o.id,o),this.listChunks(),this.sig=null,this.staticVersion++}sig=null;staticVersion=0;near={box:new ue,version:-1,tris:new Float32Array(9*256),brush:new Int32Array(256),n:0};get signature(){return this.sig??=[...this.chunkMap.entries()].map(([t,e])=>`${t}:${e.geometryIndex.length}:${e.bounds.min.toArray().map(n=>n.toFixed(2))}:${e.bounds.max.toArray().map(n=>n.toFixed(2))}`).sort().join("|"),this.sig}staticBounds(t){t.makeEmpty();for(const e of this.chunkList)t.union(e.bounds);return t}removeChunk(t){const e=this.chunkMap.get(t);e&&(this.chunkMap.delete(t),this.chunkById.delete(e.id),this.listChunks(),this.sig=null,this.staticVersion++)}listChunks(){this.chunkList=[...this.chunkMap.values()],this.rayList=this.chunkList.filter(t=>!t.movementOnly)}chunkBrush(t,e){const n=t.geometryIndex[e*3]??0;return t.owners[n/3|0]??-1}brushForTriangle(t){const e=Math.floor(t/ec),n=this.chunkById.get(e);return n?this.chunkBrush(n,t-e*ec):-1}dynamicsVersion=0;addDynamic(t){this.dynamicsVersion++,this.dynamics.push(t),this.filed&&!t.still?this.unfiled.push(t):this.filed=!1}removeDynamic(t){const e=this.dynamics.indexOf(t);if(e<0)return;this.dynamicsVersion++,this.dynamics.splice(e,1);const n=this.filed&&!t.still?this.unfiled.indexOf(t):-1;n>=0?this.unfiled.splice(n,1):this.filed=!1}moved(t){this.filed=!1}stillCells=new Map;unfiled=[];rayBodies=[];capBodies=[];stillReach=0;filed=!1;file(){this.stillCells.clear(),this.unfiled.length=0,this.stillReach=0;for(const t of this.dynamics){if(!t.still){this.unfiled.push(t);continue}const e=t.aabb,n=Math.max(e.max.x-e.min.x,e.max.z-e.min.z)/2;if(e.isEmpty()||!(n<=Pi)){this.unfiled.push(t);continue}this.stillReach=Math.max(this.stillReach,n);const s=Vh(Math.floor((e.min.x+e.max.x)/2/Pi),Math.floor((e.min.z+e.max.z)/2/Pi));let r=this.stillCells.get(s);r||this.stillCells.set(s,r=[]),r.push(t)}this.filed=!0}bodiesIn(t,e,n,s,r){this.filed||this.file(),r.length=0;const o=this.stillReach,a=Math.floor((t-o)/Pi),c=Math.floor((e+o)/Pi),l=Math.floor((n-o)/Pi),u=Math.floor((s+o)/Pi);if(!((c-a+1)*(u-l+1)<=gM)){for(let h=0;h<this.dynamics.length;h++)r.push(this.dynamics[h]);return r}const f=this.unfiled;for(let h=0;h<f.length;h++)r.push(f[h]);for(let h=a;h<=c;h++)for(let d=l;d<=u;d++){const m=this.stillCells.get(Vh(h,d));if(m)for(let _=0;_<m.length;_++)r.push(m[_])}return r}clear(){this.chunkMap.clear(),this.chunkById.clear(),this.chunkList=[],this.rayList=[],this.dynamics.length=0,this.unfiled.length=0,this.filed=!1,this.sig=null,this.staticVersion++}curOut=_M();curSegment=new Nn;curRadius=0;bestGroundY=Za;touch(t,e){{const n=this.curSegment,s=this.curRadius,r=t.a,o=t.b,a=t.c,c=n.start,l=n.end;if(Math.max(r.x,o.x,a.x)<Math.min(c.x,l.x)-s||Math.min(r.x,o.x,a.x)>Math.max(c.x,l.x)+s||Math.max(r.y,o.y,a.y)<Math.min(c.y,l.y)-s||Math.min(r.y,o.y,a.y)>Math.max(c.y,l.y)+s||Math.max(r.z,o.z,a.z)<Math.min(c.z,l.z)-s||Math.min(r.z,o.z,a.z)>Math.max(c.z,l.z)+s)return;Zs.crossVectors(xM.subVectors(o,r),yM.subVectors(a,r));const u=Zs.length();if(u>1e-12){const m=Zs.dot(r),_=(Zs.dot(c)-m)/u,g=(Zs.dot(l)-m)/u;if(_>=s&&g>=s||_<=-s&&g<=-s)return}const f=t.closestPointToSegment(n,Wh,Xh);if(f>=s)return;const h=s-f;Li.subVectors(Xh,Wh);const d=Li.length();d<1e-6?t.getNormal(Li):Li.divideScalar(d),n.start.addScaledVector(Li,h),n.end.addScaledVector(Li,h),this.classify(Li,null,e)}}gatherChunk=null;gatherCast={intersectsBounds:t=>t.intersectsBox(this.near.box),intersectsTriangle:(t,e)=>(this.keepNear(t,e),!1)};gatherNear(t){const e=this.near;e.box.copy(t),e.version=this.staticVersion,e.n=0;for(let n=0;n<this.chunkList.length;n++){const s=this.chunkList[n];s.bounds.intersectsBox(t)&&(this.gatherChunk=s,s.bvh.shapecast(this.gatherCast))}}keepNear(t,e){const n=this.near;if(n.n===n.brush.length){const o=new Float32Array(n.tris.length*2);o.set(n.tris),n.tris=o;const a=new Int32Array(n.brush.length*2);a.set(n.brush),n.brush=a}const s=n.n*9,r=n.tris;r[s]=t.a.x,r[s+1]=t.a.y,r[s+2]=t.a.z,r[s+3]=t.b.x,r[s+4]=t.b.y,r[s+5]=t.b.z,r[s+6]=t.c.x,r[s+7]=t.c.y,r[s+8]=t.c.z,n.brush[n.n]=this.chunkBrush(this.gatherChunk,e),n.n++}classify(t,e,n){const s=this.curOut;s.hit=!0,t.y>this.bestGroundY?(this.bestGroundY=t.y,s.grounded=!0,s.groundNormal.copy(t),s.groundBody=e,s.brushIndex=n):Math.abs(t.y)<mM?(s.onWall=!0,s.wallNormal.add(t)):t.y<-Za&&(s.ceiling=!0,e&&(s.ceilingBody=e))}resolve(t,e,n){n.hit=!1,n.grounded=!1,n.onWall=!1,n.groundNormal.set(0,0,0),n.wallNormal.set(0,0,0),n.groundBody=null,n.brushIndex=-1,n.ceiling=!1,n.ceilingBody=null,this.curOut=n,this.curSegment=t,this.curRadius=e,this.bestGroundY=Za,un.makeEmpty(),un.expandByPoint(t.start),un.expandByPoint(t.end),un.min.addScalar(-e),un.max.addScalar(e);const s=Hh,r=this.bodiesIn(un.min.x-s,un.max.x+s,un.min.z-s,un.max.z+s,this.capBodies);for(let c=0;c<r.length;c++){const l=r[c];if(!l.solid)continue;const u=l.delta.length()+Hh;if(!l.aabb.intersectsBox(vM.copy(un).expandByScalar(u)))continue;const f=pM(t,e,l.aabb,u);f&&this.classify(f.normal,l,-1)}const o=this.near;(o.version!==this.staticVersion||!o.box.containsBox(un))&&(Gh.copy(un).expandByScalar(MM),this.gatherNear(Gh));const a=o.tris;for(let c=0;c<o.n;c++){const l=c*9;Js.a.set(a[l],a[l+1],a[l+2]),Js.b.set(a[l+3],a[l+4],a[l+5]),Js.c.set(a[l+6],a[l+7],a[l+8]),Js.needsUpdate=!0,this.touch(Js,o.brush[c])}n.onWall&&(n.wallNormal.lengthSq()>1e-8?n.wallNormal.normalize():n.onWall=!1)}raycast(t,e,n,s=wn){if(this.rayList.length===0)return null;Qa.set(t,e);let r=null,o=n;const a=t.x,c=t.y,l=t.z,u=Number.isFinite(n),f=a+e.x*n,h=c+e.y*n,d=l+e.z*n,m=Math.min(a,f),_=Math.max(a,f),g=Math.min(c,h),p=Math.max(c,h),x=Math.min(l,d),y=Math.max(l,d),v=this.rayList;for(let M=0;M<v.length;M++){const E=v[M],w=E.bounds;if(u&&(w.min.x>_||w.max.x<m||w.min.y>p||w.max.y<g||w.min.z>y||w.max.z<x)||!E.bounds.containsPoint(t)&&(!Qa.intersectBox(E.bounds,Bo)||Bo.distanceTo(t)>o))continue;const R=E.bvh.raycastFirst(Qa,s,0,o);R&&R.faceIndex!==void 0&&R.faceIndex!==null&&(o=R.distance,R.faceIndex=E.id*ec+R.faceIndex,r=R)}return r}wallsBetween(t,e,n,s,r,o){tc.copy(t),Qs.set(e,n,s).sub(t);let a=Qs.length()-r;if(a<=0)return 0;Qs.normalize();let c=0;for(;c<o&&a>0;){const l=this.raycast(tc,Qs,a);if(!l)break;c++;const u=l.distance+.05;tc.addScaledVector(Qs,u),a-=u}return c}raycastAny(t,e,n,s=!1,r=null,o=null,a=!0,c=null){let l=!1;const u=a?this.raycast(t,e,n):null;u&&(je.distance=u.distance,je.point.copy(u.point),je.normal.copy(u.face?.normal??e),je.body=null,je.faceIndex=u.faceIndex??-1,l=!0),Ja.set(t,e);const f=l?Math.min(n,je.distance):n,h=t.x,d=t.y,m=t.z,_=h+e.x*f,g=d+e.y*f,p=m+e.z*f,x=Math.min(h,_),y=Math.max(h,_),v=Math.min(d,g),M=Math.max(d,g),E=Math.min(m,p),w=Math.max(m,p),R=o??this.bodiesIn(x,y,E,w,this.rayBodies);for(let b=0;b<R.length;b++){const S=R[b];if(S===r||!S.solid&&!(s&&S.hittable)||c!==null&&c(S)||S.nearRay&&!S.nearRay(t,e,f))continue;const C=S.aabb;if(C.min.x>y||C.max.x<x||C.min.y>M||C.max.y<v||C.min.z>w||C.max.z<E)continue;const L=l?Math.min(n,je.distance):n;let U=SM(Ja,S.aabb,L);U&&S.rayHit&&(U=S.rayHit(Ja,L)),U&&(l&&U.distance>=je.distance||(je.distance=U.distance,je.point.copy(U.point),je.normal.copy(U.normal),je.body=S,je.faceIndex=-1,l=!0))}return l?je:null}}const ae=1,Yh=.5,$h=.6,wM=1.8,mo=8,EM=64,TM=2.5,AM=90,oi=65535,RM=4,vs=0,xs=1,ys=2,go=3,Wn=new P,_o=new P,CM=new P(0,-1,0);class PM{constructor(t){this.collision=t}minX=0;minZ=0;nx=0;nz=0;cells=0;layers=0;floor=new Float32Array(0);side=new Uint8Array(0);link=new Int8Array(0);wall=new Float32Array(0);ready=!1;ground=0;builtFor="";building=null;buildingFor="";dist=new Uint16Array(0);next=new Uint16Array(0);blocked=new Uint8Array(0);queue=new Int32Array(0);qHead=0;qTail=0;filling=!1;target=-1;fillTarget=-1;sinceFill=1/0;fieldReady=!1;forget(){this.fieldReady=!1,this.filling=!1,this.target=-1,this.sinceFill=1/0}build(){for(const t of this.buildSteps());}async buildAsync(t=async()=>{},e=14){let n=performance.now();for(const s of this.buildSteps())performance.now()-n>e&&(await t(),n=performance.now())}get current(){return this.ready&&this.builtFor===this.collision.signature}*buildSteps(){const t=this.collision.signature,e=this.collision.staticBounds(new ue);if(this.ready=!1,e.isEmpty()){this.builtFor=t;return}const n=Math.max(1,Math.ceil((e.max.x-e.min.x)/ae)),s=Math.max(1,Math.ceil((e.max.z-e.min.z)/ae)),r=n*s,o=new Float32Array(r*mo).fill(NaN),a=new Uint8Array(r);let c=0;const l=e.max.y+1,u=e.min.y-1;for(let p=0;p<s;p++){for(let x=0;x<n;x++){const y=p*n+x;Wn.set(e.min.x+(x+.5)*ae,l,e.min.z+(p+.5)*ae);let v=1/0,M=!0;for(let E=0;E<EM&&Wn.y>u;E++){const w=this.collision.raycast(Wn,CM,Wn.y-u,We);if(!w)break;const R=w.face?.normal.y??0,b=w.point.y;R>.5?(M&&v-b>=wM&&a[y]<mo&&(o[y*mo+a[y]++]=b),M=!1):M=!0,v=b,Wn.y=b-.002}a[y]>c&&(c=a[y])}yield}c=Math.max(1,c);const f=r*c,h=new Float32Array(f).fill(NaN);for(let p=0;p<r;p++)for(let x=0;x<a[p];x++)h[x*r+p]=o[p*mo+x];const d=new Uint8Array(f),m=new Int8Array(f*4).fill(-1),_=(p,x,y,v,M,E,w,R)=>{for(let b=0;b<a[p];b++){const S=h[b*r+p];let C=-1,L=$h;for(let F=0;F<a[x];F++){const O=Math.abs(h[F*r+x]-S);O<=L&&(L=O,C=F)}if(C<0)continue;const U=Math.max(S,h[C*r+x])+Yh;Wn.set(e.min.x+(y+.5)*ae,U,e.min.z+(v+.5)*ae),_o.set(M,0,E),!this.collision.raycast(Wn,_o,ae,We)&&(m[(b*r+p)*4+w]=C,m[(C*r+x)*4+R]=b)}};for(let p=0;p<s;p++){for(let x=0;x<n;x++){const y=p*n+x;a[y]&&(x+1<n&&_(y,y+1,x,p,1,0,vs,xs),p+1<s&&_(y,y+n,x,p,0,1,ys,go))}yield}for(let p=0;p<f;p++){const x=h[p];if(Number.isNaN(x))continue;const y=p%r;let v=!0;for(let M=0;M<4&&v;M++){const E=m[p*4+M],w=E<0?-1:this.stepCell(y,M,n,r);(w<0||Math.abs(h[E*r+w]-x)>.01)&&(v=!1)}v&&(d[p]|=4)}const g=new Float32Array(f*4).fill(NaN);for(let p=0;p<s;p++){for(let x=0;x<n;x++){const y=p*n+x;for(let v=0;v<a[y];v++){const M=v*r+y;for(let E=0;E<4;E++){if(m[M*4+E]>=0)continue;Wn.set(e.min.x+(x+.5)*ae,h[M]+Yh,e.min.z+(p+.5)*ae),_o.set(E===vs?1:E===xs?-1:0,0,E===ys?1:E===go?-1:0);const w=this.collision.raycast(Wn,_o,ae*.5,We);w&&(g[M*4+E]=w.distance)}}}yield}this.minX=e.min.x,this.minZ=e.min.z,this.nx=n,this.nz=s,this.cells=r,this.layers=c,this.floor=h,this.side=d,this.link=m,this.wall=g,this.dist=new Uint16Array(f).fill(oi),this.next=new Uint16Array(f).fill(oi),this.blocked=new Uint8Array(f),this.queue=new Int32Array(f),this.filling=!1,this.fieldReady=!1,this.target=-1,this.sinceFill=1/0,this.builtFor=t,this.ready=!0}stepCell(t,e,n=this.nx,s=this.cells){const r=t%n;return e===vs?r+1<n?t+1:-1:e===xs?r>0?t-1:-1:e===ys?t+n<s?t+n:-1:t-n>=0?t-n:-1}cellAt(t,e){const n=Math.floor((t-this.minX)/ae),s=Math.floor((e-this.minZ)/ae);return n<0||s<0||n>=this.nx||s>=this.nz?-1:s*this.nx+n}nodeAt(t,e,n,s=TM){const r=this.cellAt(t,n);if(r<0)return-1;for(let o=0;o<this.layers;o++){const a=o*this.cells+r,c=this.floor[a];if(Number.isNaN(c))return-1;if(c<=e+$h)return e-c<=s?a:-1}return-1}open(t,e){const n=this.link[t*4+e];if(n<0)return-1;const s=this.stepCell(t%this.cells,e);if(s<0)return-1;const r=n*this.cells+s;return this.blocked[r]?-1:r}corner(t,e,n){const s=this.open(t,e),r=this.open(t,n);if(s<0||r<0)return-1;const o=this.open(s,n),a=this.open(r,e);return o>=0&&o===a?o:-1}stepFrom(t,e,n){const s=e>0?vs:xs,r=n>0?ys:go;return e&&n?this.corner(t,s,r):e?this.open(t,s):n?this.open(t,r):t}tick(t,e,n,s){const r=performance.now()+n;if(!this.current){const a=this.collision.signature;for((!this.building||this.buildingFor!==a)&&(this.building=this.buildSteps(),this.buildingFor=a);performance.now()<r;)if(this.building.next().done){this.building=null;break}if(!this.current)return}this.sinceFill+=e;const o=this.nodeAt(t.x,t.y,t.z,1/0);if(!this.filling){if(o<0||o===this.target&&this.sinceFill<1/RM)return;this.beginFill(o,s)}this.fill(r)}beginFill(t,e){this.blocked.fill(0);const n=this.cells;for(const s of e){if(!s.solid)continue;const r=s.aabb,o=Math.max(0,Math.floor((r.min.x-this.minX)/ae)),a=Math.min(this.nx-1,Math.floor((r.max.x-this.minX)/ae)),c=Math.max(0,Math.floor((r.min.z-this.minZ)/ae)),l=Math.min(this.nz-1,Math.floor((r.max.z-this.minZ)/ae));if(!((a-o+1)*(l-c+1)>400))for(let u=c;u<=l;u++)for(let f=o;f<=a;f++)for(let h=0;h<this.layers;h++){const d=h*n+u*this.nx+f,m=this.floor[d];if(Number.isNaN(m))break;r.min.y<m+1.6&&r.max.y>m+.25&&(this.blocked[d]=1)}}this.next.fill(oi),this.fillTarget=t,this.next[t]=0,this.queue[0]=t,this.qHead=0,this.qTail=1,this.filling=!0}fill(t){const e=this.nx,n=this.cells,s=this.next,r=this.queue,o=this.blocked,a=this.link;let c=this.qHead,l=this.qTail,u=0;for(;c<l;){const h=r[c++],d=s[h]+1;if(d<=AM){const m=h%n,_=m%e,g=h*4;for(let p=0;p<4;p++){const x=a[g+p];if(x<0)continue;const y=p===vs?_+1<e?m+1:-1:p===xs?_>0?m-1:-1:p===ys?m+e<n?m+e:-1:m-e;if(y<0)continue;const v=x*n+y;s[v]===oi&&!o[v]&&(s[v]=d,r[l++]=v)}}if((++u&63)===0&&performance.now()>t){this.qHead=c,this.qTail=l;return}}this.qHead=c,this.qTail=l;const f=this.dist;this.dist=this.next,this.next=f,this.target=this.fillTarget,this.filling=!1,this.sinceFill=0,this.fieldReady=!0}toward(t,e){if(!this.fieldReady)return null;const n=this.nodeAt(t.x,t.y,t.z);if(n<0)return null;const s=this.dist[n];if(s===oi)return null;let r=s,o=0,a=0;for(let h=-1;h<=1;h++)for(let d=-1;d<=1;d++){if(!d&&!h)continue;const m=this.stepFrom(n,d,h);if(m<0)continue;const _=this.dist[m]+(d&&h?.4:0);_<r&&(r=_,o=d,a=h)}if(o===0&&a===0)return null;const c=n%this.cells,l=this.minX+(c%this.nx+o+.5)*ae,u=this.minZ+(Math.floor(c/this.nx)+a+.5)*ae;e.set(l-t.x,0,u-t.z);const f=e.length();return f<1e-4?e.set(o,0,a).normalize():e.divideScalar(f)}follow(t,e,n){n.set(e.x-t.x,0,e.z-t.z);const s=n.length();if(s<.3)return null;if(n.divideScalar(s),this.clear(t,n,s)!==!1)return n;if(!this.fieldReady)return null;const r=this.nodeAt(t.x,t.y,t.z);if(r<0)return null;const o=this.dist[r],a=this.distanceAt(e);if(o===oi||!Number.isFinite(a))return null;const c=n.x,l=n.z;let u=1/0,f=0,h=0;for(let p=-1;p<=1;p++)for(let x=-1;x<=1;x++){if(!x&&!p)continue;const y=this.stepFrom(r,x,p);if(y<0)continue;const v=this.dist[y];if(v===oi)continue;const M=Math.abs(v-o)>.5?0:.6,E=x&&p?Math.SQRT2:1,w=Math.abs(v-a)+M-(x*c+p*l)/E*.45+(x&&p?.1:0);w<u&&(u=w,f=x,h=p)}if(f===0&&h===0)return null;const d=r%this.cells,m=this.minX+(d%this.nx+f+.5)*ae,_=this.minZ+(Math.floor(d/this.nx)+h+.5)*ae;n.set(m-t.x,0,_-t.z);const g=n.length();return g<1e-4?n.set(f,0,h).normalize():n.divideScalar(g)}flatFloor(t,e,n){if(!this.ready)return null;const s=this.nodeAt(t,e,n,.3);return s<0||(this.side[s]&4)===0||this.blocked[s]?null:this.floor[s]}canEnter(t,e,n,s,r){if(!this.ready)return!0;const o=this.nodeAt(t,r,e);if(o<0)return!0;const a=o%this.cells,c=this.cellAt(n,s);if(c===a)return!0;if(c<0)return!1;const l=this.nx,u=c%l-a%l,f=Math.floor(c/l)-Math.floor(a/l);if(u<-1||u>1||f<-1||f>1){const h=Math.ceil(Math.max(Math.abs(n-t),Math.abs(s-e))/(ae*.5));let d=t,m=e,_=r;for(let g=1;g<=h;g++){const p=t+(n-t)*g/h,x=e+(s-e)*g/h;if(!this.canEnter(d,m,p,x,_))return!1;const y=this.nodeAt(p,_,x);y>=0&&(_=this.floor[y]),d=p,m=x}return!0}return this.stepFrom(o,u,f)>=0}wallStop(t,e,n,s,r,o){const a=Math.sign(n-e);if(!a||!this.ready)return n;const c=n+a*o,l=t?this.nodeAt(c,r,s):this.nodeAt(s,r,c);if(l<0)return n;const u=this.wall[l*4+(t?a>0?vs:xs:a>0?ys:go)];if(!(u<ae*.5))return n;const f=l%this.cells,d=(t?this.minX+(f%this.nx+.5)*ae:this.minZ+(Math.floor(f/this.nx)+.5)*ae)+a*(u-o);return a>0?Math.min(n,Math.max(e,d)):Math.max(n,Math.min(e,d))}distanceAt(t){if(!this.fieldReady)return 1/0;const e=this.nodeAt(t.x,t.y,t.z);if(e<0)return 1/0;const n=this.dist[e];return n===oi?1/0:n}clear(t,e,n){if(!this.ready)return null;let s=this.nodeAt(t.x,t.y,t.z);if(s<0)return null;const r=Math.max(1,Math.ceil(n/(ae*.5)));for(let o=1;o<=r;o++){const a=n*o/r,c=this.cellAt(t.x+e.x*a,t.z+e.z*a);if(c<0)return!1;const l=s%this.cells;if(c===l)continue;const u=c%this.nx-l%this.nx,f=Math.floor(c/this.nx)-Math.floor(l/this.nx),h=this.stepFrom(s,u,f);if(h<0)return!1;s=h}return!0}}const LM=.02,Di=new ue;function DM(i){const t=[];for(const n of i)n.solid&&n.visible&&t.push(n);const e=new Float64Array(t.length*6);return t.forEach((n,s)=>{n.computeAABB(Di),e.set([Di.min.x,Di.min.y,Di.min.z,Di.max.x,Di.max.y,Di.max.z],s*6)}),{owners:t,boxes:e}}function IM(i){const t=i.joinAxis();if(t===null)return null;i.object.updateMatrix();const e=i.object.matrix.elements;if(Math.abs(e[5])<.999)return null;const n=t*4,s=e[n],r=e[n+2];return Math.abs(s)>.999?{axis:0,sign:s>0?1:-1}:Math.abs(r)>.999?{axis:2,sign:r>0?1:-1}:null}function jh(i,t,e,n,s){const r=e===0?2:0,o=t*6,a=i[o+3+r]-i[o+r],c=i[o+4]-i[o+1],l=a*.5,u=Math.min(1,c*.5);for(let f=0,h=i.length/6;f<h;f++){if(f===t)continue;const d=f*6,m=n<0?i[d+3+e]:i[d+e];if(Math.abs(m-s)>LM||Math.min(i[o+4],i[d+4])-Math.max(i[o+1],i[d+1])<u)continue;if(Math.min(i[o+3+r],i[d+3+r])-Math.max(i[o+r],i[d+r])>=l)return!0}return!1}function UM(i){const{owners:t,boxes:e}=DM(i),n=new Map;t.forEach((r,o)=>n.set(r,o));let s=0;for(const r of i){let o=0;const a=n.get(r),c=a===void 0?null:IM(r);if(a!==void 0&&c){const{axis:l,sign:u}=c,f=jh(e,a,l,-1,e[a*6+l]),h=jh(e,a,l,1,e[a*6+3+l]),d=u>0?f:h,m=u>0?h:f;o=(d?1:0)|(m?2:0)}r.ends!==o&&(r.ends=o,s++)}return s}const Kh=1.5,NM=250,FM=.3,BM=3,OM=.05,zM=.066,kM=["map","alphaMap","aoMap","bumpMap","displacementMap","emissiveMap","lightMap","metalnessMap","normalMap","roughnessMap","specularMap"],Zh=new Set,nd=new Map,HM=new Map;function vo(i,t,e){nd.set(i,t)}function Jh(i){let t=!1;return i.traverse(e=>{(e.isMesh||e.isSprite||e.isPoints||e.isLine||e.isLight)&&(t=!0)}),t}class Vl{scene=Vl.walkedScene();events=new Ev;static walkedScene(){const t=new bf;return t.matrixWorldAutoUpdate=!1,t.onBeforeRender=()=>{const e=t.children;for(let n=0;n<e.length;n++){const s=e[n];if(s.matrixWorldAutoUpdate||s.matrixWorldNeedsUpdate){if(!s.visible){s.matrixAutoUpdate&&s.updateWorldMatrix(!1,!1);continue}Nf(s,!1)}}},t}collision=new bM;entities=new Map;byType=new Map;byTag=new Map;updating=[];playerPosition=new P;viewPosition=null;detail=1;levelName="";mist=null;statics=new Nl(this.scene,this.collision);lights=new yx(this.scene);particles=new Qx(this.scene,this.events);batches=new dy(this.scene);get building(){return this.buildingNow}set building(t){t!==this.buildingNow&&(this.buildingNow=t,this.statics.mergeAllowed=!t,t?this.thawStill():this.freezeStill())}buildingNow=!1;frozen=[];frozenRoots=[];undrawn=[];freezeStill(){this.thawStill(),this.scene.matrixAutoUpdate=!1,this.scene.updateMatrix(),this.scene.traverse(t=>{const e=t.material;if(e)for(const n of Array.isArray(e)?e:[e])for(const s of kM){const r=n[s];!r||!r.isTexture||!r.matrixAutoUpdate||(r.updateMatrix(),r.matrixAutoUpdate=!1,this.heldTextures.push(r))}});for(const t of this.entities.values())t.needsUpdate||(t.object.updateMatrixWorld(!0),t.object.traverse(e=>{e.matrixAutoUpdate&&(e.matrixAutoUpdate=!1,this.frozen.push(e))}),t.object.parent===this.scene&&t.object.matrixWorldAutoUpdate&&(t.object.matrixWorldAutoUpdate=!1,this.frozenRoots.push(t.object)),t.object.parent===this.scene&&!Jh(t.object)?(this.scene.remove(t.object),this.undrawn.push(t.object)):t.object.parent===this.scene&&this.hideBare(t.object))}hideBare(t){for(const e of t.children)e.visible&&(Jh(e)?this.hideBare(e):(e.visible=!1,this.bare.push(e)))}bare=[];heldTextures=[];thawStill(){for(const t of this.heldTextures)t.matrixAutoUpdate=!0;this.heldTextures.length=0;for(const t of this.frozen)t.matrixAutoUpdate=!0;this.frozen.length=0;for(const t of this.frozenRoots)t.matrixWorldAutoUpdate=!0;this.frozenRoots.length=0;for(const t of this.undrawn)t.parent||this.scene.add(t);this.undrawn.length=0;for(const t of this.bare)t.visible=!0;this.bare.length=0}lastBake={cells:0,rebuilt:0,removed:0,ms:0,slowestCell:0};idCounter=0;nextId(){let t;do t=`e${++this.idCounter}`;while(this.entities.has(t));return t}add(t){if(!t.id)t.id=this.nextId();else{if(this.entities.has(t.id))throw new Error(`World: duplicate entity id "${t.id}"`);{const n=/^e(\d+)$/.exec(t.id);n&&(this.idCounter=Math.max(this.idCounter,Number(n[1])))}}t.world=this,t.removed=!1,this.entities.set(t.id,t),this.population++;let e=this.byType.get(t.type);e||this.byType.set(t.type,e=new Set),e.add(t);for(const n of t.tags){let s=this.byTag.get(n);s||this.byTag.set(n,s=new Set),s.add(t)}return t.needsUpdate&&this.updating.push(t),t.onSpawn(),t}spawn(t){const e=nd.get(t.type);if(!e)throw new Error(`World: unknown entity type "${t.type}"`);const n=performance.now(),s=e(t),r=HM.get(t.type)?.settings;if(r&&t.props)for(const a of r){const c=t.props[a.key];typeof c=="number"&&Number.isFinite(c)&&(s.settings[a.key]=c)}const o=this.add(s);return this.time("spawn",performance.now()-n),o}remove(t){if(!this.entities.delete(t.id))return;t.removed=!0,this.population++,t.onDestroy(),this.byType.get(t.type)?.delete(t);for(const r of t.tags)this.byTag.get(r)?.delete(t);const e=this.updating.indexOf(t);e>=0&&this.updating.splice(e,1);const n=this.undrawn.indexOf(t.object);n>=0&&this.undrawn.splice(n,1);const s=this.frozenRoots.indexOf(t.object);s>=0&&this.frozenRoots.splice(s,1)}byId(t){return this.entities.get(t)}byName(t){for(const e of this.entities.values())if(e.name===t)return e}ofType(t){return[...this.byType.get(t)??[]]}tagged(t){return[...this.byTag.get(t)??[]]}typeView(t){return this.byType.get(t)??Zh}tagView(t){return this.byTag.get(t)??Zh}brushAtTriangle(t){return this.brushByIndex(this.collision.brushForTriangle(t))}surfaceAt(t,e,n){const s=t?t.owner:e>=0?this.brushAtTriangle(e):null;return s instanceof tl?s.surfaceAt(n):null}brushByIndex(t){return this.statics.entityAt(t)}get triangleCount(){return this.collision.triangleCount}get renderTriangles(){return this.statics.renderTriangles}get builtCellCount(){return this.statics.builtCellCount}get drawDistance(){const t=this.scene.fog;return t&&t.far>0?Math.max(60,t.far*1.1+12):600}get cellCount(){return this.statics.cellCount}get culledTriangles(){return this.statics.culledTriangles}get detailTriangles(){return this.statics.detailTriangles}buildables(){const t=[];for(const e of this.entities.values())e instanceof tl&&t.push(e);return t.sort((e,n)=>e.id<n.id?-1:e.id>n.id?1:0),t}beginLevel(t){this.clear(),this.idCounter=0,this.levelName=typeof t?.name=="string"?t.name:"";const e=t?.mist;return this.mist=e&&typeof e.color=="number"&&typeof e.density=="number"?{color:e.color,density:e.density}:null,t.background!==void 0&&(this.scene.background=new Lt(t.background)),t.fog&&(this.scene.fog=new Do(t.fog.color,t.fog.near,t.fog.far)),Array.isArray(t?.entities)?t.entities:[]}spawnOne(t){try{this.spawn(t)}catch(e){console.warn("World: skipped an entity that failed to load",t,e)}}load(t){this.thawStill();for(const e of this.beginLevel(t))this.spawnOne(e);this.bake(),this.building||this.freezeStill()}async loadAsync(t,e,n=()=>new Promise(r=>setTimeout(r,0)),s=14){this.thawStill();const r=this.beginLevel(t),o=.25;let a=performance.now();for(let c=0;c<r.length;c++)this.spawnOne(r[c]),performance.now()-a>s&&(e?.(o*(c+1)/r.length),await n(),a=performance.now());e?.(o),this.aimStatics(),this.lastBake=await this.statics.syncAsync(this.staticBuildables(),c=>e?.(o+(1-o)*c),n,s),this.building||this.freezeStill()}async reloadChanged(t,e=()=>new Promise(s=>setTimeout(s,0)),n=14){this.thawStill();const s=Array.isArray(t?.entities)?t.entities:[],r=new Map;for(const u of s)typeof u.id=="string"&&r.set(u.id,u);let o=performance.now();const a=async()=>{performance.now()-o>n&&(await e(),o=performance.now())};for(const u of[...this.entities.values()]){const f=r.get(u.id);f!==void 0&&!u.transient&&JSON.stringify(u.serialize())===JSON.stringify(f)&&(!u.needsUpdate&&u.saveState()===void 0||u.restart())||this.remove(u),await a()}let c=0;for(const u of s)typeof u.id=="string"&&this.entities.has(u.id)||(this.spawnOne(u),c++,await a());const l=new Map;for(const u of s){const f=typeof u.id=="string"?this.entities.get(u.id):void 0;f&&l.set(f.id,f)}for(const[u,f]of this.entities)l.has(u)||l.set(u,f);this.entities.clear();for(const[u,f]of l)this.entities.set(u,f);return this.particles.clear(),this.nav.forget(),this.aimStatics(),this.lastBake=await this.statics.syncAsync(this.staticBuildables(),void 0,e,n),this.building||this.freezeStill(),c}aimStatics(){if(UM(this.buildables()),this.statics.drawDistance=this.drawDistance,!this.statics.hasCamera){const t=this.spawnPoint();t?this.statics.focus.copy(t.object.position):this.statics.focus.set(0,0,0)}}staticBuildables(){return this.buildables().filter(t=>t.isStatic)}bake(){this.aimStatics(),this.lastBake=this.statics.sync(this.staticBuildables())}updateLod(t,e=1/60,n=this.drawDistance){if((this.viewPosition??=new P).copy(t),this.lodOwed+=e,this.detail<=.5&&!this.building){const s=this.lodSkip++%3;s===0?(this.statics.drawDistance=n,this.statics.update(t)):s===1?(this.lights.update(t,this.lodOwed),this.lodOwed=0):this.batches.tick(this.building);return}this.lodOwed=0,this.statics.drawDistance=n,this.statics.update(t),this.lights.update(t,e),this.batches.tick(this.building)}lodSkip=0;lodOwed=0;tickList=[];beginFrame(){this.framed=!0,this.frameOpen=!0,this.frameEntityMs=0,this.stepEntityMs=0;const t=this.timings;for(const e in t)t[e]=0;this.navAtFrameEnd||this.navTick(1/0)}navSlice(t){this.navAtFrameEnd=!0,this.navTick(t)}navAtFrameEnd=!1;navMsLast=0;navTick(t){if(this.building)return;const e=performance.now();let n=Math.min(this.detail<=.5?Kh/3:Kh,t);if(n<.1){if(this.lastFrameAt&&e-this.lastFrameAt<NM){this.navMsLast=0;return}n=FM}const s=this.lastFrameAt?Math.min(.25,(e-this.lastFrameAt)/1e3):0;this.lastFrameAt=e,this.nav.current||(this.nav.ground=this.spawnPoint()?.object.position.y??0);const r=performance.now();this.nav.tick(this.playerPosition,s,n,this.collision.dynamics),this.navMsLast=performance.now()-r,this.time("nav",this.navMsLast)}timings={pose:0,decide:0,wreck:0,spawn:0,nav:0};time(t,e){this.timings[t]=(this.timings[t]??0)+e}nav=new PM(this.collision);lastFrameAt=0;frameEntityMs=0;stepEntityMs=0;framed=!1;frameOpen=!1;ticks=0;population=0;frameBudgetMs=BM;frameDeferLowS=zM;frameTurn=0;frameList=[];update(t){this.ticks++;const e=this.tickList;e.length=0;const n=this.updating;for(let l=0;l<n.length;l++)e.push(n[l]);const s=this.frameOpen||!this.framed;this.frameOpen=!1;const r=performance.now();let o=0;const a=this.frameList;a.length=0;for(let l=0;l<e.length;l++){const u=e[l];!u.enabled||u.removed||(u.tickPerFrame?(u.frameOwed+=t,s&&a.push(u)):u.onUpdate(t))}const c=a.length;if(c>0){const l=this.frameTurn%c;let u=-1;const f=this.detail<=.5,h=f?this.frameBudgetMs/2:this.frameBudgetMs,d=f?this.frameDeferLowS:OM;for(let m=0;m<c;m++){const _=a[(l+m)%c];if(_.removed)continue;if(o>=h&&_.frameOwed<d&&!_.frameUrgent){u<0&&(u=(l+m)%c);continue}const g=_.frameOwed;_.frameOwed=0;const p=performance.now();_.onUpdate(g),o+=performance.now()-p}this.frameTurn=u<0?l:u,a.length=0}e.length=0,this.frameEntityMs+=o,this.stepEntityMs+=performance.now()-r-o}spawnPoint(){for(const t of this.typeView("spawn"))return t;return null}serialize(){const t={name:this.levelName,version:1,entities:[]},e=this.scene.background;e instanceof Lt&&(t.background=e.getHex());const n=this.scene.fog;n instanceof Do&&(t.fog={color:n.color.getHex(),near:n.near,far:n.far}),this.mist&&(t.mist={...this.mist});const s=[...this.entities.values()].sort((r,o)=>r.id<o.id?-1:r.id>o.id?1:0);for(const r of s)r.transient||t.entities.push(r.serialize());return t}clear(){for(const t of[...this.entities.values()])this.remove(t);this.entities.clear(),this.byType.clear(),this.byTag.clear(),this.updating.length=0,this.events.clear(),this.statics.clear(),this.batches.clear(),this.particles.clear(),this.nav.forget()}}const VM=60,Xn=1/VM,Qh=3,GM=10,tf=.2,WM=1;class XM{constructor(t,e,n){this.fixed=t,this.render=e,this.beginFrame=n}stats={fps:0,frameMs:0,simMs:0,renderMs:0,steps:0,lateMs:0,workMs:0};frameStart=0;afterFrame=null;endFrame=null;simulate=!0;holdUntil=0;holdScale=1;slow=1;realDt=0;accumulator=0;dropBacklog=!1;last=0;running=!1;token=0;rafId=0;fpsSmooth=0;start(){this.running||(this.running=!0,this.token++,this.last=performance.now(),this.schedule())}stop(){this.running=!1,this.token++,cancelAnimationFrame(this.rafId)}schedule(){if(!this.running)return;const t=this.token;this.rafId=requestAnimationFrame(e=>{t===this.token&&this.frame(e)})}frame(t){if(!this.running)return;this.schedule();const e=t-this.last;this.last=t;const n=performance.now();this.stats.lateMs=n-t,this.step(e),this.stats.workMs=performance.now()-n,this.afterFrame?.()}hold(t,e=.05){const n=performance.now();this.dropBacklog=!0,n>=this.holdUntil?this.holdScale=e:this.holdScale=Math.min(this.holdScale,e),this.holdUntil=Math.max(this.holdUntil,n+t)}get holding(){return performance.now()<this.holdUntil}get scale(){return(performance.now()<this.holdUntil?this.holdScale:1)*this.slow}advance(t){this.step(t)}step(t){this.frameStart=performance.now();const e=t,n=Math.round(t/(Xn*1e3));if(n>=1&&n<=Qh&&Math.abs(t-n*Xn*1e3)<WM&&(t=n*Xn*1e3),this.realDt=Math.min(t,250)/1e3,this.dropBacklog&&(this.dropBacklog=!1,this.accumulator%=Xn),this.simulate){const h=performance.now()<this.holdUntil?this.holdScale:1;this.accumulator+=Math.min(t,250)/1e3*h,this.beginFrame?.()}else this.accumulator=0;const s=performance.now();let r=0;const o=Xn*Math.max(.01,Math.min(1,this.slow));for(this.accumulator>tf&&(this.accumulator=tf);this.simulate&&this.accumulator>=Xn&&r<Qh;){if(this.fixed(o),this.accumulator-=Xn,r++,this.dropBacklog){this.dropBacklog=!1,this.accumulator=Math.max(0,this.accumulator)%Xn;break}if(performance.now()-s>GM)break}const a=performance.now()-s,c=performance.now();this.render(Math.min(1,this.accumulator/Xn));const l=performance.now()-c;this.simulate&&this.endFrame?.();const u=this.stats,f=e>0?1e3/e:0;this.fpsSmooth=this.fpsSmooth===0?f:this.fpsSmooth*.9+f*.1,u.fps=this.fpsSmooth,u.frameMs=e,u.simMs=a,u.renderMs=l,u.steps=r}}[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(i=>`Key${i}`),..."0123456789".split("").map(i=>`Digit${i}`),..."0123456789".split("").map(i=>`Numpad${i}`),...Array.from({length:12},(i,t)=>`F${t+1}`)];const qM={sens:{min:.25,max:3,step:.05},fov:{min:70,max:110,step:1},volume:{min:0,max:1,step:.05},volMusic:{min:0,max:1,step:.05},volWeapons:{min:0,max:1,step:.05},volMovement:{min:0,max:1,step:.05},volEnemies:{min:0,max:1,step:.05},volWorld:{min:0,max:1,step:.05},volVoice:{min:0,max:1,step:.05},volUi:{min:0,max:1,step:.05},fsrTarget:{min:1,max:2,step:.05},hud:{min:.7,max:1.4,step:.05}},id={preset:[0,1,2,3,4],resolution:[0,.5,.6,.75,.9,1,1.25,1.5],frameGen:[0,1],fsr:[0,1],fsrMode:[0,1,2,3,4],frameGenMult:[2,3,4,5,6],aa:[4,2,0],effects:[0,1,2,3],nikolai:[0,1,2,3]},YM=i=>i in id,pl={sens:1,fov:90,volume:1,hud:1,volMusic:.6,volWeapons:1,volMovement:1,volEnemies:1,volWorld:1,volVoice:1,volUi:1,preset:3,resolution:1,frameGen:0,aa:2,fsr:0,fsrMode:2,fsrTarget:1,frameGenMult:2,effects:2,nikolai:2},$M=["resolution","aa","fsr","fsrMode","fsrTarget","frameGen","frameGenMult","effects"],jM="sanguine.settings";function KM(i,t){const e=typeof i=="number"&&Number.isFinite(i)?i:pl[t];if(YM(t)){const s=id[t];return s.reduce((r,o)=>Math.abs(o-e)<Math.abs(r-e)?o:r,s[0])}const n=qM[t];return Math.min(n.max,Math.max(n.min,e))}const ZM=new Set;function JM(){const i={...pl};try{const t=JSON.parse(localStorage.getItem(jM)??"{}"),e=typeof t.v=="number"?t.v:0;if(e<2&&delete t.resolution,e<5)for(const n of[...$M,"preset"])delete t[n];for(const n of Object.keys(pl))typeof t[n]=="number"&&ZM.add(n),i[n]=KM(t[n],n)}catch{}return i}JM();const QM=new Kt(0,0,0,0),tS={value:QM},eS={value:0},nS=`
float mistHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float mistNoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(mistHash(i), mistHash(i + vec3(1.0, 0.0, 0.0)), f.x), mix(mistHash(i + vec3(0.0, 1.0, 0.0)), mistHash(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
             mix(mix(mistHash(i + vec3(0.0, 0.0, 1.0)), mistHash(i + vec3(1.0, 0.0, 1.0)), f.x), mix(mistHash(i + vec3(0.0, 1.0, 1.0)), mistHash(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z);
}
float mistFbm(vec3 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 4; i++) { s += a * mistNoise(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; }
  return s;
}
`,tr=1024,xo=512;function nc(i){return i<0?0:i>255?255:i}function iS(){const i=Hv();if(i)return i.mapping=lr,i.colorSpace=Le,i;if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=tr,t.height=xo;const e=t.getContext("2d");if(!e)return null;const n=e.createImageData(tr,xo),s=.62,r=.54;for(let a=0;a<xo;a++){const c=a/xo;for(let l=0;l<tr;l++){const u=l/tr,f=1-Math.abs(c-.5)*2,h=Math.max(0,1-c*2);let d=10+f*f*46,m=10+f*f*16,_=14+h*20+f*f*14,g=Math.abs(u-s);g>.5&&(g=1-g);const p=c-r,x=Math.exp(-(g*g)/.012-p*p/.004);d+=x*210,m+=x*74,_+=x*28;const y=Math.sin(c*Math.PI),v=$c(l*.55,a*2.1,5,64,91),M=Math.max(0,v-.48)*2.1*y,E=.25+x*1.5;d+=M*70*E,m+=M*40*E,_+=M*44*E;const w=($c(l,a,2,128,7)-.5)*7,R=(a*tr+l)*4;n.data[R]=nc(d+w),n.data[R+1]=nc(m+w),n.data[R+2]=nc(_+w),n.data[R+3]=255}}e.putImageData(n,0,0);const o=new Cl(t);return o.mapping=lr,o.colorSpace=Le,o}function sS(i){const t=iS();if(!t)return null;t.generateMipmaps=!1,t.minFilter=hn,t.mapping=_l;const e=new zo({map:t,side:Oe,depthWrite:!1,fog:!1});e.onBeforeCompile=s=>{s.uniforms.uMist=tS,s.uniforms.uMistTime=eS,s.vertexShader=s.vertexShader.replace("void main() {",`varying vec3 vSkyDir;
void main() {
	vSkyDir = position;`).replace("#include <project_vertex>",`#include <project_vertex>
	gl_Position.z = gl_Position.w;`),s.fragmentShader=s.fragmentShader.replace("void main() {",`varying vec3 vSkyDir;
uniform vec4 uMist;
uniform float uMistTime;
${nS}
void main() {`).replace("#include <fog_fragment>",`#include <fog_fragment>
	if (uMist.w > 0.0) {
		vec3 sd = normalize(vSkyDir);
		float sn = mistFbm(vec3(sd.x * 3.0, sd.y * 4.5, sd.z * 3.0) + vec3(uMistTime * 0.05, 0.0, uMistTime * 0.02));
		float sm = mistFbm(vec3(sd.x * 7.0, sd.y * 9.0, sd.z * 7.0) + vec3(uMistTime * 0.11, 0.0, uMistTime * 0.05));
		vec3 sc = uMist.rgb * mix(1.0, 0.7, smoothstep(0.02, 0.75, sd.y));
		sc = mix(sc * 0.8, sc * 1.25, smoothstep(0.35, 0.8, sn)) * (0.9 + 0.2 * sm);
		gl_FragColor.rgb = mix(uMist.rgb, sc, smoothstep(0.0, 0.14, abs(sd.y) + 0.02));
	}`).replace("#include <map_fragment>",`vec4 sampledDiffuseColor = texture2D( map, equirectUv( normalize( vSkyDir ) ) );
diffuseColor *= sampledDiffuseColor;`)};const n=new Xe(new Jn(2,2,2),e);return n.name="sky",n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.raycast=()=>{},n.renderOrder=1e6,n.onBeforeRender=(s,r,o)=>{n.matrixWorld.makeTranslation(o.matrixWorld.elements[12],o.matrixWorld.elements[13],o.matrixWorld.elements[14]),n.modelViewMatrix.multiplyMatrices(o.matrixWorldInverse,n.matrixWorld)},i.background=null,i.add(n),n}function rS(i,t,e,n){const s=i.attributes.position.array;for(let r=0;r<s.length;r+=3)s[r]=s[r]+t,s[r+1]=s[r+1]+e,s[r+2]=s[r+2]+n;i.boundingBox=null,i.boundingSphere=null}function oS(i,t){const{x:e,y:n,z:s,w:r,h:o,d:a}=i,c=new Jn(r,o,a),l=Wv(t),u=c.attributes.uv,f=[[a,o],[a,o],[r,a],[r,a],[r,o],[r,o]];for(let h=0;h<6;h++){const d=f[h],m=d[0]*l,_=d[1]*l;for(let g=0;g<4;g++){const p=h*4+g;u.setXY(p,u.getX(p)*m,u.getY(p)*_)}}return u.needsUpdate=!0,rS(c,e,n,s),{geometry:c,surface:t}}const aS={floor:"tile",wall:"concrete",chute:"concrete",platform:"panel",accent:"accent",hazard:"hazard"};class cS extends tl{type="brush";surface="wall";constructor(t){super(t);const e=Vf(t.props,"size",[1,1,1]);this.size.set(e[0],e[1],e[2]),this.surface=Ss(t.props,"surface","wall"),this.solid=Jc(t.props,"solid",!0),this.visible=Jc(t.props,"visible",!0)}get material(){return aS[this.surface]??"concrete"}surfaceAt(){return this.material}bakeKey(){return`b|${this.surface}|${this.size.x}|${this.size.y}|${this.size.z}|${this.visible?1:0}`}buildParts(){return this.visible?[oS({x:0,y:0,z:0,w:this.size.x,h:this.size.y,d:this.size.z},this.material)]:[]}collisionBoxes(){return this.solid?[{x:0,y:0,z:0,w:this.size.x,h:this.size.y,d:this.size.z}]:[]}scalableAxes(){return[!0,!0,!0]}minSize(){return[.5,.5,.5]}get displayName(){return this.name||`${this.surface} brush`}serializeProps(){const t={size:[Eo(this.size.x),Eo(this.size.y),Eo(this.size.z)],surface:this.surface};return this.solid||(t.solid=!1),this.visible||(t.visible=!1),t}}const or=Eo,ic=new P,ef=new P;class lS extends Ho{type="spawn";get yaw(){return ic.set(0,0,-1).applyQuaternion(this.object.quaternion),Math.atan2(-ic.x,-ic.z)}}class uS extends Ho{type="trigger";isStatic=!1;needsUpdate=!0;size=new P(4,4,4);event="";once=!1;interact="";armOn="";on="";inside=!1;spent=!1;spend(){this.spent=!0}armed=!0;unarm=null;unon=null;aabb=new ue;constructor(t){super(t);const e=Vf(t.props,"size",[4,4,4]);this.size.set(e[0],e[1],e[2]),this.event=Ss(t.props,"event",""),this.once=Jc(t.props,"once",!1),this.interact=Ss(t.props,"interact",""),this.armOn=Ss(t.props,"armOn","").trim(),this.on=Ss(t.props,"on","").trim(),this.armed=!this.armOn}onSpawn(){super.onSpawn(),this.armOn&&(this.unarm=this.world.events.on(this.armOn,()=>this.armed=!0)),this.on&&(this.unon=this.world.events.on(this.on,()=>{this.spent||!this.armed||(this.world.events.emit(this.eventName,{trigger:this,event:this.eventName}),this.once&&(this.spent=!0))}))}onDestroy(){this.unarm?.(),this.unarm=null,this.unon?.(),this.unon=null,super.onDestroy()}get usable(){return this.interact!==""&&this.inside&&!this.spent&&this.armed}use(){this.usable&&(this.world.events.emit(this.eventName,{trigger:this,event:this.eventName}),this.once&&(this.spent=!0))}get eventName(){return this.event||this.name||`trigger:${this.id}`}eventsFired(){return[this.eventName,`${this.eventName}:exit`]}eventsHeard(){return[...this.on?[this.on]:[],...this.armOn?[this.armOn]:[]]}onUpdate(t){if(this.spent||!this.armed||this.on)return;const e=this.object.position;this.aabb.min.set(e.x-this.size.x/2,e.y-this.size.y/2,e.z-this.size.z/2),this.aabb.max.set(e.x+this.size.x/2,e.y+this.size.y/2,e.z+this.size.z/2);const n=this.world.playerPosition;ef.set(n.x,n.y+.9,n.z);const s=this.aabb.containsPoint(n)||this.aabb.containsPoint(ef);if(s===this.inside||(this.inside=s,this.interact))return;const r={trigger:this,event:this.eventName};s?(this.world.events.emit(this.eventName,r),this.once&&(this.spent=!0)):this.world.events.emit(`${this.eventName}:exit`,r)}saveState(){const t=this.armOn!==""&&this.armed;return this.inside||this.spent||t?{inside:this.inside,spent:this.spent,...t?{armed:t}:{}}:void 0}loadState(t){const e=t;this.inside=e?.inside===!0,this.spent=e?.spent===!0,this.armOn&&(this.armed=e?.armed===!0)}serializeProps(){const t={size:[or(this.size.x),or(this.size.y),or(this.size.z)]};return this.event&&(t.event=this.event),this.once&&(t.once=!0),this.interact&&(t.interact=this.interact),this.armOn&&(t.armOn=this.armOn),this.on&&(t.on=this.on),t}}class hS extends Ho{type="light";kind="point";color=16777215;intensity=1;distance=0;light=null;source=null;constructor(t){super(t),this.kind=Ss(t.props,"kind","point"),this.color=Ca(t.props,"color",16777215),this.intensity=Ca(t.props,"intensity",1),this.distance=Ca(t.props,"distance",0)}onSpawn(){switch(this.kind){case"ambient":{const t=new Lt(this.color).multiplyScalar(1.3),e=new Lt(this.color).multiplyScalar(.62);this.light=new Lp(t,e,this.intensity);break}case"directional":this.light=new Np(this.color,this.intensity);break;default:{const t=this;this.source={position:this.object.position,get color(){return t.color},get intensity(){return t.intensity},get distance(){return t.distance}},this.world.lights.register(this.source),this.world.scene.add(this.object);return}}this.object.add(this.light),this.world.scene.add(this.object)}onDestroy(){this.source&&this.world.lights.unregister(this.source),this.world.scene.remove(this.object),this.light?.dispose()}serializeProps(){const t={kind:this.kind,color:this.color,intensity:or(this.intensity)};return this.kind==="point"&&this.distance&&(t.distance=or(this.distance)),t}}function fS(){vo("brush",i=>new cS(i)),vo("spawn",i=>new lS(i)),vo("trigger",i=>new uS(i)),vo("light",i=>new hS(i))}fS();const Vi=new bv({antialias:!0});Vi.setPixelRatio(Math.min(devicePixelRatio,2));Vi.setSize(innerWidth,innerHeight);document.body.appendChild(Vi.domElement);const Fi=new nn(70,innerWidth/innerHeight,.1,400);addEventListener("resize",()=>{Vi.setSize(innerWidth,innerHeight),Fi.aspect=innerWidth/innerHeight,Fi.updateProjectionMatrix()});const Ge=new Vl;ex(Vi);sS(Ge.scene);Ge.scene.add(Ge.statics.depthScene);const dS=new Av(Vi,Ge.scene),ai=(i,t,e="wall")=>({type:"brush",pos:i,props:{size:t,surface:e}}),pS={name:"example",version:1,entities:[{type:"spawn",pos:[0,1,12]},ai([0,-.5,0],[40,1,40],"floor"),ai([0,3,-20],[40,6,1]),ai([-20,3,0],[1,6,40]),ai([20,3,0],[1,6,40]),ai([-6,2.5,-4],[2,5,2],"accent"),ai([6,2.5,-4],[2,5,2],"accent"),ai([0,3,-12],[10,.5,4],"platform"),ai([0,.05,4],[6,.1,6],"hazard"),{type:"light",pos:[0,8,0],props:{kind:"point",color:16762250,intensity:40,distance:30}},{type:"light",pos:[0,0,0],props:{kind:"ambient",color:8949928,intensity:.6}},{type:"light",pos:[10,20,8],props:{kind:"directional",color:16777215,intensity:1.4}}]};Ge.load(pS);let nf=!1;Ge.particles.register("smoke",{layers:[{style:"smoke",model:"smoke",rate:9,shape:"disc",radius:.3,dir:[0,1,0],speed:2.4,spread:.12,life:5,size:.7,grow:4.5,alpha:.42,color:3815478,colorEnd:5657166,drag:.35,gravity:-.15,turbulence:.9,turbulenceFreq:.35,spin:.4}]});Ge.particles.register("sparks",{layers:[{style:"streak",count:24,speed:9,spread:.9,life:.6,size:.05,color:16760944,gravity:14,drag:1.2}]});const mS=Ge.particles.emitter("smoke");mS.position.set(6,5,-4);let sc=0;const gS=document.getElementById("info");let er=0;const ml=new XM(i=>{er+=i,Ge.update(i),sc-=i,sc<=0&&(sc=1.2,Ge.particles.fire("sparks",new P(-6,5,-4),{dir:new P(0,1,0)}))},()=>{Fi.position.set(Math.sin(er*.15)*16,6,Math.cos(er*.15)*16),Fi.lookAt(0,2,-4),Ge.updateLod(Fi.position),Ge.particles.update(ml.stats.frameMs/1e3,Fi),Gv(er),nx(er),Vi.render(Ge.scene,Fi),nf||(nf=dS.adopt()),gS.textContent=`${ml.stats.fps.toFixed(0)} fps · ${Ge.renderTriangles} level triangles · ${Object.values(Ge.particles.live()).reduce((i,t)=>i+t,0)} particles`});ml.start();
