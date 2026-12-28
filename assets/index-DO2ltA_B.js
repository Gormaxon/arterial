(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yr="180",Ad=0,iu=1,Rd=2,vf=1,Cd=2,Yn=3,En=0,ze=1,We=2,fi=0,Ts=1,hr=2,su=3,ru=4,xf=5,Hi=100,Pd=101,Ld=102,Dd=103,Id=104,Ud=200,fl=201,Nd=202,Fd=203,dl=204,fr=205,Bd=206,Od=207,zd=208,kd=209,Hd=210,Vd=211,Gd=212,Wd=213,Xd=214,pl=0,ml=1,gl=2,Rs=3,_l=4,vl=5,xl=6,yl=7,bc=0,qd=1,Yd=2,di=0,$d=1,jd=2,Kd=3,Zd=4,Jd=5,Qd=6,tp=7,wc=300,Cs=301,Ps=302,dr=303,Ml=304,Vo=306,Xi=1e3,Wi=1001,Sl=1002,qe=1003,ep=1004,Er=1005,hn=1006,Qo=1007,ui=1008,Tn=1009,yf=1010,Mf=1011,pr=1012,Ec=1013,qi=1014,In=1015,Mr=1016,Tc=1017,Ac=1018,mr=1020,Sf=35902,bf=35899,wf=1021,Ef=1022,rn=1023,gr=1026,_r=1027,Tf=1028,Rc=1029,Af=1030,Cc=1031,Pc=1033,Eo=33776,To=33777,Ao=33778,Ro=33779,bl=35840,wl=35841,El=35842,Tl=35843,Al=36196,Rl=37492,Cl=37496,Pl=37808,Ll=37809,Dl=37810,Il=37811,Ul=37812,Nl=37813,Fl=37814,Bl=37815,Ol=37816,zl=37817,kl=37818,Hl=37819,Vl=37820,Gl=37821,Wl=36492,Xl=36494,ql=36495,Yl=36283,$l=36284,jl=36285,Kl=36286,np=3200,ip=3201,Lc=0,sp=1,Ln="",Le="srgb",Ls="srgb-linear",Uo="linear",ee="srgb",ji=7680,ou=519,rp=512,op=513,ap=514,Rf=515,lp=516,cp=517,up=518,hp=519,Zl=35044,Dc=35048,au="300 es",Un=2e3,No=2001;class Ns{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ta=Math.PI/180,Jl=180/Math.PI;function pi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Ht(i,t,e){return Math.max(t,Math.min(e,i))}function fp(i,t){return(i%t+t)%t}function ea(i,t,e){return(1-e)*i+e*t}function Dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Bt{constructor(t=0,e=0){Bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Sr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const f=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=_;return}if(h!==_||l!==f||c!==d||u!==m){let g=1-a;const p=l*f+c*d+u*m+h*_,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const M=Math.sqrt(x),E=Math.atan2(M,p*y);g=Math.sin(g*E)/M,a=Math.sin(a*E)/M}const v=a*y;if(l=l*g+f*v,c=c*g+d*v,u=u*g+m*v,h=h*g+_*v,g===1-a){const M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+u*h+l*d-c*f,t[e+1]=l*m+u*f+c*h-a*d,t[e+2]=c*m+u*d+a*f-l*h,t[e+3]=u*m-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ht(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return na.copy(this).projectOnVector(t),this.sub(na)}reflect(t){return this.sub(na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const na=new P,lu=new Sr;class kt{constructor(t,e,n,s,r,o,a,l,c){kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],_=s[0],g=s[3],p=s[6],y=s[1],x=s[4],v=s[7],M=s[2],E=s[5],b=s[8];return r[0]=o*_+a*y+l*M,r[3]=o*g+a*x+l*E,r[6]=o*p+a*v+l*b,r[1]=c*_+u*y+h*M,r[4]=c*g+u*x+h*E,r[7]=c*p+u*v+h*b,r[2]=f*_+d*y+m*M,r[5]=f*g+d*x+m*E,r[8]=f*p+d*v+m*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,m=e*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=h*_,t[1]=(s*c-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ia.makeScale(t,e)),this}rotate(t){return this.premultiply(ia.makeRotation(-t)),this}translate(t,e){return this.premultiply(ia.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ia=new kt;function Cf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dp(){const i=Fo("canvas");return i.style.display="block",i}const cu={};function vr(i){i in cu||(cu[i]=!0,console.warn(i))}function pp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const uu=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hu=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mp(){const i={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ee&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ee&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ln?Uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ls]:{primaries:t,whitePoint:n,transfer:Uo,toXYZ:uu,fromXYZ:hu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:ee,toXYZ:uu,fromXYZ:hu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),i}const $t=mp();function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ki;class gp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ki===void 0&&(Ki=Fo("canvas")),Ki.width=t.width,Ki.height=t.height;const s=Ki.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ki}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Fo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let _p=0;class Ic{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sa(s[o].image)):r.push(sa(s[o]))}else r=sa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function sa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vp=0;const ra=new P;class ke extends Ns{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,n=Wi,s=Wi,r=hn,o=ui,a=rn,l=Tn,c=ke.DEFAULT_ANISOTROPY,u=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=pi(),this.name="",this.source=new Ic(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ra).x}get height(){return this.source.getSize(ra).y}get depth(){return this.source.getSize(ra).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case Sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case Sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=wc;ke.DEFAULT_ANISOTROPY=1;class Jt{constructor(t=0,e=0,n=0,s=1){Jt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(d+1)/2,M=(p+1)/2,E=(u+f)/4,b=(h+_)/4,A=(m+g)/4;return x>v&&x>M?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=E/n,r=b/n):v>M?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=A/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=b/r,s=A/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-_)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this.w=Ht(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this.w=Ht(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xp extends Ns{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Jt(0,0,t,e),this.scissorTest=!1,this.viewport=new Jt(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new ke(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ic(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yi extends xp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Uc extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class yp extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oe{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),Ar.subVectors(this.max,ks),Zi.subVectors(t.a,ks),Ji.subVectors(t.b,ks),Qi.subVectors(t.c,ks),ti.subVectors(Ji,Zi),ei.subVectors(Qi,Ji),Mi.subVectors(Zi,Qi);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-Mi.z,Mi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,Mi.z,0,-Mi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-Mi.y,Mi.x,0];return!oa(e,Zi,Ji,Qi,Ar)||(e=[1,0,0,0,1,0,0,0,1],!oa(e,Zi,Ji,Qi,Ar))?!1:(Rr.crossVectors(ti,ei),e=[Rr.x,Rr.y,Rr.z],oa(e,Zi,Ji,Qi,Ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const zn=[new P,new P,new P,new P,new P,new P,new P,new P],gn=new P,Tr=new oe,Zi=new P,Ji=new P,Qi=new P,ti=new P,ei=new P,Mi=new P,ks=new P,Ar=new P,Rr=new P,Si=new P;function oa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Si.fromArray(i,r);const a=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=t.dot(Si),c=e.dot(Si),u=n.dot(Si);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Mp=new oe,Hs=new P,aa=new P;class gi{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Mp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);const e=Hs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(aa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(aa)),this.expandByPoint(Hs.copy(t.center).sub(aa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const kn=new P,la=new P,Cr=new P,ni=new P,ca=new P,Pr=new P,ua=new P;class Fs{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(kn.copy(this.origin).addScaledVector(this.direction,e),kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){la.copy(t).add(e).multiplyScalar(.5),Cr.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(la);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Cr),a=ni.dot(this.direction),l=-ni.dot(Cr),c=ni.lengthSq(),u=Math.abs(1-o*o);let h,f,d,m;if(u>0)if(h=o*l-a,f=o*a-l,m=r*u,h>=0)if(f>=-m)if(f<=m){const _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(la).addScaledVector(Cr,f),d}intersectSphere(t,e){kn.subVectors(t.center,this.origin);const n=kn.dot(this.direction),s=kn.dot(kn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,kn)!==null}intersectTriangle(t,e,n,s,r){ca.subVectors(e,t),Pr.subVectors(n,t),ua.crossVectors(ca,Pr);let o=this.direction.dot(ua),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ni.subVectors(this.origin,t);const l=a*this.direction.dot(Pr.crossVectors(ni,Pr));if(l<0)return null;const c=a*this.direction.dot(ca.cross(ni));if(c<0||l+c>o)return null;const u=-a*ni.dot(ua);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vt{constructor(t,e,n,s,r,o,a,l,c,u,h,f,d,m,_,g){Vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,f,d,m,_,g)}set(t,e,n,s,r,o,a,l,c,u,h,f,d,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ts.setFromMatrixColumn(t,0).length(),r=1/ts.setFromMatrixColumn(t,1).length(),o=1/ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,d=o*h,m=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+m*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*u,d=l*h,m=c*u,_=c*h;e[0]=f+_*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-m,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*u,d=l*h,m=c*u,_=c*h;e[0]=f-_*a,e[4]=-o*h,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*u,d=o*h,m=a*u,_=a*h;e[0]=l*u,e[4]=m*c-d,e[8]=f*c+_,e[1]=l*h,e[5]=_*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,m=a*l,_=a*c;e[0]=l*u,e[4]=_-f*h,e[8]=m*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+m,e[10]=f-_*h}else if(t.order==="XZY"){const f=o*l,d=o*c,m=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+_,e[5]=o*u,e[9]=d*h-m,e[2]=m*h-d,e[6]=a*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sp,t,bp)}lookAt(t,e,n){const s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ii.crossVectors(n,tn),ii.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ii.crossVectors(n,tn)),ii.normalize(),Lr.crossVectors(tn,ii),s[0]=ii.x,s[4]=Lr.x,s[8]=tn.x,s[1]=ii.y,s[5]=Lr.y,s[9]=tn.y,s[2]=ii.z,s[6]=Lr.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],_=n[6],g=n[10],p=n[14],y=n[3],x=n[7],v=n[11],M=n[15],E=s[0],b=s[4],A=s[8],w=s[12],S=s[1],C=s[5],L=s[9],U=s[13],N=s[2],B=s[6],H=s[10],$=s[14],W=s[3],et=s[7],ot=s[11],pt=s[15];return r[0]=o*E+a*S+l*N+c*W,r[4]=o*b+a*C+l*B+c*et,r[8]=o*A+a*L+l*H+c*ot,r[12]=o*w+a*U+l*$+c*pt,r[1]=u*E+h*S+f*N+d*W,r[5]=u*b+h*C+f*B+d*et,r[9]=u*A+h*L+f*H+d*ot,r[13]=u*w+h*U+f*$+d*pt,r[2]=m*E+_*S+g*N+p*W,r[6]=m*b+_*C+g*B+p*et,r[10]=m*A+_*L+g*H+p*ot,r[14]=m*w+_*U+g*$+p*pt,r[3]=y*E+x*S+v*N+M*W,r[7]=y*b+x*C+v*B+M*et,r[11]=y*A+x*L+v*H+M*ot,r[15]=y*w+x*U+v*$+M*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*h-s*c*h-r*a*f+n*c*f+s*a*d-n*l*d)+_*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+g*(+e*c*h-e*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+p*(-s*a*u-e*l*h+e*a*f+s*o*h-n*o*f+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],m=t[12],_=t[13],g=t[14],p=t[15],y=h*g*c-_*f*c+_*l*d-a*g*d-h*l*p+a*f*p,x=m*f*c-u*g*c-m*l*d+o*g*d+u*l*p-o*f*p,v=u*_*c-m*h*c+m*a*d-o*_*d-u*a*p+o*h*p,M=m*h*l-u*_*l-m*a*f+o*_*f+u*a*g-o*h*g,E=e*y+n*x+s*v+r*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/E;return t[0]=y*b,t[1]=(_*f*r-h*g*r-_*s*d+n*g*d+h*s*p-n*f*p)*b,t[2]=(a*g*r-_*l*r+_*s*c-n*g*c-a*s*p+n*l*p)*b,t[3]=(h*l*r-a*f*r-h*s*c+n*f*c+a*s*d-n*l*d)*b,t[4]=x*b,t[5]=(u*g*r-m*f*r+m*s*d-e*g*d-u*s*p+e*f*p)*b,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*b,t[7]=(o*f*r-u*l*r+u*s*c-e*f*c-o*s*d+e*l*d)*b,t[8]=v*b,t[9]=(m*h*r-u*_*r-m*n*d+e*_*d+u*n*p-e*h*p)*b,t[10]=(o*_*r-m*a*r+m*n*c-e*_*c-o*n*p+e*a*p)*b,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*d-e*a*d)*b,t[12]=M*b,t[13]=(u*_*s-m*h*s+m*n*f-e*_*f-u*n*g+e*h*g)*b,t[14]=(m*a*s-o*_*s-m*n*l+e*_*l+o*n*g-e*a*g)*b,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*f+e*a*f)*b,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,m=r*h,_=o*u,g=o*h,p=a*h,y=l*c,x=l*u,v=l*h,M=n.x,E=n.y,b=n.z;return s[0]=(1-(_+p))*M,s[1]=(d+v)*M,s[2]=(m-x)*M,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(f+p))*E,s[6]=(g+y)*E,s[7]=0,s[8]=(m+x)*b,s[9]=(g-y)*b,s[10]=(1-(f+_))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ts.set(s[0],s[1],s[2]).length();const o=ts.set(s[4],s[5],s[6]).length(),a=ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);const c=1/r,u=1/o,h=1/a;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=u,_n.elements[5]*=u,_n.elements[6]*=u,_n.elements[8]*=h,_n.elements[9]*=h,_n.elements[10]*=h,e.setFromRotationMatrix(_n),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Un,l=!1){const c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===Un)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===No)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Un,l=!1){const c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===Un)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===No)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ts=new P,_n=new Vt,Sp=new P(0,0,0),bp=new P(1,1,1),ii=new P,Lr=new P,tn=new P,fu=new Vt,du=new Sr;class An{constructor(t=0,e=0,n=0,s=An.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return du.setFromEuler(this),this.setFromQuaternion(du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class Pf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wp=0;const pu=new P,es=new Sr,Hn=new Vt,Dr=new P,Vs=new P,Ep=new P,Tp=new Sr,mu=new P(1,0,0),gu=new P(0,1,0),_u=new P(0,0,1),vu={type:"added"},Ap={type:"removed"},ns={type:"childadded",child:null},ha={type:"childremoved",child:null};class Se extends Ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new P,e=new An,n=new Sr,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new kt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(mu,t)}rotateY(t){return this.rotateOnAxis(gu,t)}rotateZ(t){return this.rotateOnAxis(_u,t)}translateOnAxis(t,e){return pu.copy(t).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mu,t)}translateY(t){return this.translateOnAxis(gu,t)}translateZ(t){return this.translateOnAxis(_u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dr.copy(t):Dr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Vs,Dr,this.up):Hn.lookAt(Dr,Vs,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(Hn),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vu),ns.child=t,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ap),ha.child=t,this.dispatchEvent(ha),ha.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vu),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,Ep),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,Tp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Se.DEFAULT_UP=new P(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vn=new P,Vn=new P,fa=new P,Gn=new P,is=new P,ss=new P,xu=new P,da=new P,pa=new P,ma=new P,ga=new Jt,_a=new Jt,va=new Jt;class Ie{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vn.subVectors(t,e),s.cross(vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vn.subVectors(s,e),Vn.subVectors(n,e),fa.subVectors(t,e);const o=vn.dot(vn),a=vn.dot(Vn),l=vn.dot(fa),c=Vn.dot(Vn),u=Vn.dot(fa),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(o,Gn.y),l.addScaledVector(a,Gn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ga.setScalar(0),_a.setScalar(0),va.setScalar(0),ga.fromBufferAttribute(t,e),_a.fromBufferAttribute(t,n),va.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ga,r.x),o.addScaledVector(_a,r.y),o.addScaledVector(va,r.z),o}static isFrontFacing(t,e,n,s){return vn.subVectors(n,e),Vn.subVectors(t,e),vn.cross(Vn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),vn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ie.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ie.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Ie.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Ie.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ie.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;is.subVectors(s,n),ss.subVectors(r,n),da.subVectors(t,n);const l=is.dot(da),c=ss.dot(da);if(l<=0&&c<=0)return e.copy(n);pa.subVectors(t,s);const u=is.dot(pa),h=ss.dot(pa);if(u>=0&&h<=u)return e.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(is,o);ma.subVectors(t,r);const d=is.dot(ma),m=ss.dot(ma);if(m>=0&&d<=m)return e.copy(r);const _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(ss,a);const g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return xu.subVectors(r,s),a=(h-u)/(h-u+(d-m)),e.copy(s).addScaledVector(xu,a);const p=1/(g+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(is,o).addScaledVector(ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function xa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Pt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=fp(t,1),e=Ht(e,0,1),n=Ht(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xa(o,r,t+1/3),this.g=xa(o,r,t),this.b=xa(o,r,t-1/3)}return $t.colorSpaceToWorking(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){const n=Lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return $t.workingToColorSpace(Ne.copy(this),t),Math.round(Ht(Ne.r*255,0,255))*65536+Math.round(Ht(Ne.g*255,0,255))*256+Math.round(Ht(Ne.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Ne.copy(this),e);const n=Ne.r,s=Ne.g,r=Ne.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Le){$t.workingToColorSpace(Ne.copy(this),t);const e=Ne.r,n=Ne.g,s=Ne.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(Ir);const n=ea(si.h,Ir.h,e),s=ea(si.s,Ir.s,e),r=ea(si.l,Ir.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new Pt;Pt.NAMES=Lf;let Rp=0;class _i extends Ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=Ts,this.side=En,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dl,this.blendDst=fr,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==En&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==dl&&(n.blendSrc=this.blendSrc),this.blendDst!==fr&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ou&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Go extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ye=new P,Ur=new Bt;let Cp=0;class he{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zl,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ur.fromBufferAttribute(this,e),Ur.applyMatrix3(t),this.setXY(e,Ur.x,Ur.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zl&&(t.usage=this.usage),t}}class Df extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class If extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class dn extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Pp=0;const ln=new Vt,ya=new Se,rs=new P,en=new oe,Gs=new oe,Re=new P;class Ze extends Ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cf(t)?If:Df)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return ya.lookAt(t),ya.updateMatrix(),this.applyMatrix4(ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dn(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oe);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Gs.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(en.min,Gs.min),en.expandByPoint(Re),Re.addVectors(en.max,Gs.max),en.expandByPoint(Re)):(en.expandByPoint(Gs.min),en.expandByPoint(Gs.max))}en.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Re.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Re));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Re.fromBufferAttribute(a,c),l&&(rs.fromBufferAttribute(t,c),Re.add(rs)),s=Math.max(s,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new he(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new P,l[A]=new P;const c=new P,u=new P,h=new P,f=new Bt,d=new Bt,m=new Bt,_=new P,g=new P;function p(A,w,S){c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,S),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,S),u.sub(c),h.sub(c),d.sub(f),m.sub(f);const C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(C),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(C),a[A].add(_),a[w].add(_),a[S].add(_),l[A].add(g),l[w].add(g),l[S].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,w=y.length;A<w;++A){const S=y[A],C=S.start,L=S.count;for(let U=C,N=C+L;U<N;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const x=new P,v=new P,M=new P,E=new P;function b(A){M.fromBufferAttribute(s,A),E.copy(M);const w=a[A];x.copy(w),x.sub(M.multiplyScalar(M.dot(w))).normalize(),v.crossVectors(E,w);const C=v.dot(l[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,C)}for(let A=0,w=y.length;A<w;++A){const S=y[A],C=S.start,L=S.count;for(let U=C,N=C+L;U<N;U+=3)b(t.getX(U+0)),b(t.getX(U+1)),b(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,u=new P,h=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let d=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let p=0;p<u;p++)f[m++]=c[d++]}return new he(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ze,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yu=new Vt,bi=new Fs,Nr=new gi,Mu=new P,Fr=new P,Br=new P,Or=new P,Ma=new P,zr=new P,Su=new P,kr=new P;class Xe extends Se{constructor(t=new Ze,e=new Go){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){zr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(Ma.fromBufferAttribute(h,t),o?zr.addScaledVector(Ma,u):zr.addScaledVector(Ma.sub(e),u))}e.add(zr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),bi.copy(t.ray).recast(t.near),!(Nr.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Nr,Mu)===null||bi.origin.distanceToSquared(Mu)>(t.far-t.near)**2))&&(yu.copy(r).invert(),bi.copy(t.ray).applyMatrix4(yu),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,M=x;v<M;v+=3){const E=a.getX(v),b=a.getX(v+1),A=a.getX(v+2);s=Hr(this,p,t,n,c,u,h,E,b,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const y=a.getX(g),x=a.getX(g+1),v=a.getX(g+2);s=Hr(this,o,t,n,c,u,h,y,x,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,M=x;v<M;v+=3){const E=v,b=v+1,A=v+2;s=Hr(this,p,t,n,c,u,h,E,b,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const y=g,x=g+1,v=g+2;s=Hr(this,o,t,n,c,u,h,y,x,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Lp(i,t,e,n,s,r,o,a){let l;if(t.side===ze?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===En,a),l===null)return null;kr.copy(a),kr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(kr);return c<e.near||c>e.far?null:{distance:c,point:kr.clone(),object:i}}function Hr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Fr),i.getVertexPosition(l,Br),i.getVertexPosition(c,Or);const u=Lp(i,t,e,n,Fr,Br,Or,Su);if(u){const h=new P;Ie.getBarycoord(Su,Fr,Br,Or,h),s&&(u.uv=Ie.getInterpolatedAttribute(s,a,l,c,h,new Bt)),r&&(u.uv1=Ie.getInterpolatedAttribute(r,a,l,c,h,new Bt)),o&&(u.normal=Ie.getInterpolatedAttribute(o,a,l,c,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new P,materialIndex:0};Ie.getNormal(Fr,Br,Or,f.normal),u.face=f,u.barycoord=h}return u}class Qn extends Ze{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new dn(c,3)),this.setAttribute("normal",new dn(u,3)),this.setAttribute("uv",new dn(h,2));function m(_,g,p,y,x,v,M,E,b,A,w){const S=v/b,C=M/A,L=v/2,U=M/2,N=E/2,B=b+1,H=A+1;let $=0,W=0;const et=new P;for(let ot=0;ot<H;ot++){const pt=ot*C-U;for(let Ut=0;Ut<B;Ut++){const Wt=Ut*S-L;et[_]=Wt*y,et[g]=pt*x,et[p]=N,c.push(et.x,et.y,et.z),et[_]=0,et[g]=0,et[p]=E>0?1:-1,u.push(et.x,et.y,et.z),h.push(Ut/b),h.push(1-ot/A),$+=1}}for(let ot=0;ot<A;ot++)for(let pt=0;pt<b;pt++){const Ut=f+pt+B*ot,Wt=f+pt+B*(ot+1),jt=f+(pt+1)+B*(ot+1),Mt=f+(pt+1)+B*ot;l.push(Ut,Wt,Mt),l.push(Wt,jt,Mt),W+=6}a.addGroup(d,W,w),d+=W,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ds(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ge(i){const t={};for(let e=0;e<i.length;e++){const n=Ds(i[e]);for(const s in n)t[s]=n[s]}return t}function Dp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const Ip={clone:Ds,merge:Ge};var Up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Np=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Up,this.fragmentShader=Np,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=Dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Nf extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new P,bu=new Bt,wu=new Bt;class nn extends Nf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Jl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jl*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,bu,wu),e.subVectors(wu,bu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ta*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const os=-90,as=1;class Fp extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new nn(os,as,t,e);s.layers=this.layers,this.add(s);const r=new nn(os,as,t,e);r.layers=this.layers,this.add(r);const o=new nn(os,as,t,e);o.layers=this.layers,this.add(o);const a=new nn(os,as,t,e);a.layers=this.layers,this.add(a);const l=new nn(os,as,t,e);l.layers=this.layers,this.add(l);const c=new nn(os,as,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===No)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Ff extends ke{constructor(t=[],e=Cs,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Bp extends Yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ff(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qn(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:fi});r.uniforms.tEquirect.value=e;const o=new Xe(s,r),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=hn),new Fp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class or extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Op={type:"move"};class Sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new or,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new or,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new or,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Op)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new or;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Nc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pt(t),this.near=e,this.far=n}clone(){return new Nc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Bf extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Of{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zl,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ve=new P;class bn{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new he(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new bn(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class zf extends ke{constructor(t=null,e=1,n=1,s,r,o,a,l,c=qe,u=qe,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ba=new P,zp=new P,kp=new kt;class jn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ba.subVectors(n,e).cross(zp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ba),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||kp.getNormalMatrix(t),s=this.coplanarPoint(ba).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wi=new gi,Hp=new Bt(.5,.5),Vr=new P;class Wo{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],_=r[9],g=r[10],p=r[11],y=r[12],x=r[13],v=r[14],M=r[15];if(s[0].setComponents(c-o,d-u,p-m,M-y).normalize(),s[1].setComponents(c+o,d+u,p+m,M+y).normalize(),s[2].setComponents(c+a,d+h,p+_,M+x).normalize(),s[3].setComponents(c-a,d-h,p-_,M-x).normalize(),n)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,d-f,p-g,M-v).normalize();else if(s[4].setComponents(c-l,d-f,p-g,M-v).normalize(),e===Un)s[5].setComponents(c+l,d+f,p+g,M+v).normalize();else if(e===No)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){wi.center.set(0,0,0);const e=Hp.distanceTo(t.center);return wi.radius=.7071067811865476+e,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Vr.x=s.normal.x>0?t.max.x:t.min.x,Vr.y=s.normal.y>0?t.max.y:t.min.y,Vr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vp extends _i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Eu=new Vt,Ql=new Fs,Gr=new gi,Wr=new P;class Gp extends Se{constructor(t=new Ze,e=new Vp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(s),Gr.radius+=r,t.ray.intersectsSphere(Gr)===!1)return;Eu.copy(s).invert(),Ql.copy(t.ray).applyMatrix4(Eu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,_=d;m<_;m++){const g=c.getX(m);Wr.fromBufferAttribute(h,g),Tu(Wr,g,l,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,_=d;m<_;m++)Wr.fromBufferAttribute(h,m),Tu(Wr,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Tu(i,t,e,n,s,r,o){const a=Ql.distanceSqToPoint(i);if(a<e){const l=new P;Ql.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Fc extends ke{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kf extends ke{constructor(t,e,n=qi,s,r,o,a=qe,l=qe,c,u=gr,h=1){if(u!==gr&&u!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ic(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Hf extends ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Bs extends Ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,d=[],m=[],_=[],g=[];for(let p=0;p<u;p++){const y=p*f-o;for(let x=0;x<c;x++){const v=x*h-r;m.push(v,-y,0),_.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const x=y+c*p,v=y+c*(p+1),M=y+1+c*(p+1),E=y+1+c*p;d.push(x,v,E),d.push(v,M,E)}this.setIndex(d),this.setAttribute("position",new dn(m,3)),this.setAttribute("normal",new dn(_,3)),this.setAttribute("uv",new dn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bs(t.width,t.height,t.widthSegments,t.heightSegments)}}class Bc extends Ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new P,f=new P,d=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){const E=M/e;h.x=-t*Math.cos(s+E*r)*Math.sin(o+x*a),h.y=t*Math.cos(o+x*a),h.z=t*Math.sin(s+E*r)*Math.sin(o+x*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),g.push(E+v,1-x),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const x=u[p][y+1],v=u[p][y],M=u[p+1][y],E=u[p+1][y+1];(p!==0||o>0)&&d.push(x,v,E),(p!==n-1||l<Math.PI)&&d.push(v,M,E)}this.setIndex(d),this.setAttribute("position",new dn(m,3)),this.setAttribute("normal",new dn(_,3)),this.setAttribute("uv",new dn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Wp extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lc,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xp extends _i{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Pt(16777215),this.specular=new Pt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lc,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qp extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Yp extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Oc extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class $p extends Oc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const wa=new Vt,Au=new P,Ru=new P;class Vf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wo,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Au.setFromMatrixPosition(t.matrixWorld),e.position.copy(Au),Ru.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ru),e.updateMatrixWorld(),wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Cu=new Vt,Ws=new P,Ea=new P;class jp extends Vf{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Bt(4,2),this._viewportCount=6,this._viewports=[new Jt(2,1,1,1),new Jt(0,1,1,1),new Jt(3,1,1,1),new Jt(1,1,1,1),new Jt(3,0,1,1),new Jt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ws.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ws),Ea.copy(n.position),Ea.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ea),n.updateMatrixWorld(),s.makeTranslation(-Ws.x,-Ws.y,-Ws.z),Cu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cu,n.coordinateSystem,n.reversedDepth)}}class Gf extends Oc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Wf extends Nf{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Kp extends Vf{constructor(){super(new Wf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zp extends Oc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new Kp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Jp extends Ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Qp extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class tm extends Of{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}const Pu=new P,Xr=new P,ls=new P,cs=new P,Ta=new P,em=new P,nm=new P;class Fn{constructor(t=new P,e=new P){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Pu.subVectors(t,this.start),Xr.subVectors(this.end,this.start);const n=Xr.dot(Xr);let r=Xr.dot(Pu)/n;return e&&(r=Ht(r,0,1)),r}closestPointToPoint(t,e,n){const s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=em,n=nm){const s=10000000000000001e-32;let r,o;const a=this.start,l=t.start,c=this.end,u=t.end;ls.subVectors(c,a),cs.subVectors(u,l),Ta.subVectors(a,l);const h=ls.dot(ls),f=cs.dot(cs),d=cs.dot(Ta);if(h<=s&&f<=s)return e.copy(a),n.copy(l),e.sub(n),e.dot(e);if(h<=s)r=0,o=d/f,o=Ht(o,0,1);else{const m=ls.dot(Ta);if(f<=s)o=0,r=Ht(-m/h,0,1);else{const _=ls.dot(cs),g=h*f-_*_;g!==0?r=Ht((_*d-m*f)/g,0,1):r=0,o=(_*r+d)/f,o<0?(o=0,r=Ht(-m/h,0,1)):o>1&&(o=1,r=Ht((_-m)/h,0,1))}}return e.copy(a).add(ls.multiplyScalar(r)),n.copy(l).add(cs.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function Lu(i,t,e,n){const s=im(n);switch(e){case wf:return i*t;case Tf:return i*t/s.components*s.byteLength;case Rc:return i*t/s.components*s.byteLength;case Af:return i*t*2/s.components*s.byteLength;case Cc:return i*t*2/s.components*s.byteLength;case Ef:return i*t*3/s.components*s.byteLength;case rn:return i*t*4/s.components*s.byteLength;case Pc:return i*t*4/s.components*s.byteLength;case Eo:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ao:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:case Tl:return Math.max(i,16)*Math.max(t,8)/4;case bl:case El:return Math.max(i,8)*Math.max(t,8)/2;case Al:case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wl:case Xl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yl:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*8;case jl:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function im(i){switch(i){case Tn:case yf:return{byteLength:1,components:1};case pr:case Mf:case Mr:return{byteLength:2,components:1};case Tc:case Ac:return{byteLength:2,components:4};case qi:case Ec:case In:return{byteLength:4,components:1};case Sf:case bf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yr);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Xf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sm(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],_=h[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const _=h[d];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,om=`#ifdef USE_ALPHAHASH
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
#endif`,am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hm=`#ifdef USE_AOMAP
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
#endif`,fm=`#ifdef USE_AOMAP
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
#endif`,pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vm=`#ifdef USE_IRIDESCENCE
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
#endif`,xm=`#ifdef USE_BUMPMAP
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rm=`#define PI 3.141592653589793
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
} // validated`,Cm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pm=`vec3 transformedNormal = objectNormal;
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
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qm=`#ifdef USE_GRADIENTMAP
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
}`,Ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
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
#endif`,ig=`struct PhysicalMaterial {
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
}`,sg=`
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pg=`#if defined( USE_POINTS_UV )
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
#endif`,mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yg=`#ifdef USE_MORPHTARGETS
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
#endif`,Mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ag=`#ifdef USE_NORMALMAP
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
#endif`,Rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gg=`float getShadowMask() {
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
}`,Wg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,$g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const s0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r0=`uniform sampler2D t2D;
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`#include <common>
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
}`,h0=`#if DEPTH_PACKING == 3200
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
}`,f0=`#define DISTANCE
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
}`,d0=`#define DISTANCE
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`uniform float scale;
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
}`,_0=`uniform vec3 diffuse;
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
}`,v0=`#include <common>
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
}`,x0=`uniform vec3 diffuse;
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
}`,y0=`#define LAMBERT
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
}`,M0=`#define LAMBERT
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
}`,S0=`#define MATCAP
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
}`,b0=`#define MATCAP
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
}`,w0=`#define NORMAL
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
}`,E0=`#define NORMAL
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
}`,T0=`#define PHONG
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
}`,A0=`#define PHONG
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
}`,R0=`#define STANDARD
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
}`,C0=`#define STANDARD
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
}`,P0=`#define TOON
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
}`,L0=`#define TOON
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
}`,D0=`uniform float size;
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
}`,I0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,N0=`uniform vec3 color;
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
}`,F0=`uniform float rotation;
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
}`,B0=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:rm,alphahash_pars_fragment:om,alphamap_fragment:am,alphamap_pars_fragment:lm,alphatest_fragment:cm,alphatest_pars_fragment:um,aomap_fragment:hm,aomap_pars_fragment:fm,batching_pars_vertex:dm,batching_vertex:pm,begin_vertex:mm,beginnormal_vertex:gm,bsdfs:_m,iridescence_fragment:vm,bumpmap_pars_fragment:xm,clipping_planes_fragment:ym,clipping_planes_pars_fragment:Mm,clipping_planes_pars_vertex:Sm,clipping_planes_vertex:bm,color_fragment:wm,color_pars_fragment:Em,color_pars_vertex:Tm,color_vertex:Am,common:Rm,cube_uv_reflection_fragment:Cm,defaultnormal_vertex:Pm,displacementmap_pars_vertex:Lm,displacementmap_vertex:Dm,emissivemap_fragment:Im,emissivemap_pars_fragment:Um,colorspace_fragment:Nm,colorspace_pars_fragment:Fm,envmap_fragment:Bm,envmap_common_pars_fragment:Om,envmap_pars_fragment:zm,envmap_pars_vertex:km,envmap_physical_pars_fragment:Zm,envmap_vertex:Hm,fog_vertex:Vm,fog_pars_vertex:Gm,fog_fragment:Wm,fog_pars_fragment:Xm,gradientmap_pars_fragment:qm,lightmap_pars_fragment:Ym,lights_lambert_fragment:$m,lights_lambert_pars_fragment:jm,lights_pars_begin:Km,lights_toon_fragment:Jm,lights_toon_pars_fragment:Qm,lights_phong_fragment:tg,lights_phong_pars_fragment:eg,lights_physical_fragment:ng,lights_physical_pars_fragment:ig,lights_fragment_begin:sg,lights_fragment_maps:rg,lights_fragment_end:og,logdepthbuf_fragment:ag,logdepthbuf_pars_fragment:lg,logdepthbuf_pars_vertex:cg,logdepthbuf_vertex:ug,map_fragment:hg,map_pars_fragment:fg,map_particle_fragment:dg,map_particle_pars_fragment:pg,metalnessmap_fragment:mg,metalnessmap_pars_fragment:gg,morphinstance_vertex:_g,morphcolor_vertex:vg,morphnormal_vertex:xg,morphtarget_pars_vertex:yg,morphtarget_vertex:Mg,normal_fragment_begin:Sg,normal_fragment_maps:bg,normal_pars_fragment:wg,normal_pars_vertex:Eg,normal_vertex:Tg,normalmap_pars_fragment:Ag,clearcoat_normal_fragment_begin:Rg,clearcoat_normal_fragment_maps:Cg,clearcoat_pars_fragment:Pg,iridescence_pars_fragment:Lg,opaque_fragment:Dg,packing:Ig,premultiplied_alpha_fragment:Ug,project_vertex:Ng,dithering_fragment:Fg,dithering_pars_fragment:Bg,roughnessmap_fragment:Og,roughnessmap_pars_fragment:zg,shadowmap_pars_fragment:kg,shadowmap_pars_vertex:Hg,shadowmap_vertex:Vg,shadowmask_pars_fragment:Gg,skinbase_vertex:Wg,skinning_pars_vertex:Xg,skinning_vertex:qg,skinnormal_vertex:Yg,specularmap_fragment:$g,specularmap_pars_fragment:jg,tonemapping_fragment:Kg,tonemapping_pars_fragment:Zg,transmission_fragment:Jg,transmission_pars_fragment:Qg,uv_pars_fragment:t0,uv_pars_vertex:e0,uv_vertex:n0,worldpos_vertex:i0,background_vert:s0,background_frag:r0,backgroundCube_vert:o0,backgroundCube_frag:a0,cube_vert:l0,cube_frag:c0,depth_vert:u0,depth_frag:h0,distanceRGBA_vert:f0,distanceRGBA_frag:d0,equirect_vert:p0,equirect_frag:m0,linedashed_vert:g0,linedashed_frag:_0,meshbasic_vert:v0,meshbasic_frag:x0,meshlambert_vert:y0,meshlambert_frag:M0,meshmatcap_vert:S0,meshmatcap_frag:b0,meshnormal_vert:w0,meshnormal_frag:E0,meshphong_vert:T0,meshphong_frag:A0,meshphysical_vert:R0,meshphysical_frag:C0,meshtoon_vert:P0,meshtoon_frag:L0,points_vert:D0,points_frag:I0,shadow_vert:U0,shadow_frag:N0,sprite_vert:F0,sprite_frag:B0},at={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Pn={basic:{uniforms:Ge([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Ge([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Pt(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Ge([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Ge([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Ge([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Pt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Ge([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Ge([at.points,at.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Ge([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Ge([at.common,at.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Ge([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Ge([at.sprite,at.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:Ge([at.common,at.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:Ge([at.lights,at.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};Pn.physical={uniforms:Ge([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const qr={r:0,b:0,g:0},Ei=new An,O0=new Vt;function z0(i,t,e,n,s,r,o){const a=new Pt(0);let l=r===!0?0:1,c,u,h=null,f=0,d=null;function m(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const M=m(x);M===null?p(a,l):M&&M.isColor&&(p(M,1),v=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,v){const M=m(v);M&&(M.isCubeTexture||M.mapping===Vo)?(u===void 0&&(u=new Xe(new Qn(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Ds(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ei.copy(v.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(O0.makeRotationFromEuler(Ei)),u.material.toneMapped=$t.getTransfer(M.colorSpace)!==ee,(h!==M||f!==M.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Xe(new Bs(2,2),new pn({name:"BackgroundMaterial",uniforms:Ds(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=$t.getTransfer(M.colorSpace)!==ee,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(qr,Uf(i)),n.buffers.color.setClear(qr.r,qr.g,qr.b,v,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:g,dispose:y}}function k0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(S,C,L,U,N){let B=!1;const H=h(U,L,C);r!==H&&(r=H,c(r.object)),B=d(S,U,L,N),B&&m(S,U,L,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(S,C,L,U),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,C,L){const U=L.wireframe===!0;let N=n[S.id];N===void 0&&(N={},n[S.id]=N);let B=N[C.id];B===void 0&&(B={},N[C.id]=B);let H=B[U];return H===void 0&&(H=f(l()),B[U]=H),H}function f(S){const C=[],L=[],U=[];for(let N=0;N<e;N++)C[N]=0,L[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:U,object:S,attributes:{},index:null}}function d(S,C,L,U){const N=r.attributes,B=C.attributes;let H=0;const $=L.getAttributes();for(const W in $)if($[W].location>=0){const ot=N[W];let pt=B[W];if(pt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(pt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(pt=S.instanceColor)),ot===void 0||ot.attribute!==pt||pt&&ot.data!==pt.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function m(S,C,L,U){const N={},B=C.attributes;let H=0;const $=L.getAttributes();for(const W in $)if($[W].location>=0){let ot=B[W];ot===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(ot=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(ot=S.instanceColor));const pt={};pt.attribute=ot,ot&&ot.data&&(pt.data=ot.data),N[W]=pt,H++}r.attributes=N,r.attributesNum=H,r.index=U}function _(){const S=r.newAttributes;for(let C=0,L=S.length;C<L;C++)S[C]=0}function g(S){p(S,0)}function p(S,C){const L=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;L[S]=1,U[S]===0&&(i.enableVertexAttribArray(S),U[S]=1),N[S]!==C&&(i.vertexAttribDivisor(S,C),N[S]=C)}function y(){const S=r.newAttributes,C=r.enabledAttributes;for(let L=0,U=C.length;L<U;L++)C[L]!==S[L]&&(i.disableVertexAttribArray(L),C[L]=0)}function x(S,C,L,U,N,B,H){H===!0?i.vertexAttribIPointer(S,C,L,N,B):i.vertexAttribPointer(S,C,L,U,N,B)}function v(S,C,L,U){_();const N=U.attributes,B=L.getAttributes(),H=C.defaultAttributeValues;for(const $ in B){const W=B[$];if(W.location>=0){let et=N[$];if(et===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(et=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(et=S.instanceColor)),et!==void 0){const ot=et.normalized,pt=et.itemSize,Ut=t.get(et);if(Ut===void 0)continue;const Wt=Ut.buffer,jt=Ut.type,Mt=Ut.bytesPerElement,Y=jt===i.INT||jt===i.UNSIGNED_INT||et.gpuType===Ec;if(et.isInterleavedBufferAttribute){const K=et.data,ft=K.stride,Tt=et.offset;if(K.isInstancedInterleavedBuffer){for(let gt=0;gt<W.locationSize;gt++)p(W.location+gt,K.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let gt=0;gt<W.locationSize;gt++)g(W.location+gt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let gt=0;gt<W.locationSize;gt++)x(W.location+gt,pt/W.locationSize,jt,ot,ft*Mt,(Tt+pt/W.locationSize*gt)*Mt,Y)}else{if(et.isInstancedBufferAttribute){for(let K=0;K<W.locationSize;K++)p(W.location+K,et.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let K=0;K<W.locationSize;K++)g(W.location+K);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let K=0;K<W.locationSize;K++)x(W.location+K,pt/W.locationSize,jt,ot,pt*Mt,pt/W.locationSize*K*Mt,Y)}}else if(H!==void 0){const ot=H[$];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(W.location,ot);break;case 3:i.vertexAttrib3fv(W.location,ot);break;case 4:i.vertexAttrib4fv(W.location,ot);break;default:i.vertexAttrib1fv(W.location,ot)}}}}y()}function M(){A();for(const S in n){const C=n[S];for(const L in C){const U=C[L];for(const N in U)u(U[N].object),delete U[N];delete C[L]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const L in C){const U=C[L];for(const N in U)u(U[N].object),delete U[N];delete C[L]}delete n[S.id]}function b(S){for(const C in n){const L=n[C];if(L[S.id]===void 0)continue;const U=L[S.id];for(const N in U)u(U[N].object),delete U[N];delete L[S.id]}}function A(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function H0(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];e.update(d,n,1)}function l(c,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_]*f[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function V0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==rn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const A=b===Mr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Tn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==In&&!A)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:M,maxSamples:E}}function G0(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new jn,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{const y=r?0:n,x=y*4;let v=p.clippingState||null;l.value=v,v=u(m,f,x,d);for(let M=0;M!==x;++M)v[M]=e[M];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,m){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,v=d;x!==_;++x,v+=4)o.copy(h[x]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function W0(i){let t=new WeakMap;function e(o,a){return a===dr?o.mapping=Cs:a===Ml&&(o.mapping=Ps),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===dr||a===Ml)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Bp(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ss=4,Du=[.125,.215,.35,.446,.526,.582],Vi=20,Aa=new Wf,Iu=new Pt;let Ra=null,Ca=0,Pa=0,La=!1;const ki=(1+Math.sqrt(5))/2,us=1/ki,Uu=[new P(-ki,us,0),new P(ki,us,0),new P(-us,0,ki),new P(us,0,ki),new P(0,ki,-us),new P(0,ki,us),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],X0=new P;class Nu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=X0}=r;Ra=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ra,Ca,Pa),this._renderer.xr.enabled=La,t.scissorTest=!1,Yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ra=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:Mr,format:rn,colorSpace:Ls,depthBuffer:!1},s=Fu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q0(r)),this._blurMaterial=Y0(r,t,e)}return s}_compileMaterial(t){const e=new Xe(this._lodPlanes[0],t);this._renderer.compile(e,Aa)}_sceneToCubeUV(t,e,n,s,r){const l=new nn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Iu),h.toneMapping=di,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const _=new Go({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),g=new Xe(new Qn,_);let p=!1;const y=t.background;y?y.isColor&&(_.color.copy(y),t.background=null,p=!0):(_.color.copy(Iu),p=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[x],r.y,r.z)):v===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[x]));const M=this._cubeSize;Yr(s,v*M,x>2?M:0,M,M),h.setRenderTarget(s),p&&h.render(g,l),h.render(t,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Cs||t.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Yr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Aa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Uu[(s-r-1)%Uu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Xe(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Vi-1),_=r/m,g=isFinite(r)?1+Math.floor(u*_):Vi;g>Vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Vi}`);const p=[];let y=0;for(let b=0;b<Vi;++b){const A=b/_,w=Math.exp(-A*A/2);p.push(w),b===0?y+=w:b<g&&(y+=2*w)}for(let b=0;b<p.length;b++)p[b]=p[b]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-n;const v=this._sizeLods[s],M=3*v*(s>x-Ss?s-x+Ss:0),E=4*(this._cubeSize-v);Yr(e,M,E,3*v,2*v),l.setRenderTarget(e),l.render(h,Aa)}}function q0(i){const t=[],e=[],n=[];let s=i;const r=i-Ss+1+Du.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ss?l=Du[o-i+Ss-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,_=3,g=2,p=1,y=new Float32Array(_*m*d),x=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let E=0;E<d;E++){const b=E%3*2/3-1,A=E>2?0:-1,w=[b,A,0,b+2/3,A,0,b+2/3,A+1,0,b,A,0,b+2/3,A+1,0,b,A+1,0];y.set(w,_*m*E),x.set(f,g*m*E);const S=[E,E,E,E,E,E];v.set(S,p*m*E)}const M=new Ze;M.setAttribute("position",new he(y,_)),M.setAttribute("uv",new he(x,g)),M.setAttribute("faceIndex",new he(v,p)),t.push(M),s>Ss&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fu(i,t,e){const n=new Yi(i,t,e);return n.texture.mapping=Vo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Y0(i,t,e){const n=new Float32Array(Vi),s=new P(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zc(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Bu(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zc(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Ou(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function zc(){return`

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
	`}function $0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===dr||l===Ml,u=l===Cs||l===Ps;if(c||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Nu(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Nu(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function j0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&vr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function K0(i,t,e,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(h){const f=[],d=h.index,m=h.attributes.position;let _=0;if(d!==null){const y=d.array;_=d.version;for(let x=0,v=y.length;x<v;x+=3){const M=y[x+0],E=y[x+1],b=y[x+2];f.push(M,E,E,b,b,M)}}else if(m!==void 0){const y=m.array;_=m.version;for(let x=0,v=y.length/3-1;x<v;x+=3){const M=x+0,E=x+1,b=x+2;f.push(M,E,E,b,b,M)}}else return;const g=new(Cf(f)?If:Df)(f,1);g.version=_;const p=r.get(h);p&&t.remove(p),r.set(h,g)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Z0(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function u(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function h(f,d,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*_[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function J0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Q0(i,t,e){const n=new WeakMap,s=new Jt;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var d=S;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let M=a.attributes.position.count*v,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const b=new Float32Array(M*E*4*h),A=new Uc(b,M,E,h);A.type=In,A.needsUpdate=!0;const w=v*4;for(let C=0;C<h;C++){const L=p[C],U=y[C],N=x[C],B=M*E*4*C;for(let H=0;H<L.count;H++){const $=H*w;m===!0&&(s.fromBufferAttribute(L,H),b[B+$+0]=s.x,b[B+$+1]=s.y,b[B+$+2]=s.z,b[B+$+3]=0),_===!0&&(s.fromBufferAttribute(U,H),b[B+$+4]=s.x,b[B+$+5]=s.y,b[B+$+6]=s.z,b[B+$+7]=0),g===!0&&(s.fromBufferAttribute(N,H),b[B+$+8]=s.x,b[B+$+9]=s.y,b[B+$+10]=s.z,b[B+$+11]=N.itemSize===4?s.w:1)}}f={count:h,texture:A,size:new Bt(M,E)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function t_(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const qf=new ke,zu=new kf(1,1),Yf=new Uc,$f=new yp,jf=new Ff,ku=[],Hu=[],Vu=new Float32Array(16),Gu=new Float32Array(9),Wu=new Float32Array(4);function Os(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=ku[s];if(r===void 0&&(r=new Float32Array(s),ku[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xo(i,t){let e=Hu[t];e===void 0&&(e=new Int32Array(t),Hu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function e_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function n_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function i_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function s_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function r_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Wu.set(n),i.uniformMatrix2fv(this.addr,!1,Wu),Ae(e,n)}}function o_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Gu.set(n),i.uniformMatrix3fv(this.addr,!1,Gu),Ae(e,n)}}function a_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Vu.set(n),i.uniformMatrix4fv(this.addr,!1,Vu),Ae(e,n)}}function l_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function c_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function u_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function h_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function f_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function d_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function p_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function m_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function g_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zu.compareFunction=Rf,r=zu):r=qf,e.setTexture2D(t||r,s)}function __(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$f,s)}function v_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||jf,s)}function x_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yf,s)}function y_(i){switch(i){case 5126:return e_;case 35664:return n_;case 35665:return i_;case 35666:return s_;case 35674:return r_;case 35675:return o_;case 35676:return a_;case 5124:case 35670:return l_;case 35667:case 35671:return c_;case 35668:case 35672:return u_;case 35669:case 35673:return h_;case 5125:return f_;case 36294:return d_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return x_}}function M_(i,t){i.uniform1fv(this.addr,t)}function S_(i,t){const e=Os(t,this.size,2);i.uniform2fv(this.addr,e)}function b_(i,t){const e=Os(t,this.size,3);i.uniform3fv(this.addr,e)}function w_(i,t){const e=Os(t,this.size,4);i.uniform4fv(this.addr,e)}function E_(i,t){const e=Os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function T_(i,t){const e=Os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function A_(i,t){const e=Os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function R_(i,t){i.uniform1iv(this.addr,t)}function C_(i,t){i.uniform2iv(this.addr,t)}function P_(i,t){i.uniform3iv(this.addr,t)}function L_(i,t){i.uniform4iv(this.addr,t)}function D_(i,t){i.uniform1uiv(this.addr,t)}function I_(i,t){i.uniform2uiv(this.addr,t)}function U_(i,t){i.uniform3uiv(this.addr,t)}function N_(i,t){i.uniform4uiv(this.addr,t)}function F_(i,t,e){const n=this.cache,s=t.length,r=Xo(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||qf,r[o])}function B_(i,t,e){const n=this.cache,s=t.length,r=Xo(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||$f,r[o])}function O_(i,t,e){const n=this.cache,s=t.length,r=Xo(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||jf,r[o])}function z_(i,t,e){const n=this.cache,s=t.length,r=Xo(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Yf,r[o])}function k_(i){switch(i){case 5126:return M_;case 35664:return S_;case 35665:return b_;case 35666:return w_;case 35674:return E_;case 35675:return T_;case 35676:return A_;case 5124:case 35670:return R_;case 35667:case 35671:return C_;case 35668:case 35672:return P_;case 35669:case 35673:return L_;case 5125:return D_;case 36294:return I_;case 36295:return U_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return z_}}class H_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=y_(e.type)}}class V_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=k_(e.type)}}class G_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Da=/(\w+)(\])?(\[|\.)?/g;function Xu(i,t){i.seq.push(t),i.map[t.id]=t}function W_(i,t,e){const n=i.name,s=n.length;for(Da.lastIndex=0;;){const r=Da.exec(n),o=Da.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Xu(e,c===void 0?new H_(a,i,t):new V_(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new G_(a),Xu(e,h)),e=h}}}class Co{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);W_(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function qu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const X_=37297;let q_=0;function Y_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Yu=new kt;function $_(i){$t._getMatrix(Yu,$t.workingColorSpace,i);const t=`mat3( ${Yu.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case Uo:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $u(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Y_(i.getShaderSource(t),a)}else return r}function j_(i,t){const e=$_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function K_(i,t){let e;switch(t){case $d:e="Linear";break;case jd:e="Reinhard";break;case Kd:e="Cineon";break;case Zd:e="ACESFilmic";break;case Qd:e="AgX";break;case tp:e="Neutral";break;case Jd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const $r=new P;function Z_(){$t.getLuminanceCoefficients($r);const i=$r.x.toFixed(4),t=$r.y.toFixed(4),e=$r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function Q_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function tv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ar(i){return i!==""}function ju(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ku(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(i){return i.replace(ev,iv)}const nv=new Map;function iv(i,t){let e=zt[t];if(e===void 0){const n=nv.get(t);if(n!==void 0)e=zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return tc(e)}const sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(i){return i.replace(sv,rv)}function rv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ju(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function ov(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===vf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Cd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function av(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cs:case Ps:t="ENVMAP_TYPE_CUBE";break;case Vo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ps:t="ENVMAP_MODE_REFRACTION";break}return t}function cv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bc:t="ENVMAP_BLENDING_MULTIPLY";break;case qd:t="ENVMAP_BLENDING_MIX";break;case Yd:t="ENVMAP_BLENDING_ADD";break}return t}function uv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function hv(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=ov(e),c=av(e),u=lv(e),h=cv(e),f=uv(e),d=J_(e),m=Q_(r),_=s.createProgram();let g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ar).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ar).join(`
`),p.length>0&&(p+=`
`)):(g=[Ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),p=[Ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?zt.tonemapping_pars_fragment:"",e.toneMapping!==di?K_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,j_("linearToOutputTexel",e.outputColorSpace),Z_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ar).join(`
`)),o=tc(o),o=ju(o,e),o=Ku(o,e),a=tc(a),a=ju(a,e),a=Ku(a,e),o=Zu(o),a=Zu(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===au?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+g+o,v=y+p+a,M=qu(s,s.VERTEX_SHADER,x),E=qu(s,s.FRAGMENT_SHADER,v);s.attachShader(_,M),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(C){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(E)||"",B=L.trim(),H=U.trim(),$=N.trim();let W=!0,et=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,E);else{const ot=$u(s,M,"vertex"),pt=$u(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+ot+`
`+pt)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(H===""||$==="")&&(et=!1);et&&(C.diagnostics={runnable:W,programLog:B,vertexShader:{log:H,prefix:g},fragmentShader:{log:$,prefix:p}})}s.deleteShader(M),s.deleteShader(E),A=new Co(s,_),w=tv(s,_)}let A;this.getUniforms=function(){return A===void 0&&b(this),A};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,X_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=E,this}let fv=0;class dv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new pv(t),e.set(t,n)),n}}class pv{constructor(t){this.id=fv++,this.code=t,this.usedTimes=0}}function mv(i,t,e,n,s,r,o){const a=new Pf,l=new dv,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,S,C,L,U){const N=L.fog,B=U.geometry,H=w.isMeshStandardMaterial?L.environment:null,$=(w.isMeshStandardMaterial?e:t).get(w.envMap||H),W=$&&$.mapping===Vo?$.image.height:null,et=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const ot=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,pt=ot!==void 0?ot.length:0;let Ut=0;B.morphAttributes.position!==void 0&&(Ut=1),B.morphAttributes.normal!==void 0&&(Ut=2),B.morphAttributes.color!==void 0&&(Ut=3);let Wt,jt,Mt,Y;if(et){const Zt=Pn[et];Wt=Zt.vertexShader,jt=Zt.fragmentShader}else Wt=w.vertexShader,jt=w.fragmentShader,l.update(w),Mt=l.getVertexShaderID(w),Y=l.getFragmentShaderID(w);const K=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),Tt=U.isInstancedMesh===!0,gt=U.isBatchedMesh===!0,Ot=!!w.map,Kt=!!w.matcap,I=!!$,ie=!!w.aoMap,Rt=!!w.lightMap,Et=!!w.bumpMap,dt=!!w.normalMap,Qt=!!w.displacementMap,_t=!!w.emissiveMap,Nt=!!w.metalnessMap,ve=!!w.roughnessMap,ae=w.anisotropy>0,D=w.clearcoat>0,T=w.dispersion>0,k=w.iridescence>0,X=w.sheen>0,Z=w.transmission>0,q=ae&&!!w.anisotropyMap,St=D&&!!w.clearcoatMap,nt=D&&!!w.clearcoatNormalMap,vt=D&&!!w.clearcoatRoughnessMap,xt=k&&!!w.iridescenceMap,Q=k&&!!w.iridescenceThicknessMap,lt=X&&!!w.sheenColorMap,ct=X&&!!w.sheenRoughnessMap,ht=!!w.specularMap,st=!!w.specularColorMap,Dt=!!w.specularIntensityMap,F=Z&&!!w.transmissionMap,it=Z&&!!w.thicknessMap,rt=!!w.gradientMap,yt=!!w.alphaMap,J=w.alphaTest>0,j=!!w.alphaHash,wt=!!w.extensions;let Ft=di;w.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ft=i.toneMapping);const re={shaderID:et,shaderType:w.type,shaderName:w.name,vertexShader:Wt,fragmentShader:jt,defines:w.defines,customVertexShaderID:Mt,customFragmentShaderID:Y,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:gt,batchingColor:gt&&U._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&U.instanceColor!==null,instancingMorph:Tt&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ls,alphaToCoverage:!!w.alphaToCoverage,map:Ot,matcap:Kt,envMap:I,envMapMode:I&&$.mapping,envMapCubeUVHeight:W,aoMap:ie,lightMap:Rt,bumpMap:Et,normalMap:dt,displacementMap:f&&Qt,emissiveMap:_t,normalMapObjectSpace:dt&&w.normalMapType===sp,normalMapTangentSpace:dt&&w.normalMapType===Lc,metalnessMap:Nt,roughnessMap:ve,anisotropy:ae,anisotropyMap:q,clearcoat:D,clearcoatMap:St,clearcoatNormalMap:nt,clearcoatRoughnessMap:vt,dispersion:T,iridescence:k,iridescenceMap:xt,iridescenceThicknessMap:Q,sheen:X,sheenColorMap:lt,sheenRoughnessMap:ct,specularMap:ht,specularColorMap:st,specularIntensityMap:Dt,transmission:Z,transmissionMap:F,thicknessMap:it,gradientMap:rt,opaque:w.transparent===!1&&w.blending===Ts&&w.alphaToCoverage===!1,alphaMap:yt,alphaTest:J,alphaHash:j,combine:w.combine,mapUv:Ot&&_(w.map.channel),aoMapUv:ie&&_(w.aoMap.channel),lightMapUv:Rt&&_(w.lightMap.channel),bumpMapUv:Et&&_(w.bumpMap.channel),normalMapUv:dt&&_(w.normalMap.channel),displacementMapUv:Qt&&_(w.displacementMap.channel),emissiveMapUv:_t&&_(w.emissiveMap.channel),metalnessMapUv:Nt&&_(w.metalnessMap.channel),roughnessMapUv:ve&&_(w.roughnessMap.channel),anisotropyMapUv:q&&_(w.anisotropyMap.channel),clearcoatMapUv:St&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:nt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:ct&&_(w.sheenRoughnessMap.channel),specularMapUv:ht&&_(w.specularMap.channel),specularColorMapUv:st&&_(w.specularColorMap.channel),specularIntensityMapUv:Dt&&_(w.specularIntensityMap.channel),transmissionMapUv:F&&_(w.transmissionMap.channel),thicknessMapUv:it&&_(w.thicknessMap.channel),alphaMapUv:yt&&_(w.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(dt||ae),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(Ot||yt),fog:!!N,useFog:w.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ft,skinning:U.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Ut,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ft,decodeVideoTexture:Ot&&w.map.isVideoTexture===!0&&$t.getTransfer(w.map.colorSpace)===ee,decodeVideoTextureEmissive:_t&&w.emissiveMap.isVideoTexture===!0&&$t.getTransfer(w.emissiveMap.colorSpace)===ee,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===We,flipSided:w.side===ze,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:wt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&w.extensions.multiDraw===!0||gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function p(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const C in w.defines)S.push(C),S.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(y(S,w),x(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function y(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function x(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){const S=m[w.type];let C;if(S){const L=Pn[S];C=Ip.clone(L.uniforms)}else C=w.uniforms;return C}function M(w,S){let C;for(let L=0,U=u.length;L<U;L++){const N=u[L];if(N.cacheKey===S){C=N,++C.usedTimes;break}}return C===void 0&&(C=new hv(i,S,w,r),u.push(C)),C}function E(w){if(--w.usedTimes===0){const S=u.indexOf(w);u[S]=u[u.length-1],u.pop(),w.destroy()}}function b(w){l.remove(w)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:M,releaseProgram:E,releaseShaderCache:b,programs:u,dispose:A}}function gv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _v(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Qu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function th(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,m,_,g){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:_,group:g},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=_,p.group=g),t++,p}function a(h,f,d,m,_,g){const p=o(h,f,d,m,_,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(h,f,d,m,_,g){const p=o(h,f,d,m,_,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||_v),n.length>1&&n.sort(f||Qu),s.length>1&&s.sort(f||Qu)}function u(){for(let h=t,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function vv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new th,i.set(n,[o])):s>=r.length?(o=new th,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function xv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Pt};break;case"SpotLight":e={position:new P,direction:new P,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function yv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Mv=0;function Sv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function bv(i){const t=new xv,e=yv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const s=new P,r=new Vt,o=new Vt;function a(c){let u=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,y=0,x=0,v=0,M=0,E=0,b=0;c.sort(Sv);for(let w=0,S=c.length;w<S;w++){const C=c[w],L=C.color,U=C.intensity,N=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=L.r*U,h+=L.g*U,f+=L.b*U;else if(C.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(C.sh.coefficients[H],U);b++}else if(C.isDirectionalLight){const H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const $=C.shadow,W=e.get(C);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=C.shadow.matrix,y++}n.directional[d]=H,d++}else if(C.isSpotLight){const H=t.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(L).multiplyScalar(U),H.distance=N,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,n.spot[_]=H;const $=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,$.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[_]=$.matrix,C.castShadow){const W=e.get(C);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=B,v++}_++}else if(C.isRectAreaLight){const H=t.get(C);H.color.copy(L).multiplyScalar(U),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=H,g++}else if(C.isPointLight){const H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){const $=C.shadow,W=e.get(C);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,W.shadowCameraNear=$.camera.near,W.shadowCameraFar=$.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=C.shadow.matrix,x++}n.point[m]=H,m++}else if(C.isHemisphereLight){const H=t.get(C);H.skyColor.copy(C.color).multiplyScalar(U),H.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=H,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==d||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==y||A.numPointShadows!==x||A.numSpotShadows!==v||A.numSpotMaps!==M||A.numLightProbes!==b)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=b,A.directionalLength=d,A.pointLength=m,A.spotLength=_,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=y,A.numPointShadows=x,A.numSpotShadows=v,A.numSpotMaps=M,A.numLightProbes=b,n.version=Mv++)}function l(c,u){let h=0,f=0,d=0,m=0,_=0;const g=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const x=c[p];if(x.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(x.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function eh(i){const t=new bv(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function wv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new eh(i),t.set(s,[a])):r>=o.length?(a=new eh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tv=`uniform sampler2D shadow_pass;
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
}`;function Av(i,t,e){let n=new Wo;const s=new Bt,r=new Bt,o=new Jt,a=new qp({depthPacking:ip}),l=new Yp,c={},u=e.maxTextureSize,h={[En]:ze,[ze]:En,[We]:We},f=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Ev,fragmentShader:Tv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Ze;m.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Xe(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vf;let p=this.type;this.render=function(E,b,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const w=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(fi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const U=p!==Yn&&this.type===Yn,N=p===Yn&&this.type!==Yn;for(let B=0,H=E.length;B<H;B++){const $=E[B],W=$.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const et=W.getFrameExtents();if(s.multiply(et),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/et.x),s.x=r.x*et.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/et.y),s.y=r.y*et.y,W.mapSize.y=r.y)),W.map===null||U===!0||N===!0){const pt=this.type!==Yn?{minFilter:qe,magFilter:qe}:{};W.map!==null&&W.map.dispose(),W.map=new Yi(s.x,s.y,pt),W.map.texture.name=$.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const ot=W.getViewportCount();for(let pt=0;pt<ot;pt++){const Ut=W.getViewport(pt);o.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),L.viewport(o),W.updateMatrices($,pt),n=W.getFrustum(),v(b,A,W.camera,$,this.type)}W.isPointLightShadow!==!0&&this.type===Yn&&y(W,A),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,S,C)};function y(E,b){const A=t.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Yi(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(b,null,A,f,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(b,null,A,d,_,null)}function x(E,b,A,w){let S=null;const C=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)S=C;else if(S=A.isPointLight===!0?l:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const L=S.uuid,U=b.uuid;let N=c[L];N===void 0&&(N={},c[L]=N);let B=N[U];B===void 0&&(B=S.clone(),N[U]=B,b.addEventListener("dispose",M)),S=B}if(S.visible=b.visible,S.wireframe=b.wireframe,w===Yn?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:h[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const L=i.properties.get(S);L.light=A}return S}function v(E,b,A,w,S){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Yn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const U=t.update(E),N=E.material;if(Array.isArray(N)){const B=U.groups;for(let H=0,$=B.length;H<$;H++){const W=B[H],et=N[W.materialIndex];if(et&&et.visible){const ot=x(E,et,w,S);E.onBeforeShadow(i,E,b,A,U,ot,W),i.renderBufferDirect(A,null,U,ot,E,W),E.onAfterShadow(i,E,b,A,U,ot,W)}}}else if(N.visible){const B=x(E,N,w,S);E.onBeforeShadow(i,E,b,A,U,B,null),i.renderBufferDirect(A,null,U,B,E,null),E.onAfterShadow(i,E,b,A,U,B,null)}}const L=E.children;for(let U=0,N=L.length;U<N;U++)v(L[U],b,A,w,S)}function M(E){E.target.removeEventListener("dispose",M);for(const A in c){const w=c[A],S=E.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const Rv={[pl]:ml,[gl]:xl,[_l]:yl,[Rs]:vl,[ml]:pl,[xl]:gl,[yl]:_l,[vl]:Rs};function Cv(i,t){function e(){let F=!1;const it=new Jt;let rt=null;const yt=new Jt(0,0,0,0);return{setMask:function(J){rt!==J&&!F&&(i.colorMask(J,J,J,J),rt=J)},setLocked:function(J){F=J},setClear:function(J,j,wt,Ft,re){re===!0&&(J*=Ft,j*=Ft,wt*=Ft),it.set(J,j,wt,Ft),yt.equals(it)===!1&&(i.clearColor(J,j,wt,Ft),yt.copy(it))},reset:function(){F=!1,rt=null,yt.set(-1,0,0,0)}}}function n(){let F=!1,it=!1,rt=null,yt=null,J=null;return{setReversed:function(j){if(it!==j){const wt=t.get("EXT_clip_control");j?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),it=j;const Ft=J;J=null,this.setClear(Ft)}},getReversed:function(){return it},setTest:function(j){j?K(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(j){rt!==j&&!F&&(i.depthMask(j),rt=j)},setFunc:function(j){if(it&&(j=Rv[j]),yt!==j){switch(j){case pl:i.depthFunc(i.NEVER);break;case ml:i.depthFunc(i.ALWAYS);break;case gl:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case _l:i.depthFunc(i.EQUAL);break;case vl:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=j}},setLocked:function(j){F=j},setClear:function(j){J!==j&&(it&&(j=1-j),i.clearDepth(j),J=j)},reset:function(){F=!1,rt=null,yt=null,J=null,it=!1}}}function s(){let F=!1,it=null,rt=null,yt=null,J=null,j=null,wt=null,Ft=null,re=null;return{setTest:function(Zt){F||(Zt?K(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(Zt){it!==Zt&&!F&&(i.stencilMask(Zt),it=Zt)},setFunc:function(Zt,On,Rn){(rt!==Zt||yt!==On||J!==Rn)&&(i.stencilFunc(Zt,On,Rn),rt=Zt,yt=On,J=Rn)},setOp:function(Zt,On,Rn){(j!==Zt||wt!==On||Ft!==Rn)&&(i.stencilOp(Zt,On,Rn),j=Zt,wt=On,Ft=Rn)},setLocked:function(Zt){F=Zt},setClear:function(Zt){re!==Zt&&(i.clearStencil(Zt),re=Zt)},reset:function(){F=!1,it=null,rt=null,yt=null,J=null,j=null,wt=null,Ft=null,re=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,y=null,x=null,v=null,M=null,E=null,b=new Pt(0,0,0),A=0,w=!1,S=null,C=null,L=null,U=null,N=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,$=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=$>=2);let et=null,ot={};const pt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),Wt=new Jt().fromArray(pt),jt=new Jt().fromArray(Ut);function Mt(F,it,rt,yt){const J=new Uint8Array(4),j=i.createTexture();i.bindTexture(F,j),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<rt;wt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,J):i.texImage2D(it+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,J);return j}const Y={};Y[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Rs),Et(!1),dt(iu),K(i.CULL_FACE),ie(fi);function K(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function ft(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Tt(F,it){return h[F]!==it?(i.bindFramebuffer(F,it),h[F]=it,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=it),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=it),!0):!1}function gt(F,it){let rt=d,yt=!1;if(F){rt=f.get(it),rt===void 0&&(rt=[],f.set(it,rt));const J=F.textures;if(rt.length!==J.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let j=0,wt=J.length;j<wt;j++)rt[j]=i.COLOR_ATTACHMENT0+j;rt.length=J.length,yt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,yt=!0);yt&&i.drawBuffers(rt)}function Ot(F){return m!==F?(i.useProgram(F),m=F,!0):!1}const Kt={[Hi]:i.FUNC_ADD,[Pd]:i.FUNC_SUBTRACT,[Ld]:i.FUNC_REVERSE_SUBTRACT};Kt[Dd]=i.MIN,Kt[Id]=i.MAX;const I={[Ud]:i.ZERO,[fl]:i.ONE,[Nd]:i.SRC_COLOR,[dl]:i.SRC_ALPHA,[Hd]:i.SRC_ALPHA_SATURATE,[zd]:i.DST_COLOR,[Bd]:i.DST_ALPHA,[Fd]:i.ONE_MINUS_SRC_COLOR,[fr]:i.ONE_MINUS_SRC_ALPHA,[kd]:i.ONE_MINUS_DST_COLOR,[Od]:i.ONE_MINUS_DST_ALPHA,[Vd]:i.CONSTANT_COLOR,[Gd]:i.ONE_MINUS_CONSTANT_COLOR,[Wd]:i.CONSTANT_ALPHA,[Xd]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(F,it,rt,yt,J,j,wt,Ft,re,Zt){if(F===fi){_===!0&&(ft(i.BLEND),_=!1);return}if(_===!1&&(K(i.BLEND),_=!0),F!==xf){if(F!==g||Zt!==w){if((p!==Hi||v!==Hi)&&(i.blendEquation(i.FUNC_ADD),p=Hi,v=Hi),Zt)switch(F){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hr:i.blendFunc(i.ONE,i.ONE);break;case su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ru:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case su:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ru:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,x=null,M=null,E=null,b.set(0,0,0),A=0,g=F,w=Zt}return}J=J||it,j=j||rt,wt=wt||yt,(it!==p||J!==v)&&(i.blendEquationSeparate(Kt[it],Kt[J]),p=it,v=J),(rt!==y||yt!==x||j!==M||wt!==E)&&(i.blendFuncSeparate(I[rt],I[yt],I[j],I[wt]),y=rt,x=yt,M=j,E=wt),(Ft.equals(b)===!1||re!==A)&&(i.blendColor(Ft.r,Ft.g,Ft.b,re),b.copy(Ft),A=re),g=F,w=!1}function Rt(F,it){F.side===We?ft(i.CULL_FACE):K(i.CULL_FACE);let rt=F.side===ze;it&&(rt=!rt),Et(rt),F.blending===Ts&&F.transparent===!1?ie(fi):ie(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const yt=F.stencilWrite;a.setTest(yt),yt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),_t(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(F){S!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),S=F)}function dt(F){F!==Ad?(K(i.CULL_FACE),F!==C&&(F===iu?i.cullFace(i.BACK):F===Rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),C=F}function Qt(F){F!==L&&(H&&i.lineWidth(F),L=F)}function _t(F,it,rt){F?(K(i.POLYGON_OFFSET_FILL),(U!==it||N!==rt)&&(i.polygonOffset(it,rt),U=it,N=rt)):ft(i.POLYGON_OFFSET_FILL)}function Nt(F){F?K(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function ve(F){F===void 0&&(F=i.TEXTURE0+B-1),et!==F&&(i.activeTexture(F),et=F)}function ae(F,it,rt){rt===void 0&&(et===null?rt=i.TEXTURE0+B-1:rt=et);let yt=ot[rt];yt===void 0&&(yt={type:void 0,texture:void 0},ot[rt]=yt),(yt.type!==F||yt.texture!==it)&&(et!==rt&&(i.activeTexture(rt),et=rt),i.bindTexture(F,it||Y[F]),yt.type=F,yt.texture=it)}function D(){const F=ot[et];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xt(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(F){Wt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Wt.copy(F))}function ct(F){jt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),jt.copy(F))}function ht(F,it){let rt=c.get(it);rt===void 0&&(rt=new WeakMap,c.set(it,rt));let yt=rt.get(F);yt===void 0&&(yt=i.getUniformBlockIndex(it,F.name),rt.set(F,yt))}function st(F,it){const yt=c.get(it).get(F);l.get(it)!==yt&&(i.uniformBlockBinding(it,yt,F.__bindingPointIndex),l.set(it,yt))}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},et=null,ot={},h={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,y=null,x=null,v=null,M=null,E=null,b=new Pt(0,0,0),A=0,w=!1,S=null,C=null,L=null,U=null,N=null,Wt.set(0,0,i.canvas.width,i.canvas.height),jt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:ft,bindFramebuffer:Tt,drawBuffers:gt,useProgram:Ot,setBlending:ie,setMaterial:Rt,setFlipSided:Et,setCullFace:dt,setLineWidth:Qt,setPolygonOffset:_t,setScissorTest:Nt,activeTexture:ve,bindTexture:ae,unbindTexture:D,compressedTexImage2D:T,compressedTexImage3D:k,texImage2D:xt,texImage3D:Q,updateUBOMapping:ht,uniformBlockBinding:st,texStorage2D:nt,texStorage3D:vt,texSubImage2D:X,texSubImage3D:Z,compressedTexSubImage2D:q,compressedTexSubImage3D:St,scissor:lt,viewport:ct,reset:Dt}}function Pv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,T){return d?new OffscreenCanvas(D,T):Fo("canvas")}function _(D,T,k){let X=1;const Z=ae(D);if((Z.width>k||Z.height>k)&&(X=k/Math.max(Z.width,Z.height)),X<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const q=Math.floor(X*Z.width),St=Math.floor(X*Z.height);h===void 0&&(h=m(q,St));const nt=T?m(q,St):h;return nt.width=q,nt.height=St,nt.getContext("2d").drawImage(D,0,0,q,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+q+"x"+St+")."),nt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(D,T,k,X,Z=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let q=T;if(T===i.RED&&(k===i.FLOAT&&(q=i.R32F),k===i.HALF_FLOAT&&(q=i.R16F),k===i.UNSIGNED_BYTE&&(q=i.R8)),T===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.R8UI),k===i.UNSIGNED_SHORT&&(q=i.R16UI),k===i.UNSIGNED_INT&&(q=i.R32UI),k===i.BYTE&&(q=i.R8I),k===i.SHORT&&(q=i.R16I),k===i.INT&&(q=i.R32I)),T===i.RG&&(k===i.FLOAT&&(q=i.RG32F),k===i.HALF_FLOAT&&(q=i.RG16F),k===i.UNSIGNED_BYTE&&(q=i.RG8)),T===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RG8UI),k===i.UNSIGNED_SHORT&&(q=i.RG16UI),k===i.UNSIGNED_INT&&(q=i.RG32UI),k===i.BYTE&&(q=i.RG8I),k===i.SHORT&&(q=i.RG16I),k===i.INT&&(q=i.RG32I)),T===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(q=i.RGB16UI),k===i.UNSIGNED_INT&&(q=i.RGB32UI),k===i.BYTE&&(q=i.RGB8I),k===i.SHORT&&(q=i.RGB16I),k===i.INT&&(q=i.RGB32I)),T===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),k===i.UNSIGNED_INT&&(q=i.RGBA32UI),k===i.BYTE&&(q=i.RGBA8I),k===i.SHORT&&(q=i.RGBA16I),k===i.INT&&(q=i.RGBA32I)),T===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),T===i.RGBA){const St=Z?Uo:$t.getTransfer(X);k===i.FLOAT&&(q=i.RGBA32F),k===i.HALF_FLOAT&&(q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(q=St===ee?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(D,T){let k;return D?T===null||T===qi||T===mr?k=i.DEPTH24_STENCIL8:T===In?k=i.DEPTH32F_STENCIL8:T===pr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qi||T===mr?k=i.DEPTH_COMPONENT24:T===In?k=i.DEPTH_COMPONENT32F:T===pr&&(k=i.DEPTH_COMPONENT16),k}function M(D,T){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==qe&&D.minFilter!==hn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function E(D){const T=D.target;T.removeEventListener("dispose",E),A(T),T.isVideoTexture&&u.delete(T)}function b(D){const T=D.target;T.removeEventListener("dispose",b),S(T)}function A(D){const T=n.get(D);if(T.__webglInit===void 0)return;const k=D.source,X=f.get(k);if(X){const Z=X[T.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&w(D),Object.keys(X).length===0&&f.delete(k)}n.remove(D)}function w(D){const T=n.get(D);i.deleteTexture(T.__webglTexture);const k=D.source,X=f.get(k);delete X[T.__cacheKey],o.memory.textures--}function S(D){const T=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(T.__webglFramebuffer[X]))for(let Z=0;Z<T.__webglFramebuffer[X].length;Z++)i.deleteFramebuffer(T.__webglFramebuffer[X][Z]);else i.deleteFramebuffer(T.__webglFramebuffer[X]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[X])}else{if(Array.isArray(T.__webglFramebuffer))for(let X=0;X<T.__webglFramebuffer.length;X++)i.deleteFramebuffer(T.__webglFramebuffer[X]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let X=0;X<T.__webglColorRenderbuffer.length;X++)T.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[X]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const k=D.textures;for(let X=0,Z=k.length;X<Z;X++){const q=n.get(k[X]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(k[X])}n.remove(D)}let C=0;function L(){C=0}function U(){const D=C;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),C+=1,D}function N(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function B(D,T){const k=n.get(D);if(D.isVideoTexture&&Nt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&k.__version!==D.version){const X=D.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(k,D,T);return}}else D.isExternalTexture&&(k.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+T)}function H(D,T){const k=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&k.__version!==D.version){Y(k,D,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+T)}function $(D,T){const k=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&k.__version!==D.version){Y(k,D,T);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+T)}function W(D,T){const k=n.get(D);if(D.version>0&&k.__version!==D.version){K(k,D,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+T)}const et={[Xi]:i.REPEAT,[Wi]:i.CLAMP_TO_EDGE,[Sl]:i.MIRRORED_REPEAT},ot={[qe]:i.NEAREST,[ep]:i.NEAREST_MIPMAP_NEAREST,[Er]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[Qo]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},pt={[rp]:i.NEVER,[hp]:i.ALWAYS,[op]:i.LESS,[Rf]:i.LEQUAL,[ap]:i.EQUAL,[up]:i.GEQUAL,[lp]:i.GREATER,[cp]:i.NOTEQUAL};function Ut(D,T){if(T.type===In&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===hn||T.magFilter===Qo||T.magFilter===Er||T.magFilter===ui||T.minFilter===hn||T.minFilter===Qo||T.minFilter===Er||T.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,et[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,et[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,et[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ot[T.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ot[T.minFilter]),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,pt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===qe||T.minFilter!==Er&&T.minFilter!==ui||T.type===In&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Wt(D,T){let k=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",E));const X=T.source;let Z=f.get(X);Z===void 0&&(Z={},f.set(X,Z));const q=N(T);if(q!==D.__cacheKey){Z[q]===void 0&&(Z[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Z[q].usedTimes++;const St=Z[D.__cacheKey];St!==void 0&&(Z[D.__cacheKey].usedTimes--,St.usedTimes===0&&w(T)),D.__cacheKey=q,D.__webglTexture=Z[q].texture}return k}function jt(D,T,k){return Math.floor(Math.floor(D/k)/T)}function Mt(D,T,k,X){const q=D.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,k,X,T.data);else{q.sort((Q,lt)=>Q.start-lt.start);let St=0;for(let Q=1;Q<q.length;Q++){const lt=q[St],ct=q[Q],ht=lt.start+lt.count,st=jt(ct.start,T.width,4),Dt=jt(lt.start,T.width,4);ct.start<=ht+1&&st===Dt&&jt(ct.start+ct.count-1,T.width,4)===st?lt.count=Math.max(lt.count,ct.start+ct.count-lt.start):(++St,q[St]=ct)}q.length=St+1;const nt=i.getParameter(i.UNPACK_ROW_LENGTH),vt=i.getParameter(i.UNPACK_SKIP_PIXELS),xt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Q=0,lt=q.length;Q<lt;Q++){const ct=q[Q],ht=Math.floor(ct.start/4),st=Math.ceil(ct.count/4),Dt=ht%T.width,F=Math.floor(ht/T.width),it=st,rt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,Dt,F,it,rt,k,X,T.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,nt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),i.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function Y(D,T,k){let X=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(X=i.TEXTURE_3D);const Z=Wt(D,T),q=T.source;e.bindTexture(X,D.__webglTexture,i.TEXTURE0+k);const St=n.get(q);if(q.version!==St.__version||Z===!0){e.activeTexture(i.TEXTURE0+k);const nt=$t.getPrimaries($t.workingColorSpace),vt=T.colorSpace===Ln?null:$t.getPrimaries(T.colorSpace),xt=T.colorSpace===Ln||nt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Q=_(T.image,!1,s.maxTextureSize);Q=ve(T,Q);const lt=r.convert(T.format,T.colorSpace),ct=r.convert(T.type);let ht=x(T.internalFormat,lt,ct,T.colorSpace,T.isVideoTexture);Ut(X,T);let st;const Dt=T.mipmaps,F=T.isVideoTexture!==!0,it=St.__version===void 0||Z===!0,rt=q.dataReady,yt=M(T,Q);if(T.isDepthTexture)ht=v(T.format===_r,T.type),it&&(F?e.texStorage2D(i.TEXTURE_2D,1,ht,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,ht,Q.width,Q.height,0,lt,ct,null));else if(T.isDataTexture)if(Dt.length>0){F&&it&&e.texStorage2D(i.TEXTURE_2D,yt,ht,Dt[0].width,Dt[0].height);for(let J=0,j=Dt.length;J<j;J++)st=Dt[J],F?rt&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,st.width,st.height,lt,ct,st.data):e.texImage2D(i.TEXTURE_2D,J,ht,st.width,st.height,0,lt,ct,st.data);T.generateMipmaps=!1}else F?(it&&e.texStorage2D(i.TEXTURE_2D,yt,ht,Q.width,Q.height),rt&&Mt(T,Q,lt,ct)):e.texImage2D(i.TEXTURE_2D,0,ht,Q.width,Q.height,0,lt,ct,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){F&&it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,ht,Dt[0].width,Dt[0].height,Q.depth);for(let J=0,j=Dt.length;J<j;J++)if(st=Dt[J],T.format!==rn)if(lt!==null)if(F){if(rt)if(T.layerUpdates.size>0){const wt=Lu(st.width,st.height,T.format,T.type);for(const Ft of T.layerUpdates){const re=st.data.subarray(Ft*wt/st.data.BYTES_PER_ELEMENT,(Ft+1)*wt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,Ft,st.width,st.height,1,lt,re)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,st.width,st.height,Q.depth,lt,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,ht,st.width,st.height,Q.depth,0,st.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,st.width,st.height,Q.depth,lt,ct,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,ht,st.width,st.height,Q.depth,0,lt,ct,st.data)}else{F&&it&&e.texStorage2D(i.TEXTURE_2D,yt,ht,Dt[0].width,Dt[0].height);for(let J=0,j=Dt.length;J<j;J++)st=Dt[J],T.format!==rn?lt!==null?F?rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,st.width,st.height,lt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,J,ht,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?rt&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,st.width,st.height,lt,ct,st.data):e.texImage2D(i.TEXTURE_2D,J,ht,st.width,st.height,0,lt,ct,st.data)}else if(T.isDataArrayTexture)if(F){if(it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,ht,Q.width,Q.height,Q.depth),rt)if(T.layerUpdates.size>0){const J=Lu(Q.width,Q.height,T.format,T.type);for(const j of T.layerUpdates){const wt=Q.data.subarray(j*J/Q.data.BYTES_PER_ELEMENT,(j+1)*J/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,Q.width,Q.height,1,lt,ct,wt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,lt,ct,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ht,Q.width,Q.height,Q.depth,0,lt,ct,Q.data);else if(T.isData3DTexture)F?(it&&e.texStorage3D(i.TEXTURE_3D,yt,ht,Q.width,Q.height,Q.depth),rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,lt,ct,Q.data)):e.texImage3D(i.TEXTURE_3D,0,ht,Q.width,Q.height,Q.depth,0,lt,ct,Q.data);else if(T.isFramebufferTexture){if(it)if(F)e.texStorage2D(i.TEXTURE_2D,yt,ht,Q.width,Q.height);else{let J=Q.width,j=Q.height;for(let wt=0;wt<yt;wt++)e.texImage2D(i.TEXTURE_2D,wt,ht,J,j,0,lt,ct,null),J>>=1,j>>=1}}else if(Dt.length>0){if(F&&it){const J=ae(Dt[0]);e.texStorage2D(i.TEXTURE_2D,yt,ht,J.width,J.height)}for(let J=0,j=Dt.length;J<j;J++)st=Dt[J],F?rt&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,lt,ct,st):e.texImage2D(i.TEXTURE_2D,J,ht,lt,ct,st);T.generateMipmaps=!1}else if(F){if(it){const J=ae(Q);e.texStorage2D(i.TEXTURE_2D,yt,ht,J.width,J.height)}rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,ct,Q)}else e.texImage2D(i.TEXTURE_2D,0,ht,lt,ct,Q);g(T)&&p(X),St.__version=q.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function K(D,T,k){if(T.image.length!==6)return;const X=Wt(D,T),Z=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+k);const q=n.get(Z);if(Z.version!==q.__version||X===!0){e.activeTexture(i.TEXTURE0+k);const St=$t.getPrimaries($t.workingColorSpace),nt=T.colorSpace===Ln?null:$t.getPrimaries(T.colorSpace),vt=T.colorSpace===Ln||St===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const xt=T.isCompressedTexture||T.image[0].isCompressedTexture,Q=T.image[0]&&T.image[0].isDataTexture,lt=[];for(let j=0;j<6;j++)!xt&&!Q?lt[j]=_(T.image[j],!0,s.maxCubemapSize):lt[j]=Q?T.image[j].image:T.image[j],lt[j]=ve(T,lt[j]);const ct=lt[0],ht=r.convert(T.format,T.colorSpace),st=r.convert(T.type),Dt=x(T.internalFormat,ht,st,T.colorSpace),F=T.isVideoTexture!==!0,it=q.__version===void 0||X===!0,rt=Z.dataReady;let yt=M(T,ct);Ut(i.TEXTURE_CUBE_MAP,T);let J;if(xt){F&&it&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Dt,ct.width,ct.height);for(let j=0;j<6;j++){J=lt[j].mipmaps;for(let wt=0;wt<J.length;wt++){const Ft=J[wt];T.format!==rn?ht!==null?F?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,wt,0,0,Ft.width,Ft.height,ht,Ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,wt,Dt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,wt,0,0,Ft.width,Ft.height,ht,st,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,wt,Dt,Ft.width,Ft.height,0,ht,st,Ft.data)}}}else{if(J=T.mipmaps,F&&it){J.length>0&&yt++;const j=ae(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Dt,j.width,j.height)}for(let j=0;j<6;j++)if(Q){F?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,lt[j].width,lt[j].height,ht,st,lt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Dt,lt[j].width,lt[j].height,0,ht,st,lt[j].data);for(let wt=0;wt<J.length;wt++){const re=J[wt].image[j].image;F?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,wt+1,0,0,re.width,re.height,ht,st,re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,wt+1,Dt,re.width,re.height,0,ht,st,re.data)}}else{F?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ht,st,lt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Dt,ht,st,lt[j]);for(let wt=0;wt<J.length;wt++){const Ft=J[wt];F?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,wt+1,0,0,ht,st,Ft.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,wt+1,Dt,ht,st,Ft.image[j])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),q.__version=Z.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function ft(D,T,k,X,Z,q){const St=r.convert(k.format,k.colorSpace),nt=r.convert(k.type),vt=x(k.internalFormat,St,nt,k.colorSpace),xt=n.get(T),Q=n.get(k);if(Q.__renderTarget=T,!xt.__hasExternalTextures){const lt=Math.max(1,T.width>>q),ct=Math.max(1,T.height>>q);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,q,vt,lt,ct,T.depth,0,St,nt,null):e.texImage2D(Z,q,vt,lt,ct,0,St,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),_t(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,Z,Q.__webglTexture,0,Qt(T)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,Z,Q.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(D,T,k){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer){const X=T.depthTexture,Z=X&&X.isDepthTexture?X.type:null,q=v(T.stencilBuffer,Z),St=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=Qt(T);_t(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,q,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,q,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,D)}else{const X=T.textures;for(let Z=0;Z<X.length;Z++){const q=X[Z],St=r.convert(q.format,q.colorSpace),nt=r.convert(q.type),vt=x(q.internalFormat,St,nt,q.colorSpace),xt=Qt(T);k&&_t(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,vt,T.width,T.height):_t(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,vt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,vt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=n.get(T.depthTexture);X.__renderTarget=T,(!X.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);const Z=X.__webglTexture,q=Qt(T);if(T.depthTexture.format===gr)_t(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(T.depthTexture.format===_r)_t(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ot(D){const T=n.get(D),k=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const X=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),X){const Z=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,X.removeEventListener("dispose",Z)};X.addEventListener("dispose",Z),T.__depthDisposeCallback=Z}T.__boundDepthTexture=X}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const X=D.texture.mipmaps;X&&X.length>0?gt(T.__webglFramebuffer[0],D):gt(T.__webglFramebuffer,D)}else if(k){T.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[X]),T.__webglDepthbuffer[X]===void 0)T.__webglDepthbuffer[X]=i.createRenderbuffer(),Tt(T.__webglDepthbuffer[X],D,!1);else{const Z=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=T.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,q)}}else{const X=D.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Tt(T.__webglDepthbuffer,D,!1);else{const Z=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(D,T,k){const X=n.get(D);T!==void 0&&ft(X.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ot(D)}function I(D){const T=D.texture,k=n.get(D),X=n.get(T);D.addEventListener("dispose",b);const Z=D.textures,q=D.isWebGLCubeRenderTarget===!0,St=Z.length>1;if(St||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=T.version,o.memory.textures++),q){k.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer[nt]=[];for(let vt=0;vt<T.mipmaps.length;vt++)k.__webglFramebuffer[nt][vt]=i.createFramebuffer()}else k.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer=[];for(let nt=0;nt<T.mipmaps.length;nt++)k.__webglFramebuffer[nt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(St)for(let nt=0,vt=Z.length;nt<vt;nt++){const xt=n.get(Z[nt]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&_t(D)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let nt=0;nt<Z.length;nt++){const vt=Z[nt];k.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[nt]);const xt=r.convert(vt.format,vt.colorSpace),Q=r.convert(vt.type),lt=x(vt.internalFormat,xt,Q,vt.colorSpace,D.isXRRenderTarget===!0),ct=Qt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,lt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,k.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(k.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,T);for(let nt=0;nt<6;nt++)if(T.mipmaps&&T.mipmaps.length>0)for(let vt=0;vt<T.mipmaps.length;vt++)ft(k.__webglFramebuffer[nt][vt],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,vt);else ft(k.__webglFramebuffer[nt],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);g(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let nt=0,vt=Z.length;nt<vt;nt++){const xt=Z[nt],Q=n.get(xt);let lt=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(lt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,Q.__webglTexture),Ut(lt,xt),ft(k.__webglFramebuffer,D,xt,i.COLOR_ATTACHMENT0+nt,lt,0),g(xt)&&p(lt)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(nt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,X.__webglTexture),Ut(nt,T),T.mipmaps&&T.mipmaps.length>0)for(let vt=0;vt<T.mipmaps.length;vt++)ft(k.__webglFramebuffer[vt],D,T,i.COLOR_ATTACHMENT0,nt,vt);else ft(k.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,nt,0);g(T)&&p(nt),e.unbindTexture()}D.depthBuffer&&Ot(D)}function ie(D){const T=D.textures;for(let k=0,X=T.length;k<X;k++){const Z=T[k];if(g(Z)){const q=y(D),St=n.get(Z).__webglTexture;e.bindTexture(q,St),p(q),e.unbindTexture()}}}const Rt=[],Et=[];function dt(D){if(D.samples>0){if(_t(D)===!1){const T=D.textures,k=D.width,X=D.height;let Z=i.COLOR_BUFFER_BIT;const q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(D),nt=T.length>1;if(nt)for(let xt=0;xt<T.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer);const vt=D.texture.mipmaps;vt&&vt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let xt=0;xt<T.length;xt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);const Q=n.get(T[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,k,X,0,0,k,X,Z,i.NEAREST),l===!0&&(Rt.length=0,Et.length=0,Rt.push(i.COLOR_ATTACHMENT0+xt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Rt.push(q),Et.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Et)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let xt=0;xt<T.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);const Q=n.get(T[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const T=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Qt(D){return Math.min(s.maxSamples,D.samples)}function _t(D){const T=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Nt(D){const T=o.render.frame;u.get(D)!==T&&(u.set(D,T),D.update())}function ve(D,T){const k=D.colorSpace,X=D.format,Z=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||k!==Ls&&k!==Ln&&($t.getTransfer(k)===ee?(X!==rn||Z!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),T}function ae(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=B,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=W,this.rebindTextures=Kt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=_t}function Lv(i,t){function e(n,s=Ln){let r;const o=$t.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===Tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ac)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yf)return i.BYTE;if(n===Mf)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===Ec)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Mr)return i.HALF_FLOAT;if(n===wf)return i.ALPHA;if(n===Ef)return i.RGB;if(n===rn)return i.RGBA;if(n===gr)return i.DEPTH_COMPONENT;if(n===_r)return i.DEPTH_STENCIL;if(n===Tf)return i.RED;if(n===Rc)return i.RED_INTEGER;if(n===Af)return i.RG;if(n===Cc)return i.RG_INTEGER;if(n===Pc)return i.RGBA_INTEGER;if(n===Eo||n===To||n===Ao||n===Ro)if(o===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bl||n===wl||n===El||n===Tl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Al||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Al||n===Rl)return o===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cl)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pl||n===Ll||n===Dl||n===Il||n===Ul||n===Nl||n===Fl||n===Bl||n===Ol||n===zl||n===kl||n===Hl||n===Vl||n===Gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pl)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ll)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dl)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Il)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ul)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nl)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kl)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wl||n===Xl||n===ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wl)return o===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===$l||n===jl||n===Kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iv=`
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

}`;class Uv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Hf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new pn({vertexShader:Dv,fragmentShader:Iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xe(new Bs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nv extends Ns{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null;const _=typeof XRWebGLBinding<"u",g=new Uv,p={},y=e.getContextAttributes();let x=null,v=null;const M=[],E=[],b=new Bt;let A=null;const w=new nn;w.viewport=new Jt;const S=new nn;S.viewport=new Jt;const C=[w,S],L=new Qp;let U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=M[Y];return K===void 0&&(K=new Sa,M[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=M[Y];return K===void 0&&(K=new Sa,M[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=M[Y];return K===void 0&&(K=new Sa,M[Y]=K),K.getHandSpace()};function B(Y){const K=E.indexOf(Y.inputSource);if(K===-1)return;const ft=M[K];ft!==void 0&&(ft.update(Y.inputSource,Y.frame,c||o),ft.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let Y=0;Y<M.length;Y++){const K=E[Y];K!==null&&(E[Y]=null,M[Y].disconnect(K))}U=null,N=null,g.reset();for(const Y in p)delete p[Y];t.setRenderTarget(x),d=null,f=null,h=null,s=null,v=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Tt=null,gt=null;y.depth&&(gt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=y.stencil?_r:gr,Tt=y.stencil?mr:qi);const Ot={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Yi(f.textureWidth,f.textureHeight,{format:rn,type:Tn,depthTexture:new kf(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ft={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Yi(d.framebufferWidth,d.framebufferHeight,{format:rn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Mt.setContext(s),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(Y){for(let K=0;K<Y.removed.length;K++){const ft=Y.removed[K],Tt=E.indexOf(ft);Tt>=0&&(E[Tt]=null,M[Tt].disconnect(ft))}for(let K=0;K<Y.added.length;K++){const ft=Y.added[K];let Tt=E.indexOf(ft);if(Tt===-1){for(let Ot=0;Ot<M.length;Ot++)if(Ot>=E.length){E.push(ft),Tt=Ot;break}else if(E[Ot]===null){E[Ot]=ft,Tt=Ot;break}if(Tt===-1)break}const gt=M[Tt];gt&&gt.connect(ft)}}const W=new P,et=new P;function ot(Y,K,ft){W.setFromMatrixPosition(K.matrixWorld),et.setFromMatrixPosition(ft.matrixWorld);const Tt=W.distanceTo(et),gt=K.projectionMatrix.elements,Ot=ft.projectionMatrix.elements,Kt=gt[14]/(gt[10]-1),I=gt[14]/(gt[10]+1),ie=(gt[9]+1)/gt[5],Rt=(gt[9]-1)/gt[5],Et=(gt[8]-1)/gt[0],dt=(Ot[8]+1)/Ot[0],Qt=Kt*Et,_t=Kt*dt,Nt=Tt/(-Et+dt),ve=Nt*-Et;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ve),Y.translateZ(Nt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),gt[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const ae=Kt+Nt,D=I+Nt,T=Qt-ve,k=_t+(Tt-ve),X=ie*I/D*ae,Z=Rt*I/D*ae;Y.projectionMatrix.makePerspective(T,k,X,Z,ae,D),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function pt(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let K=Y.near,ft=Y.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(ft=g.depthFar)),L.near=S.near=w.near=K,L.far=S.far=w.far=ft,(U!==L.near||N!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,N=L.far),L.layers.mask=Y.layers.mask|6,w.layers.mask=L.layers.mask&3,S.layers.mask=L.layers.mask&5;const Tt=Y.parent,gt=L.cameras;pt(L,Tt);for(let Ot=0;Ot<gt.length;Ot++)pt(gt[Ot],Tt);gt.length===2?ot(L,w,S):L.projectionMatrix.copy(w.projectionMatrix),Ut(Y,L,Tt)};function Ut(Y,K,ft){ft===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(ft.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Jl*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Y){return p[Y]};let Wt=null;function jt(Y,K){if(u=K.getViewerPose(c||o),m=K,u!==null){const ft=u.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Tt=!1;ft.length!==L.cameras.length&&(L.cameras.length=0,Tt=!0);for(let I=0;I<ft.length;I++){const ie=ft[I];let Rt=null;if(d!==null)Rt=d.getViewport(ie);else{const dt=h.getViewSubImage(f,ie);Rt=dt.viewport,I===0&&(t.setRenderTargetTextures(v,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(v))}let Et=C[I];Et===void 0&&(Et=new nn,Et.layers.enable(I),Et.viewport=new Jt,C[I]=Et),Et.matrix.fromArray(ie.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(ie.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),I===0&&(L.matrix.copy(Et.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Tt===!0&&L.cameras.push(Et)}const gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const I=h.getDepthInformation(ft[0]);I&&I.isValid&&I.texture&&g.init(I,s.renderState)}if(gt&&gt.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let I=0;I<ft.length;I++){const ie=ft[I].camera;if(ie){let Rt=p[ie];Rt||(Rt=new Hf,p[ie]=Rt);const Et=h.getCameraImage(ie);Rt.sourceTexture=Et}}}}for(let ft=0;ft<M.length;ft++){const Tt=E[ft],gt=M[ft];Tt!==null&&gt!==void 0&&gt.update(Tt,K,c||o)}Wt&&Wt(Y,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}const Mt=new Xf;Mt.setAnimationLoop(jt),this.setAnimationLoop=function(Y){Wt=Y},this.dispose=function(){}}}const Ti=new An,Fv=new Vt;function Bv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Uf(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ze&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ze&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=t.get(p),x=y.envMap,v=y.envMapRotation;x&&(g.envMap.value=x,Ti.copy(v),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),g.envMapRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(Ti)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ze&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ov(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const v=x.program;n.uniformBlockBinding(y,v)}function c(y,x){let v=s[y.id];v===void 0&&(m(y),v=u(y),s[y.id]=v,y.addEventListener("dispose",g));const M=x.program;n.updateUBOMapping(y,M);const E=t.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function u(y){const x=h();y.__bindingPointIndex=x;const v=i.createBuffer(),M=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const x=s[y.id],v=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,b=v.length;E<b;E++){const A=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,S=A.length;w<S;w++){const C=A[w];if(d(C,E,w,M)===!0){const L=C.__offset,U=Array.isArray(C.value)?C.value:[C.value];let N=0;for(let B=0;B<U.length;B++){const H=U[B],$=_(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,L+N,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,N),N+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,x,v,M){const E=y.value,b=x+"_"+v;if(M[b]===void 0)return typeof E=="number"||typeof E=="boolean"?M[b]=E:M[b]=E.clone(),!0;{const A=M[b];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return M[b]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function m(y){const x=y.uniforms;let v=0;const M=16;for(let b=0,A=x.length;b<A;b++){const w=Array.isArray(x[b])?x[b]:[x[b]];for(let S=0,C=w.length;S<C;S++){const L=w[S],U=Array.isArray(L.value)?L.value:[L.value];for(let N=0,B=U.length;N<B;N++){const H=U[N],$=_(H),W=v%M,et=W%$.boundary,ot=W+et;v+=et,ot!==0&&M-ot<$.storage&&(v+=M-ot),L.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=$.storage}}}const E=v%M;return E>0&&(v+=M-E),y.__size=v,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){const x=y.target;x.removeEventListener("dispose",g);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class zv{constructor(t={}){const{canvas:e=dp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let M=!1;this._outputColorSpace=Le;let E=0,b=0,A=null,w=-1,S=null;const C=new Jt,L=new Jt;let U=null;const N=new Pt(0);let B=0,H=e.width,$=e.height,W=1,et=null,ot=null;const pt=new Jt(0,0,H,$),Ut=new Jt(0,0,H,$);let Wt=!1;const jt=new Wo;let Mt=!1,Y=!1;const K=new Vt,ft=new P,Tt=new Jt,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function Kt(){return A===null?W:1}let I=n;function ie(R,O){return e.getContext(R,O)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yr}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",J,!1),I===null){const O="webgl2";if(I=ie(O,R),I===null)throw ie(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Rt,Et,dt,Qt,_t,Nt,ve,ae,D,T,k,X,Z,q,St,nt,vt,xt,Q,lt,ct,ht,st,Dt;function F(){Rt=new j0(I),Rt.init(),ht=new Lv(I,Rt),Et=new V0(I,Rt,t,ht),dt=new Cv(I,Rt),Et.reversedDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),Qt=new J0(I),_t=new gv,Nt=new Pv(I,Rt,dt,_t,Et,ht,Qt),ve=new W0(v),ae=new $0(v),D=new sm(I),st=new k0(I,D),T=new K0(I,D,Qt,st),k=new t_(I,T,D,Qt),Q=new Q0(I,Et,Nt),nt=new G0(_t),X=new mv(v,ve,ae,Rt,Et,st,nt),Z=new Bv(v,_t),q=new vv,St=new wv(Rt),xt=new z0(v,ve,ae,dt,k,d,l),vt=new Av(v,k,Et),Dt=new Ov(I,Qt,Et,dt),lt=new H0(I,Rt,Qt),ct=new Z0(I,Rt,Qt),Qt.programs=X.programs,v.capabilities=Et,v.extensions=Rt,v.properties=_t,v.renderLists=q,v.shadowMap=vt,v.state=dt,v.info=Qt}F();const it=new Nv(v,I);this.xr=it,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const R=Rt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Rt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(H,$,!1))},this.getSize=function(R){return R.set(H,$)},this.setSize=function(R,O,V=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=R,$=O,e.width=Math.floor(R*W),e.height=Math.floor(O*W),V===!0&&(e.style.width=R+"px",e.style.height=O+"px"),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(H*W,$*W).floor()},this.setDrawingBufferSize=function(R,O,V){H=R,$=O,W=V,e.width=Math.floor(R*V),e.height=Math.floor(O*V),this.setViewport(0,0,R,O)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(pt)},this.setViewport=function(R,O,V,G){R.isVector4?pt.set(R.x,R.y,R.z,R.w):pt.set(R,O,V,G),dt.viewport(C.copy(pt).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(Ut)},this.setScissor=function(R,O,V,G){R.isVector4?Ut.set(R.x,R.y,R.z,R.w):Ut.set(R,O,V,G),dt.scissor(L.copy(Ut).multiplyScalar(W).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(R){dt.setScissorTest(Wt=R)},this.setOpaqueSort=function(R){et=R},this.setTransparentSort=function(R){ot=R},this.getClearColor=function(R){return R.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,V=!0){let G=0;if(R){let z=!1;if(A!==null){const tt=A.texture.format;z=tt===Pc||tt===Cc||tt===Rc}if(z){const tt=A.texture.type,ut=tt===Tn||tt===qi||tt===pr||tt===mr||tt===Tc||tt===Ac,bt=xt.getClearColor(),mt=xt.getClearAlpha(),Lt=bt.r,It=bt.g,At=bt.b;ut?(m[0]=Lt,m[1]=It,m[2]=At,m[3]=mt,I.clearBufferuiv(I.COLOR,0,m)):(_[0]=Lt,_[1]=It,_[2]=At,_[3]=mt,I.clearBufferiv(I.COLOR,0,_))}else G|=I.COLOR_BUFFER_BIT}O&&(G|=I.DEPTH_BUFFER_BIT),V&&(G|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",J,!1),xt.dispose(),q.dispose(),St.dispose(),_t.dispose(),ve.dispose(),ae.dispose(),k.dispose(),st.dispose(),Dt.dispose(),X.dispose(),it.dispose(),it.removeEventListener("sessionstart",Rn),it.removeEventListener("sessionend",Zc),xi.stop()};function rt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const R=Qt.autoReset,O=vt.enabled,V=vt.autoUpdate,G=vt.needsUpdate,z=vt.type;F(),Qt.autoReset=R,vt.enabled=O,vt.autoUpdate=V,vt.needsUpdate=G,vt.type=z}function J(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function j(R){const O=R.target;O.removeEventListener("dispose",j),wt(O)}function wt(R){Ft(R),_t.remove(R)}function Ft(R){const O=_t.get(R).programs;O!==void 0&&(O.forEach(function(V){X.releaseProgram(V)}),R.isShaderMaterial&&X.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,V,G,z,tt){O===null&&(O=gt);const ut=z.isMesh&&z.matrixWorld.determinant()<0,bt=Md(R,O,V,G,z);dt.setMaterial(G,ut);let mt=V.index,Lt=1;if(G.wireframe===!0){if(mt=T.getWireframeAttribute(V),mt===void 0)return;Lt=2}const It=V.drawRange,At=V.attributes.position;let Gt=It.start*Lt,te=(It.start+It.count)*Lt;tt!==null&&(Gt=Math.max(Gt,tt.start*Lt),te=Math.min(te,(tt.start+tt.count)*Lt)),mt!==null?(Gt=Math.max(Gt,0),te=Math.min(te,mt.count)):At!=null&&(Gt=Math.max(Gt,0),te=Math.min(te,At.count));const me=te-Gt;if(me<0||me===1/0)return;st.setup(z,G,bt,V,mt);let le,se=lt;if(mt!==null&&(le=D.get(mt),se=ct,se.setIndex(le)),z.isMesh)G.wireframe===!0?(dt.setLineWidth(G.wireframeLinewidth*Kt()),se.setMode(I.LINES)):se.setMode(I.TRIANGLES);else if(z.isLine){let Ct=G.linewidth;Ct===void 0&&(Ct=1),dt.setLineWidth(Ct*Kt()),z.isLineSegments?se.setMode(I.LINES):z.isLineLoop?se.setMode(I.LINE_LOOP):se.setMode(I.LINE_STRIP)}else z.isPoints?se.setMode(I.POINTS):z.isSprite&&se.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)vr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),se.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Rt.get("WEBGL_multi_draw"))se.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ct=z._multiDrawStarts,fe=z._multiDrawCounts,Yt=z._multiDrawCount,Je=mt?D.get(mt).bytesPerElement:1,$i=_t.get(G).currentProgram.getUniforms();for(let Qe=0;Qe<Yt;Qe++)$i.setValue(I,"_gl_DrawID",Qe),se.render(Ct[Qe]/Je,fe[Qe])}else if(z.isInstancedMesh)se.renderInstances(Gt,me,z.count);else if(V.isInstancedBufferGeometry){const Ct=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,fe=Math.min(V.instanceCount,Ct);se.renderInstances(Gt,me,fe)}else se.render(Gt,me)};function re(R,O,V){R.transparent===!0&&R.side===We&&R.forceSinglePass===!1?(R.side=ze,R.needsUpdate=!0,wr(R,O,V),R.side=En,R.needsUpdate=!0,wr(R,O,V),R.side=We):wr(R,O,V)}this.compile=function(R,O,V=null){V===null&&(V=R),p=St.get(V),p.init(O),x.push(p),V.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),R!==V&&R.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const G=new Set;return R.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const tt=z.material;if(tt)if(Array.isArray(tt))for(let ut=0;ut<tt.length;ut++){const bt=tt[ut];re(bt,V,z),G.add(bt)}else re(tt,V,z),G.add(tt)}),p=x.pop(),G},this.compileAsync=function(R,O,V=null){const G=this.compile(R,O,V);return new Promise(z=>{function tt(){if(G.forEach(function(ut){_t.get(ut).currentProgram.isReady()&&G.delete(ut)}),G.size===0){z(R);return}setTimeout(tt,10)}Rt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let Zt=null;function On(R){Zt&&Zt(R)}function Rn(){xi.stop()}function Zc(){xi.start()}const xi=new Xf;xi.setAnimationLoop(On),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(R){Zt=R,it.setAnimationLoop(R),R===null?xi.stop():xi.start()},it.addEventListener("sessionstart",Rn),it.addEventListener("sessionend",Zc),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(O),O=it.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,O,A),p=St.get(R,x.length),p.init(O),x.push(p),K.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),jt.setFromProjectionMatrix(K,Un,O.reversedDepth),Y=this.localClippingEnabled,Mt=nt.init(this.clippingPlanes,Y),g=q.get(R,y.length),g.init(),y.push(g),it.enabled===!0&&it.isPresenting===!0){const tt=v.xr.getDepthSensingMesh();tt!==null&&Zo(tt,O,-1/0,v.sortObjects)}Zo(R,O,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(et,ot),Ot=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Ot&&xt.addToRenderList(g,R),this.info.render.frame++,Mt===!0&&nt.beginShadows();const V=p.state.shadowsArray;vt.render(V,R,O),Mt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=g.opaque,z=g.transmissive;if(p.setupLights(),O.isArrayCamera){const tt=O.cameras;if(z.length>0)for(let ut=0,bt=tt.length;ut<bt;ut++){const mt=tt[ut];Qc(G,z,R,mt)}Ot&&xt.render(R);for(let ut=0,bt=tt.length;ut<bt;ut++){const mt=tt[ut];Jc(g,R,mt,mt.viewport)}}else z.length>0&&Qc(G,z,R,O),Ot&&xt.render(R),Jc(g,R,O);A!==null&&b===0&&(Nt.updateMultisampleRenderTarget(A),Nt.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(v,R,O),st.resetDefaultState(),w=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],Mt===!0&&nt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Zo(R,O,V,G){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)V=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||jt.intersectsSprite(R)){G&&Tt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(K);const ut=k.update(R),bt=R.material;bt.visible&&g.push(R,ut,bt,V,Tt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||jt.intersectsObject(R))){const ut=k.update(R),bt=R.material;if(G&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Tt.copy(R.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Tt.copy(ut.boundingSphere.center)),Tt.applyMatrix4(R.matrixWorld).applyMatrix4(K)),Array.isArray(bt)){const mt=ut.groups;for(let Lt=0,It=mt.length;Lt<It;Lt++){const At=mt[Lt],Gt=bt[At.materialIndex];Gt&&Gt.visible&&g.push(R,ut,Gt,V,Tt.z,At)}}else bt.visible&&g.push(R,ut,bt,V,Tt.z,null)}}const tt=R.children;for(let ut=0,bt=tt.length;ut<bt;ut++)Zo(tt[ut],O,V,G)}function Jc(R,O,V,G){const z=R.opaque,tt=R.transmissive,ut=R.transparent;p.setupLightsView(V),Mt===!0&&nt.setGlobalState(v.clippingPlanes,V),G&&dt.viewport(C.copy(G)),z.length>0&&br(z,O,V),tt.length>0&&br(tt,O,V),ut.length>0&&br(ut,O,V),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Qc(R,O,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Yi(1,1,{generateMipmaps:!0,type:Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float")?Mr:Tn,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const tt=p.state.transmissionRenderTarget[G.id],ut=G.viewport||C;tt.setSize(ut.z*v.transmissionResolutionScale,ut.w*v.transmissionResolutionScale);const bt=v.getRenderTarget(),mt=v.getActiveCubeFace(),Lt=v.getActiveMipmapLevel();v.setRenderTarget(tt),v.getClearColor(N),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),Ot&&xt.render(V);const It=v.toneMapping;v.toneMapping=di;const At=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),Mt===!0&&nt.setGlobalState(v.clippingPlanes,G),br(R,V,G),Nt.updateMultisampleRenderTarget(tt),Nt.updateRenderTargetMipmap(tt),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let te=0,me=O.length;te<me;te++){const le=O[te],se=le.object,Ct=le.geometry,fe=le.material,Yt=le.group;if(fe.side===We&&se.layers.test(G.layers)){const Je=fe.side;fe.side=ze,fe.needsUpdate=!0,tu(se,V,G,Ct,fe,Yt),fe.side=Je,fe.needsUpdate=!0,Gt=!0}}Gt===!0&&(Nt.updateMultisampleRenderTarget(tt),Nt.updateRenderTargetMipmap(tt))}v.setRenderTarget(bt,mt,Lt),v.setClearColor(N,B),At!==void 0&&(G.viewport=At),v.toneMapping=It}function br(R,O,V){const G=O.isScene===!0?O.overrideMaterial:null;for(let z=0,tt=R.length;z<tt;z++){const ut=R[z],bt=ut.object,mt=ut.geometry,Lt=ut.group;let It=ut.material;It.allowOverride===!0&&G!==null&&(It=G),bt.layers.test(V.layers)&&tu(bt,O,V,mt,It,Lt)}}function tu(R,O,V,G,z,tt){R.onBeforeRender(v,O,V,G,z,tt),R.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),z.onBeforeRender(v,O,V,G,R,tt),z.transparent===!0&&z.side===We&&z.forceSinglePass===!1?(z.side=ze,z.needsUpdate=!0,v.renderBufferDirect(V,O,G,z,R,tt),z.side=En,z.needsUpdate=!0,v.renderBufferDirect(V,O,G,z,R,tt),z.side=We):v.renderBufferDirect(V,O,G,z,R,tt),R.onAfterRender(v,O,V,G,z,tt)}function wr(R,O,V){O.isScene!==!0&&(O=gt);const G=_t.get(R),z=p.state.lights,tt=p.state.shadowsArray,ut=z.state.version,bt=X.getParameters(R,z.state,tt,O,V),mt=X.getProgramCacheKey(bt);let Lt=G.programs;G.environment=R.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=(R.isMeshStandardMaterial?ae:ve).get(R.envMap||G.environment),G.envMapRotation=G.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,Lt===void 0&&(R.addEventListener("dispose",j),Lt=new Map,G.programs=Lt);let It=Lt.get(mt);if(It!==void 0){if(G.currentProgram===It&&G.lightsStateVersion===ut)return nu(R,bt),It}else bt.uniforms=X.getUniforms(R),R.onBeforeCompile(bt,v),It=X.acquireProgram(bt,mt),Lt.set(mt,It),G.uniforms=bt.uniforms;const At=G.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(At.clippingPlanes=nt.uniform),nu(R,bt),G.needsLights=bd(R),G.lightsStateVersion=ut,G.needsLights&&(At.ambientLightColor.value=z.state.ambient,At.lightProbe.value=z.state.probe,At.directionalLights.value=z.state.directional,At.directionalLightShadows.value=z.state.directionalShadow,At.spotLights.value=z.state.spot,At.spotLightShadows.value=z.state.spotShadow,At.rectAreaLights.value=z.state.rectArea,At.ltc_1.value=z.state.rectAreaLTC1,At.ltc_2.value=z.state.rectAreaLTC2,At.pointLights.value=z.state.point,At.pointLightShadows.value=z.state.pointShadow,At.hemisphereLights.value=z.state.hemi,At.directionalShadowMap.value=z.state.directionalShadowMap,At.directionalShadowMatrix.value=z.state.directionalShadowMatrix,At.spotShadowMap.value=z.state.spotShadowMap,At.spotLightMatrix.value=z.state.spotLightMatrix,At.spotLightMap.value=z.state.spotLightMap,At.pointShadowMap.value=z.state.pointShadowMap,At.pointShadowMatrix.value=z.state.pointShadowMatrix),G.currentProgram=It,G.uniformsList=null,It}function eu(R){if(R.uniformsList===null){const O=R.currentProgram.getUniforms();R.uniformsList=Co.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function nu(R,O){const V=_t.get(R);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function Md(R,O,V,G,z){O.isScene!==!0&&(O=gt),Nt.resetTextureUnits();const tt=O.fog,ut=G.isMeshStandardMaterial?O.environment:null,bt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ls,mt=(G.isMeshStandardMaterial?ae:ve).get(G.envMap||ut),Lt=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,It=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),At=!!V.morphAttributes.position,Gt=!!V.morphAttributes.normal,te=!!V.morphAttributes.color;let me=di;G.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(me=v.toneMapping);const le=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,se=le!==void 0?le.length:0,Ct=_t.get(G),fe=p.state.lights;if(Mt===!0&&(Y===!0||R!==S)){const He=R===S&&G.id===w;nt.setState(G,R,He)}let Yt=!1;G.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==fe.state.version||Ct.outputColorSpace!==bt||z.isBatchedMesh&&Ct.batching===!1||!z.isBatchedMesh&&Ct.batching===!0||z.isBatchedMesh&&Ct.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ct.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ct.instancing===!1||!z.isInstancedMesh&&Ct.instancing===!0||z.isSkinnedMesh&&Ct.skinning===!1||!z.isSkinnedMesh&&Ct.skinning===!0||z.isInstancedMesh&&Ct.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ct.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ct.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ct.instancingMorph===!1&&z.morphTexture!==null||Ct.envMap!==mt||G.fog===!0&&Ct.fog!==tt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==nt.numPlanes||Ct.numIntersection!==nt.numIntersection)||Ct.vertexAlphas!==Lt||Ct.vertexTangents!==It||Ct.morphTargets!==At||Ct.morphNormals!==Gt||Ct.morphColors!==te||Ct.toneMapping!==me||Ct.morphTargetsCount!==se)&&(Yt=!0):(Yt=!0,Ct.__version=G.version);let Je=Ct.currentProgram;Yt===!0&&(Je=wr(G,O,z));let $i=!1,Qe=!1,zs=!1;const de=Je.getUniforms(),on=Ct.uniforms;if(dt.useProgram(Je.program)&&($i=!0,Qe=!0,zs=!0),G.id!==w&&(w=G.id,Qe=!0),$i||S!==R){dt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),de.setValue(I,"projectionMatrix",R.projectionMatrix),de.setValue(I,"viewMatrix",R.matrixWorldInverse);const $e=de.map.cameraPosition;$e!==void 0&&$e.setValue(I,ft.setFromMatrixPosition(R.matrixWorld)),Et.logarithmicDepthBuffer&&de.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&de.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,Qe=!0,zs=!0)}if(z.isSkinnedMesh){de.setOptional(I,z,"bindMatrix"),de.setOptional(I,z,"bindMatrixInverse");const He=z.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),de.setValue(I,"boneTexture",He.boneTexture,Nt))}z.isBatchedMesh&&(de.setOptional(I,z,"batchingTexture"),de.setValue(I,"batchingTexture",z._matricesTexture,Nt),de.setOptional(I,z,"batchingIdTexture"),de.setValue(I,"batchingIdTexture",z._indirectTexture,Nt),de.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&de.setValue(I,"batchingColorTexture",z._colorsTexture,Nt));const an=V.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&Q.update(z,V,Je),(Qe||Ct.receiveShadow!==z.receiveShadow)&&(Ct.receiveShadow=z.receiveShadow,de.setValue(I,"receiveShadow",z.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(on.envMap.value=mt,on.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&O.environment!==null&&(on.envMapIntensity.value=O.environmentIntensity),Qe&&(de.setValue(I,"toneMappingExposure",v.toneMappingExposure),Ct.needsLights&&Sd(on,zs),tt&&G.fog===!0&&Z.refreshFogUniforms(on,tt),Z.refreshMaterialUniforms(on,G,W,$,p.state.transmissionRenderTarget[R.id]),Co.upload(I,eu(Ct),on,Nt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Co.upload(I,eu(Ct),on,Nt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&de.setValue(I,"center",z.center),de.setValue(I,"modelViewMatrix",z.modelViewMatrix),de.setValue(I,"normalMatrix",z.normalMatrix),de.setValue(I,"modelMatrix",z.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const He=G.uniformsGroups;for(let $e=0,Jo=He.length;$e<Jo;$e++){const yi=He[$e];Dt.update(yi,Je),Dt.bind(yi,Je)}}return Je}function Sd(R,O){R.ambientLightColor.needsUpdate=O,R.lightProbe.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function bd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,O,V){const G=_t.get(R);G.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),_t.get(R.texture).__webglTexture=O,_t.get(R.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){const V=_t.get(R);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0};const wd=I.createFramebuffer();this.setRenderTarget=function(R,O=0,V=0){A=R,E=O,b=V;let G=!0,z=null,tt=!1,ut=!1;if(R){const mt=_t.get(R);if(mt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(I.FRAMEBUFFER,null),G=!1;else if(mt.__webglFramebuffer===void 0)Nt.setupRenderTarget(R);else if(mt.__hasExternalTextures)Nt.rebindTextures(R,_t.get(R.texture).__webglTexture,_t.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const At=R.depthTexture;if(mt.__boundDepthTexture!==At){if(At!==null&&_t.has(At)&&(R.width!==At.image.width||R.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(R)}}const Lt=R.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(ut=!0);const It=_t.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(It[O])?z=It[O][V]:z=It[O],tt=!0):R.samples>0&&Nt.useMultisampledRTT(R)===!1?z=_t.get(R).__webglMultisampledFramebuffer:Array.isArray(It)?z=It[V]:z=It,C.copy(R.viewport),L.copy(R.scissor),U=R.scissorTest}else C.copy(pt).multiplyScalar(W).floor(),L.copy(Ut).multiplyScalar(W).floor(),U=Wt;if(V!==0&&(z=wd),dt.bindFramebuffer(I.FRAMEBUFFER,z)&&G&&dt.drawBuffers(R,z),dt.viewport(C),dt.scissor(L),dt.setScissorTest(U),tt){const mt=_t.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,mt.__webglTexture,V)}else if(ut){const mt=O;for(let Lt=0;Lt<R.textures.length;Lt++){const It=_t.get(R.textures[Lt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Lt,It.__webglTexture,V,mt)}}else if(R!==null&&V!==0){const mt=_t.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,mt.__webglTexture,V)}w=-1},this.readRenderTargetPixels=function(R,O,V,G,z,tt,ut,bt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=_t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ut!==void 0&&(mt=mt[ut]),mt){dt.bindFramebuffer(I.FRAMEBUFFER,mt);try{const Lt=R.textures[bt],It=Lt.format,At=Lt.type;if(!Et.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-G&&V>=0&&V<=R.height-z&&(R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+bt),I.readPixels(O,V,G,z,ht.convert(It),ht.convert(At),tt))}finally{const Lt=A!==null?_t.get(A).__webglFramebuffer:null;dt.bindFramebuffer(I.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(R,O,V,G,z,tt,ut,bt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=_t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ut!==void 0&&(mt=mt[ut]),mt)if(O>=0&&O<=R.width-G&&V>=0&&V<=R.height-z){dt.bindFramebuffer(I.FRAMEBUFFER,mt);const Lt=R.textures[bt],It=Lt.format,At=Lt.type;if(!Et.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Gt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Gt),I.bufferData(I.PIXEL_PACK_BUFFER,tt.byteLength,I.STREAM_READ),R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+bt),I.readPixels(O,V,G,z,ht.convert(It),ht.convert(At),0);const te=A!==null?_t.get(A).__webglFramebuffer:null;dt.bindFramebuffer(I.FRAMEBUFFER,te);const me=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await pp(I,me,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Gt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,tt),I.deleteBuffer(Gt),I.deleteSync(me),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,V=0){const G=Math.pow(2,-V),z=Math.floor(R.image.width*G),tt=Math.floor(R.image.height*G),ut=O!==null?O.x:0,bt=O!==null?O.y:0;Nt.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,ut,bt,z,tt),dt.unbindTexture()};const Ed=I.createFramebuffer(),Td=I.createFramebuffer();this.copyTextureToTexture=function(R,O,V=null,G=null,z=0,tt=null){tt===null&&(z!==0?(vr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=z,z=0):tt=0);let ut,bt,mt,Lt,It,At,Gt,te,me;const le=R.isCompressedTexture?R.mipmaps[tt]:R.image;if(V!==null)ut=V.max.x-V.min.x,bt=V.max.y-V.min.y,mt=V.isBox3?V.max.z-V.min.z:1,Lt=V.min.x,It=V.min.y,At=V.isBox3?V.min.z:0;else{const an=Math.pow(2,-z);ut=Math.floor(le.width*an),bt=Math.floor(le.height*an),R.isDataArrayTexture?mt=le.depth:R.isData3DTexture?mt=Math.floor(le.depth*an):mt=1,Lt=0,It=0,At=0}G!==null?(Gt=G.x,te=G.y,me=G.z):(Gt=0,te=0,me=0);const se=ht.convert(O.format),Ct=ht.convert(O.type);let fe;O.isData3DTexture?(Nt.setTexture3D(O,0),fe=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Nt.setTexture2DArray(O,0),fe=I.TEXTURE_2D_ARRAY):(Nt.setTexture2D(O,0),fe=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);const Yt=I.getParameter(I.UNPACK_ROW_LENGTH),Je=I.getParameter(I.UNPACK_IMAGE_HEIGHT),$i=I.getParameter(I.UNPACK_SKIP_PIXELS),Qe=I.getParameter(I.UNPACK_SKIP_ROWS),zs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,le.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,le.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Lt),I.pixelStorei(I.UNPACK_SKIP_ROWS,It),I.pixelStorei(I.UNPACK_SKIP_IMAGES,At);const de=R.isDataArrayTexture||R.isData3DTexture,on=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){const an=_t.get(R),He=_t.get(O),$e=_t.get(an.__renderTarget),Jo=_t.get(He.__renderTarget);dt.bindFramebuffer(I.READ_FRAMEBUFFER,$e.__webglFramebuffer),dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Jo.__webglFramebuffer);for(let yi=0;yi<mt;yi++)de&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_t.get(R).__webglTexture,z,At+yi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_t.get(O).__webglTexture,tt,me+yi)),I.blitFramebuffer(Lt,It,ut,bt,Gt,te,ut,bt,I.DEPTH_BUFFER_BIT,I.NEAREST);dt.bindFramebuffer(I.READ_FRAMEBUFFER,null),dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(z!==0||R.isRenderTargetTexture||_t.has(R)){const an=_t.get(R),He=_t.get(O);dt.bindFramebuffer(I.READ_FRAMEBUFFER,Ed),dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Td);for(let $e=0;$e<mt;$e++)de?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,an.__webglTexture,z,At+$e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,an.__webglTexture,z),on?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,He.__webglTexture,tt,me+$e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,He.__webglTexture,tt),z!==0?I.blitFramebuffer(Lt,It,ut,bt,Gt,te,ut,bt,I.COLOR_BUFFER_BIT,I.NEAREST):on?I.copyTexSubImage3D(fe,tt,Gt,te,me+$e,Lt,It,ut,bt):I.copyTexSubImage2D(fe,tt,Gt,te,Lt,It,ut,bt);dt.bindFramebuffer(I.READ_FRAMEBUFFER,null),dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else on?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(fe,tt,Gt,te,me,ut,bt,mt,se,Ct,le.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(fe,tt,Gt,te,me,ut,bt,mt,se,le.data):I.texSubImage3D(fe,tt,Gt,te,me,ut,bt,mt,se,Ct,le):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,tt,Gt,te,ut,bt,se,Ct,le.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,tt,Gt,te,le.width,le.height,se,le.data):I.texSubImage2D(I.TEXTURE_2D,tt,Gt,te,ut,bt,se,Ct,le);I.pixelStorei(I.UNPACK_ROW_LENGTH,Yt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Je),I.pixelStorei(I.UNPACK_SKIP_PIXELS,$i),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,zs),tt===0&&O.generateMipmaps&&I.generateMipmap(fe),dt.unbindTexture()},this.initRenderTarget=function(R){_t.get(R).__webglFramebuffer===void 0&&Nt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Nt.setTextureCube(R,0):R.isData3DTexture?Nt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Nt.setTexture2DArray(R,0):Nt.setTexture2D(R,0),dt.unbindTexture()},this.resetState=function(){E=0,b=0,A=null,dt.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}const kv=Se.prototype.updateMatrixWorld;function Kf(i,t=!1){if(i.updateMatrixWorld!==kv){i.drawnLate!==!0&&i.updateMatrixWorld(t);return}i.matrixAutoUpdate&&i.updateMatrix(),(i.matrixWorldNeedsUpdate||t)&&(i.matrixWorldAutoUpdate&&(i.parent===null?i.matrixWorld.copy(i.matrix):i.matrixWorld.multiplyMatrices(i.parent.matrixWorld,i.matrix)),i.matrixWorldNeedsUpdate=!1,t=!0);const e=i.children,n=i.isLOD;for(let s=0;s<e.length;s++){const r=e[s];if(r.visible||n||r.isBone){Kf(r,t);continue}r.matrixAutoUpdate&&r.updateMatrix(),r.matrixWorldAutoUpdate&&(t||r.matrixWorldNeedsUpdate)&&r.matrixWorld.multiplyMatrices(i.matrixWorld,r.matrix),r.matrixWorldNeedsUpdate=!0}}class Hv{map=new Map;taps=new Set;on(t,e){let n=this.map.get(t);return n||(n=new Set,this.map.set(t,n)),n.add(e),()=>this.off(t,e)}off(t,e){this.map.get(t)?.delete(e)}tap(t){this.taps.add(t),this.tapList=null}emit(t,e){let n=this.tapList;n||(n=this.tapList=[...this.taps]);for(let r=0;r<n.length;r++)n[r](t,e);const s=this.map.get(t);if(!(!s||s.size===0)){if(s.size===1){for(const r of s)r(e);return}for(const r of[...s])r(e)}}tapList=null;clear(){this.map.clear()}}const Zf=`layout(std140) uniform SgLights {
	PointLight point[ NUM_POINT_LIGHTS ];
	DirectionalLight dir[ NUM_DIR_LIGHTS ];
	HemisphereLight hemi[ NUM_HEMI_LIGHTS ];
} sgL;
#define pointLights sgL.point
#define directionalLights sgL.dir
#define hemisphereLights sgL.hemi`,Jf="#if NUM_POINT_LIGHTS > 0 && NUM_DIR_LIGHTS > 0 && NUM_HEMI_LIGHTS > 0",Vv=`${Jf}
struct DirectionalLight { vec3 direction; vec3 color; };
struct PointLight { vec3 position; vec3 color; float distance; float decay; };
struct HemisphereLight { vec3 direction; vec3 skyColor; vec3 groundColor; };
${Zf}
#elif NUM_POINT_LIGHTS > 0
struct PointLight { vec3 position; vec3 color; float distance; float decay; };
uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
#endif`;{const i=zt;let t=i.lights_pars_begin;if(!t.includes("SgLights")){const e=n=>{if(!t.includes(n))throw new Error(`lightblock: three.js's lights_pars_begin has no "${n}"`);t=t.replace(n,`#ifndef SG_LIGHT_BLOCK
	${n}
	#endif`)};e("uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];"),e("uniform PointLight pointLights[ NUM_POINT_LIGHTS ];"),e("uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];"),i.lights_pars_begin=`${Jf}
#define SG_LIGHT_BLOCK
#endif
${t}
#ifdef SG_LIGHT_BLOCK
${Zf}
#endif
`}}const nh=4096;class Gv{constructor(t,e){this.renderer=t,this.scene=e,this.gl=t.getContext(),this.bind();const n=this;_i.prototype.onBeforeRender=function(s,r){r===n.scene&&n.send(s)},t.domElement.addEventListener("webglcontextrestored",()=>{this.gl=t.getContext(),this.point=this.dir=this.hemi=null,this.restored=!0,this.sentFrame=-1,this.bind()})}gl;buffer=null;data=new Float32Array(nh/4);point=null;dir=null;hemi=null;sentFrame=-1;restored=!1;bind(){const t=this.gl;this.buffer=t.createBuffer(),t.bindBuffer(t.UNIFORM_BUFFER,this.buffer),t.bufferData(t.UNIFORM_BUFFER,nh,t.DYNAMIC_DRAW),t.bindBufferBase(t.UNIFORM_BUFFER,0,this.buffer)}adopt(){let t=null;return this.scene.traverse(e=>{if(t)return;const n=e.material;for(const s of Array.isArray(n)?n:n?[n]:[]){const r=this.renderer.properties.get(s).uniforms;if(r?.pointLights&&r.directionalLights&&r.hemisphereLights){t=s,this.point=r.pointLights.value,this.dir=r.directionalLights.value,this.hemi=r.hemisphereLights.value;return}}}),t&&this.check(t),t!==null}check(t){const e=this.renderer.properties.get(t).currentProgram?.program;if(!e)return;const n=this.gl,s=["SgLights.point[0].color","SgLights.point[0].distance","SgLights.dir[0].direction","SgLights.hemi[0].groundColor"],r=n.getUniformIndices(e,s);if(!r||r.some(c=>c===n.INVALID_INDEX))return;const o=n.getActiveUniforms(e,r,n.UNIFORM_OFFSET),a=this.point.length,l=[16,28,48*a,48*a+32*this.dir.length+32];l.some((c,u)=>o[u]!==c)&&console.warn("lightblock: the driver lays the light block out otherwise",o,l)}send(t){const e=t.info.render.frame;if(e===this.sentFrame)return;if(this.sentFrame=e,this.restored){if(!this.adopt())return;this.restored=!1}const n=this.point,s=this.dir,r=this.hemi;if(!n||!s||!r)return;const o=this.data,a=48*n.length,l=a+32*s.length,c=l+48*r.length>>2;if(c>o.length)return;for(let h=0;h<n.length;h++){const f=n[h],d=h*12;o[d]=f.position.x,o[d+1]=f.position.y,o[d+2]=f.position.z,o[d+4]=f.color.r,o[d+5]=f.color.g,o[d+6]=f.color.b,o[d+7]=f.distance,o[d+8]=f.decay}for(let h=0;h<s.length;h++){const f=s[h],d=(a>>2)+h*8;o[d]=f.direction.x,o[d+1]=f.direction.y,o[d+2]=f.direction.z,o[d+4]=f.color.r,o[d+5]=f.color.g,o[d+6]=f.color.b}for(let h=0;h<r.length;h++){const f=r[h],d=(l>>2)+h*12;o[d]=f.direction.x,o[d+1]=f.direction.y,o[d+2]=f.direction.z,o[d+4]=f.skyColor.r,o[d+5]=f.skyColor.g,o[d+6]=f.skyColor.b,o[d+8]=f.groundColor.r,o[d+9]=f.groundColor.g,o[d+10]=f.groundColor.b}const u=this.gl;u.bindBuffer(u.UNIFORM_BUFFER,this.buffer),u.bufferSubData(u.UNIFORM_BUFFER,0,o,0,c)}}const xr=512;let Bn=xr;function wn(i,t,e){let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1274126177);return n=n^n>>>13|0,n=Math.imul(n,1274126177),((n^n>>>16)>>>0)/4294967295}function Wv(i,t,e,n){const s=Math.floor(i),r=Math.floor(t),o=i-s,a=t-r,l=o*o*(3-2*o),c=a*a*(3-2*a),u=M=>(M%e+e)%e,h=u(s),f=u(s+1),d=u(r),m=u(r+1),_=wn(h,d,n),g=wn(f,d,n),p=wn(h,m,n),y=wn(f,m,n),x=_+(g-_)*l,v=p+(y-p)*l;return x+(v-x)*c}function ec(i,t,e,n,s){let r=0,o=.5,a=n,l=0;for(let c=0;c<e;c++)r+=Wv(i*a/n,t*a/n,a,s+c*17)*o,l+=o,o*=.5,a*=2;return r/l}function pe(i,t,e,n,s){return ec(i*n/Bn,t*n/Bn,e,n,s)}function Xv(i,t,e,n,s){const r=Math.floor(i),o=Math.floor(t),a=i-r,l=t-o,c=a*a*(3-2*a),u=l*l*(3-2*l),h=b=>(b%e+e)%e,f=b=>(b%n+n)%n,d=h(r),m=h(r+1),_=f(o),g=f(o+1),p=wn(d,_,s),y=wn(m,_,s),x=wn(d,g,s),v=wn(m,g,s),M=p+(y-p)*c,E=x+(v-x)*c;return M+(E-M)*u}function Qf(i,t,e,n,s,r){let o=0,a=.5,l=0,c=n,u=s;for(let h=0;h<e;h++)o+=Xv(i*c/Bn,t*u/Bn,c,u,r+h*17)*a,l+=a,a*=.5,c*=2,u*=2;return o/l}function td(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function ed(i){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=i,t.height=i;const e=t.getContext("2d");return e?{c:t,ctx:e}:null}function qv(i,t){const e=ed(t);if(!e)return null;Bn=t;const n=e.ctx.createImageData(t,t),s=new Float32Array(t*t);for(let r=0;r<t;r++)for(let o=0;o<t;o++){const{rgb:a,h:l}=i(o,r),c=(r*t+o)*4;n.data[c]=a[0],n.data[c+1]=a[1],n.data[c+2]=a[2],n.data[c+3]=255,s[r*t+o]=l}return e.ctx.putImageData(n,0,0),Bn=xr,{color:e.c,height:s}}function Yv(i,t,e){const n=ed(e);if(!n)return null;const s=n.ctx.createImageData(e,e),r=(o,a)=>i[(a%e+e)%e*e+(o%e+e)%e]??0;for(let o=0;o<e;o++)for(let a=0;a<e;a++){const l=r(a-1,o-1)+2*r(a-1,o)+r(a-1,o+1)-(r(a+1,o-1)+2*r(a+1,o)+r(a+1,o+1)),c=r(a-1,o-1)+2*r(a,o-1)+r(a+1,o-1)-(r(a-1,o+1)+2*r(a,o+1)+r(a+1,o+1));let u=l*t,h=c*t;const f=1,d=Math.hypot(u,h,f)||1;u/=d,h/=d;const m=(o*e+a)*4;s.data[m]=(u*.5+.5)*255,s.data[m+1]=(h*.5+.5)*255,s.data[m+2]=f/d*.5*255+128,s.data[m+3]=255}return n.ctx.putImageData(s,0,0),n.c}function ih(i,t){const e=new Fc(i);return e.wrapS=Xi,e.wrapT=Xi,e.anisotropy=16,e.colorSpace=t?Le:Ln,e}function qt(i){return i<0?0:i>255?255:i}function $v(i){return i<0?0:i>1?1:i}function ci(i){return i*Bn/xr}function kc(i){return Bn/i}function sh(i,t){const e=Bn,n=e/4,s=e/2,r=Math.floor(i/n),o=Math.floor(t/s),a=i-r*n,l=t-o*s,c=(wn(r&3,o&1,71)-.5)*10,u=pe(i,t,2,96,3),h=pe(i,t,3,20,9),f=pe(i,t,3,5,21),d=Qf(i,t,2,40,3,33);let m=190+(u-.5)*14+(h-.5)*12+(f-.5)*16+c;m-=Math.max(0,d-.55)*34;let _=.5+(u-.5)*.07+(h-.5)*.12;const g=Math.min(a,n-a,l,s-l),p=ci(1.6);if(g<p){const b=1-g/p;m-=26*b,_+=.22*b}const y=a-n*.5,x=l-s*(l<s*.5?.25:.75),v=Math.hypot(y,x),M=e*.0065;if(v<M){const b=Math.min(1,(1-v/M)*1.8);m-=72*b,_-=.6*b}else if(v<M*1.7){const b=1-(v-M)/(M*.7);m+=7*b,_+=.08*b}const E=pe(i,t,2,64,44);if(E>.83){const b=(E-.83)*6;m-=40*b,_-=.7*b}return{rgb:[qt(m),qt(m*.995),qt(m*.982)],h:_}}function jv(i,t){const e=Bn,n=e/4,s=Math.floor(t/n),r=e/2,o=(i+s%2*r*.5)%e,a=Math.floor(o/r),l=o-a*r,c=t-s*n,u=wn(a&1,s&3,19)-.5,h=pe(i,t,3,32,5),f=Qf(i,t,2,4,72,15);let d=178+u*16+(h-.5)*9+(f-.5)*12,m=.62+(h-.5)*.06;const _=Math.min(l,r-l,c,n-c),g=ci(2.6),p=ci(4);if(_<g){const E=1-_/g;d-=62*E,m=.18}else if(_<g+p){const E=td(0,1,(_-g)/p);m=.18+.44*E,d+=5*(1-E)}const y=Math.max(0,(c/n-.55)/.45)*(.4+pe(i,t,2,24,88));d-=y*16;const x=r/8,v=(l%x+x)%x-x/2,M=ci(3.2);for(const E of[c-ci(10),c-(n-ci(10))]){const b=Math.hypot(v,E);if(b<M){const A=1-b/M;d+=30*A,m+=.34*A}}return{rgb:[qt(d),qt(d*.99),qt(d*.968)],h:m}}function Ia(i,t){const e=pe(i*.18,t*1.8,2,128,11),n=pe(i,t,3,24,31),s=176+(e-.5)*26+(n-.5)*26,r=.5+(e-.5)*.5;return{rgb:[qt(s*.96),qt(s*.98),qt(s*1.04)],h:r}}function Kv(i,t){const e=kc(16),n=i%e,s=t%e,r=ci(9),o=n<r||s<r,a=pe(i,t,3,32,7);if(o){const c=168+(a-.5)*28;return{rgb:[qt(c*.97),qt(c),qt(c*1.03)],h:.95}}const l=28+(a-.5)*16;return{rgb:[qt(l),qt(l),qt(l*1.1)],h:.05}}function Zv(i,t){const e=kc(10.67),n=(i+t)%e/e,s=ci(1.1)/e,r=.5+.5*Math.max(-1,Math.min(1,Math.sin(2*Math.PI*n)/(2*Math.PI*s))),o=pe(i,t,3,20,13),a=pe(i,t,3,6,29),l=pe(i,t,2,56,37),c=l>.79?Math.min(1,(l-.79)*12):0,u=o>.64?(o-.64)*2.4:0,h=34+(o-.5)*20+u*70,f=(206+(o-.5)*22)*(1-u*.25);let d=f+(h-f)*r,m=f*.72+(h*.96-f*.72)*r,_=f*.14+(h*.9-f*.14)*r;const g=1-Math.max(0,a-.5)*.35;d*=g,m*=g,_*=g;const p=96+(o-.5)*20;return d+=(p-d)*c,m+=(p-m)*c,_+=(p*1.02-_)*c,{rgb:[qt(d),qt(m),qt(_)],h:.55-r*.04+u*.1-c*.22}}function Jv(i,t){const e=pe(i,t,3,8,17),n=pe(i,t,2,16,29),s=$v((e-.34)*2.4-(n-.5)*.5),r=s*s*(3-2*s),o=1-r,a=o*o,l=40+a*215,c=12+a*a*138,u=6+a*a*a*34,h=16+n*20,f=r;return{rgb:[qt(l*(1-f)+h*1.25*f),qt(c*(1-f)+h*.8*f),qt(u*(1-f)+h*.85*f)],h:.38+r*.42+n*.08}}function Qv(i,t){const e=pe(i*.25,t*4,3,16,23),n=pe(i,t,3,6,71),s=pe(i,t,2,40,83);let r=.84+(e-.5)*.26+(n-.5)*.16;const o=s>.76?(s-.76)*3.2:0,a=196*r,l=28*r,c=48*r,u=112*r;return{rgb:[qt(a+(u-a)*o),qt(l+(u-l)*o),qt(c+(u*1.04-c)*o)],h:.5+(e-.5)*.4-o*.25}}function rh(i,t){const e=pe(i,t,4,20,37),n=pe(i,t,2,5,91),s=pe(i*.3,t*3.2,2,32,101),r=46+(e-.5)*26+(n-.5)*12,o=.5+(e-.5)*.7+(n-.5)*.25+(s-.5)*.3;return{rgb:[qt(r),qt(r),qt(r*1.14)],h:o}}function tx(i,t){const e=kc(8),n=Math.floor(i/e),s=Math.floor(t/e),r=i-n*e,o=t-s*e,a=Math.min(r,e-r,o,e-o),l=Math.max(1.5,e*.032),c=e*.055,u=pe(i,t,3,48,41);if(a<l){const p=116+(u-.5)*18;return{rgb:[qt(p),qt(p*.99),qt(p*.97)],h:.1}}const h=wn(n&7,s&7,53)-.5,f=pe(i,t,2,150,61),d=pe(i,t,3,4,77);let m=205+h*18+(u-.5)*7-(d-.5)*12;f>.7?m-=(f-.7)*150:f<.28&&(m+=(.28-f)*55);const g=.1+.7*td(0,1,(a-l)/c)+(u-.5)*.03;return{rgb:[qt(m*(1+h*.018)),qt(m*.992),qt(m*(.978-h*.018))],h:g}}const nd={concrete:{fn:sh,scale:.25,normalStrength:1.3},panel:{fn:jv,scale:.18,normalStrength:2.6},metal:{fn:Ia,scale:.3,normalStrength:1.2},grate:{fn:Kv,scale:.4,normalStrength:3.4},hazard:{fn:Zv,scale:.25,normalStrength:1.2},lava:{fn:Jv,scale:.16,normalStrength:2.2},accent:{fn:Qv,scale:.3,normalStrength:1},dark:{fn:rh,scale:.3,normalStrength:1.2},tile:{fn:tx,scale:.2,normalStrength:2.4},padglow:{fn:Ia,scale:.3,normalStrength:1},bunker:{fn:sh,scale:.25,normalStrength:1.8},darkwall:{fn:rh,scale:.3,normalStrength:1.5},steelplate:{fn:Ia,scale:.3,normalStrength:1.8}},oh=new Map;let ah=null;function ex(){const i=ah;return ah=null,i}function nc(i){const t=oh.get(i);if(t)return t;const e=nd[i],n=qv(e.fn,xr),s={map:null,normalMap:null,scale:e.scale};if(n){s.map=ih(n.color,!0);const r=Yv(n.height,e.normalStrength,xr);r&&(s.normalMap=ih(r,!1))}return oh.set(i,s),s}const Is=Object.keys(nd),ic={concrete:{color:16777215,shininess:2,specular:460551},panel:{color:16777215,shininess:8,specular:1184276},metal:{color:16777215,shininess:22,specular:2369067},grate:{color:16777215,shininess:14,specular:1513757},hazard:{color:16777215,shininess:6,specular:921098},lava:{color:16777215,shininess:2,specular:0,emissive:16747052,emissiveIntensity:2.1},accent:{color:16777215,shininess:7,specular:1181449},dark:{color:16777215,shininess:11,specular:921105},tile:{color:16777215,shininess:18,specular:1710622},padglow:{color:16777215,shininess:2,specular:0,emissive:3992319,emissiveIntensity:2.6},bunker:{color:16777215,shininess:2,specular:394758},darkwall:{color:16777215,shininess:6,specular:657932},steelplate:{color:16777215,shininess:12,specular:1447706}},sc=new Map;function nx(i){for(const[t,e]of sc)if(e===i)return t}function ix(i){const t=sc.get("lava");if(!t)return;const e=i*.013,n=i*.021;t.map&&t.map.offset.set(e,n),t.normalMap&&t.normalMap.offset.set(e,n),t.map?.updateMatrix(),t.normalMap?.updateMatrix();const s=Math.sin(i*1.1)*.5+Math.sin(i*.37)*.3;t.emissiveIntensity=2.1+s*.42;const r=sc.get("padglow");r&&(r.emissiveIntensity=2.6+Math.sin(i*2.6)*.55)}function sx(i){return nc(i).scale}const rx=`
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
`;function Us(i){return Is.indexOf(i)}const Ke=Is.length;let Ai=null;const Fe={uMapArray:{value:null},uNormalArray:{value:null},uSpecular:{value:Array.from({length:Ke},()=>new Pt(0,0,0))},uShininess:{value:Array.from({length:Ke},()=>30)},uEmissive:{value:Array.from({length:Ke},()=>new Pt(0,0,0))},uOffset:{value:Array.from({length:Ke},()=>new Bt(0,0))},uMean:{value:Array.from({length:Ke},()=>new Pt(.5,.5,.5))},uLavaTime:{value:0}},ox=1.15,ax=.18,Ua=[[.89,.98,1.14],[1.11,1,.85],[.94,1.07,.93],[1,1,1],[1.1,.95,.95],[.9,1.04,1.07]],lx={concrete:1,panel:1,metal:.8,tile:.8,dark:.7,grate:.6};let lh=[];function cx(i,t,e){const n=new Uint8Array(t*t*4),s=i?.image;if(!i||!s||typeof document>"u"){for(let l=0;l<n.length;l+=4)n[l]=e[0],n[l+1]=e[1],n[l+2]=e[2],n[l+3]=255;return n}const r=document.createElement("canvas");r.width=r.height=t;const o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(s,0,0,t,t);const a=o.getImageData(0,0,t,t).data;if(i.flipY){const l=t*4;for(let c=0;c<t;c++)n.set(a.subarray((t-1-c)*l,(t-c)*l),c*l)}else n.set(a);return n}function ch(i,t,e){let n=0;for(const a of Is){const l=i(a)?.image;l?.width&&(n=Math.max(n,l.width))}n===0&&(n=4);const s=n*n*4,r=new Uint8Array(s*Ke);Is.forEach((a,l)=>r.set(cx(i(a),n,t),l*s));const o=new Uc(r,n,n,Ke);return o.format=rn,o.type=Tn,o.wrapS=Xi,o.wrapT=Xi,o.magFilter=hn,o.minFilter=ui,o.generateMipmaps=!0,o.anisotropy=2,o.colorSpace=e?Le:Ln,o.needsUpdate=!0,o}function ux(){Is.forEach((i,t)=>{const e=ic[i];Fe.uSpecular.value[t].set(e.specular),Fe.uShininess.value[t]=e.shininess,e.emissive!==void 0?Fe.uEmissive.value[t].set(e.emissive).multiplyScalar(e.emissiveIntensity??1):Fe.uEmissive.value[t].set(0)})}function hx(){for(const e of lh)e.dispose();const i=ch(e=>nc(e).map,[200,200,200],!0),t=ch(e=>nc(e).normalMap,[128,128,255],!1);lh=[i,t],fx(i),Fe.uMapArray.value=i,Fe.uNormalArray.value=t}function fx(i){const t=i.image.data,e=i.image.width*i.image.height,n=r=>{const o=r/255;return o<=.04045?o/12.92:((o+.055)/1.055)**2.4},s=Math.max(1,Math.floor(e/4096));for(let r=0;r<Ke;r++){let o=0,a=0,l=0,c=0;for(let u=0;u<e;u+=s,c++){const h=(r*e+u)*4;o+=n(t[h]),a+=n(t[h+1]),l+=n(t[h+2])}Fe.uMean.value[r].setRGB(o/c,a/c,l/c)}}const dx=.16,px=30;let mx="";function gx(i){Object.assign(i.uniforms,Fe);const t=zt;i.vertexShader=i.vertexShader.replace("void main() {",`attribute vec4 aSurface;
// The level's own normals again, all four bytes (engine/bake.ts): the fourth is a wall's own shininess (engine/look.ts),
// 0 untouched. Anything drawn without it reads (0, 0, 0, 1): 127, past the slider's end, so untouched too.
attribute vec4 aLook;
flat varying float vShine;
flat varying float vLayer;
flat varying vec2 vTone;
varying vec3 vPointDiffuse;
varying vec3 vLavaWorld;
${Vv}
void main() {
	vLayer = aSurface.x;
	vShine = floor( aLook.w * 127.0 + 0.5 );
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
const vec3 uTints[ ${Ua.length} ] = vec3[]( ${Ua.map(d=>`vec3( ${d.map(m=>m.toFixed(3)).join(", ")} )`).join(", ")} );
const float uTintAmount[ ${Ke} ] = float[]( ${Is.map(d=>(lx[d]??0).toFixed(2)).join(", ")} );
flat varying float vLayer;
flat varying float vShine;
flat varying vec2 vTone;
varying vec3 vPointDiffuse;
uniform float uLavaTime;
varying vec3 vLavaWorld;
const int LAVA_LAYER = ${Us("lava")};
${rx}
`,n=t.normal_fragment_maps.replace(/texture2D\( normalMap, vNormalMapUv \)/g,"texture( uNormalArray, vec3( vNormalMapUv + uOffset[ li ], vLayer ) )"),s="vShine > 0.5 && vShine < 101.5",r=t.lights_phong_fragment.replace("= specular;",`= ${s} ? vec3( ${dx.toFixed(3)} * ( vShine - 1.0 ) / 100.0 ) : uSpecular[ li ];`).replace("= shininess;",`= ${s} ? mix( 2.0, ${px.toFixed(1)}, ( vShine - 1.0 ) / 100.0 ) : uShininess[ li ];`),a=t.lights_phong_pars_fragment.replace("#define RE_Direct",`
void RE_Direct_Diffuse( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	reflectedLight.directDiffuse += dotNL * directLight.color * BRDF_Lambert( material.diffuseColor );
}
`+"#define RE_Direct");let l=t.lights_fragment_begin;const c=l.indexOf("#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )"),u=l.indexOf("#endif",l.indexOf("#pragma unroll_loop_end",c))+6;c>=0&&u>c&&(l=l.slice(0,c)+`#if ( NUM_POINT_LIGHTS > 0 )
	reflectedLight.directDiffuse += vPointDiffuse * BRDF_Lambert( material.diffuseColor );
#endif`+l.slice(u));const h=l.indexOf("getDirectionalLightInfo( directionalLight, directLight );"),f=l.indexOf("RE_Direct( directLight",h);if(h>=0&&f>=0){const d=l.indexOf(";",f)+1,m=l.slice(f,d);l=l.slice(0,f)+`if ( UNROLLED_LOOP_INDEX == 0 ) { ${m} } else { ${m.replace("RE_Direct(","RE_Direct_Diffuse(")} }`+l.slice(d)}i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
${e}`).replace("#include <map_fragment>",`int li = int( vLayer + 0.5 );
vec4 sampledDiffuseColor = texture( uMapArray, vec3( vMapUv + uOffset[ li ], vLayer ) );
vec3 texel = max( uMean[ li ] + ( sampledDiffuseColor.rgb - uMean[ li ] ) * ${ox.toFixed(3)}, 0.0 );
float shade = 1.0 + ( vTone.x - 0.5 ) * ${ax.toFixed(3)};
vec3 tint = mix( vec3( 1.0 ), uTints[ int( vTone.y * ${(Ua.length-.001).toFixed(3)} ) ], uTintAmount[ li ] );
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
if ( isLava ) normal = lvBump( - vViewPosition, normalize( vNormal ), lvH, 0.14 );`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance = isLava ? lvEmis : uEmissive[ li ] * sampledDiffuseColor.rgb;").replace("#include <lights_phong_fragment>",r).replace("#include <lights_phong_pars_fragment>",a).replace("#include <lights_fragment_begin>",l)}function lr(){if(Ai)return Ai;ux(),hx();const i=new zf(new Uint8Array([255,255,255,255]),1,1);return i.needsUpdate=!0,Ai=new Xp({color:16777215,map:i,normalMap:i}),Ai.normalScale.set(.85,.85),Ai.onBeforeCompile=gx,Ai.customProgramCacheKey=()=>"level-surfaces-v8"+mx,Ai}let Ri=null;function uh(){return Ri||(Ri=new Go({colorWrite:!1}),Ri.polygonOffset=!0,Ri.polygonOffsetFactor=1,Ri.polygonOffsetUnits=8,Ri)}function _x(i){lr(),Fe.uMapArray.value&&i.initTexture(Fe.uMapArray.value),Fe.uNormalArray.value&&i.initTexture(Fe.uNormalArray.value)}function vx(i){const t=Us("lava"),e=Us("padglow");if(Fe.uLavaTime.value=i,t>=0){Fe.uOffset.value[t].set(i*.013,i*.021);const n=ic.lava,s=Math.sin(i*1.1)*.5+Math.sin(i*.37)*.3;Fe.uEmissive.value[t].set(n.emissive).multiplyScalar(2.1+s*.42)}if(e>=0){const n=ic.padglow;Fe.uEmissive.value[e].set(n.emissive).multiplyScalar(2.6+Math.sin(i*2.6)*.55)}}const hs=Math.PI/180;class qo{id;name;tags=new Set;object=new Se;enabled=!0;removed=!1;transient=!1;settings={};world;isStatic=!0;needsUpdate=!1;get tickPerFrame(){return!1}frameOwed=0;get frameUrgent(){return!1}constructor(t){this.id=t.id??"",this.name=t.name??"";for(const e of t.tags??[])this.tags.add(e);t.pos&&this.object.position.fromArray(t.pos),t.rot&&this.object.rotation.set((t.rot[0]??0)*hs,(t.rot[1]??0)*hs,(t.rot[2]??0)*hs),t.scale&&this.object.scale.fromArray(t.scale),this.object.updateMatrix(),this.object.matrixAutoUpdate=!this.isStatic}eventsFired(){return[]}eventsHeard(){return[]}onSpawn(){}onUpdate(t){}onDestroy(){}saveState(){}loadState(t){}restart(){return!1}serializeProps(){return{}}serialize(){const t={type:this.type,id:this.id};this.name&&(t.name=this.name),this.tags.size&&(t.tags=[...this.tags]);const e=this.object.position;(e.x!==0||e.y!==0||e.z!==0)&&(t.pos=[Wn(e.x),Wn(e.y),Wn(e.z)]);const n=this.object.rotation;(n.x!==0||n.y!==0||n.z!==0)&&(t.rot=[Wn(n.x/hs),Wn(n.y/hs),Wn(n.z/hs)]);const s=this.object.scale;(s.x!==1||s.y!==1||s.z!==1)&&(t.scale=[Wn(s.x),Wn(s.y),Wn(s.z)]);const r={...this.serializeProps(),...this.settings};return Object.keys(r).length&&(t.props=r),t}}function Wn(i){return Math.round(i*1e4)/1e4}function Na(i,t,e){const n=i?.[t];return typeof n=="number"&&Number.isFinite(n)?n:e}function bs(i,t,e){const n=i?.[t];return typeof n=="string"?n:e}function rc(i,t,e){const n=i?.[t];return typeof n=="boolean"?n:e}function id(i,t,e){const n=i?.[t];return Array.isArray(n)&&n.length===3&&n.every(s=>typeof s=="number")?[n[0],n[1],n[2]]:e}const xx=0,yx=100,Hc={bunker:{label:"Bunker concrete",surface:"bunker",shine:8},darkwall:{label:"Dark wall",surface:"darkwall",shine:18},steelplate:{label:"Steel plate",surface:"steelplate",shine:42},metal:{label:"Painted sheet",surface:"metal",shine:28},panel:{label:"Painted panel",surface:"panel",shine:14},concrete:{label:"Concrete",surface:"concrete",shine:10},dark:{label:"Dark",surface:"dark",shine:14}};function Mx(i){return typeof i=="string"&&Object.prototype.hasOwnProperty.call(Hc,i)}const Sx=["material","shine"],bx=new Set(["concrete","metal","tile","bunker","darkwall","steelplate"]),wx=new Set(["padglow","lava"]),Ex=30;function Tx(i){const t=i?.shine,e=i?.material;return{shine:typeof t=="number"&&Number.isFinite(t)?Math.round(Math.min(yx,Math.max(xx,t))):null,material:Mx(e)?e:null}}function Ax(i){return i.shine??(i.material?Hc[i.material].shine:null)}function hh(i){return i===null?0:1+Math.round(i)}function Rx(i){const[t,e]=i.count,n=new Float32Array(t*e*2);let s=0;for(let r=0;r<e;r++)for(let o=0;o<t;o++)n[s++]=(o+.5-t/2)*i.tile[0],n[s++]=(r+.5-e/2)*i.tile[2];return n}const ws=new Map,yn=new P,Fa=new Vt,Ba=new Fs,fh=new P,Oa=new P,Cx=3;function oc(i){return i.map(t=>{t.geometry.computeBoundingBox();const e=t.geometry.boundingBox.clone(),n=e.getSize(yn);return{box:e,surface:t.surface,volume:n.x*n.y*n.z}})}function sd(i,t){i!==null&&t.length>0&&!ws.has(i)&&ws.set(i,oc(t))}class ac extends qo{solid=!0;movementOnly=!1;visible=!0;hazard=!1;molten=!1;size=new P(1,1,1);get bodiless(){return!1}get water(){return!1}clearOf(t){return!1}mayShare(t){return this.bodiless||t.bodiless||this.water&&!t.solid||t.water&&!this.solid||this.clearOf(t)||t.clearOf(this)}wallLook;constructor(t){super(t),this.wallLook=Tx(t.props)}serialize(){const t=super.serialize();if(this.wallLook.material===null&&this.wallLook.shine===null)return t;const e={...t.props??{}};return this.wallLook.material!==null&&(e.material=this.wallLook.material),this.wallLook.shine!==null&&(e.shine=this.wallLook.shine),t.props=e,t}bakeKey(){return null}bakeTiles(){return null}joinAxis(){return null}ends=0;ownBoxes=null;ownBoxesAt=new P;surfaceAt(t){const e=this.surfaceBoxes();if(e.length===0)return null;if(e.length===1)return e[0].surface;this.object.updateMatrixWorld(),this.object.worldToLocal(yn.copy(t));const n=this.bakeTiles();n&&this.intoTile(n,yn,0,0);let s=null,r=1/0;for(const o of e){const{min:a,max:l}=o.box,c=o.box.containsPoint(yn)?Math.min(yn.x-a.x,l.x-yn.x,yn.y-a.y,l.y-yn.y,yn.z-a.z,l.z-yn.z):o.box.distanceToPoint(yn);(c<r-1e-4||Math.abs(c-r)<=1e-4&&s&&o.volume<s.volume)&&(s=o,r=c)}return s?s.surface:null}holeAt(t,e,n,s){const r=this.surfaceBoxes();if(r.length===0)return!1;this.object.updateMatrixWorld(),Fa.copy(this.object.matrixWorld).invert();const o=Ba.direction.copy(e).transformDirection(Fa),a=Ba.origin.copy(t).applyMatrix4(Fa).addScaledVector(o,-.01);let l=Cx,c=null;const u=this.bakeTiles(),h=u?1:0;Oa.copy(a);let f=0,d=0;for(let v=-h;v<=h;v++)for(let M=-h;M<=h;M++){a.copy(Oa);const[E,b]=u?this.intoTile(u,a,v,M):[0,0];for(const A of r){const w=A.box.containsPoint(a)?0:Ba.intersectBox(A.box,fh)?fh.distanceTo(a):1/0;w<l&&(l=w,c=A,f=E,d=b)}}if(a.copy(Oa),!c)return!1;n.copy(a).addScaledVector(o,l);const{min:m,max:_}=c.box,g=n.x-f,p=n.z-d,y=[g-m.x,_.x-g,n.y-m.y,_.y-n.y,p-m.z,_.z-p];let x=0;for(let v=1;v<6;v++)Math.abs(y[v])<Math.abs(y[x])&&(x=v);return s.set(x===0?-1:x===1?1:0,x===2?-1:x===3?1:0,x===4?-1:x===5?1:0),n.applyMatrix4(this.object.matrixWorld),s.transformDirection(this.object.matrixWorld),!0}surfaceBoxes(){const t=this.bakeTiles();if(t){let n=ws.get(t.key);if(!n){const s=t.build();ws.set(t.key,n=oc(s));for(const r of s)r.geometry.dispose()}return n}const e=this.bakeKey();if(e!==null){let n=ws.get(e);return n||ws.set(e,n=this.makeSurfaceBoxes()),n}return(!this.ownBoxes||!this.ownBoxesAt.equals(this.size))&&(this.ownBoxes=this.makeSurfaceBoxes(),this.ownBoxesAt.copy(this.size)),this.ownBoxes}surfaceParts(){return this.buildParts()}makeSurfaceBoxes(){const t=this.surfaceParts(),e=oc(t);for(const n of t)n.geometry.dispose();return e}intoTile(t,e,n,s){const[r,o]=t.count,a=Math.min(r-1,Math.max(0,Math.floor(e.x/t.tile[0]+r/2)))+n,l=Math.min(o-1,Math.max(0,Math.floor(e.z/t.tile[2]+o/2)))+s,c=(Math.min(r-1,Math.max(0,a))+.5-r/2)*t.tile[0],u=(Math.min(o-1,Math.max(0,l))+.5-o/2)*t.tile[2];return e.x-=c,e.z-=u,[c,u]}computeAABB(t){this.object.updateMatrix();const e=this.object.matrix.elements,n=this.size.x/2,s=this.size.y/2,r=this.size.z/2,o=Math.abs(e[0])*n+Math.abs(e[4])*s+Math.abs(e[8])*r,a=Math.abs(e[1])*n+Math.abs(e[5])*s+Math.abs(e[9])*r,l=Math.abs(e[2])*n+Math.abs(e[6])*s+Math.abs(e[10])*r,c=this.object.position;return t.min.set(c.x-o,c.y-a,c.z-l),t.max.set(c.x+o,c.y+a,c.z+l),t}get displayName(){return this.name||this.id}}function Po(i){return Math.round(i*1e4)/1e4}const Pe=1e-4,dh=6;function Px(i){const t=[];for(const o of i){if(o.leaf!==void 0)continue;const a=o.geometry;if(!(a instanceof Qn))continue;a.computeBoundingBox();const l=a.boundingBox,c=a.parameters;c.widthSegments!==1||c.heightSegments!==1||c.depthSegments!==1||Math.abs(l.max.x-l.min.x-c.width)>Pe||Math.abs(l.max.y-l.min.y-c.height)>Pe||Math.abs(l.max.z-l.min.z-c.depth)>Pe||t.push({geometry:a,min:[l.min.x,l.min.y,l.min.z],max:[l.max.x,l.max.y,l.max.z]})}if(t.length<2)return 0;const e=o=>Math.round(o*1e3),n=[new Map,new Map,new Map],s=[new Map,new Map,new Map];for(const o of t)for(let a=0;a<3;a++)for(const[l,c]of[[n[a],o.min[a]],[s[a],o.max[a]]]){const u=e(c),h=l.get(u);h?h.push(o):l.set(u,[o])}let r=0;for(const o of t){const a=[!1,!1,!1,!1,!1,!1];let l=!1;for(let h=0;h<6;h++){const f=h>>1,d=(h&1)===0,m=d?o.max[f]:o.min[f],_=(f+1)%3,g=(f+2)%3,p=o.min[_],y=o.max[_],x=o.min[g],v=o.max[g],M=[],E=d?n[f]:s[f],b=e(m);for(let A=-1;A<=1;A++){const w=E.get(b+A);if(w)for(const S of w){if(S===o||!(d?Math.abs(S.min[f]-m)<Pe:Math.abs(S.max[f]-m)<Pe))continue;const L=Math.max(p,S.min[_]),U=Math.min(y,S.max[_]),N=Math.max(x,S.min[g]),B=Math.min(v,S.max[g]);U-L>Pe&&B-N>Pe&&M.push([L,U,N,B])}}M.length>0&&Lx(p,y,x,v,M)&&(a[h]=!0,l=!0)}if(!l)continue;const c=o.geometry.index.array,u=[];for(let h=0;h<6;h++){if(a[h]){r+=2;continue}for(let f=0;f<dh;f++)u.push(c[h*dh+f])}o.geometry.setIndex(u)}return r}function Lx(i,t,e,n,s){for(const c of s)if(c[0]<=i+Pe&&c[1]>=t-Pe&&c[2]<=e+Pe&&c[3]>=n-Pe)return!0;const r=(t-i)*(n-e);let o=0;for(const c of s)o+=(c[1]-c[0])*(c[3]-c[2]);if(o<r-Pe*(t-i+n-e))return!1;if(s.length>Dx)return Ix(s)>=r-Pe*(t-i+n-e);const a=[i,t],l=[e,n];for(const c of s)a.push(c[0],c[1]),l.push(c[2],c[3]);a.sort((c,u)=>c-u),l.sort((c,u)=>c-u);for(let c=0;c+1<a.length;c++){if(a[c+1]-a[c]<Pe)continue;const u=(a[c]+a[c+1])/2;for(let h=0;h+1<l.length;h++){if(l[h+1]-l[h]<Pe)continue;const f=(l[h]+l[h+1])/2;let d=!1;for(const m of s)if(u>=m[0]&&u<=m[1]&&f>=m[2]&&f<=m[3]){d=!0;break}if(!d)return!1}}return!0}const Dx=24;function Ix(i){const t=[];for(const h of i)t.push(h[2],h[3]);t.sort((h,f)=>h-f);const e=[];for(const h of t)(e.length===0||h-e[e.length-1]>Pe*.01)&&e.push(h);const n=e.length-1;if(n<=0)return 0;const s=h=>{let f=0,d=e.length-1;for(;f<d;){const m=f+d>>1;e[m]<h-Pe*.01?f=m+1:d=m}return f},r=new Int32Array(4*n),o=new Float64Array(4*n),a=(h,f,d,m,_,g)=>{if(!(_<=f||d<=m)){if(m<=f&&d<=_)r[h]+=g;else{const p=f+d>>1;a(h*2,f,p,m,_,g),a(h*2+1,p,d,m,_,g)}r[h]>0?o[h]=e[d]-e[f]:d-f===1?o[h]=0:o[h]=o[h*2]+o[h*2+1]}},l=[];for(const h of i){const f=s(h[2]),d=s(h[3]);d<=f||l.push([h[0],1,f,d],[h[1],-1,f,d])}l.sort((h,f)=>h[0]-f[0]||f[1]-h[1]);let c=0,u=l.length?l[0][0]:0;for(const[h,f,d,m]of l)c+=o[1]*(h-u),u=h,a(1,0,n,d,m,f);return c}function lc(i,t,e){let n=Math.imul(Math.round(i*2)|0,73856093)^Math.imul(Math.round(t*2)|0,19349663)^Math.imul(Math.round(e*2)|0,83492791);return n=Math.imul(n^n>>>16,2246822507),n=Math.imul(n^n>>>13,3266489909),(n^n>>>16)>>>0}const Ux=1,Nn=new Map,jr=new Map,Vc=1500;function Nx(i,t,e){const n=(a,l)=>a===l||t[a*3]===t[l*3]&&t[a*3+1]===t[l*3+1]&&t[a*3+2]===t[l*3+2]&&e[a*2]===e[l*2]&&e[a*2+1]===e[l*2+1],s=(a,l)=>{const c=i[a]*3,u=i[a+1]*3,h=i[a+2]*3,f=t[u]-t[c],d=t[u+1]-t[c+1],m=t[u+2]-t[c+2],_=t[h]-t[c],g=t[h+1]-t[c+1],p=t[h+2]-t[c+2],y=d*p-m*g,x=m*_-f*p,v=f*g-d*_,M=Math.hypot(y,x,v)||1;l[0]=y/M,l[1]=x/M,l[2]=v/M},r=[0,0,0],o=[0,0,0];for(let a=0;a<i.length;){s(a,r);let l=[i[a+2],i[a],i[a+1]],c=a+3;for(;c<i.length&&(s(c,o),!(r[0]*o[0]+r[1]*o[1]+r[2]*o[2]<.9999));c+=3){const u=[i[c],i[c+1],i[c+2]],h=[i[c-3],i[c-2],i[c-1]];if(u.filter(d=>h.some(m=>n(d,m))).length<2)break;const f=l.filter(d=>u.some(m=>n(d,m)));if(!f.length)break;l=f}if(c>a+3)for(let u=a;u<c;u+=3){const h=i[u],f=i[u+1],d=i[u+2];n(h,l[0])?(i[u]=f,i[u+1]=d,i[u+2]=h):n(f,l[0])&&(i[u]=d,i[u+1]=h,i[u+2]=f)}a=c}}function ph(i){const t=i.buildParts();return sd(i.bakeKey(),t),rd(t)}function rd(i){const t=Px(i),e=[];let n=0;for(const s of i){const r=s.geometry,o=r.attributes.position,a=r.attributes.normal,l=r.attributes.uv,c=r.index,u=new Int32Array(o.count).fill(-1);let h=0;const f=c?c.count:o.count;for(let v=0;v<f;v++){const M=c?c.getX(v):v;u[M]<0&&(u[M]=h++)}const d={surface:s.surface,fine:!1,pos:new Float32Array(h*3),nrm:new Float32Array(h*3),uv:new Float32Array(h*2),index:new Uint32Array(f),vertices:h};let m=1/0,_=1/0,g=1/0,p=-1/0,y=-1/0,x=-1/0;for(let v=0;v<o.count;v++){const M=u[v];if(M<0)continue;const E=o.getX(v),b=o.getY(v),A=o.getZ(v);d.pos[M*3]=E,d.pos[M*3+1]=b,d.pos[M*3+2]=A,d.nrm[M*3]=a.getX(v),d.nrm[M*3+1]=a.getY(v),d.nrm[M*3+2]=a.getZ(v),d.uv[M*2]=l.getX(v),d.uv[M*2+1]=l.getY(v),E<m&&(m=E),b<_&&(_=b),A<g&&(g=A),E>p&&(p=E),b>y&&(y=b),A>x&&(x=A)}for(let v=0;v<f;v++)d.index[v]=u[c?c.getX(v):v];Nx(d.index,d.pos,d.uv),d.fine=Math.max(p-m,y-_,x-g)<Ux&&!s.core,n+=f/3,e.push(d),r.dispose()}return{parts:e,triangles:n,culled:t}}function od(i){let t=Nn.get(i.key);if(!t){Nn.size>=Vc&&Nn.clear();const e=i.build();sd(i.key,e),t=rd(e),Nn.set(i.key,t)}return t}function ad(i){const t=i.bakeKey();if(t===null)return ph(i);let e=Nn.get(t);return e||(Nn.size>=Vc&&Nn.clear(),e=ph(i),Nn.set(t,e)),e}const Fx={structure:!0,detail:!0,collision:!0},Kr=new Vt,za=(()=>{const i=new Qn(1,1,1).toNonIndexed(),t=Array.from(i.attributes.position.array);return i.dispose(),t})();function Bx(i){const t=i.bakeKey();if(t===null)return i.collisionBoxes();const e=`${t}|${i.solid?1:0}`;let n=jr.get(e);return n||(jr.size>=Vc&&jr.clear(),n=i.collisionBoxes(),jr.set(e,n)),n}function Ox(i,t=1/0){const e=performance.now();let n=0;for(const s of i){const r=s.bakeTiles();if(r){if(Nn.has(r.key))continue;if(od(r),n++,performance.now()-e>t)break;continue}const o=s.bakeKey();if(!(o===null||Nn.has(o))&&(ad(s),n++,performance.now()-e>t))break}return n}function ka(i,t,e=Fx){const n=[],s=new Map;let r=0,o=0,a=0;for(const d of e.structure||e.detail?i:[]){d.object.updateMatrix();const m=d.bakeTiles(),_=m?od(m):ad(d);if(_.parts.length===0)continue;const g=hh(Ax(d.wallLook)),p=d.wallLook.material===null?-1:Us(Hc[d.wallLook.material].surface);if(m){const x=d.object.position,v=lc(x.x,x.y,x.z),M=Rx(m);for(let E=0;E<M.length;E+=2)Kr.makeTranslation(M[E],0,M[E+1]).premultiply(d.object.matrix),n.push({template:_,e:Float32Array.from(Kr.elements),tone:v,shine:g,material:p})}else{const x=Float32Array.from(d.object.matrix.elements);n.push({template:_,e:x,tone:lc(x[12],x[13],x[14]),shine:g,material:p})}const y=m?m.count[0]*m.count[1]:1;e.structure&&(a+=_.culled*y);for(const x of _.parts){if(x.fine?!e.detail:!e.structure)continue;const v=x.fine?"d":"s";let M=s.get(v);M||s.set(v,M={detail:x.fine,vertices:0,indices:0,filledVertices:0,filledIndices:0}),M.vertices+=x.vertices*y,M.indices+=x.index.length*y,r+=x.index.length/3*y,x.fine&&(o+=x.index.length/3*y)}}for(const d of s.values())d.pos=new Float32Array(d.vertices*3),d.nrm=new Int8Array(d.vertices*4),d.uv=new Float32Array(d.vertices*2),d.surf=new Uint8Array(d.vertices*4),d.idx=d.vertices<65536?new Uint16Array(d.indices):new Uint32Array(d.indices);for(const{template:d,e:m,tone:_,shine:g,material:p}of n){const y=m[0],x=m[1],v=m[2],M=m[4],E=m[5],b=m[6],A=m[8],w=m[9],S=m[10],C=m[12],L=m[13],U=m[14];for(const N of d.parts){const B=s.get(N.fine?"d":"s");if(!B)continue;const H=bx.has(N.surface),$=p>=0&&H?p:Us(N.surface),W=g===0||H?g:wx.has(N.surface)?0:Math.min(g,hh(Ex)),et=B.filledVertices,ot=B.pos,pt=B.nrm,Ut=B.uv;for(let Mt=0;Mt<N.vertices;Mt++){const Y=N.pos[Mt*3],K=N.pos[Mt*3+1],ft=N.pos[Mt*3+2],Tt=(et+Mt)*3;ot[Tt]=y*Y+M*K+A*ft+C,ot[Tt+1]=x*Y+E*K+w*ft+L,ot[Tt+2]=v*Y+b*K+S*ft+U;const gt=N.nrm[Mt*3],Ot=N.nrm[Mt*3+1],Kt=N.nrm[Mt*3+2],I=(et+Mt)*4;pt[I]=Math.round((y*gt+M*Ot+A*Kt)*127),pt[I+1]=Math.round((x*gt+E*Ot+w*Kt)*127),pt[I+2]=Math.round((v*gt+b*Ot+S*Kt)*127),pt[I+3]=W,Ut[(et+Mt)*2]=N.uv[Mt*2],Ut[(et+Mt)*2+1]=N.uv[Mt*2+1],B.surf[(et+Mt)*4]=$,B.surf[(et+Mt)*4+1]=_&255,B.surf[(et+Mt)*4+2]=_>>>8&255}const Wt=B.idx,jt=B.filledIndices;for(let Mt=0;Mt<N.index.length;Mt++)Wt[jt+Mt]=N.index[Mt]+et;B.filledVertices+=N.vertices,B.filledIndices+=N.index.length}}const l=[];for(const d of s.values()){const m=new Ze;m.setAttribute("position",new he(d.pos,3)),m.setAttribute("normal",new he(d.nrm,4,!0)),m.setAttribute("uv",new he(d.uv,2)),m.setAttribute("aSurface",new he(d.surf,4)),m.setAttribute("aLook",m.attributes.normal),m.setIndex(new he(d.idx,1)),m.computeBoundingBox(),m.computeBoundingSphere(),l.push({detail:d.detail,geometry:m,triangles:d.indices/3})}if(!e.collision)return{layers:l,collision:null,owners:new Uint32Array(0),movement:null,movementOwners:new Uint32Array(0),collisionTriangles:0,renderTriangles:r,detailTriangles:o,culledTriangles:a};const c={all:[],count:0},u={all:[],count:0};for(const d of i){const m=Bx(d);if(m.length===0)continue;const _=d.movementOnly?u:c;_.count+=m.length,Kr.copy(d.object.matrix),_.all.push({boxes:m,owner:t(d),e:Float32Array.from(Kr.elements)})}const h=mh(c),f=mh(u);return{layers:l,collision:h.geometry,owners:h.owners,movement:f.geometry,movementOwners:f.owners,collisionTriangles:h.owners.length+f.owners.length,renderTriangles:r,detailTriangles:o,culledTriangles:a}}function mh(i){const t=new Uint32Array(i.count*12);if(i.count===0)return{geometry:null,owners:t};const e=new Float32Array(i.count*36*3);let n=0,s=0;for(const{boxes:o,owner:a,e:l}of i.all)for(const c of o){for(let u=0;u<36;u++){const h=za[u*3]*c.w+c.x,f=za[u*3+1]*c.h+c.y,d=za[u*3+2]*c.d+c.z;e[n++]=l[0]*h+l[4]*f+l[8]*d+l[12],e[n++]=l[1]*h+l[5]*f+l[9]*d+l[13],e[n++]=l[2]*h+l[6]*f+l[10]*d+l[14]}for(let u=0;u<12;u++)t[s++]=a}const r=new Ze;return r.setAttribute("position",new he(e,3)),{geometry:r,owners:t}}function ld(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ze;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(const u in r){const h=gh(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);const m=gh(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function gh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new he(o,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<e;m++){const _=u.getComponent(f,m);a.setComponent(f+h,m,_)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const _h=96,zx=80,vh=-1e3,Ha="#movement",xh=60,kx=40,yh=12,Hx=5,Vx=60,Va=()=>new Promise(i=>setTimeout(i,0)),Gx=new oe;class Gc{constructor(t,e){this.scene=t,this.collision=e}table=[];indexes=new Map;cells=new Map;cellList=[];focus=new P;lastCamera=null;drawDistance=600;depthScene=Gc.stillScene();static stillScene(){const t=new Bf;return t.matrixAutoUpdate=!1,t.matrixWorldAutoUpdate=!1,t}mergeAllowed=!0;version=0;mergedVersion=-1;merged={structure:null,detail:null,depth:null};mergedCount={structure:0,detail:0,culled:0};get isMerged(){return this.mergedVersion>=0}get drawn(){return this.isDrawn}set drawn(t){t!==this.isDrawn&&(this.isDrawn=t,t||this.invalidateRender())}isDrawn=!0;mergeNow(){if(!this.isDrawn||!this.mergeAllowed||this.cellList.length===0||this.cellList.length>yh){this.unmerge();return}if(this.mergedVersion===this.version)return;this.unmerge();const t=[];for(const s of this.cellList)t.push(...s.entities);const e={};for(const s of["structure","detail"]){const r=ka(t,this.indexOf,this.layerWant(s)),o=r.layers[0];o&&(e[s]=o.geometry),this.mergedCount[s]=r.renderTriangles,s==="structure"&&(this.mergedCount.culled=r.culledTriangles)}if(e.structure){const s=e.structure.clone();s.deleteAttribute("aLook");const r=this.levelMesh(s,uh());r.renderOrder=vh,this.depthScene.add(r),this.merged.depth=r}const n=e.structure&&e.detail?ld([e.structure,e.detail],!1):null;if(n){n.attributes.aLook&&n.setAttribute("aLook",n.attributes.normal),e.structure.dispose(),e.detail.dispose();const s=this.levelMesh(n,lr());this.scene.add(s),this.merged.structure=s}else for(const s of["structure","detail"]){const r=e[s];if(!r)continue;const o=this.levelMesh(r,lr());this.scene.add(o),this.merged[s]=o}this.mergedVersion=this.version,this.showCells(!1)}unmerge(){if(!(this.mergedVersion<0&&!this.merged.structure&&!this.merged.detail)){for(const t of["structure","detail","depth"]){const e=this.merged[t];e&&(e.parent?.remove(e),e.geometry.dispose(),this.merged[t]=null)}this.mergedVersion=-1,this.showCells(!0)}}showCells(t){for(const e of this.cellList)e.structure&&(e.structure.visible=t),e.detail&&(e.detail.visible=t),e.structureDepth&&(e.structureDepth.visible=t)}levelMesh(t,e){const n=new Xe(t,e);n.matrixAutoUpdate=!1,n.raycast=()=>{};for(const s of[...Object.values(t.attributes),t.index])s.onUpload(()=>void(s.array=null));return n}entityAt(t){return this.table[t]??null}indexOf=t=>{let e=this.indexes.get(t);return e===void 0&&(e=this.table.length,this.table.push(t),this.indexes.set(t,e)),e};get cellCount(){return this.cells.size}get hasCamera(){return this.lastCamera!==null}get builtCellCount(){let t=0;for(const e of this.cellList)e.structureReady&&t++;return t}sum(t){let e=0;for(const n of this.cellList)e+=t(n);return e}get renderTriangles(){return this.isMerged?this.mergedCount.structure+this.mergedCount.detail:this.sum(t=>t.structureTriangles+t.detailTriangles)}get detailTriangles(){return this.isMerged?this.mergedCount.detail:this.sum(t=>t.detailTriangles)}get culledTriangles(){return this.isMerged?this.mergedCount.culled:this.sum(t=>t.culledTriangles)}get collisionTriangles(){return this.sum(t=>t.collisionTriangles)}clear(){this.unmerge(),this.version++;for(const t of this.cellList)this.disposeCell(t);this.cells.clear(),this.cellList=[],this.table.length=0,this.indexes.clear(),this.collision.clear(),this.lastCamera=null}disposeLayer(t,e){e==="structure"?t.structureReady=!1:t.detailReady=!1;const n=t[e];e==="structure"&&t.structureDepth&&(this.depthScene.remove(t.structureDepth),t.structureDepth=null),n&&(this.scene.remove(n),n.geometry.dispose(),t[e]=null,e==="structure"?t.structureTriangles=0:t.detailTriangles=0)}disposeCell(t){this.disposeLayer(t,"structure"),this.disposeLayer(t,"detail"),this.collision.removeChunk(t.key),this.collision.removeChunk(t.key+Ha)}invalidateRender(){this.unmerge();for(const t of this.cellList)this.disposeLayer(t,"structure"),this.disposeLayer(t,"detail")}plan(t){const e=new Map;for(const n of t){const s=n.object.position,r=`${Math.floor(s.x/_h)},${Math.floor(s.z/_h)}`;let o=e.get(r);o||e.set(r,o=[]),o.push(n)}return e}signature(t){const e=[];for(const n of t){const s=n.object.position,r=n.object.quaternion,o=n.bakeKey()??JSON.stringify(n.serialize()),a=n.wallLook.material!==null||n.wallLook.shine!==null?`~${n.wallLook.material??""}:${n.wallLook.shine??""}`:"";e.push(`${o}@${s.x},${s.y},${s.z}/${r.x},${r.y},${r.z},${r.w}/${n.solid?1:0}${a}`)}return e.join(";")}diff(t){const e=this.plan(t),n=[];for(const[r,o]of e){const a=this.signature(o);this.cells.get(r)?.signature!==a&&n.push([r,o,a])}const s=[...this.cells.keys()].filter(r=>!e.has(r));return{todo:n,gone:s,total:e.size}}layerWant(t){return{structure:t==="structure",detail:t==="detail",collision:!1}}buildLayer(t,e){this.disposeLayer(t,e);const n=ka(t.entities,this.indexOf,this.layerWant(e));e==="structure"?t.structureReady=!0:t.detailReady=!0;const s=n.layers[0];if(!s)return;const r=new Xe(s.geometry,lr());r.matrixAutoUpdate=!1,r.raycast=()=>{};for(const o of[...Object.values(s.geometry.attributes),s.geometry.index])o.onUpload(()=>void(o.array=null));if(this.scene.add(r),t[e]=r,r.visible=!this.isMerged,e==="structure"){const o=new Xe(s.geometry,uh());o.matrixAutoUpdate=!1,o.renderOrder=vh,o.raycast=r.raycast,o.visible=!this.isMerged,this.depthScene.add(o),t.structureDepth=o,t.structureTriangles=n.renderTriangles,t.culledTriangles=n.culledTriangles}else t.detailTriangles=n.renderTriangles}rebuild(t,e,n){this.version++;const s=this.cells.get(t),r=s??{key:t,signature:n,entities:e,bounds:new oe,structure:null,detail:null,structureDepth:null,structureReady:!1,detailReady:!1,structureTriangles:0,detailTriangles:0,culledTriangles:0,collisionTriangles:0};r.signature=n,r.entities=e,r.bounds.makeEmpty();for(const a of e)r.bounds.union(a.computeAABB(Gx));const o=ka(e,this.indexOf,{structure:!1,detail:!1,collision:!0});r.collisionTriangles=o.collisionTriangles,o.collision?this.collision.setChunk(t,o.collision,o.owners):this.collision.removeChunk(t),o.movement?this.collision.setChunk(t+Ha,o.movement,o.movementOwners,!0):this.collision.removeChunk(t+Ha),r.structureReady&&this.buildLayer(r,"structure"),r.detailReady&&this.buildLayer(r,"detail"),s||(this.cells.set(t,r),this.cellList.push(r))}removeGone(t){t.length>0&&this.version++;for(const e of t){const n=this.cells.get(e);this.disposeCell(n),this.cells.delete(e)}t.length>0&&(this.cellList=[...this.cells.values()])}get detailRange(){return this.mergeAllowed&&this.cellList.length>0&&this.cellList.length<=yh?1/0:zx}missing(){const t=[];if(!this.isDrawn||this.isMerged)return t;for(const e of this.cellList){const n=e.bounds.distanceToPoint(this.focus);!e.structureReady&&n<this.drawDistance&&t.push({cell:e,layer:"structure",d:n}),!e.detailReady&&n<this.detailRange&&t.push({cell:e,layer:"detail",d:n})}return t.sort((e,n)=>e.d-n.d)}releaseFar(){for(const t of this.cellList){const e=t.bounds.distanceToPoint(this.focus);t.structureReady&&e>this.drawDistance+xh&&this.disposeLayer(t,"structure"),t.detailReady&&e>this.detailRange+xh&&this.disposeLayer(t,"detail")}}prime(){this.releaseFar();for(const t of this.missing())this.buildLayer(t.cell,t.layer)}async primeAsync(t,e=Va,n=14){this.releaseFar();const s=this.missing();let r=performance.now();for(let o=0;o<s.length;o++)this.buildLayer(s[o].cell,s[o].layer),t?.((o+1)/s.length),performance.now()-r>n&&(await e(),r=performance.now())}async ready(t=Va,e=14){this.mergeNow(),await this.primeAsync(void 0,t,e)}update(t){const e=this.lastCamera!==null&&this.lastCamera.distanceTo(t)>kx;this.lastCamera=this.lastCamera??new P,this.lastCamera.copy(t),this.focus.copy(t),this.releaseFar(),this.mergeNow();const n=this.missing();if(n.length===0)return;const s=e?Vx:Hx,r=performance.now();for(const o of n)if(this.buildLayer(o.cell,o.layer),performance.now()-r>s)break}sync(t){const e=performance.now(),{todo:n,gone:s,total:r}=this.diff(t);this.removeGone(s);let o=0;for(const[a,l,c]of n){const u=performance.now();this.rebuild(a,l,c),o=Math.max(o,performance.now()-u)}return this.prime(),{cells:r,rebuilt:n.length,removed:s.length,ms:performance.now()-e,slowestCell:o}}async syncAsync(t,e,n=Va,s=14){const r=performance.now(),{todo:o,gone:a,total:l}=this.diff(t);this.removeGone(a);let c=performance.now();const u=t.filter(f=>f.bakeKey()!==null);for(let f=0;f<u.length;f+=64){const d=Ox(u.slice(f,f+64),s);e?.(.15*Math.min(1,(f+64)/u.length)),d>0&&performance.now()-c>s&&(await n(),c=performance.now())}let h=0;for(let f=0;f<o.length;f++){const[d,m,_]=o[f],g=performance.now();this.rebuild(d,m,_),h=Math.max(h,performance.now()-g),e?.(.15+.45*((f+1)/o.length)),performance.now()-c>s&&(await n(),c=performance.now())}return await this.primeAsync(f=>e?.(.6+.4*f),n,s),e?.(1),{cells:l,rebuilt:o.length,removed:a.length,ms:performance.now()-r,slowestCell:h}}}const Wx=3,Xx=.25;class qx{constructor(t,e=Wx){this.scene=t,this.max=e}sources=[];slots=[];wanted=[];scores=[];get sourceCount(){return this.sources.length}get liveCount(){return this.slots.length}register(t){if(this.sources.push(t),this.slots.length<this.max&&this.sources.length>this.slots.length){const e=new Gf(16777215,0,0);this.scene.add(e),this.slots.push({light:e,source:null,level:0,target:0,hex:-1})}this.sources.length<=this.slots.length&&this.assignDirect()}unregister(t){const e=this.sources.indexOf(t);if(!(e<0)){this.sources.splice(e,1);for(const n of this.slots)n.source===t&&(n.source=null,n.level=0,n.target=0,n.light.intensity=0);this.sources.length<=this.slots.length&&this.assignDirect()}}assignDirect(){for(let t=0;t<this.slots.length;t++){const e=this.slots[t],n=this.sources[t]??null;e.source!==n&&(e.source=n,e.level=n?1:0,e.target=n?1:0),this.apply(e)}}apply(t){const e=t.source;if(!e){t.light.intensity=0;return}t.light.position.copy(e.position),t.hex!==e.color&&(t.hex=e.color,t.light.color.setHex(e.color)),t.light.distance=e.distance,t.light.intensity=e.intensity*t.level}update(t,e=1/60){if(this.slots.length===0)return;if(this.sources.length<=this.slots.length){for(const c of this.slots)this.apply(c);return}const n=this.slots.length,s=this.wanted,r=this.scores;s.length=0,r.length=0;const o=this.sources;for(let c=0;c<o.length;c++){const u=o[c],h=u.position.distanceTo(t)-(u.distance||40)*.5;if(s.length===n&&h>=r[n-1])continue;let f=s.length<n?s.length:n-1;for(;f>0&&r[f-1]>h;)r[f]=r[f-1],s[f]=s[f-1],f--;r[f]=h,s[f]=u}const a=this.slots;for(let c=0;c<n;c++){const u=a[c];u.source&&(u.target=s.includes(u.source)?1:0)}for(let c=0;c<s.length;c++){const u=s[c];let h=!1;for(let d=0;d<n;d++)a[d].source===u&&(h=!0);if(h)continue;let f=null;for(let d=0;d<n&&!f;d++){const m=a[d];(m.source===null||m.target===0&&m.level<=.02)&&(f=m)}f&&(f.source=u,f.level=0,f.target=1)}const l=e/Xx;for(let c=0;c<n;c++){const u=a[c];u.level+=Math.max(-l,Math.min(l,u.target-u.level)),u.target===0&&u.level<=.02&&u.source&&!s.includes(u.source)&&(u.source=null,u.level=0),this.apply(u)}}}function cd(i,t){return{position:new P,color:new Pt(i),intensity:0,distance:t}}const Ci=4,Yx=.12,$x=1.5,jx=1.6,Mh=1,Kx=.05;class Zx{lights=[];strength=new Float32Array(Ci);gain=1;scale=1;held=[];flashes=[];spare=[];best=[];scores=[];view=new Vt;frustum=new Wo;sphere=new gi;constructor(t){for(let e=0;e<Ci;e++){const n=new Gf(16777215,0,1,2);n.name="live-light",this.lights.push(n),t.add(n)}}hold(t,e=!1){return this.held.some(n=>n.source===t)||this.held.push({source:t,quick:e,level:0,shown:!1,most:0}),t}drop(t){const e=this.held.findIndex(n=>n.source===t);e>=0&&this.held.splice(e,1)}get heldCount(){return this.held.length}flash(t,e,n,s,r){if(!(n>0)||!(r>0))return;for(const a of this.flashes)if(!(!a.color.equals(e)||a.position.distanceToSquared(t)>Mh*Mh)){if(n<a.intensity)return;a.position.copy(t),a.peak=a.intensity=n,a.distance=s,a.left=a.seconds=r;return}const o=this.spare.pop()??{...cd(0,0),peak:0,left:0,seconds:1};o.position.copy(t),o.color.copy(e),o.peak=o.intensity=n,o.distance=s,o.left=o.seconds=r,this.flashes.push(o)}clear(){this.spare.push(...this.flashes.splice(0))}showing(t,e,n){const s=e*this.gain;return!(s>.01)||!(t.distance>0)||(this.sphere.center.copy(t.position),this.sphere.radius=t.distance,!this.frustum.intersectsSphere(this.sphere))?0:s*Math.min(t.distance*t.distance,s*20)/(t.position.distanceToSquared(n)+4)}take(t,e){const{best:n,scores:s}=this;if(e<Kx||n.length===Ci&&e<=s[Ci-1])return;let r=n.length<Ci?n.length:Ci-1;for(;r>0&&s[r-1]<e;)n[r]=n[r-1],s[r]=s[r-1],r--;n[r]=t,s[r]=e}update(t,e){const{best:n,scores:s,flashes:r}=this;n.length=s.length=0,this.frustum.setFromProjectionMatrix(this.view.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));const o=e.position,a=Math.exp(-t/$x);for(let l=r.length-1;l>=0;l--){const c=r[l],u=Math.max(0,c.left/c.seconds);if(c.intensity=c.peak*u*u,c.left-=t,u<=0){this.spare.push(c),r[l]=r[r.length-1],r.pop();continue}this.take(c,this.showing(c,c.intensity,o))}for(let l=0;l<this.held.length;l++){const c=this.held[l];c.most=c.source.intensity>0?Math.max(c.source.intensity,c.most*a):0,this.take(c,this.showing(c.source,c.most,o)*(c.shown?jx:1))}for(let l=0;l<this.held.length;l++){const c=this.held[l];c.shown=n.includes(c),c.level=c.shown?c.quick?1:Math.min(1,c.level+t/Yx):0}for(let l=0;l<Ci;l++){const c=this.lights[l],u=n[l];if(!u){c.intensity=this.strength[l]=0;continue}const h="source"in u?u.source:u,f=h.intensity*this.gain*("source"in u?u.level:1);this.strength[l]=f,c.intensity=f*this.scale,c.position.copy(h.position),c.color.copy(h.color),c.distance=h.distance}}}const Jx=new Set;function Qx(i){Jx.add(i)}const Cn=64,fs=3,Bo=1e-4;function ty(i,t,e,n,s,r){if(n>Bo){const o=(1-Math.exp(-n*s))/n;r.set(i.x+t.x*o,i.y+t.y*o-e/n*(s-o),i.z+t.z*o)}else r.set(i.x+t.x*s,i.y+t.y*s-.5*e*s*s,i.z+t.z*s);return r}function Sh(i,t,e,n,s){if(n>Bo){const r=(1-Math.exp(-n*s))/n;return i+t*r-e/n*(s-r)}return i+t*s-.5*e*s*s}const ey=14;function ny(i,t,e,n,s,r){if(i<=s)return t<0?0:-1;if(Sh(i,t,e,n,r)>s)return-1;let o=0;t>0&&e>0&&(o=n>Bo?Math.log(1+n*t/e)/n:t/e,o=Math.min(o,r));let a=r;if(n>Bo){const l=1/n,c=e*l,u=t+c,h=i-s;for(let m=0;m<ey;m++){const _=(o+a)*.5;h+u*(1-Math.exp(-n*_))*l-c*_>0?o=_:a=_}const f=Math.exp(-n*a),d=u*f-c;if(d<0){const m=a-(h+u*(1-f)*l-c*a)/d;if(m>=o&&m<=a)return m}return a}for(let l=0;l<22;l++){const c=(o+a)*.5;Sh(i,t,e,n,c)>s?o=c:a=c}return a}const Yo=`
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
`,$o=`
uniform highp sampler2D uRamp;
vec4 ptRamp(float row, float a) {
  float x = clamp(a, 0.0, 1.0) * ${Cn-1}.0;
  int x0 = int(floor(x));
  int x1 = min(x0 + 1, ${Cn-1});
  int r = int(row + 0.5);
  return mix(texelFetch(uRamp, ivec2(x0, r), 0), texelFetch(uRamp, ivec2(x1, r), 0), fract(x));
}
vec4 ptConst(float row, int i) {
  return texelFetch(uRamp, ivec2(i, int(row + 0.5) + 2), 0);
}
`,sn=(i,t,e)=>i+(t-i)*e,Ga=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4);function Wa(i,t){const e=[[0,1,.96,.82],[.12,1,.82,.38],[.38,1,.5,.12],[.7,.78,.2,.05],[1,.35,.06,.02]];let n=0;for(;n<e.length-2&&i>e[n+1][0];)n++;const[s,r,o,a]=e[n],[l,c,u,h]=e[n+1],f=Math.min(1,Math.max(0,(i-s)/(l-s)));t.r=sn(r,c,f),t.g=sn(o,u,f),t.b=sn(a,h,f)}const bh={puff(i,t,e){const n=1-i;e.r=sn(t.color.r,t.colorEnd.r,i),e.g=sn(t.color.g,t.colorEnd.g,i),e.b=sn(t.color.b,t.colorEnd.b,i),e.a=t.alpha*Math.min(1,i/Math.max(.001,t.fadeIn))*Math.pow(n,1.25),e.size=1+(t.grow-1)*(1-n*n),e.width=1},spark(i,t,e){const n=1-i,s=Math.max(0,1-i*4.5),r=.25+.75*Math.min(1,n*1.6);e.r=(t.color.r+(1-t.color.r)*s*.7)*r,e.g=(t.color.g+(1-t.color.g)*s*.7)*r*(.55+.45*n),e.b=(t.color.b+(1-t.color.b)*s*.7)*r*(.35+.65*n),e.a=t.alpha*Math.min(1,i/.04)*Math.min(1,n*2.2),e.width=.55*(.35+.65*n),e.size=1},flame(i,t,e){Wa(i,e),e.r=Ga(e.r),e.g=Ga(e.g),e.b=Ga(e.b);const n=i<.08?i/.08:1-Math.pow((i-.08)/.92,1.6);e.a=t.alpha*n,e.size=(.32+i*1.25)/.32,e.width=1},smoke(i,t,e){e.r=sn(t.color.r,t.colorEnd.r,i),e.g=sn(t.color.g,t.colorEnd.g,i),e.b=sn(t.color.b,t.colorEnd.b,i),e.a=t.alpha*(i<.2?i/.2:1-(i-.2)/.8),e.size=1+(t.grow-1)*i,e.width=1},"fireball-core"(i,t,e){const n=1-Math.pow(1-i,3);Wa(Math.min(1,i*1.2),e),e.a=t.alpha*(1-i),e.size=(.25+.55*n)/.25,e.width=1},"fireball-shell"(i,t,e){const n=1-Math.pow(1-i,3);Wa(Math.min(1,i*1.2),e),e.r*=.9,e.g*=.5,e.b*=.3,e.a=t.alpha*(1-i)*(1-i),e.size=(.35+.85*n)/.35,e.width=1},constant(i,t,e){e.r=t.color.r,e.g=t.color.g,e.b=t.color.b,e.a=t.alpha,e.size=1,e.width=1}};function wh(i,t){if(i.length===0)return 1;if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++){const[n,s]=i[e];if(t<=n){const[r,o]=i[e-1];return sn(o,s,(t-r)/Math.max(1e-6,n-r))}}return i[i.length-1][1]}const Zr=new Pt,Jr=new Pt;function iy(i,t,e){if(i.length===0)return;let n=1;for(;n<i.length-1&&t>i[n][0];)n++;const[s,r]=i[Math.max(0,n-1)],[o,a]=i[Math.min(i.length-1,n)];Zr.set(r),Jr.set(a);const l=o>s?Math.min(1,Math.max(0,(t-s)/(o-s))):0;e.r=sn(Zr.r,Jr.r,l),e.g=sn(Zr.g,Jr.g,l),e.b=sn(Zr.b,Jr.b,l)}const ce=16,sy=`
float ptSeed(float id) { return fract(sin(id * 12.9898 + 78.233) * 43758.5453); }
`;class ud{constructor(t){this.capacity=t,this.data=new Float32Array(t*ce)}data;object;written=0;lastDeath=-1;deathStale=!1;dirtyLo=-1;dirtyHi=-1;claim(){const t=this.written%this.capacity;return this.written++,this.dirtyLo<0&&(this.dirtyLo=this.written-1),this.dirtyHi=this.written,t*ce}slotOf(t){return t<0||t>=this.written||t<this.written-this.capacity?-1:t%this.capacity}touch(t){const e=this.buffer;e.addUpdateRange(t*ce,ce),e.needsUpdate=!0}flush(t){if(this.dirtyLo<0&&!this.object.visible&&t>=this.lastDeath)return;const e=this.buffer;if(this.dirtyLo>=0){const s=this.dirtyHi-this.dirtyLo;if(s>=this.capacity)e.addUpdateRange(0,this.capacity*ce);else{const r=this.dirtyLo%this.capacity,o=r+s;o<=this.capacity?e.addUpdateRange(r*ce,s*ce):(e.addUpdateRange(r*ce,(this.capacity-r)*ce),e.addUpdateRange(0,(o-this.capacity)*ce))}e.needsUpdate=!0,this.dirtyLo=this.dirtyHi=-1}if(this.deathStale){let s=-1;const r=this.data;for(let o=3,a=Math.min(this.written,this.capacity)*ce;o<a;o+=ce){const l=r[o]+r[o+4];l>s&&(s=l)}this.lastDeath=s,this.deathStale=!1}const n=t<this.lastDeath;this.object.visible=n,n&&this.setDrawCount(Math.min(this.written,this.capacity))}rebase(t){const e=Math.min(this.written,this.capacity);for(let n=0;n<e;n++)this.data[n*ce+3]-=t;this.lastDeath>0&&(this.lastDeath-=t),this.buffer.addUpdateRange(0,e*ce),this.buffer.needsUpdate=!0}clear(){const t=Math.min(this.written,this.capacity);for(let e=0;e<t;e++)this.data[e*ce+7]=0;t>0&&(this.buffer.addUpdateRange(0,t*ce),this.buffer.needsUpdate=!0),this.lastDeath=-1,this.deathStale=!1,this.object.visible=!1}}function Qr(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function Xa(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=Qr(e,n),c=Qr(e+1,n),u=Qr(e,n+1),h=Qr(e+1,n+1);return l+(c-l)*o+(u-l)*a+(l-c-u+h)*o*a}let ds;function ry(){if(ds!==void 0)return ds;if(ds=null,typeof document>"u")return null;const i=128,t=document.createElement("canvas");t.width=i*2,t.height=i;const e=t.getContext("2d");if(!e)return null;const n=e.createImageData(i*2,i);for(let s=0;s<i;s++)for(let r=0;r<i;r++){const o=(r+.5)/i-.5,a=(s+.5)/i-.5,l=Math.hypot(o,a)*2,u=.5+.5*(Xa(r*.09,s*.09)*.5+Xa(r*.19+7,s*.19+3)*.3+Xa(r*.41+1,s*.41+9)*.2),h=Math.min(1,Math.max(0,(u-l)/.4)),f=h*h*(3-2*h)*(.82+.18*Math.exp(-l*l*3)),d=.12*Math.sin(Math.atan2(a,o)*5+1.3),m=Math.min(1,Math.max(0,(l-(.35+d))/(1-(.35+d)))),_=l>=1?0:1-m*m*(3-2*m),g=(s*i*2+r)*4;n.data[g]=n.data[g+1]=n.data[g+2]=255,n.data[g+3]=Math.round(255*Math.min(1,f));const p=(s*i*2+r+i)*4;n.data[p]=n.data[p+1]=n.data[p+2]=255,n.data[p+3]=Math.round(255*Math.min(1,_))}return e.putImageData(n,0,0),ds=new Fc(t),ds.colorSpace=Le,ds}const oy=`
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
${$o}
${Yo}
${sy}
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
}`,ay=`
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
}`,cc=-1;class ly extends ud{constructor(t,e,n,s,r){super(t),this.shared=e,this.blending=n,this.shaded=s,this.order=r,this.object=this.build()}buffer;geometry;material;build(){this.buffer=new Of(this.data,ce).setUsage(Dc);const t=new Ze;t.setAttribute("position",new bn(this.buffer,3,0)),t.setAttribute("aBirth",new bn(this.buffer,1,3)),t.setAttribute("aVel",new bn(this.buffer,4,4)),t.setAttribute("aPhys",new bn(this.buffer,4,8)),t.setAttribute("aMisc",new bn(this.buffer,4,12)),t.setDrawRange(0,0),t.boundingSphere=new gi(new P,1e6),this.geometry=t,this.material=new pn({uniforms:{uTime:this.shared.uTime,uRamp:this.shared.uRamp,uMap:{value:ry()},uScale:{value:600},uMaxPx:{value:400}},defines:this.blending===cc?{MIXED:""}:this.shaded?{SHADED:""}:{},vertexShader:oy,fragmentShader:ay,transparent:!0,depthWrite:!1,blending:this.blending===cc?xf:this.blending,blendSrc:fl,blendDst:fr,blendSrcAlpha:fl,blendDstAlpha:fr});const e=new Gp(t,this.material);return e.frustumCulled=!1,e.renderOrder=this.order,e.visible=!1,e.onBeforeRender=(n,s,r)=>cy(n,r,this.material),e}setDrawCount(t){this.geometry.setDrawRange(0,t)}}const hd=new Bt;function cy(i,t,e){const n=t;if(!n.isPerspectiveCamera)return;const s=i.getRenderTarget(),r=s?s.height:i.getDrawingBufferSize(hd).y,o=n.view&&n.view.enabled?n.view.fullHeight/n.view.height:1,a=r*o/(2*Math.tan(n.fov*Math.PI/360)/n.zoom),l=e.uniforms;l.uScale.value=a,l.uMaxPx.value=r*.4}const uy=`
attribute vec4 iA;   // birth position, birth
attribute vec4 iB;   // velocity, life
attribute vec4 iC;   // gravity, drag, size, row
attribute vec4 iD;   // -, -, alpha, floor-hit age
uniform float uTime;
uniform float uViewH;  // pixel height of what it is drawn into
varying vec3 vCol;
varying vec2 vUv;
varying float vA;
${$o}
${Yo}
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
  // Never thinner than the pixels can show (it would break up into dots): as much dimmer instead.
  float least = 3.0 * max(-vp.z, 0.05) / (projectionMatrix[1][1] * uViewH);
  float drawn = max(width, least);
  vp.xy += perp * position.x * drawn + d * (position.y - 0.5) * len;
  gl_Position = projectionMatrix * vp;
  vCol = look.rgb;
  vUv = uv;
  vA = look.a * iD.z * sqrt(width / drawn);
}`,hy=`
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
}`;class Wc extends ud{buffer;geometry;material;instanced(t,e,n){this.buffer=new tm(this.data,ce).setUsage(Dc);const s=new Jp;s.index=t.index,s.setAttribute("position",t.attributes.position),t.attributes.uv&&s.setAttribute("uv",t.attributes.uv),t.attributes.normal&&s.setAttribute("normal",t.attributes.normal),s.setAttribute("iA",new bn(this.buffer,4,0)),s.setAttribute("iB",new bn(this.buffer,4,4)),s.setAttribute("iC",new bn(this.buffer,4,8)),s.setAttribute("iD",new bn(this.buffer,4,12)),s.instanceCount=0,s.boundingSphere=new gi(new P,1e6),this.geometry=s,this.material=e;const r=new Xe(s,e);r.frustumCulled=!1,r.renderOrder=n,r.visible=!1;const{uViewH:o}=e.uniforms;return o&&(r.onBeforeRender=a=>{const l=a.getRenderTarget();o.value=l?l.height:a.getDrawingBufferSize(hd).y}),r}setDrawCount(t){this.geometry.instanceCount=t}}class fy extends Wc{constructor(t,e){super(t),this.shared=e,this.object=this.build()}build(){return this.instanced(new Bs(1,1),new pn({uniforms:{uTime:this.shared.uTime,uRamp:this.shared.uRamp,uViewH:{value:760}},vertexShader:uy,fragmentShader:hy,transparent:!0,depthWrite:!1,blending:hr,side:We,forceSinglePass:!0}),5)}}const dy=`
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
${$o}
${Yo}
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
}`,py=`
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
}`;class my extends Wc{constructor(t,e){super(t),this.shared=e,this.object=this.build()}build(){return this.instanced(new Bs(1,1),new pn({uniforms:{uTime:this.shared.uTime,uRamp:this.shared.uRamp,uViewH:{value:760}},vertexShader:dy,fragmentShader:py,transparent:!0,depthWrite:!1,blending:hr,side:We,forceSinglePass:!0}),4)}}const fd=`
float fbHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float fbNoise(vec3 x) {
  vec3 i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(fbHash(i), fbHash(i + vec3(1, 0, 0)), f.x), mix(fbHash(i + vec3(0, 1, 0)), fbHash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(fbHash(i + vec3(0, 0, 1)), fbHash(i + vec3(1, 0, 1)), f.x), mix(fbHash(i + vec3(0, 1, 1)), fbHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float fbFbm(vec3 p) { return 0.6 * fbNoise(p) + 0.3 * fbNoise(p * 2.1 + 7.3) + 0.1 * fbNoise(p * 4.3 + 3.1); }`,gy=`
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
${$o}
${Yo}
${fd}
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
}`,_y=`
varying vec3 vCol;
varying float vA;
varying float vAge;
varying vec3 vNoiseAt;
varying vec3 vNormalV;
varying vec3 vViewV;
${fd}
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
}`;class vy extends Wc{constructor(t,e){super(t),this.shared=e,this.object=this.build()}build(){return this.instanced(new Bc(1,28,18),new pn({uniforms:{uTime:this.shared.uTime,uRamp:this.shared.uRamp},vertexShader:gy,fragmentShader:_y,transparent:!0,depthWrite:!1,blending:hr}),6)}}const xy={soft:"puff",smoke:"puff",glow:"puff",streak:"spark",tracer:"constant",fireball:"fireball-core",chunk:"constant"};function ge(i,t,e){return i===void 0?e:typeof i=="number"?i:i[0]+(i[1]-i[0])*t}class yy{constructor(t){this.maxLayers=t,this.data=new Float32Array(Cn*t*fs*4),this.texture=new zf(this.data,Cn,t*fs,rn,In),this.texture.minFilter=qe,this.texture.magFilter=qe,this.texture.generateMipmaps=!1,this.texture.needsUpdate=!0}texture;data;rowsUsed=0;allocate(){if(this.rowsUsed+fs>this.maxLayers*fs)throw new Error("particles: out of effect layers");const t=this.rowsUsed;return this.rowsUsed+=fs,t}spriteStyle(t){const e=(Math.round(t)+2)*Cn*4;return this.data[e+10]>.5?"glow":this.data[e+11]>.5?"smoke":"soft"}get layersUsed(){return this.rowsUsed/fs}bake(t,e,n){const s=bh[e.model??xy[n]]??bh.puff,r={color:new Pt(e.color??16777215),colorEnd:new Pt(e.colorEnd??e.color??16777215),alpha:1,grow:e.grow??1.8,fadeIn:e.fadeIn??.08},o={r:0,g:0,b:0,a:0,size:1,width:1},a=this.data;for(let c=0;c<Cn;c++){const u=c/(Cn-1);s(u,r,o),e.colorCurve&&iy(e.colorCurve,u,o),e.alphaCurve&&(o.a=wh(e.alphaCurve,u)),e.sizeCurve&&(o.size=wh(e.sizeCurve,u));const h=(t*Cn+c)*4;a[h]=o.r,a[h+1]=o.g,a[h+2]=o.b,a[h+3]=o.a;const f=((t+1)*Cn+c)*4;a[f]=o.size,a[f+1]=o.width,a[f+2]=0,a[f+3]=0}const l=(t+2)*Cn*4;a[l]=e.turbulence??0,a[l+1]=e.turbulenceFreq??1.4,a[l+2]=e.stretch??.045,a[l+3]=e.bounce??0,a[l+4]=e.length??4.2,a[l+5]=e.quadraticDrag?1:0,a[l+6]=e.sprite==="lick"?1:0,a[l+7]=e.billow??0,a[l+8]=e.tumble??0,a[l+9]=e.lengthTime??0,a[l+10]=n==="glow"?1:0,a[l+11]=n==="smoke"?1:0,this.texture.needsUpdate=!0}}class My{constructor(t){this.ramps=t}effects=new Map;rows=new Map;register(t,e){const n=this.rows.get(t)??[],s=[],r=e.layers.map((l,c)=>{const u=n[c]??-1,h=u>=0||l.style==="chunk"?u:this.ramps.allocate();return s.push(h),l.style!=="chunk"&&this.ramps.bake(h,l,l.style),{def:l,style:l.style,row:h}});for(let l=s.length;l<n.length;l++)s.push(n[l]);this.rows.set(t,s);const o=e.cullDistance??150,a={name:t,def:e,layers:r,cullDistanceSq:o*o,lightColor:e.light?new Pt(e.light.color):null};return this.effects.set(t,a),a}get(t){return this.effects.get(t)}has(t){return this.effects.has(t)}names(){return[...this.effects.keys()].sort()}}class Sy{constructor(t){this.effect=t}position=new P;direction=new P(0,1,0);follow=null;rate=1;intensity=1;active=!0;range=80;radius=null;extent=null;velocity=new P;floor=null;carry=[];light=null;phase=Math.random()*100}const by=new P,Eh=new P,Th=new P,qa=new P,Pi=new P,Xs=new P,wy=new P,to=new P,Ey={},Ah=new P(0,1,0),Rh={},Ty={},Ch=.09;function Ay(i){const t=Math.floor(i);return t+(Math.random()<i-t?1:0)}const Ry=15,Cy={soft:1024,smoke:512,glow:2048,streak:1024,tracer:128,fireball:32};class Py{ramps=new yy(320);effects=new My(this.ramps);root=new or;focus=new P;density=1;time=0;lights;shared;batches;batchList;chunkList=[];chunks=new Map;emitters=new Set;seenView=!1;constructor(t,e,n={},s=null){this.lights=s;const r={...Cy,...n};this.shared={uTime:{value:0},uRamp:{value:this.ramps.texture}};const o=new ly(r.smoke+r.soft+r.glow,this.shared,cc,!1,5);this.batches={smoke:o,soft:o,glow:o,streak:new fy(r.streak,this.shared),tracer:new my(r.tracer,this.shared),fireball:new vy(r.fireball,this.shared)},this.batchList=[...new Set(Object.values(this.batches))];let a=0;for(const l of this.batchList)a+=l.capacity;this.countPer=Math.ceil(a/Ry),this.root.name="particles";for(const l of this.batchList)this.root.add(l.object);t.add(this.root),this.root.matrixAutoUpdate=!1,this.root.matrixWorldAutoUpdate=!1,Qx(this.root),e.tap((l,c)=>{l==="fx"&&this.onEvent(c)})}register(t,e){this.effects.register(t,e)}has(t){return this.effects.get(t)!==void 0}registerChunk(t,e){const n=this.chunks.get(t);n&&(this.root.remove(n.mesh),this.chunkList.splice(this.chunkList.indexOf(n),1)),this.chunks.set(t,e),this.chunkList.push(e),this.root.add(e.mesh)}chunkPool(t){return this.chunks.get(t)}fire(t,e,n=Rh){return this.fireDelayed(t,e,n,0)}fireDelayed(t,e,n,s){const r=this.effects.get(t);if(!r||this.seenView&&e.distanceToSquared(this.focus)>r.cullDistanceSq)return!1;const o=n.intensity??1,a=r.def.light;a?.seconds&&this.lights&&s<=0&&(to.copy(e),to.y+=a.up??0,a.along&&n.dir&&to.addScaledVector(n.dir,a.along),this.lights.flash(to,r.lightColor,ge(a.peak,o,0),a.reach,a.seconds));const l=(n.count??1)*this.density;for(const c of r.layers){const u=c.def;if(u.minIntensity!==void 0&&o<u.minIntensity)continue;const h=Ay(ge(u.count,o,1)*l);h<=0||(c.style==="chunk"?this.burstChunks(c,e,n,h,o):this.spawnLayer(c,e,n,o,h,s+(u.delay??0),null,-1))}return!0}emitter(t){const e=new Sy(t);return this.emitters.add(e),e}removeEmitter(t){this.emitters.delete(t),t.light&&this.lights?.drop(t.light),t.light=null}get emitterCount(){return this.emitters.size}tracer(t,e,n,s,r,o,a){const l=this.effects.get(t),c=l?.layers.find(_=>_.style==="tracer");if(!c)return-1;const u=this.batches.tracer,h=u.written,f=u.claim(),d=u.data;d[f]=e.x,d[f+1]=e.y,d[f+2]=e.z,d[f+3]=this.time,d[f+4]=n.x,d[f+5]=n.y,d[f+6]=n.z,d[f+7]=a,d[f+8]=r,d[f+9]=o,d[f+10]=ge(c.def.size,1,.085),d[f+11]=c.row,d[f+12]=s.x,d[f+13]=s.y,d[f+14]=s.z,d[f+15]=ge(c.def.alpha,1,1),u.lastDeath=Math.max(u.lastDeath,this.time+a);const m=l.def.light;if(m&&this.lights){const _=this.flightSpare.pop()??{handle:0,light:cd(0,0),vel:new P,left:0};_.handle=h,_.left=a,_.vel.copy(n),_.light.position.copy(e),_.light.color.copy(l.lightColor),_.light.intensity=ge(m.peak,1,0),_.light.distance=m.reach,this.lights.hold(_.light,!0),this.flights.push(_)}return h}flights=[];flightSpare=[];fly(t,e){for(let n=this.flights.length-1;n>=0;n--){const s=this.flights[n];if(s.left-=t,s.left>0&&s.handle!==e){s.light.position.addScaledVector(s.vel,t);continue}this.lights.drop(s.light),this.flightSpare.push(s),this.flights.splice(n,1)}}endTracer(t,e){this.flights.length>0&&this.fly(0,t);const n=this.batches.tracer,s=n.slotOf(t);if(s<0)return;const r=s*ce,o=this.time-n.data[r+3];if(n.data[r+15]<0||o>=n.data[r+7])return;const a=Math.max(0,e??o);n.data[r+3]+n.data[r+7]>=n.lastDeath-.001&&(n.deathStale=!0),n.data[r+7]=a+Ch,n.data[r+15]=-Math.abs(n.data[r+15]),n.lastDeath=Math.max(n.lastDeath,n.data[r+3]+a+Ch),n.touch(s)}spawnLayer(t,e,n,s,r,o,a,l){const c=t.def,u=t.style,h=this.batches[u],f=h.data,d=t.row,m=c.offsetY,_=c.shape??"point",g=_==="ring"?1:_==="disc"?2:_==="box"?3:0,p=g===1?a?.radius??ge(c.radius,s,.28):g===2?a?.radius??ge(c.radius,s,.5):0,y=c.lift??.07,x=a?.extent,v=g===3?x?x.x:c.extent?.[0]??.5:0,M=g===3?x?x.y:c.extent?.[1]??.5:0,E=g===3?x?x.z:c.extent?.[2]??.5:0,b=ge(c.jitter,s,0);let A=0,w=0,S=0;if(c.dir)A=c.dir[0],w=c.dir[1],S=c.dir[2];else{const I=n.dir??Ah;A=I.x,w=I.y,S=I.z}const C=ge(c.spread,s,g===1?.1:.5),L=1-C,U=c.speedVariance??.45,N=ge(c.speed,s,0),B=1-U,H=c.inherit??1,$=n.velocity&&H!==0?n.velocity:null,W=c.pinch,et=ge(c.life,s,1),ot=c.lifeVariance??.35,pt=ge(c.size,s,.1),Ut=c.sizeVariance??.4,Wt=ge(c.gravity,s,0),jt=ge(c.drag,s,1.4),Mt=u==="soft"||u==="smoke"||u==="glow",Y=ge(c.alpha,s,Mt?.75:1),K=u==="streak",ft=u==="tracer",Tt=K?n.floor??a?.floor??null:null,gt=K&&c.bounce!==void 0&&Tt!==null?Tt+(c.floorOffset??0):null,Ot=c.spin??1.1,Kt=c.onDeath;for(let I=0;I<r;I++){const ie=l>=0?-l*((I+Math.random())/r):o;let Rt=e.x,Et=e.y,dt=e.z;m&&(Et+=m);let Qt=A,_t=w,Nt=S;if(g===1){const ht=(I+Math.random()*.8)/r*Math.PI*2,st=Math.cos(ht),Dt=Math.sin(ht);Rt+=st*p,dt+=Dt*p,Qt=st,_t=y,Nt=Dt}else if(g===2){const ht=Math.random()*Math.PI*2,st=Math.sqrt(Math.random())*p;Rt+=Math.cos(ht)*st,dt+=Math.sin(ht)*st}else g===3&&(Rt+=(Math.random()*2-1)*v,Et+=(Math.random()*2-1)*M,dt+=(Math.random()*2-1)*E);b>0&&(Rt+=(Math.random()-.5)*b,Et+=(Math.random()-.5)*b,dt+=(Math.random()-.5)*b);const ve=Math.random()*Math.PI*2,ae=Math.random()*2-1,D=Math.sqrt(Math.max(0,1-ae*ae));let T=D*Math.cos(ve),k=D*Math.sin(ve),X=ae;T*=C,k*=C,X*=C,T+=Qt*L,k+=_t*L,X+=Nt*L,T*T+k*k+X*X<1e-8&&(T=Qt,k=_t,X=Nt);const Z=1/(Math.sqrt(T*T+k*k+X*X)||1);T*=Z,k*=Z,X*=Z;const q=N*(B+Math.random()*2*U);let St=T*q,nt=k*q,vt=X*q;if($&&(St+=$.x*H,nt+=$.y*H,vt+=$.z*H),W){let ht=Rt-e.x,st=Et-e.y,Dt=dt-e.z;const F=-(ht*T+st*k+Dt*X);ht+=T*F,st+=k*F,Dt+=X*F,St+=ht*-W,nt+=st*-W,vt+=Dt*-W}const xt=et*(1-ot*Math.random()),Q=pt*(1-Ut*Math.random()),lt=this.time+ie,ct=h.claim();if(f[ct]=Rt,f[ct+1]=Et,f[ct+2]=dt,f[ct+3]=lt,f[ct+4]=St,f[ct+5]=nt,f[ct+6]=vt,f[ct+7]=xt,f[ct+8]=Wt,f[ct+9]=jt,f[ct+10]=Q,f[ct+11]=d,K)f[ct+12]=0,f[ct+13]=0,f[ct+14]=Y,f[ct+15]=gt!==null?ny(Et,nt,Wt,jt,gt,xt):-1;else if(ft)f[ct+12]=Rt,f[ct+13]=Et,f[ct+14]=dt,f[ct+15]=Y;else{f[ct+12]=Math.random()*Math.PI*2,f[ct+13]=(Math.random()*2-1)*Ot,f[ct+14]=Y;const ht=Rt-e.x,st=dt-e.z;f[ct+15]=ht*ht+st*st>1e-6?Math.atan2(st,ht):Math.random()*Math.PI*2}h.lastDeath=Math.max(h.lastDeath,lt+xt),Kt&&Math.random()<(Kt.chance??1)&&(Th.set(Rt,Et,dt),Eh.set(St,nt,vt),ty(Th,Eh,Wt,jt,xt,qa),(Kt.minRise===void 0||qa.y-e.y>=Kt.minRise)&&this.fireDelayed(Kt.effect,wy.copy(qa),Rh,ie+xt))}}burstChunks(t,e,n,s,r){const o=t.def,a=this.chunks.get(o.chunk??"");a&&a.burst(e,{count:s,normal:o.dir?by.set(o.dir[0],o.dir[1],o.dir[2]):n.dir??Ah,speed:ge(o.speed,r,6),spread:ge(o.spread,r,.3),minSize:ge(o.minSize,r,.05),maxSize:ge(o.maxSize,r,.15),restY:(n.floor??e.y)+(o.floorOffset??0),life:ge(o.life,r,2.6)})}onEvent(t){const e=t;if(!e||typeof e.effect!="string")return;const n=Ph(e.at,Pi);if(!n)return;const s=Ph(e.dir,Xs),r=Ty;r.dir=s?s.normalize():void 0,r.intensity=typeof e.intensity=="number"?e.intensity:void 0,this.fire(e.effect,n,r)}streamDt=0;streamEach(t){this.stream(t,this.streamDt)}update(t,e){if(this.time+=t,this.streamDt=t,this.time>2048){for(const n of this.batchList)n.rebase(1024);this.time-=1024}this.shared.uTime.value=this.time,e&&(e.getWorldPosition(this.focus),this.seenView=!0),this.flights.length>0&&this.fly(t),this.emitters.size>0&&this.emitters.forEach(this.streamEach,this);for(let n=0;n<this.chunkList.length;n++){const s=this.chunkList[n];s.active>0&&s.update(t)}for(let n=0;n<this.batchList.length;n++)this.batchList[n].flush(this.time);this.countSlice()}countSlice(){const t=this.time;let e=this.countPer;for(;e>0;){const n=this.batchList[this.countBatch];if(!n){let l=this.countSum;for(let c=0;c<this.chunkList.length;c++)l+=this.chunkList[c].active;this.activeCount=l,this.countBatch=0,this.countAt=0,this.countSum=0;return}const s=Math.min(n.written,n.capacity);if(t>=n.lastDeath||this.countAt>=s){this.countBatch++,this.countAt=0;continue}const r=Math.min(s,this.countAt+e),o=n.data;let a=0;for(let l=this.countAt*ce+3,c=r*ce+3;l<c;l+=ce){const u=t-o[l];u>=0&&u<o[l+4]&&a++}this.countSum+=a,e-=r-this.countAt,this.countAt=r}}stream(t,e){if(t.light&&(t.light.intensity=0),!t.active||t.rate<=0)return;const n=this.effects.get(t.effect);if(!n)return;if(t.follow?(Pi.copy(t.position).applyMatrix4(t.follow.matrixWorld),Xs.copy(t.direction).transformDirection(t.follow.matrixWorld)):(Pi.copy(t.position),Xs.copy(t.direction).normalize()),this.seenView&&Pi.distanceToSquared(this.focus)>t.range*t.range){t.carry.length=0;return}n.def.light&&this.lights&&this.shine(t,n);const s=Ey;s.dir=Xs,s.intensity=t.intensity,s.velocity=t.velocity,s.floor=t.floor??void 0;const r=t.rate*this.density;for(let o=0;o<n.layers.length;o++){const a=n.layers[o],l=ge(a.def.rate,t.intensity,0)*r;if(l<=0)continue;const c=(t.carry[o]??0)+l*e,u=Math.floor(c);if(t.carry[o]=c-u,!(u<=0)){if(a.style==="chunk"){this.burstChunks(a,Pi,s,u,t.intensity);continue}this.spawnLayer(a,Pi,s,t.intensity,u,0,t,e)}}}shine(t,e){const n=e.def.light,s=t.light??=this.lights.hold({position:new P,color:e.lightColor,intensity:0,distance:n.reach});s.position.copy(Pi),s.position.y+=n.up??0,n.along&&s.position.addScaledVector(Xs,n.along);const r=this.time+t.phase,o=.5+.5*Math.sin(r*13.7)*Math.sin(r*8.3+1.7);s.intensity=ge(n.peak,t.intensity,0)*Math.min(1.5,t.rate)*(1-(n.flicker??0)*o)}clear(){this.fly(1/0),this.lights?.clear();for(const t of this.batchList)t.clear();for(const t of this.chunkList)t.clear();this.activeCount=0,this.countBatch=0,this.countAt=0,this.countSum=0}live(){const t={soft:0,smoke:0,glow:0,streak:0,tracer:0,fireball:0,chunk:0},e=new Set;for(const[n,s]of Object.entries(this.batches)){if(e.has(s))continue;e.add(s);const r=s===this.batches.soft,o=Math.min(s.written,s.capacity);let a=0;for(let l=0;l<o;l++){const c=this.time-s.data[l*ce+3];c>=0&&c<s.data[l*ce+7]&&(r?t[this.ramps.spriteStyle(s.data[l*ce+11])]++:a++)}r||(t[n]=a)}for(const n of this.chunks.values())t.chunk+=n.active;return t}get active(){return this.activeCount}activeCount=0;countBatch=0;countAt=0;countSum=0;countPer;batch(t){return this.batches[t]}warm(t){const e="__warm";this.effects.has(e)||this.register(e,{cullDistance:1e9,layers:[{style:"soft",count:1,life:1,size:.3},{style:"smoke",count:1,life:1,size:.3},{style:"glow",count:1,life:1,size:.3},{style:"streak",count:1,life:1,size:.05,speed:1},{style:"tracer",count:1,life:1,size:.05,speed:1},{style:"fireball",count:1,life:1,size:.1},...[...this.chunks.keys()].map(s=>({style:"chunk",chunk:s,count:1,life:1,speed:.1}))]});const n=this.density;this.density=1,this.fire(e,t),this.density=n,this.update(.001)}}function Ph(i,t){return i instanceof P?t.copy(i):Array.isArray(i)&&i.length===3&&i.every(e=>typeof e=="number")?t.set(i[0],i[1],i[2]):null}new Vt;new P;new P;new P;function Oo(i){return!!i&&!i.isInterleavedBufferAttribute&&!i.normalized}const Ly=new kt;function Dy(i,t){const e=i.attributes.position,n=i.attributes.normal;if(i.attributes.tangent||i.boundingBox||i.boundingSphere||e&&!Oo(e)||n&&!Oo(n))return i.applyMatrix4(t);const s=t.elements;if(e){const r=e.array,o=e.itemSize;for(let a=0,l=e.count*o;a<l;a+=o){const c=r[a],u=r[a+1],h=r[a+2],f=1/(s[3]*c+s[7]*u+s[11]*h+s[15]);r[a]=(s[0]*c+s[4]*u+s[8]*h+s[12])*f,r[a+1]=(s[1]*c+s[5]*u+s[9]*h+s[13])*f,r[a+2]=(s[2]*c+s[6]*u+s[10]*h+s[14])*f}e.needsUpdate=!0}if(n){const r=Ly.getNormalMatrix(t).elements,o=n.array,a=n.itemSize;for(let l=0,c=n.count*a;l<c;l+=a){const u=o[l],h=o[l+1],f=o[l+2];let d=r[0]*u+r[3]*h+r[6]*f,m=r[1]*u+r[4]*h+r[7]*f,_=r[2]*u+r[5]*h+r[8]*f;const g=1/(Math.sqrt(d*d+m*m+_*_)||1);d*=g,m*=g,_*=g,o[l]=d,o[l+1]=m,o[l+2]=_}n.needsUpdate=!0}return i}function Iy(i,t){const e=i.clone();return e.boundingBox=null,e.boundingSphere=null,Dy(e,t)}function Lh(i,t){const e=i.attributes.position;if(!e||!Oo(e)||e.itemSize!==3)return e?t.setFromBufferAttribute(e):t.makeEmpty();const n=e.array;let s=1/0,r=1/0,o=1/0,a=-1/0,l=-1/0,c=-1/0;for(let u=0;u<n.length;u+=3){const h=n[u],f=n[u+1],d=n[u+2];h<s&&(s=h),f<r&&(r=f),d<o&&(o=d),h>a&&(a=h),f>l&&(l=f),d>c&&(c=d)}return t.min.set(s,r,o),t.max.set(a,l,c),t}function Uy(i){const t=i.attributes.position;if(!t||!Oo(t)||t.itemSize!==3||Object.keys(i.morphAttributes).length){i.computeBoundingSphere();return}const e=t.array;let n=1/0,s=1/0,r=1/0,o=-1/0,a=-1/0,l=-1/0;for(let m=0;m<e.length;m+=3){const _=e[m],g=e[m+1],p=e[m+2];_<n&&(n=_),g<s&&(s=g),p<r&&(r=p),_>o&&(o=_),g>a&&(a=g),p>l&&(l=p)}const c=i.boundingSphere??=new gi;if(n>o){c.center.set(0,0,0),c.radius=-1;return}const u=(n+o)*.5,h=(s+a)*.5,f=(r+l)*.5;let d=0;for(let m=0;m<e.length;m+=3){const _=e[m]-u,g=e[m+1]-h,p=e[m+2]-f,y=_*_+g*g+p*p;y>d&&(d=y)}c.center.set(u,h,f),c.radius=Math.sqrt(d)}new Vt;const Ny=["color","aPaintRM","aPaintGlow"];function Fy(i){const t=i;return!(!t.isMeshStandardMaterial||t.isMeshPhysicalMaterial||t.map||t.emissiveMap||t.normalMap||t.roughnessMap||t.metalnessMap||t.aoMap||t.lightMap||t.alphaMap||t.bumpMap||t.displacementMap||t.envMap||t.vertexColors||t.transparent||t.opacity<1||t.alphaTest>0||t.wireframe)}const By=typeof location<"u"&&new URLSearchParams(location.search).get("paint")==="0";function Oy(i){if(By||i.userData.paint!==!0||!Fy(i))return null;const t=i.color,e=i.emissive,n=i.emissiveIntensity;return new Float32Array([t.r,t.g,t.b,i.roughness,i.metalness,e.r*n,e.g*n,e.b*n])}const Dh=new Map;function zy(i){const t=i,e=`${t.customProgramCacheKey()}|${t.side}|${t.flatShading}|${t.depthTest}|${t.depthWrite}|${t.colorWrite}|${t.polygonOffset}|${t.toneMapped}|${t.fog}`;let n=Dh.get(e);if(n)return n;n=new Wp({name:"paint-shared",color:16777215,roughness:1,metalness:0,emissive:0,vertexColors:!0}),n.side=t.side,n.flatShading=t.flatShading,n.depthTest=t.depthTest,n.depthWrite=t.depthWrite,n.colorWrite=t.colorWrite,n.polygonOffset=t.polygonOffset,n.polygonOffsetFactor=t.polygonOffsetFactor,n.polygonOffsetUnits=t.polygonOffsetUnits,n.toneMapped=t.toneMapped,n.fog=t.fog;const s=t.onBeforeCompile.bind(t);n.onBeforeCompile=(o,a)=>{s(o,a),o.vertexShader=o.vertexShader.replace("void main() {",`attribute vec2 aPaintRM;
attribute vec3 aPaintGlow;
varying vec2 vPaintRM;
varying vec3 vPaintGlow;
void main() {
	vPaintRM = aPaintRM;
	vPaintGlow = aPaintGlow;`),o.fragmentShader=o.fragmentShader.replace("void main() {",`varying vec2 vPaintRM;
varying vec3 vPaintGlow;
void main() {`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vPaintRM.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vPaintRM.y;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance = vPaintGlow;")};const r=t.customProgramCacheKey.bind(t);return n.customProgramCacheKey=()=>r()+"|paint",Dh.set(e,n),n}const Ih=new oe;let ky=null;function Uh(i){for(let t=i;t;t=t.parent)if(!t.visible)return!1;return!0}class Hy{constructor(t,e,n,s,r=-1,o=null,a=null){this.batch=t,this.geometry=e,this.placer=n,this.onRebuilt=s,this.layer=r,this.between=o,this.paint=a,this.count=e.index?e.index.count:0}start=-1;count;placedAt=new Vt;shown=!0;part=null;setRange(t,e,n){this.batch.setRange(this,t,e,n)}}class Vy{constructor(t,e){this.material=t,this.scene=e}slots=[];parts=[];dirty=!0;cellsVersion=-1;get built(){return this.parts.length>0}rebuild(t=null){this.dirty=!1,this.cellsVersion=t?t.version():-1;for(const n of this.parts)this.scene.remove(n.mesh),n.mesh.geometry.dispose();this.parts.length=0;const e=new Map;for(const n of this.slots){if(n.start=-1,n.part=null,n.count===0)continue;n.placer.updateWorldMatrix(!0,!1),n.placedAt.copy(n.placer.matrixWorld);const s=Iy(n.geometry,n.placer.matrixWorld);if(n.layer>=0){const c=s.attributes.position.count,u=new Float32Array(c*4),h=n.placer.matrixWorld.elements,f=lc(h[12],h[13],h[14]);for(let d=0;d<c;d++)u[d*4]=n.layer,u[d*4+1]=f&255,u[d*4+2]=f>>>8&255;s.setAttribute("aSurface",new he(u,4));for(const d of Object.keys(s.attributes))d!=="position"&&d!=="normal"&&d!=="uv"&&d!=="aSurface"&&s.deleteAttribute(d);s.attributes.uv||s.setAttribute("uv",new dn(new Float32Array(c*2),2))}if(n.paint){const c=s.attributes.position.count,[u,h,f]=Ny,d=new Float32Array(c*3),m=new Float32Array(c*2),_=new Float32Array(c*3),g=n.paint;for(let p=0;p<c;p++)d[p*3]=g[0],d[p*3+1]=g[1],d[p*3+2]=g[2],m[p*2]=g[3],m[p*2+1]=g[4],_[p*3]=g[5],_[p*3+1]=g[6],_[p*3+2]=g[7];for(const p of Object.keys(s.attributes))p!=="position"&&p!=="normal"&&p!=="uv"&&s.deleteAttribute(p);s.attributes.uv||s.setAttribute("uv",new dn(new Float32Array(c*2),2)),s.setAttribute(u,new he(d,3)),s.setAttribute(h,new he(m,2)),s.setAttribute(f,new he(_,3))}const{min:r,max:o}=Lh(s,Ih),a=t?n.between??t.of(Ih):null;let l=e.get(a);l||e.set(a,l={geos:[],used:[],boxes:[]}),l.geos.push(s),l.used.push(n),l.boxes.push((r.x+o.x)/2,(r.y+o.y)/2,(r.z+o.z)/2,(o.x-r.x)/2,(o.y-r.y)/2,(o.z-r.z)/2)}for(const[n,{geos:s,used:r,boxes:o}]of e){const a=s.length===1?s[0]:ld(s,!1);if(s.length>1)for(const h of s)h.dispose();if(!a||!a.index)continue;let l=0;for(const h of r)h.start=l,l+=h.count;a.index.setUsage(Dc),Uy(a),a.boundingBox=Lh(a,new oe);for(const h in a.attributes){const f=a.attributes[h];f.onUpload(()=>{f.array=null})}a.index.onUpload(()=>ky?.(a,"index"));const c=new Xe(a,this.material);c.raycast=()=>{},c.matrixAutoUpdate=!1,c.name="static-batch",c.userData.cell=typeof n=="string"?n:null,c.userData.between=n!==null&&typeof n=="object",this.scene.add(c);const u={mesh:c,original:a.index.array.slice(),slots:r,boxes:new Float32Array(o)};c.userData.part=u,this.parts.push(u);for(const h of r)h.part=u;for(const h of r)h.shown=Uh(h.placer),h.shown?h.onRebuilt():this.setRange(h,0,h.count,!1)}}syncShown(){const t=this.slots;for(let e=0;e<t.length;e++)this.syncOne(t[e])}syncOne(t){const e=Uh(t.placer);e!==t.shown&&(t.shown=e,this.setRange(t,0,t.count,t.shown),t.shown&&t.onRebuilt())}setRange(t,e,n,s){const r=t.part,o=r?.mesh.geometry.index;if(!r||!o||t.start<0||n<=0)return;const a=t.start+e,l=o.array;s?l.set(r.original.subarray(a,a+n),a):l.fill(l[a]??0,a,a+n),o.addUpdateRange(a,n),o.needsUpdate=!0}}class Gy{constructor(t){this.scene=t}batches=new Map;batchList=[];cells=null;add(t,e,n,s,r=null){const o=nx(t),a=o?null:Oy(t),l=o?lr():a?zy(t):t;let c=this.batches.get(l);c||(this.batches.set(l,c=new Vy(l,this.scene)),this.batchList.push(c));const u=new Hy(c,e,n,s,o?Us(o):-1,r,a);return c.slots.push(u),c.dirty=!0,u}syncNow(t){t.batch.syncOne(t)}remove(t){const e=t.batch,n=e.slots.indexOf(t);if(!(n<0)){if(e.slots.splice(n,1),t.geometry.dispose(),!this.building&&e.built&&!e.dirty&&t.start>=0){e.setRange(t,0,t.count,!1),t.shown=!1;return}e.dirty=!0}}update(t=!0){const e=this.batchList,n=this.cells,s=n?n.version():-1;for(let r=0;r<e.length;r++){const o=e[r];if(o.cellsVersion!==s&&(o.dirty=!0),!o.dirty&&t)for(let a=0;a<o.slots.length;a++){const l=o.slots[a];if(l.placer.updateWorldMatrix(!0,!1),!l.placer.matrixWorld.equals(l.placedAt)){o.dirty=!0;break}}o.dirty?o.rebuild(n):o.syncShown()}}async updateAsync(t){const e=this.batchList,n=this.cells,s=n?n.version():-1;for(let r=0;r<e.length;r++){const o=e[r];o.cellsVersion!==s&&(o.dirty=!0),o.dirty?(o.rebuild(n),await t()):o.syncShown()}}invalidateRender(){for(const t of this.batchList)t.rebuild(this.cells)}sinceChecked=0;building=!1;tick(t){this.building=t,this.sinceChecked++;const e=t||this.sinceChecked>=30;e&&(this.sinceChecked=0),this.update(e)}stats(){let t=0,e=0;for(const n of this.batches.values())t+=n.parts.length,e+=n.slots.length;return{batches:t,slots:e}}levelSlots(t){return this.batches.get(t)?.slots??[]}clear(){for(const t of this.batchList){for(const e of t.slots)e.geometry.dispose();t.slots.length=0,t.rebuild()}this.batches.clear(),this.batchList.length=0}}const dd=0,Wy=1,Xy=2,Nh=2,Ya=1.25,Fh=1,Be=32,be=Be/4,pd=65535,Lo=Math.pow(2,-24),Xc=Symbol("SKIP_GENERATION"),md={strategy:dd,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Xc]:!1};function _e(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function uc(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){const s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function Bh(i,t){t.set(i)}function Oh(i,t,e){let n,s;for(let r=0;r<3;r++){const o=r+3;n=i[r],s=t[r],e[r]=n<s?n:s,n=i[o],s=t[o],e[o]=n>s?n:s}}function eo(i,t,e){for(let n=0;n<3;n++){const s=t[i+2*n],r=t[i+2*n+1],o=s-r,a=s+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function qs(i){const t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}function xe(i,t){return t[i+15]===pd}function Ce(i,t){return t[i+6]}function Oe(i,t){return t[i+14]}function we(i){return i+be}function Ee(i,t){const e=t[i+6];return i+e*be}function qc(i,t){return t[i+7]}function $a(i,t,e,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0,h=1/0,f=1/0,d=1/0,m=-1/0,_=-1/0,g=-1/0;const p=i.offset||0;for(let y=(t-p)*6,x=(t+e-p)*6;y<x;y+=6){const v=i[y+0],M=i[y+1],E=v-M,b=v+M;E<r&&(r=E),b>l&&(l=b),v<h&&(h=v),v>m&&(m=v);const A=i[y+2],w=i[y+3],S=A-w,C=A+w;S<o&&(o=S),C>c&&(c=C),A<f&&(f=A),A>_&&(_=A);const L=i[y+4],U=i[y+5],N=L-U,B=L+U;N<a&&(a=N),B>u&&(u=B),L<d&&(d=L),L>g&&(g=L)}n[0]=r,n[1]=o,n[2]=a,n[3]=l,n[4]=c,n[5]=u,s[0]=h,s[1]=f,s[2]=d,s[3]=m,s[4]=_,s[5]=g}const $n=32,qy=(i,t)=>i.candidate-t.candidate,oi=new Array($n).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),no=new Float32Array(6);function Yy(i,t,e,n,s,r){let o=-1,a=0;if(r===dd)o=uc(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===Wy)o=uc(i),o!==-1&&(a=$y(e,n,s,o));else if(r===Xy){const l=qs(i);let c=Ya*s;const u=e.offset||0,h=(n-u)*6,f=(n+s-u)*6;for(let d=0;d<3;d++){const m=t[d],p=(t[d+3]-m)/$n;if(s<$n/4){const y=[...oi];y.length=s;let x=0;for(let M=h;M<f;M+=6,x++){const E=y[x];E.candidate=e[M+2*d],E.count=0;const{bounds:b,leftCacheBounds:A,rightCacheBounds:w}=E;for(let S=0;S<3;S++)w[S]=1/0,w[S+3]=-1/0,A[S]=1/0,A[S+3]=-1/0,b[S]=1/0,b[S+3]=-1/0;eo(M,e,b)}y.sort(qy);let v=s;for(let M=0;M<v;M++){const E=y[M];for(;M+1<v&&y[M+1].candidate===E.candidate;)y.splice(M+1,1),v--}for(let M=h;M<f;M+=6){const E=e[M+2*d];for(let b=0;b<v;b++){const A=y[b];E>=A.candidate?eo(M,e,A.rightCacheBounds):(eo(M,e,A.leftCacheBounds),A.count++)}}for(let M=0;M<v;M++){const E=y[M],b=E.count,A=s-E.count,w=E.leftCacheBounds,S=E.rightCacheBounds;let C=0;b!==0&&(C=qs(w)/l);let L=0;A!==0&&(L=qs(S)/l);const U=Fh+Ya*(C*b+L*A);U<c&&(o=d,c=U,a=E.candidate)}}else{for(let v=0;v<$n;v++){const M=oi[v];M.count=0,M.candidate=m+p+v*p;const E=M.bounds;for(let b=0;b<3;b++)E[b]=1/0,E[b+3]=-1/0}for(let v=h;v<f;v+=6){let b=~~((e[v+2*d]-m)/p);b>=$n&&(b=$n-1);const A=oi[b];A.count++,eo(v,e,A.bounds)}const y=oi[$n-1];Bh(y.bounds,y.rightCacheBounds);for(let v=$n-2;v>=0;v--){const M=oi[v],E=oi[v+1];Oh(M.bounds,E.rightCacheBounds,M.rightCacheBounds)}let x=0;for(let v=0;v<$n-1;v++){const M=oi[v],E=M.count,b=M.bounds,w=oi[v+1].rightCacheBounds;E!==0&&(x===0?Bh(b,no):Oh(b,no,no)),x+=E;let S=0,C=0;x!==0&&(S=qs(no)/l);const L=s-x;L!==0&&(C=qs(w)/l);const U=Fh+Ya*(S*x+C*L);U<c&&(o=d,c=U,a=M.candidate)}}}}else console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function $y(i,t,e,n){let s=0;const r=i.offset;for(let o=t,a=t+e;o<a;o++)s+=i[(o-r)*6+n*2];return s/e}class ja{constructor(){this.boundingData=new Float32Array(6)}}function jy(i,t,e,n,s,r){let o=n,a=n+s-1;const l=r.pos,c=r.axis*2,u=e.offset||0;for(;;){for(;o<=a&&e[(o-u)*6+c]<l;)o++;for(;o<=a&&e[(a-u)*6+c]>=l;)a--;if(o<a){for(let h=0;h<t;h++){let f=i[o*t+h];i[o*t+h]=i[a*t+h],i[a*t+h]=f}for(let h=0;h<6;h++){const f=o-u,d=a-u,m=e[f*6+h];e[f*6+h]=e[d*6+h],e[d*6+h]=m}o++,a--}else return o}}let gd,Do,hc,_d;const Ky=Math.pow(2,32);function fc(i){return"count"in i?1:1+fc(i.left)+fc(i.right)}function Zy(i,t,e){return gd=new Float32Array(e),Do=new Uint32Array(e),hc=new Uint16Array(e),_d=new Uint8Array(e),dc(i,t)}function dc(i,t){const e=i/4,n=i/2,s="count"in t,r=t.boundingData;for(let o=0;o<6;o++)gd[e+o]=r[o];if(s)return t.buffer?(_d.set(new Uint8Array(t.buffer),i),i+t.buffer.byteLength):(Do[e+6]=t.offset,hc[n+14]=t.count,hc[n+15]=pd,i+Be);{const{left:o,right:a,splitAxis:l}=t,c=i+Be;let u=dc(c,o);const h=i/Be,d=u/Be-h;if(d>Ky)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");return Do[e+6]=d,Do[e+7]=l,dc(u,a)}}function Jy(i,t,e,n,s,r){const{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:u,onProgress:h}=s,f=i.primitiveBuffer,d=i.primitiveBufferStride,m=new Float32Array(6);let _=!1;const g=new ja;return $a(t,e,n,g.boundingData,m),y(g,e,n,m),g;function p(x){h&&h((x-r.offset)/r.count)}function y(x,v,M,E=null,b=0){!_&&b>=o&&(_=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));const A=M>c;if(M<=l&&!A||b>=o)return p(v+M),x.offset=v,x.count=M,x;const w=Yy(x.boundingData,E,t,v,M,u);let S=w.axis===-1?-1:jy(f,d,t,v,M,w);if(w.axis===-1||S===v||S===v+M){if(!A)return p(v+M),x.offset=v,x.count=M,x;w.axis=Math.max(0,uc(x.boundingData)),S=v+Math.max(1,Math.floor(M/2))}x.splitAxis=w.axis;const C=new ja,L=v,U=S-v;x.left=C,$a(t,L,U,C.boundingData,m),y(C,L,U,m,b+1);const N=new ja,B=S,H=M-U;return x.right=N,$a(t,B,H,N.boundingData,m),y(N,B,H,m,b+1),x}}function Qy(i,t){const e=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,n=i.getRootRanges(t.range),s=n[0],r=n[n.length-1],o={offset:s.offset,count:r.offset+r.count-s.offset},a=new Float32Array(6*o.count);a.offset=o.offset,i.computePrimitiveBounds(o.offset,o.count,a),i._roots=n.map(l=>{const c=Jy(i,a,l.offset,l.count,t,o),u=fc(c),h=new e(Be*u);return Zy(0,c,h),h})}class Yc{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){const t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}}class tM{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;const t=[];let e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}}const ue=new tM;let hi,Es;const ps=[],io=new Yc(()=>new oe);function eM(i,t,e,n,s,r){hi=io.getPrimitive(),Es=io.getPrimitive(),ps.push(hi,Es),ue.setBuffer(i._roots[t]);const o=pc(0,i.geometry,e,n,s,r);ue.clearBuffer(),io.releasePrimitive(hi),io.releasePrimitive(Es),ps.pop(),ps.pop();const a=ps.length;return a>0&&(Es=ps[a-1],hi=ps[a-2]),o}function pc(i,t,e,n,s=null,r=0,o=0){const{float32Array:a,uint16Array:l,uint32Array:c}=ue;let u=i*2;if(xe(u,l)){const m=Ce(i,c),_=Oe(u,l);return _e(i,a,hi),n(m,_,!1,o,r+i/be,hi)}else{let L=function(N){const{uint16Array:B,uint32Array:H}=ue;let $=N*2;for(;!xe($,B);)N=we(N),$=N*2;return Ce(N,H)},U=function(N){const{uint16Array:B,uint32Array:H}=ue;let $=N*2;for(;!xe($,B);)N=Ee(N,H),$=N*2;return Ce(N,H)+Oe($,B)};var f=L,d=U;const m=we(i),_=Ee(i,c);let g=m,p=_,y,x,v,M;if(s&&(v=hi,M=Es,_e(g,a,v),_e(p,a,M),y=s(v),x=s(M),x<y)){g=_,p=m;const N=y;y=x,x=N,v=M}v||(v=hi,_e(g,a,v));const E=xe(g*2,l),b=e(v,E,y,o+1,r+g/be);let A;if(b===Nh){const N=L(g),H=U(g)-N;A=n(N,H,!0,o+1,r+g/be,v)}else A=b&&pc(g,t,e,n,s,r,o+1);if(A)return!0;M=Es,_e(p,a,M);const w=xe(p*2,l),S=e(M,w,x,o+1,r+p/be);let C;if(S===Nh){const N=L(p),H=U(p)-N;C=n(N,H,!0,o+1,r+p/be,M)}else C=S&&pc(p,t,e,n,s,r,o+1);return!!C}}const cr=new ue.constructor,zo=new ue.constructor,li=new Yc(()=>new oe),ms=new oe,gs=new oe,Ka=new oe,Za=new oe;let Ja=!1;function nM(i,t,e,n){if(Ja)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Ja=!0;const s=i._roots,r=t._roots;let o,a=0,l=0;const c=new Vt().copy(e).invert();for(let u=0,h=s.length;u<h;u++){cr.setBuffer(s[u]),l=0;const f=li.getPrimitive();_e(0,cr.float32Array,f),f.applyMatrix4(c);for(let d=0,m=r.length;d<m&&(zo.setBuffer(r[d]),o=Mn(0,0,e,c,n,a,l,0,0,f),zo.clearBuffer(),l+=r[d].byteLength/Be,!o);d++);if(li.releasePrimitive(f),cr.clearBuffer(),a+=s[u].byteLength/Be,o)break}return Ja=!1,o}function Mn(i,t,e,n,s,r=0,o=0,a=0,l=0,c=null,u=!1){let h,f;u?(h=zo,f=cr):(h=cr,f=zo);const d=h.float32Array,m=h.uint32Array,_=h.uint16Array,g=f.float32Array,p=f.uint32Array,y=f.uint16Array,x=i*2,v=t*2,M=xe(x,_),E=xe(v,y);let b=!1;if(E&&M)u?b=s(Ce(t,p),Oe(t*2,y),Ce(i,m),Oe(i*2,_),l,o+t/be,a,r+i/be):b=s(Ce(i,m),Oe(i*2,_),Ce(t,p),Oe(t*2,y),a,r+i/be,l,o+t/be);else if(E){const A=li.getPrimitive();_e(t,g,A),A.applyMatrix4(e);const w=we(i),S=Ee(i,m);_e(w,d,ms),_e(S,d,gs);const C=A.intersectsBox(ms),L=A.intersectsBox(gs);b=C&&Mn(t,w,n,e,s,o,r,l,a+1,A,!u)||L&&Mn(t,S,n,e,s,o,r,l,a+1,A,!u),li.releasePrimitive(A)}else{const A=we(t),w=Ee(t,p);_e(A,g,Ka),_e(w,g,Za);const S=c.intersectsBox(Ka),C=c.intersectsBox(Za);if(S&&C)b=Mn(i,A,e,n,s,r,o,a,l+1,c,u)||Mn(i,w,e,n,s,r,o,a,l+1,c,u);else if(S)if(M)b=Mn(i,A,e,n,s,r,o,a,l+1,c,u);else{const L=li.getPrimitive();L.copy(Ka).applyMatrix4(e);const U=we(i),N=Ee(i,m);_e(U,d,ms),_e(N,d,gs);const B=L.intersectsBox(ms),H=L.intersectsBox(gs);b=B&&Mn(A,U,n,e,s,o,r,l,a+1,L,!u)||H&&Mn(A,N,n,e,s,o,r,l,a+1,L,!u),li.releasePrimitive(L)}else if(C)if(M)b=Mn(i,w,e,n,s,r,o,a,l+1,c,u);else{const L=li.getPrimitive();L.copy(Za).applyMatrix4(e);const U=we(i),N=Ee(i,m);_e(U,d,ms),_e(N,d,gs);const B=L.intersectsBox(ms),H=L.intersectsBox(gs);b=B&&Mn(w,U,n,e,s,o,r,l,a+1,L,!u)||H&&Mn(w,N,n,e,s,o,r,l,a+1,L,!u),li.releasePrimitive(L)}}return b}const Qa=new class{constructor(){let i=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=i=r._roots[o],this.uint16Array=e=new Uint16Array(i),this.uint32Array=t=new Uint32Array(i)},this.reset=()=>{this.root=null,this.buffer=i=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=r=>{let o=r*2;for(;!xe(o,e);)r=we(r),o=r*2;return Ce(r,t)},this.getRangeEnd=r=>{let o=r*2;for(;!xe(o,e);)r=Ee(r,t),o=r*2;return Ce(r,t)+Oe(o,e)};const s=(r,o,a)=>{const l=o*2,c=xe(l,e);if(!r(a,c,o)&&!c){const h=we(o),f=Ee(o,t);s(r,h,a+1),s(r,f,a+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{s(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((o,a,l)=>{if(a){const c=l*2,u=t[l+6],h=e[c+14];return r(o,a,new Float32Array(i,l*4,6),u,h)}else{const c=qc(l,t);return r(o,a,new Float32Array(i,l*4,6),c)}})}}},zh=new oe,_s=new Float32Array(6);class iM{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...md,...t},"maxLeafSize"in t&&(console.warn('BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.'),t={...t,targetLeafSize:t.maxLeafSize}),Qy(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0;for(let h=t,f=t+e;h<f;h++){this.writePrimitiveBounds(h,_s,0);const[d,m,_,g,p,y]=_s;d<r&&(r=d),g>l&&(l=g),m<o&&(o=m),p>c&&(c=p),_<a&&(a=_),y>u&&(u=y)}return n[s+0]=r,n[s+1]=o,n[s+2]=a,n[s+3]=l,n[s+4]=c,n[s+5]=u,n}computePrimitiveBounds(t,e,n){const s=n.offset||0;for(let r=t,o=t+e;r<o;r++){this.writePrimitiveBounds(r,_s,0);const[a,l,c,u,h,f]=_s,d=(a+u)/2,m=(l+h)/2,_=(c+f)/2,g=(u-a)/2,p=(h-l)/2,y=(f-c)/2,x=(r-s)*6;n[x+0]=d,n[x+1]=g+(Math.abs(d)+g)*Lo,n[x+2]=m,n[x+3]=p+(Math.abs(m)+p)*Lo,n[x+4]=_,n[x+5]=y+(Math.abs(_)+y)*Lo}return n}shiftPrimitiveOffsets(t){const e=this._indirectBuffer;if(e)for(let n=0,s=e.length;n<s;n++)e[n]+=t;else{const n=this._roots;for(let s=0;s<n.length;s++){const r=n[s],o=new Uint32Array(r),a=new Uint16Array(r),l=r.byteLength/Be;for(let c=0;c<l;c++){const u=be*c,h=2*u;xe(h,a)&&(o[u+6]+=t)}}}}traverse(t,e=0){Qa.setBVH(this,e),Qa.traverse(t),Qa.reset()}refit(){const t=this._roots;for(let e=0,n=t.length;e<n;e++){const s=t[e],r=new Uint32Array(s),o=new Uint16Array(s),a=new Float32Array(s),l=s.byteLength/Be;for(let c=l-1;c>=0;c--){const u=c*be,h=u*2;if(xe(h,o)){const d=Ce(u,r),m=Oe(h,o);this.writePrimitiveRangeBounds(d,m,_s,0),a.set(_s,u)}else{const d=we(u),m=Ee(u,r);for(let _=0;_<3;_++){const g=a[d+_],p=a[d+_+3],y=a[m+_],x=a[m+_+3];a[u+_]=g<y?g:y,a[u+_+3]=p>x?p:x}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{_e(0,new Float32Array(n),zh),t.union(zh)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=t;if(s&&r){const h=s;s=(f,d,m,_,g)=>h(f,d,m,_,g)?!0:a(f,d,this,r,m,_,o)}else s||(r?s=(h,f,d,m)=>a(h,f,this,r,d,m,o):s=(h,f,d)=>d);let l=!1,c=0;const u=this._roots;for(let h=0,f=u.length;h<f;h++){const d=u[h];if(l=eM(this,h,n,s,e,c),l)break;c+=d.byteLength/Be}return l}bvhcast(t,e,n){let{intersectsRanges:s}=n;return nM(this,t,e,s)}}function sM(){return typeof SharedArrayBuffer<"u"}function $c(i){return i.index?i.index.count:i.attributes.position.count}function jo(i){return $c(i)/3}function rM(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function oM(i,t){if(!i.index){const e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=rM(e,n);i.setIndex(new he(s,1));for(let r=0;r<e;r++)s[r]=r}}function aM(i,t,e){const n=$c(i)/e,s=t||i.drawRange,r=s.start/e,o=(s.start+s.count)/e,a=Math.max(0,r),l=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function lM(i,t){return i.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function kh(i,t,e){const n=aM(i,t,e),s=lM(i,e);if(!s.length)return[n];const r=[],o=n.offset,a=n.offset+n.count,l=$c(i)/e,c=[];for(const f of s){const{offset:d,count:m}=f,_=d,g=isFinite(m)?m:l-d,p=d+g;_<a&&p>o&&(c.push({pos:Math.max(o,_),isStart:!0}),c.push({pos:Math.min(a,p),isStart:!1}))}c.sort((f,d)=>f.pos!==d.pos?f.pos-d.pos:f.type==="end"?-1:1);let u=0,h=null;for(const f of c){const d=f.pos;u!==0&&d!==h&&r.push({offset:h,count:d-h}),u+=f.isStart?1:-1,h=d}return r}function cM(i,t){const e=i[i.length-1],n=e.offset+e.count>2**16,s=i.reduce((c,u)=>c+u.count,0),r=n?4:2,o=t?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),a=n?new Uint32Array(o):new Uint16Array(o);let l=0;for(let c=0;c<i.length;c++){const{offset:u,count:h}=i[c];for(let f=0;f<h;f++)a[l+f]=u+f;l+=h}return a}class uM extends iM{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!sM())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...md,...e},e[Xc]||this.init(e)}init(t){const{geometry:e,primitiveStride:n}=this;if(t.indirect){const s=kh(e,t.range,n),r=cM(s,t.useSharedArrayBuffer);this._indirectBuffer=r}else oM(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new oe))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:kh(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}}class Jn{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){const l=t[r][e];n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){const a=e[r],l=t.dot(a);n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}}Jn.prototype.setFromBox=(function(){const i=new P;return function(e,n){const s=n.min,r=n.max;let o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let u=0;u<=1;u++){i.x=s.x*l+r.x*(1-l),i.y=s.y*c+r.y*(1-c),i.z=s.z*u+r.z*(1-u);const h=e.dot(i);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}})();const hM=(function(){const i=new P,t=new P,e=new P;return function(s,r,o){const a=s.start,l=i,c=r.start,u=t;e.subVectors(a,c),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);const h=e.dot(u),f=u.dot(l),d=u.dot(u),m=e.dot(l),g=l.dot(l)*d-f*f;let p,y;g!==0?p=(h*f-m*d)/g:p=0,y=(h+p*f)/d,o.x=p,o.y=y}})(),jc=(function(){const i=new Bt,t=new P,e=new P;return function(s,r,o,a){hM(s,r,i);let l=i.x,c=i.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;l<0?u=s.start:u=s.end;let h;c<0?h=r.start:h=r.end;const f=t,d=e;if(s.closestPointToPoint(h,!0,t),r.closestPointToPoint(u,!0,e),f.distanceToSquared(h)<=d.distanceToSquared(u)){o.copy(f),a.copy(h);return}else{o.copy(u),a.copy(d);return}}}})(),fM=(function(){const i=new P,t=new P,e=new jn,n=new Fn;return function(r,o){const{radius:a,center:l}=r,{a:c,b:u,c:h}=o;if(n.start=c,n.end=u,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a||(n.start=c,n.end=h,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a)||(n.start=u,n.end=h,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a))return!0;const _=o.getPlane(e);if(Math.abs(_.distanceToPoint(l))<=a){const p=_.projectPoint(l,t);if(o.containsPoint(p))return!0}return!1}})(),dM=["x","y","z"],Kn=1e-15,Hh=Kn*Kn;function cn(i){return Math.abs(i)<Kn}class mn extends Ie{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new P),this.satBounds=new Array(4).fill().map(()=>new Jn),this.points=[this.a,this.b,this.c],this.plane=new jn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Fn,this.needsUpdate=!0}intersectsSphere(t){return fM(t,this)}update(){const t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,s);const c=r[1],u=o[1];c.subVectors(t,e),u.setFromPoints(c,s);const h=r[2],f=o[2];h.subVectors(e,n),f.setFromPoints(h,s);const d=r[3],m=o[3];d.subVectors(n,t),m.setFromPoints(d,s);const _=c.length(),g=h.length(),p=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,_<Kn?g<Kn||p<Kn?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):g<Kn?p<Kn?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):p<Kn&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}}mn.prototype.closestPointToSegment=(function(){const i=new P,t=new P,e=new Fn;return function(s,r=null,o=null){const{start:a,end:l}=s,c=this.points;let u,h=1/0;for(let f=0;f<3;f++){const d=(f+1)%3;e.start.copy(c[f]),e.end.copy(c[d]),jc(e,s,i,t),u=i.distanceToSquared(t),u<h&&(h=u,r&&r.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(l,i),u=l.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(l)),Math.sqrt(h)}})();mn.prototype.intersectsTriangle=(function(){const i=new mn,t=new Jn,e=new Jn,n=new P,s=new P,r=new P,o=new P,a=new Fn,l=new Fn,c=new P,u=new Bt,h=new Bt;function f(x,v,M,E){const b=n;!x.isDegenerateIntoPoint&&!x.isDegenerateIntoSegment?b.copy(x.plane.normal):b.copy(v.plane.normal);const A=x.satBounds,w=x.satAxes;for(let L=1;L<4;L++){const U=A[L],N=w[L];if(t.setFromPoints(N,v.points),U.isSeparated(t)||(o.copy(b).cross(N),t.setFromPoints(o,x.points),e.setFromPoints(o,v.points),t.isSeparated(e)))return!1}const S=v.satBounds,C=v.satAxes;for(let L=1;L<4;L++){const U=S[L],N=C[L];if(t.setFromPoints(N,x.points),U.isSeparated(t)||(o.crossVectors(b,N),t.setFromPoints(o,x.points),e.setFromPoints(o,v.points),t.isSeparated(e)))return!1}return M&&(E||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),M.start.set(0,0,0),M.end.set(0,0,0)),!0}function d(x,v,M,E,b,A,w,S,C,L,U){let N=w/(w-S);L.x=E+(b-E)*N,U.start.subVectors(v,x).multiplyScalar(N).add(x),N=w/(w-C),L.y=E+(A-E)*N,U.end.subVectors(M,x).multiplyScalar(N).add(x)}function m(x,v,M,E,b,A,w,S,C,L,U){if(b>0)d(x.c,x.a,x.b,E,v,M,C,w,S,L,U);else if(A>0)d(x.b,x.a,x.c,M,v,E,S,w,C,L,U);else if(S*C>0||w!=0)d(x.a,x.b,x.c,v,M,E,w,S,C,L,U);else if(S!=0)d(x.b,x.a,x.c,M,v,E,S,w,C,L,U);else if(C!=0)d(x.c,x.a,x.b,E,v,M,C,w,S,L,U);else return!0;return!1}function _(x,v,M,E){const b=v.degenerateSegment,A=x.plane.distanceToPoint(b.start),w=x.plane.distanceToPoint(b.end);return cn(A)?cn(w)?f(x,v,M,E):(M&&(M.start.copy(b.start),M.end.copy(b.start)),x.containsPoint(b.start)):cn(w)?(M&&(M.start.copy(b.end),M.end.copy(b.end)),x.containsPoint(b.end)):x.plane.intersectLine(b,n)!=null?(M&&(M.start.copy(n),M.end.copy(n)),x.containsPoint(n)):!1}function g(x,v,M){const E=v.a;return cn(x.plane.distanceToPoint(E))&&x.containsPoint(E)?(M&&(M.start.copy(E),M.end.copy(E)),!0):!1}function p(x,v,M){const E=x.degenerateSegment,b=v.a;return E.closestPointToPoint(b,!0,n),b.distanceToSquared(n)<Hh?(M&&(M.start.copy(b),M.end.copy(b)),!0):!1}function y(x,v,M,E){if(x.isDegenerateIntoSegment)if(v.isDegenerateIntoSegment){const b=x.degenerateSegment,A=v.degenerateSegment,w=s,S=r;b.delta(w),A.delta(S);const C=n.subVectors(A.start,b.start),L=w.x*S.y-w.y*S.x;if(cn(L))return!1;const U=(C.x*S.y-C.y*S.x)/L,N=-(w.x*C.y-w.y*C.x)/L;if(U<0||U>1||N<0||N>1)return!1;const B=b.start.z+w.z*U,H=A.start.z+S.z*N;return cn(B-H)?(M&&(M.start.copy(b.start).addScaledVector(w,U),M.end.copy(b.start).addScaledVector(w,U)),!0):!1}else return v.isDegenerateIntoPoint?p(x,v,M):_(v,x,M,E);else{if(x.isDegenerateIntoPoint)return v.isDegenerateIntoPoint?v.a.distanceToSquared(x.a)<Hh?(M&&(M.start.copy(x.a),M.end.copy(x.a)),!0):!1:v.isDegenerateIntoSegment?p(v,x,M):g(v,x,M);if(v.isDegenerateIntoPoint)return g(x,v,M);if(v.isDegenerateIntoSegment)return _(x,v,M,E)}}return function(v,M=null,E=!1){this.needsUpdate&&this.update(),v.isExtendedTriangle?v.needsUpdate&&v.update():(i.copy(v),i.update(),v=i);const b=y(this,v,M,E);if(b!==void 0)return b;const A=this.plane,w=v.plane;let S=w.distanceToPoint(this.a),C=w.distanceToPoint(this.b),L=w.distanceToPoint(this.c);cn(S)&&(S=0),cn(C)&&(C=0),cn(L)&&(L=0);const U=S*C,N=S*L;if(U>0&&N>0)return!1;let B=A.distanceToPoint(v.a),H=A.distanceToPoint(v.b),$=A.distanceToPoint(v.c);cn(B)&&(B=0),cn(H)&&(H=0),cn($)&&($=0);const W=B*H,et=B*$;if(W>0&&et>0)return!1;s.copy(A.normal),r.copy(w.normal);const ot=s.cross(r);let pt=0,Ut=Math.abs(ot.x);const Wt=Math.abs(ot.y);Wt>Ut&&(Ut=Wt,pt=1),Math.abs(ot.z)>Ut&&(pt=2);const Mt=dM[pt],Y=this.a[Mt],K=this.b[Mt],ft=this.c[Mt],Tt=v.a[Mt],gt=v.b[Mt],Ot=v.c[Mt];if(m(this,Y,K,ft,U,N,S,C,L,u,a))return f(this,v,M,E);if(m(v,Tt,gt,Ot,W,et,B,H,$,h,l))return f(this,v,M,E);if(u.y<u.x){const Kt=u.y;u.y=u.x,u.x=Kt,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(h.y<h.x){const Kt=h.y;h.y=h.x,h.x=Kt,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return u.y<h.x||h.y<u.x?!1:(M&&(h.x>u.x?M.start.copy(l.start):M.start.copy(a.start),h.y<u.y?M.end.copy(l.end):M.end.copy(a.end)),!0)}})();mn.prototype.distanceToPoint=(function(){const i=new P;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();mn.prototype.distanceToTriangle=(function(){const i=new P,t=new P,e=["a","b","c"],n=new Fn,s=new Fn;return function(o,a=null,l=null){const c=a||l?n:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let u=1/0;for(let h=0;h<3;h++){let f;const d=e[h],m=o[d];this.closestPointToPoint(m,i),f=m.distanceToSquared(i),f<u&&(u=f,a&&a.copy(i),l&&l.copy(m));const _=this[d];o.closestPointToPoint(_,i),f=_.distanceToSquared(i),f<u&&(u=f,a&&a.copy(_),l&&l.copy(i))}for(let h=0;h<3;h++){const f=e[h],d=e[(h+1)%3];n.set(this[f],this[d]);for(let m=0;m<3;m++){const _=e[m],g=e[(m+1)%3];s.set(o[_],o[g]),jc(n,s,i,t);const p=i.distanceToSquared(t);p<u&&(u=p,a&&a.copy(i),l&&l.copy(t))}}return Math.sqrt(u)}})();class Ye{constructor(t,e,n){this.isOrientedBox=!0,this.min=new P,this.max=new P,this.matrix=new Vt,this.invMatrix=new Vt,this.points=new Array(8).fill().map(()=>new P),this.satAxes=new Array(3).fill().map(()=>new P),this.satBounds=new Array(3).fill().map(()=>new Jn),this.alignedSatBounds=new Array(3).fill().map(()=>new Jn),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}}Ye.prototype.update=(function(){return function(){const t=this.matrix,e=this.min,n=this.max,s=this.points;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){const f=1*c|2*u|4*h,d=s[f];d.x=c?n.x:e.x,d.y=u?n.y:e.y,d.z=h?n.z:e.z,d.applyMatrix4(t)}const r=this.satBounds,o=this.satAxes,a=s[0];for(let c=0;c<3;c++){const u=o[c],h=r[c],f=1<<c,d=s[f];u.subVectors(a,d),h.setFromPoints(u,s)}const l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Ye.prototype.intersectsBox=(function(){const i=new Jn;return function(e){this.needsUpdate&&this.update();const n=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let l=0;l<3;l++){const c=o[l],u=r[l];if(i.setFromBox(c,e),u.isSeparated(i))return!1}return!0}})();Ye.prototype.intersectsTriangle=(function(){const i=new mn,t=new Array(3),e=new Jn,n=new Jn,s=new P;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);const a=this.satBounds,l=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let f=0;f<3;f++){const d=a[f],m=l[f];if(e.setFromPoints(m,t),d.isSeparated(e))return!1}const c=o.satBounds,u=o.satAxes,h=this.points;for(let f=0;f<3;f++){const d=c[f],m=u[f];if(e.setFromPoints(m,h),d.isSeparated(e))return!1}for(let f=0;f<3;f++){const d=l[f];for(let m=0;m<4;m++){const _=u[m];if(s.crossVectors(d,_),e.setFromPoints(s,t),n.setFromPoints(s,h),e.isSeparated(n))return!1}}return!0}})();Ye.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();Ye.prototype.distanceToPoint=(function(){const i=new P;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Ye.prototype.distanceToBox=(function(){const i=["x","y","z"],t=new Array(12).fill().map(()=>new Fn),e=new Array(12).fill().map(()=>new Fn),n=new P,s=new P;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.closestPointToPoint(n,s),l&&l.copy(n),c&&c.copy(s)),0;const u=a*a,h=o.min,f=o.max,d=this.points;let m=1/0;for(let g=0;g<8;g++){const p=d[g];s.copy(p).clamp(h,f);const y=p.distanceToSquared(s);if(y<m&&(m=y,l&&l.copy(p),c&&c.copy(s),y<u))return Math.sqrt(y)}let _=0;for(let g=0;g<3;g++)for(let p=0;p<=1;p++)for(let y=0;y<=1;y++){const x=(g+1)%3,v=(g+2)%3,M=p<<x|y<<v,E=1<<g|p<<x|y<<v,b=d[M],A=d[E];t[_].set(b,A);const S=i[g],C=i[x],L=i[v],U=e[_],N=U.start,B=U.end;N[S]=h[S],N[C]=p?h[C]:f[C],N[L]=y?h[L]:f[C],B[S]=f[S],B[C]=p?h[C]:f[C],B[L]=y?h[L]:f[C],_++}for(let g=0;g<=1;g++)for(let p=0;p<=1;p++)for(let y=0;y<=1;y++){s.x=g?f.x:h.x,s.y=p?f.y:h.y,s.z=y?f.z:h.z,this.closestPointToPoint(s,n);const x=s.distanceToSquared(n);if(x<m&&(m=x,l&&l.copy(n),c&&c.copy(s),x<u))return Math.sqrt(x)}for(let g=0;g<12;g++){const p=t[g];for(let y=0;y<12;y++){const x=e[y];jc(p,x,n,s);const v=n.distanceToSquared(s);if(v<m&&(m=v,l&&l.copy(n),c&&c.copy(s),v<u))return Math.sqrt(v)}}return Math.sqrt(m)}})();class pM extends Yc{constructor(){super(()=>new mn)}}const fn=new pM,Ys=new P,tl=new P;function mM(i,t,e={},n=0,s=1/0){const r=n*n,o=s*s;let a=1/0,l=null;if(i.shapecast({boundsTraverseOrder:u=>(Ys.copy(t).clamp(u.min,u.max),Ys.distanceToSquared(t)),intersectsBounds:(u,h,f)=>f<a&&f<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(t,Ys);const f=t.distanceToSquared(Ys);return f<a&&(tl.copy(Ys),a=f,l=h),f<r}}),a===1/0)return null;const c=Math.sqrt(a);return e.point?e.point.copy(tl):e.point=tl.clone(),e.distance=c,e.faceIndex=l,e}const so=parseInt(yr)>=169,gM=parseInt(yr)<=161,Li=new P,Di=new P,Ii=new P,ro=new Bt,oo=new Bt,ao=new Bt,Vh=new P,Gh=new P,Wh=new P,$s=new P;function _M(i,t,e,n,s,r,o,a){let l;if(r===ze?l=i.intersectTriangle(n,e,t,!0,s):l=i.intersectTriangle(t,e,n,r!==We,s),l===null)return null;const c=i.origin.distanceTo(s);return c<o||c>a?null:{distance:c,point:s.clone()}}function Xh(i,t,e,n,s,r,o,a,l,c,u){Li.fromBufferAttribute(t,r),Di.fromBufferAttribute(t,o),Ii.fromBufferAttribute(t,a);const h=_M(i,Li,Di,Ii,$s,l,c,u);if(h){if(n){ro.fromBufferAttribute(n,r),oo.fromBufferAttribute(n,o),ao.fromBufferAttribute(n,a),h.uv=new Bt;const d=Ie.getInterpolation($s,Li,Di,Ii,ro,oo,ao,h.uv);so||(h.uv=d)}if(s){ro.fromBufferAttribute(s,r),oo.fromBufferAttribute(s,o),ao.fromBufferAttribute(s,a),h.uv1=new Bt;const d=Ie.getInterpolation($s,Li,Di,Ii,ro,oo,ao,h.uv1);so||(h.uv1=d),gM&&(h.uv2=h.uv1)}if(e){Vh.fromBufferAttribute(e,r),Gh.fromBufferAttribute(e,o),Wh.fromBufferAttribute(e,a),h.normal=new P;const d=Ie.getInterpolation($s,Li,Di,Ii,Vh,Gh,Wh,h.normal);h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1),so||(h.normal=d)}const f={a:r,b:o,c:a,normal:new P,materialIndex:0};if(Ie.getNormal(Li,Di,Ii,f.normal),h.face=f,h.faceIndex=r,so){const d=new P;Ie.getBarycoord($s,Li,Di,Ii,d),h.barycoord=d}}return h}function qh(i){return i&&i.isMaterial?i.side:i}function Ko(i,t,e,n,s,r,o){const a=n*3;let l=a+0,c=a+1,u=a+2;const{index:h,groups:f}=i;i.index&&(l=h.getX(l),c=h.getX(c),u=h.getX(u));const{position:d,normal:m,uv:_,uv1:g}=i.attributes;if(Array.isArray(t)){const p=n*3;for(let y=0,x=f.length;y<x;y++){const{start:v,count:M,materialIndex:E}=f[y];if(p>=v&&p<v+M){const b=qh(t[E]),A=Xh(e,d,m,_,g,l,c,u,b,r,o);if(A)if(A.faceIndex=n,A.face.materialIndex=E,s)s.push(A);else return A}}}else{const p=qh(t),y=Xh(e,d,m,_,g,l,c,u,p,r,o);if(y)if(y.faceIndex=n,y.face.materialIndex=0,s)s.push(y);else return y}return null}function Me(i,t,e,n){const s=i.a,r=i.b,o=i.c;let a=t,l=t+1,c=t+2;e&&(a=e.getX(a),l=e.getX(l),c=e.getX(c)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),o.x=n.getX(c),o.y=n.getY(c),o.z=n.getZ(c)}function vM(i,t,e,n,s,r,o,a){const{geometry:l,_indirectBuffer:c}=i;for(let u=n,h=n+s;u<h;u++)Ko(l,t,e,u,r,o,a)}function xM(i,t,e,n,s,r,o){const{geometry:a,_indirectBuffer:l}=i;let c=1/0,u=null;for(let h=n,f=n+s;h<f;h++){let d;d=Ko(a,t,e,h,null,r,o),d&&d.distance<c&&(u=d,c=d.distance)}return u}function yM(i,t,e,n,s,r,o){const{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let u=i,h=t+i;u<h;u++){let f;if(f=u,Me(o,f*3,l,c),o.needsUpdate=!0,n(o,f,s,r))return!0}return!1}function MM(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position;let r,o,a,l,c=0;const u=i._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),h(0,c),c+=r.byteLength;function h(f,d,m=!1){const _=f*2;if(xe(_,a)){const g=Ce(f,o),p=Oe(_,a);let y=1/0,x=1/0,v=1/0,M=-1/0,E=-1/0,b=-1/0;for(let A=3*g,w=3*(g+p);A<w;A++){let S=n[A];const C=s.getX(S),L=s.getY(S),U=s.getZ(S);C<y&&(y=C),C>M&&(M=C),L<x&&(x=L),L>E&&(E=L),U<v&&(v=U),U>b&&(b=U)}return l[f+0]!==y||l[f+1]!==x||l[f+2]!==v||l[f+3]!==M||l[f+4]!==E||l[f+5]!==b?(l[f+0]=y,l[f+1]=x,l[f+2]=v,l[f+3]=M,l[f+4]=E,l[f+5]=b,!0):!1}else{const g=we(f),p=Ee(f,o);let y=m,x=!1,v=!1;if(t){if(!y){const S=g/be+d/Be,C=p/be+d/Be;x=t.has(S),v=t.has(C),y=!x&&!v}}else x=!0,v=!0;const M=y||x,E=y||v;let b=!1;M&&(b=h(g,d,y));let A=!1;E&&(A=h(p,d,y));const w=b||A;if(w)for(let S=0;S<3;S++){const C=g+S,L=p+S,U=l[C],N=l[C+3],B=l[L],H=l[L+3];l[f+S]=U<B?U:B,l[f+S+3]=N>H?N:H}return w}}}function mi(i,t,e,n,s){let r,o,a,l,c,u;const h=1/e.direction.x,f=1/e.direction.y,d=1/e.direction.z,m=e.origin.x,_=e.origin.y,g=e.origin.z;let p=t[i],y=t[i+3],x=t[i+1],v=t[i+3+1],M=t[i+2],E=t[i+3+2];return h>=0?(r=(p-m)*h,o=(y-m)*h):(r=(y-m)*h,o=(p-m)*h),f>=0?(a=(x-_)*f,l=(v-_)*f):(a=(v-_)*f,l=(x-_)*f),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),d>=0?(c=(M-g)*d,u=(E-g)*d):(c=(E-g)*d,u=(M-g)*d),r>u||c>o)?!1:((c>r||r!==r)&&(r=c),(u<o||o!==o)&&(o=u),r<=s&&o>=n)}function SM(i,t,e,n,s,r,o,a){const{geometry:l,_indirectBuffer:c}=i;for(let u=n,h=n+s;u<h;u++){let f=c?c[u]:u;Ko(l,t,e,f,r,o,a)}}function bM(i,t,e,n,s,r,o){const{geometry:a,_indirectBuffer:l}=i;let c=1/0,u=null;for(let h=n,f=n+s;h<f;h++){let d;d=Ko(a,t,e,l?l[h]:h,null,r,o),d&&d.distance<c&&(u=d,c=d.distance)}return u}function wM(i,t,e,n,s,r,o){const{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let u=i,h=t+i;u<h;u++){let f;if(f=e.resolveTriangleIndex(u),Me(o,f*3,l,c),o.needsUpdate=!0,n(o,f,s,r))return!0}return!1}function EM(i,t,e,n,s,r,o){ue.setBuffer(i._roots[t]),mc(0,i,e,n,s,r,o),ue.clearBuffer()}function mc(i,t,e,n,s,r,o){const{float32Array:a,uint16Array:l,uint32Array:c}=ue,u=i*2;if(xe(u,l)){const f=Ce(i,c),d=Oe(u,l);vM(t,e,n,f,d,s,r,o)}else{const f=we(i);mi(f,a,n,r,o)&&mc(f,t,e,n,s,r,o);const d=Ee(i,c);mi(d,a,n,r,o)&&mc(d,t,e,n,s,r,o)}}const TM=["x","y","z"];function AM(i,t,e,n,s,r){ue.setBuffer(i._roots[t]);const o=gc(0,i,e,n,s,r);return ue.clearBuffer(),o}function gc(i,t,e,n,s,r){const{float32Array:o,uint16Array:a,uint32Array:l}=ue;let c=i*2;if(xe(c,a)){const h=Ce(i,l),f=Oe(c,a);return xM(t,e,n,h,f,s,r)}else{const h=qc(i,l),f=TM[h],m=n.direction[f]>=0;let _,g;m?(_=we(i),g=Ee(i,l)):(_=Ee(i,l),g=we(i));const y=mi(_,o,n,s,r)?gc(_,t,e,n,s,r):null;if(y){const M=y.point[f];if(m?M<=o[g+h]:M>=o[g+h+3])return y}const v=mi(g,o,n,s,r)?gc(g,t,e,n,s,r):null;return y&&v?y.distance<=v.distance?y:v:y||v||null}}const lo=new oe,vs=new mn,xs=new mn,js=new Vt,Yh=new Ye,co=new Ye;function RM(i,t,e,n){ue.setBuffer(i._roots[t]);const s=_c(0,i,e,n);return ue.clearBuffer(),s}function _c(i,t,e,n,s=null){const{float32Array:r,uint16Array:o,uint32Array:a}=ue;let l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Yh.set(e.boundingBox.min,e.boundingBox.max,n),s=Yh),xe(l,o)){const u=t.geometry,h=u.index,f=u.attributes.position,d=e.index,m=e.attributes.position,_=Ce(i,a),g=Oe(l,o);if(js.copy(n).invert(),e.boundsTree)return _e(i,r,co),co.matrix.copy(js),co.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:y=>co.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let x=_*3,v=(g+_)*3;x<v;x+=3)if(Me(xs,x,h,f),xs.needsUpdate=!0,y.intersectsTriangle(xs))return!0;return!1}});{const p=jo(e);for(let y=_*3,x=(g+_)*3;y<x;y+=3){Me(vs,y,h,f),vs.a.applyMatrix4(js),vs.b.applyMatrix4(js),vs.c.applyMatrix4(js),vs.needsUpdate=!0;for(let v=0,M=p*3;v<M;v+=3)if(Me(xs,v,d,m),xs.needsUpdate=!0,vs.intersectsTriangle(xs))return!0}}}else{const u=we(i),h=Ee(i,a);return _e(u,r,lo),!!(s.intersectsBox(lo)&&_c(u,t,e,n,s)||(_e(h,r,lo),s.intersectsBox(lo)&&_c(h,t,e,n,s)))}}const uo=new Vt,el=new Ye,Ks=new Ye,CM=new P,PM=new P,LM=new P,DM=new P;function IM(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),el.set(t.boundingBox.min,t.boundingBox.max,e),el.needsUpdate=!0;const a=i.geometry,l=a.attributes.position,c=a.index,u=t.attributes.position,h=t.index,f=fn.getPrimitive(),d=fn.getPrimitive();let m=CM,_=PM,g=null,p=null;s&&(g=LM,p=DM);let y=1/0,x=null,v=null;return uo.copy(e).invert(),Ks.matrix.copy(uo),i.shapecast({boundsTraverseOrder:M=>el.distanceToBox(M),intersectsBounds:(M,E,b)=>b<y&&b<o?(E&&(Ks.min.copy(M.min),Ks.max.copy(M.max),Ks.needsUpdate=!0),!0):!1,intersectsRange:(M,E)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:A=>Ks.distanceToBox(A),intersectsBounds:(A,w,S)=>S<y&&S<o,intersectsRange:(A,w)=>{for(let S=A,C=A+w;S<C;S++){Me(d,3*S,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let L=M,U=M+E;L<U;L++){Me(f,3*L,c,l),f.needsUpdate=!0;const N=f.distanceToTriangle(d,m,g);if(N<y&&(_.copy(m),p&&p.copy(g),y=N,x=L,v=S),N<r)return!0}}}});{const b=jo(t);for(let A=0,w=b;A<w;A++){Me(d,3*A,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let S=M,C=M+E;S<C;S++){Me(f,3*S,c,l),f.needsUpdate=!0;const L=f.distanceToTriangle(d,m,g);if(L<y&&(_.copy(m),p&&p.copy(g),y=L,x=S,v=A),L<r)return!0}}}}}),fn.releasePrimitive(f),fn.releasePrimitive(d),y===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=y,n.faceIndex=x,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(uo),_.applyMatrix4(uo),s.distance=_.sub(s.point).length(),s.faceIndex=v),n)}function UM(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position;let r,o,a,l,c=0;const u=i._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),h(0,c),c+=r.byteLength;function h(f,d,m=!1){const _=f*2;if(xe(_,a)){const g=Ce(f,o),p=Oe(_,a);let y=1/0,x=1/0,v=1/0,M=-1/0,E=-1/0,b=-1/0;for(let A=g,w=g+p;A<w;A++){const S=3*i.resolveTriangleIndex(A);for(let C=0;C<3;C++){let L=S+C;L=n?n[L]:L;const U=s.getX(L),N=s.getY(L),B=s.getZ(L);U<y&&(y=U),U>M&&(M=U),N<x&&(x=N),N>E&&(E=N),B<v&&(v=B),B>b&&(b=B)}}return l[f+0]!==y||l[f+1]!==x||l[f+2]!==v||l[f+3]!==M||l[f+4]!==E||l[f+5]!==b?(l[f+0]=y,l[f+1]=x,l[f+2]=v,l[f+3]=M,l[f+4]=E,l[f+5]=b,!0):!1}else{const g=we(f),p=Ee(f,o);let y=m,x=!1,v=!1;if(t){if(!y){const S=g/be+d/Be,C=p/be+d/Be;x=t.has(S),v=t.has(C),y=!x&&!v}}else x=!0,v=!0;const M=y||x,E=y||v;let b=!1;M&&(b=h(g,d,y));let A=!1;E&&(A=h(p,d,y));const w=b||A;if(w)for(let S=0;S<3;S++){const C=g+S,L=p+S,U=l[C],N=l[C+3],B=l[L],H=l[L+3];l[f+S]=U<B?U:B,l[f+S+3]=N>H?N:H}return w}}}function NM(i,t,e,n,s,r,o){ue.setBuffer(i._roots[t]),vc(0,i,e,n,s,r,o),ue.clearBuffer()}function vc(i,t,e,n,s,r,o){const{float32Array:a,uint16Array:l,uint32Array:c}=ue,u=i*2;if(xe(u,l)){const f=Ce(i,c),d=Oe(u,l);SM(t,e,n,f,d,s,r,o)}else{const f=we(i);mi(f,a,n,r,o)&&vc(f,t,e,n,s,r,o);const d=Ee(i,c);mi(d,a,n,r,o)&&vc(d,t,e,n,s,r,o)}}const FM=["x","y","z"];function BM(i,t,e,n,s,r){ue.setBuffer(i._roots[t]);const o=xc(0,i,e,n,s,r);return ue.clearBuffer(),o}function xc(i,t,e,n,s,r){const{float32Array:o,uint16Array:a,uint32Array:l}=ue;let c=i*2;if(xe(c,a)){const h=Ce(i,l),f=Oe(c,a);return bM(t,e,n,h,f,s,r)}else{const h=qc(i,l),f=FM[h],m=n.direction[f]>=0;let _,g;m?(_=we(i),g=Ee(i,l)):(_=Ee(i,l),g=we(i));const y=mi(_,o,n,s,r)?xc(_,t,e,n,s,r):null;if(y){const M=y.point[f];if(m?M<=o[g+h]:M>=o[g+h+3])return y}const v=mi(g,o,n,s,r)?xc(g,t,e,n,s,r):null;return y&&v?y.distance<=v.distance?y:v:y||v||null}}const ho=new oe,ys=new mn,Ms=new mn,Zs=new Vt,$h=new Ye,fo=new Ye;function OM(i,t,e,n){ue.setBuffer(i._roots[t]);const s=yc(0,i,e,n);return ue.clearBuffer(),s}function yc(i,t,e,n,s=null){const{float32Array:r,uint16Array:o,uint32Array:a}=ue;let l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),$h.set(e.boundingBox.min,e.boundingBox.max,n),s=$h),xe(l,o)){const u=t.geometry,h=u.index,f=u.attributes.position,d=e.index,m=e.attributes.position,_=Ce(i,a),g=Oe(l,o);if(Zs.copy(n).invert(),e.boundsTree)return _e(i,r,fo),fo.matrix.copy(Zs),fo.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:y=>fo.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let x=_,v=g+_;x<v;x++)if(Me(Ms,3*t.resolveTriangleIndex(x),h,f),Ms.needsUpdate=!0,y.intersectsTriangle(Ms))return!0;return!1}});{const p=jo(e);for(let y=_,x=g+_;y<x;y++){const v=t.resolveTriangleIndex(y);Me(ys,3*v,h,f),ys.a.applyMatrix4(Zs),ys.b.applyMatrix4(Zs),ys.c.applyMatrix4(Zs),ys.needsUpdate=!0;for(let M=0,E=p*3;M<E;M+=3)if(Me(Ms,M,d,m),Ms.needsUpdate=!0,ys.intersectsTriangle(Ms))return!0}}}else{const u=we(i),h=Ee(i,a);return _e(u,r,ho),!!(s.intersectsBox(ho)&&yc(u,t,e,n,s)||(_e(h,r,ho),s.intersectsBox(ho)&&yc(h,t,e,n,s)))}}const po=new Vt,nl=new Ye,Js=new Ye,zM=new P,kM=new P,HM=new P,VM=new P;function GM(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),nl.set(t.boundingBox.min,t.boundingBox.max,e),nl.needsUpdate=!0;const a=i.geometry,l=a.attributes.position,c=a.index,u=t.attributes.position,h=t.index,f=fn.getPrimitive(),d=fn.getPrimitive();let m=zM,_=kM,g=null,p=null;s&&(g=HM,p=VM);let y=1/0,x=null,v=null;return po.copy(e).invert(),Js.matrix.copy(po),i.shapecast({boundsTraverseOrder:M=>nl.distanceToBox(M),intersectsBounds:(M,E,b)=>b<y&&b<o?(E&&(Js.min.copy(M.min),Js.max.copy(M.max),Js.needsUpdate=!0),!0):!1,intersectsRange:(M,E)=>{if(t.boundsTree){const b=t.boundsTree;return b.shapecast({boundsTraverseOrder:A=>Js.distanceToBox(A),intersectsBounds:(A,w,S)=>S<y&&S<o,intersectsRange:(A,w)=>{for(let S=A,C=A+w;S<C;S++){const L=b.resolveTriangleIndex(S);Me(d,3*L,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let U=M,N=M+E;U<N;U++){const B=i.resolveTriangleIndex(U);Me(f,3*B,c,l),f.needsUpdate=!0;const H=f.distanceToTriangle(d,m,g);if(H<y&&(_.copy(m),p&&p.copy(g),y=H,x=U,v=S),H<r)return!0}}}})}else{const b=jo(t);for(let A=0,w=b;A<w;A++){Me(d,3*A,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let S=M,C=M+E;S<C;S++){const L=i.resolveTriangleIndex(S);Me(f,3*L,c,l),f.needsUpdate=!0;const U=f.distanceToTriangle(d,m,g);if(U<y&&(_.copy(m),p&&p.copy(g),y=U,x=S,v=A),U<r)return!0}}}}}),fn.releasePrimitive(f),fn.releasePrimitive(d),y===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=y,n.faceIndex=x,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(po),_.applyMatrix4(po),s.distance=_.sub(s.point).length(),s.faceIndex=v),n)}function jh(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}const mo=new Ye,go=new Fs,Kh=new P,Zh=new Vt,Jh=new P,il=["getX","getY","getZ"];class ko extends uM{static serialize(t,e={}){e={cloneBuffers:!0,...e};const n=t.geometry,s=t._roots,r=t._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=s.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=s,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};const{index:s,roots:r,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));const a=new ko(e,{...n,[Xc]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){const c=e.getIndex();if(c===null){const u=new he(t.index,1,!1);e.setIndex(u)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a;function l(c){for(let u=0;u<c.length;u++){const h=c[u],f=new Uint32Array(h),d=new Uint16Array(h);for(let m=0,_=h.byteLength/Be;m<_;m++){const g=be*m,p=2*g;xe(p,d)||(f[g+6]=f[g+6]/be-m)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(t,e={}){e.maxLeafTris&&(console.warn('MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.'),e={...e,targetLeafSize:e.maxLeafTris}),super(t,e)}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){const s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,c=(r?r[t]:t)*3;let u=c+0,h=c+1,f=c+2;a&&(u=a[u],h=a[h],f=a[f]);for(let d=0;d<3;d++){const m=o[il[d]](u),_=o[il[d]](h),g=o[il[d]](f);let p=m;_<p&&(p=_),g<p&&(p=g);let y=m;_>y&&(y=_),g>y&&(y=g),e[n+d]=p,e[n+d+3]=y}return e}computePrimitiveBounds(t,e,n){const s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,l=o.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");const c=o.array,u=o.offset||0;let h=3;o.isInterleavedBufferAttribute&&(h=o.data.stride);const f=["getX","getY","getZ"],d=n.offset;for(let m=t,_=t+e;m<_;m++){const p=(r?r[m]:m)*3,y=(m-d)*6;let x=p+0,v=p+1,M=p+2;a&&(x=a[x],v=a[v],M=a[M]),l||(x=x*h+u,v=v*h+u,M=M*h+u);for(let E=0;E<3;E++){let b,A,w;l?(b=o[f[E]](x),A=o[f[E]](v),w=o[f[E]](M)):(b=c[x+E],A=c[v+E],w=c[M+E]);let S=b;A<S&&(S=A),w<S&&(S=w);let C=b;A>C&&(C=A),w>C&&(C=w);const L=(C-S)/2,U=E*2;n[y+U+0]=S+L,n[y+U+1]=L+(Math.abs(S)+L)*Lo}}return n}raycastObject3D(t,e,n=[]){const{material:s}=t;if(s===void 0)return;Zh.copy(t.matrixWorld).invert(),go.copy(e.ray).applyMatrix4(Zh),Jh.setFromMatrixScale(t.matrixWorld),Kh.copy(go.direction).multiply(Jh);const r=Kh.length(),o=e.near/r,a=e.far/r;if(e.firstHitOnly===!0){let l=this.raycastFirst(go,s,o,a);l=jh(l,t,e),l&&n.push(l)}else{const l=this.raycast(go,s,o,a);for(let c=0,u=l.length;c<u;c++){const h=jh(l[c],t,e);h&&n.push(h)}}return n}refit(t=null){return(this.indirect?UM:MM)(this,t)}raycast(t,e=En,n=0,s=1/0){const r=this._roots,o=[],a=this.indirect?NM:EM;for(let l=0,c=r.length;l<c;l++)a(this,l,e,t,o,n,s);return o}raycastFirst(t,e=En,n=0,s=1/0){const r=this._roots;let o=null;const a=this.indirect?BM:AM;for(let l=0,c=r.length;l<c;l++){const u=a(this,l,e,t,n,s);u!=null&&(o==null||u.distance<o.distance)&&(o=u)}return o}intersectsGeometry(t,e){let n=!1;const s=this._roots,r=this.indirect?OM:RM;for(let o=0,a=s.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){const e=fn.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?wM:yM});return fn.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n;const o=fn.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=this.indirect?m=>{const _=this.resolveTriangleIndex(m);Me(o,_*3,a,l)}:m=>{Me(o,m*3,a,l)},u=fn.getPrimitive(),h=t.geometry.index,f=t.geometry.attributes.position,d=t.indirect?m=>{const _=t.resolveTriangleIndex(m);Me(u,_*3,h,f)}:m=>{Me(u,m*3,h,f)};if(r){if(!(t instanceof ko))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');const m=(_,g,p,y,x,v,M,E)=>{for(let b=p,A=p+y;b<A;b++){d(b),u.a.applyMatrix4(e),u.b.applyMatrix4(e),u.c.applyMatrix4(e),u.needsUpdate=!0;for(let w=_,S=_+g;w<S;w++)if(c(w),o.needsUpdate=!0,r(o,u,w,b,x,v,M,E))return!0}return!1};if(s){const _=s;s=function(g,p,y,x,v,M,E,b){return _(g,p,y,x,v,M,E,b)?!0:m(g,p,y,x,v,M,E,b)}}else s=m}return super.bvhcast(t,e,{intersectsRanges:s})}intersectsBox(t,e){return mo.set(t.min,t.max,e),mo.needsUpdate=!0,this.shapecast({intersectsBounds:n=>mo.intersectsBox(n),intersectsTriangle:n=>mo.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,o=1/0){return(this.indirect?GM:IM)(this,t,e,n,s,r,o)}closestPointToPoint(t,e={},n=0,s=1/0){return mM(this,t,e,n,s)}}const Sn=new P,Qs={normal:Sn,depth:0};function _o(i,t,e){return i<t?t:i>e?e:i}function WM(i,t,e,n=Number.POSITIVE_INFINITY){const s=i.start.x,r=i.start.z,o=Math.min(i.start.y,i.end.y),a=Math.max(i.start.y,i.end.y),l=_o(s,e.min.x,e.max.x),c=_o(r,e.min.z,e.max.z);let u,h;a<e.min.y?(u=a,h=e.min.y):o>e.max.y?(u=o,h=e.max.y):(u=_o((o+a)*.5,e.min.y,e.max.y),h=u);const f=s-l,d=u-h,m=r-c,_=f*f+d*d+m*m;if(_>=t*t)return null;if(_>1e-10){const p=Math.sqrt(_);Sn.set(f/p,d/p,m/p),Qs.depth=t-p}else{const p=_o((o+a)*.5,e.min.y,e.max.y),y=s-e.min.x+t,x=e.max.x-s+t,v=p-e.min.y+t,M=e.max.y-p+t,E=r-e.min.z+t,b=e.max.z-r+t;let A=y;Sn.set(-1,0,0),x<A&&(A=x,Sn.set(1,0,0)),v<A&&(A=v,Sn.set(0,-1,0)),M<A&&(A=M,Sn.set(0,1,0)),E<A&&(A=E,Sn.set(0,0,-1)),b<A&&(A=b,Sn.set(0,0,1)),Qs.depth=A}const g=Math.min(Qs.depth,n);return i.start.addScaledVector(Sn,g),i.end.addScaledVector(Sn,g),Qs.normal=Sn,Qs}const sl=.6,XM=.45,Ui=4,qM=24,Qh=.35,tf=(i,t)=>(i+4096)*8192+(t+4096);function YM(){return{hit:!1,grounded:!1,onWall:!1,groundNormal:new P,wallNormal:new P,groundBody:null,brushIndex:-1,ceiling:!1,ceilingBody:null}}const ef=new oe,un=new oe,$M=new oe,nf=new P,sf=new P,Ni=new P,jM=new P,KM=new P,tr=new P,ZM=1.25,er=new mn,rl=new Fs,Ho=new P,Io=new P,rf={distance:0,point:Ho,normal:Io},ol=new Fs,al=new P,nr=new P,je={distance:0,point:new P,normal:new P,body:null,faceIndex:-1};function JM(i,t,e){let n=0,s=e,r=-1,o=1;for(let a=0;a<3;a++){const l=i.origin.getComponent(a),c=i.direction.getComponent(a),u=t.min.getComponent(a),h=t.max.getComponent(a);if(Math.abs(c)<1e-9){if(l<u||l>h)return null;continue}const f=1/c;let d=(u-l)*f,m=(h-l)*f,_=-1;if(d>m){const g=d;d=m,m=g,_=1}if(d>n&&(n=d,r=a,o=_),m<s&&(s=m),n>s)return null}return n<0||n>e?null:(rf.distance=n,Ho.copy(i.origin).addScaledVector(i.direction,n),Io.set(0,0,0),r<0?Io.copy(i.direction).negate():Io.setComponent(r,o),rf)}const ll=1<<21;class QM{chunkMap=new Map;chunkById=new Map;chunkList=[];rayList=[];nextChunkId=1;dynamics=[];get hasStatic(){return this.chunkList.length>0}get chunkCount(){return this.chunkList.length}get triangleCount(){let t=0;for(const e of this.chunkList)t+=e.owners.length;return t}setChunk(t,e,n,s=!1){this.removeChunk(t),e.computeBoundingBox();const r=new ko(e),o={id:this.nextChunkId++,bounds:e.boundingBox.clone(),bvh:r,movementOnly:s,owners:n,geometryIndex:e.index.array,corners:0},a=e.getAttribute("position");let l=0;for(let c=0;c<a.count;c++)l=l+Math.imul(Math.round(a.getX(c)*100)*73856093^Math.round(a.getY(c)*100)*19349663^Math.round(a.getZ(c)*100)*83492791,2654435761)|0;o.corners=l,this.chunkMap.set(t,o),this.chunkById.set(o.id,o),this.listChunks(),this.sig=null,this.staticVersion++}sig=null;staticVersion=0;near={box:new oe,version:-1,tris:new Float32Array(9*256),brush:new Int32Array(256),n:0};get signature(){return this.sig??=[...this.chunkMap.entries()].map(([t,e])=>`${t}:${e.geometryIndex.length}:${e.corners}:${e.bounds.min.toArray().map(n=>n.toFixed(2))}:${e.bounds.max.toArray().map(n=>n.toFixed(2))}`).sort().join("|"),this.sig}staticBounds(t){t.makeEmpty();for(const e of this.chunkList)t.union(e.bounds);return t}removeChunk(t){const e=this.chunkMap.get(t);e&&(this.chunkMap.delete(t),this.chunkById.delete(e.id),this.listChunks(),this.sig=null,this.staticVersion++)}listChunks(){this.chunkList=[...this.chunkMap.values()],this.rayList=this.chunkList.filter(t=>!t.movementOnly)}chunkBrush(t,e){const n=t.geometryIndex[e*3]??0;return t.owners[n/3|0]??-1}brushForTriangle(t){const e=Math.floor(t/ll),n=this.chunkById.get(e);return n?this.chunkBrush(n,t-e*ll):-1}dynamicsVersion=0;addDynamic(t){this.dynamicsVersion++,this.dynamics.push(t),this.filed&&!t.still?this.unfiled.push(t):this.filed=!1}removeDynamic(t){const e=this.dynamics.indexOf(t);if(e<0)return;this.dynamicsVersion++,this.dynamics.splice(e,1);const n=this.filed&&!t.still?this.unfiled.indexOf(t):-1;n>=0?this.unfiled.splice(n,1):this.filed=!1}moved(t){this.filed=!1}stillCells=new Map;unfiled=[];rayBodies=[];capBodies=[];stillReach=0;filed=!1;file(){this.stillCells.clear(),this.unfiled.length=0,this.stillReach=0;for(const t of this.dynamics){if(!t.still){this.unfiled.push(t);continue}const e=t.aabb,n=Math.max(e.max.x-e.min.x,e.max.z-e.min.z)/2;if(e.isEmpty()||!(n<=Ui)){this.unfiled.push(t);continue}this.stillReach=Math.max(this.stillReach,n);const s=tf(Math.floor((e.min.x+e.max.x)/2/Ui),Math.floor((e.min.z+e.max.z)/2/Ui));let r=this.stillCells.get(s);r||this.stillCells.set(s,r=[]),r.push(t)}this.filed=!0}bodiesIn(t,e,n,s,r){this.filed||this.file(),r.length=0;const o=this.stillReach,a=Math.floor((t-o)/Ui),l=Math.floor((e+o)/Ui),c=Math.floor((n-o)/Ui),u=Math.floor((s+o)/Ui);if(!((l-a+1)*(u-c+1)<=qM)){for(let f=0;f<this.dynamics.length;f++)r.push(this.dynamics[f]);return r}const h=this.unfiled;for(let f=0;f<h.length;f++)r.push(h[f]);for(let f=a;f<=l;f++)for(let d=c;d<=u;d++){const m=this.stillCells.get(tf(f,d));if(m)for(let _=0;_<m.length;_++)r.push(m[_])}return r}clear(){this.chunkMap.clear(),this.chunkById.clear(),this.chunkList=[],this.rayList=[],this.dynamics.length=0,this.unfiled.length=0,this.filed=!1,this.sig=null,this.staticVersion++}curOut=YM();curSegment=new Fn;curRadius=0;bestGroundY=sl;touch(t,e){{const n=this.curSegment,s=this.curRadius,r=t.a,o=t.b,a=t.c,l=n.start,c=n.end;if(Math.max(r.x,o.x,a.x)<Math.min(l.x,c.x)-s||Math.min(r.x,o.x,a.x)>Math.max(l.x,c.x)+s||Math.max(r.y,o.y,a.y)<Math.min(l.y,c.y)-s||Math.min(r.y,o.y,a.y)>Math.max(l.y,c.y)+s||Math.max(r.z,o.z,a.z)<Math.min(l.z,c.z)-s||Math.min(r.z,o.z,a.z)>Math.max(l.z,c.z)+s)return;tr.crossVectors(jM.subVectors(o,r),KM.subVectors(a,r));const u=tr.length();if(u>1e-12){const m=tr.dot(r),_=(tr.dot(l)-m)/u,g=(tr.dot(c)-m)/u;if(_>=s&&g>=s||_<=-s&&g<=-s)return}const h=t.closestPointToSegment(n,nf,sf);if(h>=s)return;const f=s-h;Ni.subVectors(sf,nf);const d=Ni.length();d<1e-6?t.getNormal(Ni):Ni.divideScalar(d),n.start.addScaledVector(Ni,f),n.end.addScaledVector(Ni,f),this.classify(Ni,null,e)}}gatherChunk=null;gatherCast={intersectsBounds:t=>t.intersectsBox(this.near.box),intersectsTriangle:(t,e)=>(this.keepNear(t,e),!1)};gatherNear(t){const e=this.near;e.box.copy(t),e.version=this.staticVersion,e.n=0;for(let n=0;n<this.chunkList.length;n++){const s=this.chunkList[n];s.bounds.intersectsBox(t)&&(this.gatherChunk=s,s.bvh.shapecast(this.gatherCast))}}keepNear(t,e){const n=this.near;if(n.n===n.brush.length){const o=new Float32Array(n.tris.length*2);o.set(n.tris),n.tris=o;const a=new Int32Array(n.brush.length*2);a.set(n.brush),n.brush=a}const s=n.n*9,r=n.tris;r[s]=t.a.x,r[s+1]=t.a.y,r[s+2]=t.a.z,r[s+3]=t.b.x,r[s+4]=t.b.y,r[s+5]=t.b.z,r[s+6]=t.c.x,r[s+7]=t.c.y,r[s+8]=t.c.z,n.brush[n.n]=this.chunkBrush(this.gatherChunk,e),n.n++}pushing=null;touchPushing=t=>this.classify(t,this.pushing,-1);classify(t,e,n){const s=this.curOut;s.hit=!0,t.y>this.bestGroundY?(this.bestGroundY=t.y,s.grounded=!0,s.groundNormal.copy(t),s.groundBody=e,s.brushIndex=n):Math.abs(t.y)<XM?(s.onWall=!0,s.wallNormal.add(t)):t.y<-sl&&(s.ceiling=!0,e&&(s.ceilingBody=e))}resolve(t,e,n){n.hit=!1,n.grounded=!1,n.onWall=!1,n.groundNormal.set(0,0,0),n.wallNormal.set(0,0,0),n.groundBody=null,n.brushIndex=-1,n.ceiling=!1,n.ceilingBody=null,this.curOut=n,this.curSegment=t,this.curRadius=e,this.bestGroundY=sl,un.makeEmpty(),un.expandByPoint(t.start),un.expandByPoint(t.end),un.min.addScalar(-e),un.max.addScalar(e);const s=Qh,r=this.bodiesIn(un.min.x-s,un.max.x+s,un.min.z-s,un.max.z+s,this.capBodies);for(let l=0;l<r.length;l++){const c=r[l];if(!c.solid)continue;const u=c.delta.length()+Qh;if(!c.aabb.intersectsBox($M.copy(un).expandByScalar(u)))continue;if(c.push){this.pushing=c,c.push(t,e,u,this.touchPushing);continue}const h=WM(t,e,c.aabb,u);h&&this.classify(h.normal,c,-1)}const o=this.near;(o.version!==this.staticVersion||!o.box.containsBox(un))&&(ef.copy(un).expandByScalar(ZM),this.gatherNear(ef));const a=o.tris;for(let l=0;l<o.n;l++){const c=l*9;er.a.set(a[c],a[c+1],a[c+2]),er.b.set(a[c+3],a[c+4],a[c+5]),er.c.set(a[c+6],a[c+7],a[c+8]),er.needsUpdate=!0,this.touch(er,o.brush[l])}n.onWall&&(n.wallNormal.lengthSq()>1e-8?n.wallNormal.normalize():n.onWall=!1)}raycast(t,e,n,s=En){if(this.rayList.length===0)return null;ol.set(t,e);let r=null,o=n;const a=t.x,l=t.y,c=t.z,u=Number.isFinite(n),h=a+e.x*n,f=l+e.y*n,d=c+e.z*n,m=Math.min(a,h),_=Math.max(a,h),g=Math.min(l,f),p=Math.max(l,f),y=Math.min(c,d),x=Math.max(c,d),v=this.rayList;for(let M=0;M<v.length;M++){const E=v[M],b=E.bounds;if(u&&(b.min.x>_||b.max.x<m||b.min.y>p||b.max.y<g||b.min.z>x||b.max.z<y)||!E.bounds.containsPoint(t)&&(!ol.intersectBox(E.bounds,Ho)||Ho.distanceTo(t)>o))continue;const A=E.bvh.raycastFirst(ol,s,0,o);A&&A.faceIndex!==void 0&&A.faceIndex!==null&&(o=A.distance,A.faceIndex=E.id*ll+A.faceIndex,r=A)}return r}wallsBetween(t,e,n,s,r,o){al.copy(t),nr.set(e,n,s).sub(t);let a=nr.length()-r;if(a<=0)return 0;nr.normalize();let l=0;for(;l<o&&a>0;){const c=this.raycast(al,nr,a);if(!c)break;l++;const u=c.distance+.05;al.addScaledVector(nr,u),a-=u}return l}raycastAny(t,e,n,s=!1,r=null,o=null,a=!0,l=null){let c=!1;const u=a?this.raycast(t,e,n):null;u&&(je.distance=u.distance,je.point.copy(u.point),je.normal.copy(u.face?.normal??e),je.body=null,je.faceIndex=u.faceIndex??-1,c=!0),rl.set(t,e);const h=c?Math.min(n,je.distance):n,f=t.x,d=t.y,m=t.z,_=f+e.x*h,g=d+e.y*h,p=m+e.z*h,y=Math.min(f,_),x=Math.max(f,_),v=Math.min(d,g),M=Math.max(d,g),E=Math.min(m,p),b=Math.max(m,p),A=o??this.bodiesIn(y,x,E,b,this.rayBodies);for(let w=0;w<A.length;w++){const S=A[w];if(S===r||!S.solid&&!(s&&S.hittable)||l!==null&&l(S)||S.nearRay&&!S.nearRay(t,e,h))continue;const C=S.aabb;if(C.min.x>x||C.max.x<y||C.min.y>M||C.max.y<v||C.min.z>b||C.max.z<E)continue;const L=c?Math.min(n,je.distance):n;let U=JM(rl,S.aabb,L);U&&S.rayHit&&(U=S.rayHit(rl,L)),U&&(c&&U.distance>=je.distance||(je.distance=U.distance,je.point.copy(U.point),je.normal.copy(U.normal),je.body=S,je.faceIndex=-1,c=!0))}return c?je:null}}const Xt=1,vo=.5,xo=.6,of=1.3,af=3,tS=1.8,yo=8,eS=64,nS=2.5,iS=90,Xn=65535,sS=4,rS=2.2,lf=.3,oS=2,Mo=4,Fi=0,Bi=1,Oi=2,ir=3,xn=new P,So=new P,cf=new P(0,-1,0);class aS{constructor(t){this.collision=t}minX=0;minZ=0;nx=0;nz=0;cells=0;layers=0;floor=new Float32Array(0);side=new Uint8Array(0);link=new Int8Array(0);wall=new Float32Array(0);ready=!1;ground=0;builtFor="";building=null;buildingFor="";dist=new Uint16Array(0);next=new Uint16Array(0);blocked=new Uint8Array(0);queue=new Int32Array(0);qHead=0;qTail=0;filling=!1;target=-1;fillTarget=-1;sinceFill=1/0;fieldReady=!1;perch=null;forget(){this.fieldReady=!1,this.perch=null,this.filling=!1,this.target=-1,this.sinceFill=1/0}build(){for(const t of this.buildSteps());}async buildAsync(t=async()=>{},e=14){let n=performance.now();for(const s of this.buildSteps())performance.now()-n>e&&(await t(),n=performance.now())}get current(){return this.ready&&this.builtFor===this.collision.signature}*buildSteps(){const t=this.collision.signature,e=this.collision.staticBounds(new oe);if(this.ready=!1,e.isEmpty()){this.builtFor=t;return}const n=Math.max(1,Math.ceil((e.max.x-e.min.x)/Xt)),s=Math.max(1,Math.ceil((e.max.z-e.min.z)/Xt)),r=n*s,o=new Float32Array(r*yo).fill(NaN),a=new Uint8Array(r);let l=0;const c=e.max.y+1,u=e.min.y-1;for(let y=0;y<s;y++){for(let x=0;x<n;x++){const v=y*n+x;xn.set(e.min.x+(x+.5)*Xt,c,e.min.z+(y+.5)*Xt);let M=1/0,E=!0;for(let b=0;b<eS&&xn.y>u;b++){const A=this.collision.raycast(xn,cf,xn.y-u,We);if(!A)break;const w=A.face?.normal.y??0,S=A.point.y;w>.5?(E&&M-S>=tS&&a[v]<yo&&(o[v*yo+a[v]++]=S),E=!1):E=!0,M=S,xn.y=S-.002}a[v]>l&&(l=a[v])}yield}l=Math.max(1,l);const h=r*l,f=new Float32Array(h).fill(NaN);for(let y=0;y<r;y++)for(let x=0;x<a[y];x++)f[x*r+y]=o[y*yo+x];const d=new Uint8Array(h),m=new Int8Array(h*4).fill(-1),_=(y,x,v,M,E,b)=>{const A=Math.max(E,b);let w=E;for(let S=1;S<=af;S++){const C=S/(af+1)*Xt;xn.set(e.min.x+(y+.5)*Xt+v*C,A+vo,e.min.z+(x+.5)*Xt+M*C);const L=this.collision.raycast(xn,cf,vo+of+.1);if(!L||(L.face?.normal.y??0)<=.5||Math.abs(L.point.y-w)>xo)return!1;w=L.point.y}return Math.abs(b-w)<=xo},g=(y,x,v,M,E,b,A,w)=>{for(let S=0;S<a[y];S++){const C=f[S*r+y];let L=-1,U=of;for(let H=0;H<a[x];H++){const $=Math.abs(f[H*r+x]-C);$<=U&&(U=$,L=H)}if(L<0)continue;const N=f[L*r+x];if(U>xo&&!_(v,M,E,b,C,N))continue;const B=Math.max(C,N)+vo;xn.set(e.min.x+(v+.5)*Xt,B,e.min.z+(M+.5)*Xt),So.set(E,0,b),!this.collision.raycast(xn,So,Xt,We)&&(m[(S*r+y)*4+A]=L,m[(L*r+x)*4+w]=S)}};for(let y=0;y<s;y++){for(let x=0;x<n;x++){const v=y*n+x;a[v]&&(x+1<n&&g(v,v+1,x,y,1,0,Fi,Bi),y+1<s&&g(v,v+n,x,y,0,1,Oi,ir))}yield}for(let y=0;y<h;y++){const x=f[y];if(Number.isNaN(x))continue;const v=y%r;let M=!0;for(let E=0;E<4&&M;E++){const b=m[y*4+E],A=b<0?-1:this.stepCell(v,E,n,r);(A<0||Math.abs(f[b*r+A]-x)>.01)&&(M=!1)}M&&(d[y]|=4)}const p=new Float32Array(h*4).fill(NaN);for(let y=0;y<s;y++){for(let x=0;x<n;x++){const v=y*n+x;for(let M=0;M<a[v];M++){const E=M*r+v;for(let b=0;b<4;b++){if(m[E*4+b]>=0)continue;xn.set(e.min.x+(x+.5)*Xt,f[E]+vo,e.min.z+(y+.5)*Xt),So.set(b===Fi?1:b===Bi?-1:0,0,b===Oi?1:b===ir?-1:0);const A=this.collision.raycast(xn,So,Xt*.5,We);A&&(p[E*4+b]=A.distance)}}}yield}this.minX=e.min.x,this.minZ=e.min.z,this.nx=n,this.nz=s,this.cells=r,this.layers=l,this.floor=f,this.side=d,this.link=m,this.wall=p,this.dist=new Uint16Array(h).fill(Xn),this.next=new Uint16Array(h).fill(Xn),this.blocked=new Uint8Array(h),this.queue=new Int32Array(h),this.filling=!1,this.fieldReady=!1,this.target=-1,this.sinceFill=1/0,this.builtFor=t,this.ready=!0}stepCell(t,e,n=this.nx,s=this.cells){const r=t%n;return e===Fi?r+1<n?t+1:-1:e===Bi?r>0?t-1:-1:e===Oi?t+n<s?t+n:-1:t-n>=0?t-n:-1}cellAt(t,e){const n=Math.floor((t-this.minX)/Xt),s=Math.floor((e-this.minZ)/Xt);return n<0||s<0||n>=this.nx||s>=this.nz?-1:s*this.nx+n}nodeAt(t,e,n,s=nS){const r=this.cellAt(t,n);if(r<0)return-1;for(let o=0;o<this.layers;o++){const a=o*this.cells+r,l=this.floor[a];if(Number.isNaN(l))return-1;if(l<=e+xo)return e-l<=s?a:-1}return-1}open(t,e){const n=this.link[t*4+e];if(n<0)return-1;const s=this.stepCell(t%this.cells,e);if(s<0)return-1;const r=n*this.cells+s;return this.blocked[r]?-1:r}corner(t,e,n){const s=this.open(t,e),r=this.open(t,n);if(s<0||r<0)return-1;const o=this.open(s,n),a=this.open(r,e);return o>=0&&o===a?o:-1}stepFrom(t,e,n){const s=e>0?Fi:Bi,r=n>0?Oi:ir;return e&&n?this.corner(t,s,r):e?this.open(t,s):n?this.open(t,r):t}tick(t,e,n,s){const r=performance.now()+n;if(!this.current){const a=this.collision.signature;for((!this.building||this.buildingFor!==a)&&(this.building=this.buildSteps(),this.buildingFor=a);performance.now()<r;)if(this.building.next().done){this.building=null;break}if(!this.current)return}this.sinceFill+=e;const o=this.goalNode(t);if(this.perch=this.perchAt(t,o,s),!this.filling){if(o<0||o===this.target&&this.sinceFill<1/sS)return;this.beginFill(o,s)}this.fill(r)}goalNode(t){let e=1/0,n=-1;for(let s=-1;s<=1;s++)for(let r=-1;r<=1;r++){const o=this.nodeAt(t.x+r*Xt,t.y,t.z+s*Xt,1/0);if(o<0)continue;const a=o*4;if(this.link[a]<0&&this.link[a+1]<0&&this.link[a+2]<0&&this.link[a+3]<0)continue;const l=Math.max(0,t.y-this.floor[o]-.3)+(r||s?.8+.2*(Math.abs(r)+Math.abs(s)):0);l<e&&(e=l,n=o)}return n>=0?n:this.nodeAt(t.x,t.y,t.z,1/0)}perchAt(t,e,n){if(e<0||t.y-this.floor[e]<=rS)return null;for(const r of n){const{min:o,max:a}=r.aabb;if(!(!r.solid||t.x<o.x||t.x>a.x||t.z<o.z||t.z>a.z||t.y<o.y-lf||t.y>a.y+lf)&&Math.min(a.x-o.x,a.z-o.z)>=oS)return r.aabb}const s=this.perch;return s&&t.x>s.min.x-Mo&&t.x<s.max.x+Mo&&t.z>s.min.z-Mo&&t.z<s.max.z+Mo?s:null}cutOff(t){if(!this.fieldReady)return!1;const e=this.nodeAt(t.x,t.y,t.z);return e>=0&&this.dist[e]===Xn}beginFill(t,e){this.blocked.fill(0);for(const n of e)if(n.solid)if(n.walkRound)for(const s of n.walkRound)this.block(s);else this.block(n.aabb);this.next.fill(Xn),this.fillTarget=t,this.next[t]=0,this.queue[0]=t,this.qHead=0,this.qTail=1,this.filling=!0}block(t){const e=this.cells,n=Math.max(0,Math.floor((t.min.x-this.minX)/Xt)),s=Math.min(this.nx-1,Math.floor((t.max.x-this.minX)/Xt)),r=Math.max(0,Math.floor((t.min.z-this.minZ)/Xt)),o=Math.min(this.nz-1,Math.floor((t.max.z-this.minZ)/Xt));if(!((s-n+1)*(o-r+1)>400))for(let a=r;a<=o;a++)for(let l=n;l<=s;l++)for(let c=0;c<this.layers;c++){const u=c*e+a*this.nx+l,h=this.floor[u];if(Number.isNaN(h))break;t.min.y<h+1.6&&t.max.y>h+.25&&(this.blocked[u]=1)}}fill(t){const e=this.nx,n=this.cells,s=this.next,r=this.queue,o=this.blocked,a=this.link;let l=this.qHead,c=this.qTail,u=0;for(;l<c;){const f=r[l++],d=s[f]+1;if(d<=iS){const m=f%n,_=m%e,g=f*4;for(let p=0;p<4;p++){const y=a[g+p];if(y<0)continue;const x=p===Fi?_+1<e?m+1:-1:p===Bi?_>0?m-1:-1:p===Oi?m+e<n?m+e:-1:m-e;if(x<0)continue;const v=y*n+x;s[v]===Xn&&!o[v]&&(s[v]=d,r[c++]=v)}}if((++u&63)===0&&performance.now()>t){this.qHead=l,this.qTail=c;return}}this.qHead=l,this.qTail=c;const h=this.dist;this.dist=this.next,this.next=h,this.target=this.fillTarget,this.filling=!1,this.sinceFill=0,this.fieldReady=!0}toward(t,e){if(!this.fieldReady)return null;const n=this.nodeAt(t.x,t.y,t.z);if(n<0)return null;const s=this.dist[n];if(s===Xn)return null;let r=s,o=0,a=0;for(let f=-1;f<=1;f++)for(let d=-1;d<=1;d++){if(!d&&!f)continue;const m=this.stepFrom(n,d,f);if(m<0)continue;const _=this.dist[m]+(d&&f?.4:0);_<r&&(r=_,o=d,a=f)}if(o===0&&a===0)return null;const l=n%this.cells,c=this.minX+(l%this.nx+o+.5)*Xt,u=this.minZ+(Math.floor(l/this.nx)+a+.5)*Xt;e.set(c-t.x,0,u-t.z);const h=e.length();return h<1e-4?e.set(o,0,a).normalize():e.divideScalar(h)}follow(t,e,n){n.set(e.x-t.x,0,e.z-t.z);const s=n.length();if(s<.3)return null;if(n.divideScalar(s),this.clear(t,n,s)!==!1)return n;if(!this.fieldReady)return null;const r=this.nodeAt(t.x,t.y,t.z);if(r<0)return null;const o=this.dist[r],a=this.distanceAt(e);if(o===Xn||!Number.isFinite(a))return null;const l=n.x,c=n.z;let u=1/0,h=0,f=0;for(let p=-1;p<=1;p++)for(let y=-1;y<=1;y++){if(!y&&!p)continue;const x=this.stepFrom(r,y,p);if(x<0)continue;const v=this.dist[x];if(v===Xn)continue;const M=Math.abs(v-o)>.5?0:.6,E=y&&p?Math.SQRT2:1,b=Math.abs(v-a)+M-(y*l+p*c)/E*.45+(y&&p?.1:0);b<u&&(u=b,h=y,f=p)}if(h===0&&f===0)return null;const d=r%this.cells,m=this.minX+(d%this.nx+h+.5)*Xt,_=this.minZ+(Math.floor(d/this.nx)+f+.5)*Xt;n.set(m-t.x,0,_-t.z);const g=n.length();return g<1e-4?n.set(h,0,f).normalize():n.divideScalar(g)}flatFloor(t,e,n){if(!this.ready)return null;const s=this.nodeAt(t,e,n,.3);return s<0||(this.side[s]&4)===0||this.blocked[s]?null:this.floor[s]}canEnter(t,e,n,s,r){if(!this.ready)return!0;const o=this.nodeAt(t,r,e);if(o<0)return!0;const a=o%this.cells,l=this.cellAt(n,s);if(l===a)return!0;if(l<0)return!1;const c=this.nx,u=l%c-a%c,h=Math.floor(l/c)-Math.floor(a/c);if(u<-1||u>1||h<-1||h>1){const f=Math.ceil(Math.max(Math.abs(n-t),Math.abs(s-e))/(Xt*.5));let d=t,m=e,_=r;for(let g=1;g<=f;g++){const p=t+(n-t)*g/f,y=e+(s-e)*g/f;if(!this.canEnter(d,m,p,y,_))return!1;const x=this.nodeAt(p,_,y);x>=0&&(_=this.floor[x]),d=p,m=y}return!0}return this.stepFrom(o,u,h)>=0}wallStop(t,e,n,s,r,o){const a=Math.sign(n-e);if(!a||!this.ready)return n;const l=n+a*o,c=t?this.nodeAt(l,r,s):this.nodeAt(s,r,l);if(c<0)return n;const u=this.wall[c*4+(t?a>0?Fi:Bi:a>0?Oi:ir)];if(!(u<Xt*.5))return n;const h=c%this.cells,d=(t?this.minX+(h%this.nx+.5)*Xt:this.minZ+(Math.floor(h/this.nx)+.5)*Xt)+a*(u-o);return a>0?Math.min(n,Math.max(e,d)):Math.max(n,Math.min(e,d))}besideWalls(t,e,n,s,r,o){if(!this.ready)return;const a=this.nodeAt(n.x,s,n.z);if(a<0)return;const l=a%this.cells,c=this.offWalls(a*4+Fi,a*4+Bi,this.minX+(l%this.nx+.5)*Xt,n.x,r),u=this.offWalls(a*4+Oi,a*4+ir,this.minZ+(Math.floor(l/this.nx)+.5)*Xt,n.z,r);if(c===0&&u===0)return;const h=Math.min(o,Math.max(-o,c)),f=Math.min(o,Math.max(-o,u));Math.abs(u-f)>.02&&(n.x=t),Math.abs(c-h)>.02&&(n.z=e),n.x+=h,n.z+=f}offWalls(t,e,n,s,r){const o=this.wall[t],a=this.wall[e],l=o<Xt*.5?n+o-r:1/0,c=a<Xt*.5?n-a+r:-1/0;return c>l?(c+l)/2-s:s>l?l-s:s<c?c-s:0}distanceAt(t){if(!this.fieldReady)return 1/0;const e=this.nodeAt(t.x,t.y,t.z);if(e<0)return 1/0;const n=this.dist[e];return n===Xn?1/0:n}clear(t,e,n){if(!this.ready)return null;let s=this.nodeAt(t.x,t.y,t.z);if(s<0)return null;const r=Math.max(1,Math.ceil(n/(Xt*.5)));for(let o=1;o<=r;o++){const a=n*o/r,l=this.cellAt(t.x+e.x*a,t.z+e.z*a);if(l<0)return!1;const c=s%this.cells;if(l===c)continue;const u=l%this.nx-c%this.nx,h=Math.floor(l/this.nx)-Math.floor(c/this.nx),f=this.stepFrom(s,u,h);if(f<0)return!1;s=f}return!0}}const lS=.02,zi=new oe;function cS(i){const t=[];for(const n of i)n.solid&&n.visible&&t.push(n);const e=new Float64Array(t.length*6);return t.forEach((n,s)=>{n.computeAABB(zi),e.set([zi.min.x,zi.min.y,zi.min.z,zi.max.x,zi.max.y,zi.max.z],s*6)}),{owners:t,boxes:e}}function uS(i){const t=i.joinAxis();if(t===null)return null;i.object.updateMatrix();const e=i.object.matrix.elements;if(Math.abs(e[5])<.999)return null;const n=t*4,s=e[n],r=e[n+2];return Math.abs(s)>.999?{axis:0,sign:s>0?1:-1}:Math.abs(r)>.999?{axis:2,sign:r>0?1:-1}:null}function uf(i,t,e,n,s){const r=e===0?2:0,o=t*6,a=i[o+3+r]-i[o+r],l=i[o+4]-i[o+1],c=a*.5,u=Math.min(1,l*.5);for(let h=0,f=i.length/6;h<f;h++){if(h===t)continue;const d=h*6,m=n<0?i[d+3+e]:i[d+e];if(Math.abs(m-s)>lS||Math.min(i[o+4],i[d+4])-Math.max(i[o+1],i[d+1])<u)continue;if(Math.min(i[o+3+r],i[d+3+r])-Math.max(i[o+r],i[d+r])>=c)return!0}return!1}function hS(i){const{owners:t,boxes:e}=cS(i),n=new Map;t.forEach((r,o)=>n.set(r,o));let s=0;for(const r of i){let o=0;const a=n.get(r),l=a===void 0?null:uS(r);if(a!==void 0&&l){const{axis:c,sign:u}=l,h=uf(e,a,c,-1,e[a*6+c]),f=uf(e,a,c,1,e[a*6+3+c]),d=u>0?h:f,m=u>0?f:h;o=(d?1:0)|(m?2:0)}r.ends!==o&&(r.ends=o,s++)}return s}const hf=1.5,fS=250,dS=.3,pS=3,mS=.05,gS=.066,_S=["map","alphaMap","aoMap","bumpMap","displacementMap","emissiveMap","lightMap","metalnessMap","normalMap","roughnessMap","specularMap"],ff=new Set,vd=new Map,xd=new Map;function bo(i,t,e){vd.set(i,t),e&&xd.set(i,e)}function df(i){let t=!1;return i.traverse(e=>{(e.isMesh||e.isSprite||e.isPoints||e.isLine||e.isLight)&&(t=!0)}),t}class Kc{scene=Kc.walkedScene();events=new Hv;static walkedScene(){const t=new Bf;return t.matrixWorldAutoUpdate=!1,t.onBeforeRender=()=>{const e=t.children;for(let n=0;n<e.length;n++){const s=e[n];if(s.matrixWorldAutoUpdate||s.matrixWorldNeedsUpdate){if(!s.visible){s.matrixAutoUpdate&&s.updateWorldMatrix(!1,!1);continue}Kf(s,!1)}}},t}collision=new QM;entities=new Map;byType=new Map;byTag=new Map;updating=[];playerPosition=new P;viewPosition=null;drawnAt=null;detail=1;levelName="";fog=null;mist=null;exposure=1;statics=new Gc(this.scene,this.collision);lights=new qx(this.scene);live=new Zx(this.scene);particles=new Py(this.scene,this.events,{},this.live);batches=new Gy(this.scene);get building(){return this.buildingNow}set building(t){t!==this.buildingNow&&(this.buildingNow=t,this.statics.mergeAllowed=!t,t?this.thawStill():this.freezeStill())}buildingNow=!1;frozen=[];frozenRoots=[];undrawn=[];freezeStill(){this.thawStill(),this.still=!0,this.scene.matrixAutoUpdate=!1,this.scene.updateMatrix(),this.scene.traverse(t=>{const e=t.material;if(e)for(const n of Array.isArray(e)?e:[e])for(const s of _S){const r=n[s];!r||!r.isTexture||!r.matrixAutoUpdate||(r.updateMatrix(),r.matrixAutoUpdate=!1,this.heldTextures.push(r))}});for(const t of this.entities.values())this.freeze(t)}still=!1;freeze(t){!this.still||t.needsUpdate||(t.object.updateMatrixWorld(!0),t.object.traverse(e=>{e.matrixAutoUpdate&&(e.matrixAutoUpdate=!1,this.frozen.push(e))}),t.object.parent===this.scene&&t.object.matrixWorldAutoUpdate&&(t.object.matrixWorldAutoUpdate=!1,this.frozenRoots.push(t.object)),t.object.parent===this.scene&&!df(t.object)?(this.scene.remove(t.object),this.undrawn.push(t.object)):t.object.parent===this.scene&&this.hideBare(t.object))}hideBare(t){for(const e of t.children)e.visible&&(df(e)?this.hideBare(e):(e.visible=!1,this.bare.push(e)))}bare=[];heldTextures=[];thawStill(){this.still=!1;for(const t of this.heldTextures)t.matrixAutoUpdate=!0;this.heldTextures.length=0;for(const t of this.frozen)t.matrixAutoUpdate=!0;this.frozen.length=0;for(const t of this.frozenRoots)t.matrixWorldAutoUpdate=!0;this.frozenRoots.length=0;for(const t of this.undrawn)t.parent||this.scene.add(t);this.undrawn.length=0;for(const t of this.bare)t.visible=!0;this.bare.length=0}lastBake={cells:0,rebuilt:0,removed:0,ms:0,slowestCell:0};idCounter=0;nextId(){let t;do t=`e${++this.idCounter}`;while(this.entities.has(t));return t}add(t){if(!t.id)t.id=this.nextId();else{if(this.entities.has(t.id))throw new Error(`World: duplicate entity id "${t.id}"`);{const n=/^e(\d+)$/.exec(t.id);n&&(this.idCounter=Math.max(this.idCounter,Number(n[1])))}}t.world=this,t.removed=!1,this.entities.set(t.id,t),this.population++;let e=this.byType.get(t.type);e||this.byType.set(t.type,e=new Set),e.add(t);for(const n of t.tags){let s=this.byTag.get(n);s||this.byTag.set(n,s=new Set),s.add(t)}return t.needsUpdate&&this.updating.push(t),t.onSpawn(),t}spawn(t){const e=vd.get(t.type);if(!e)throw new Error(`World: unknown entity type "${t.type}"`);const n=performance.now(),s=e(t),r=xd.get(t.type)?.settings;if(r&&t.props)for(const a of r){const l=t.props[a.key];typeof l=="number"&&Number.isFinite(l)&&(s.settings[a.key]=l)}const o=this.add(s);return this.time("spawn",performance.now()-n),o}remove(t){if(!this.entities.delete(t.id))return;t.removed=!0,this.population++,t.onDestroy(),this.byType.get(t.type)?.delete(t);for(const r of t.tags)this.byTag.get(r)?.delete(t);const e=this.updating.indexOf(t);e>=0&&this.updating.splice(e,1);const n=this.undrawn.indexOf(t.object);n>=0&&this.undrawn.splice(n,1);const s=this.frozenRoots.indexOf(t.object);s>=0&&this.frozenRoots.splice(s,1)}byId(t){return this.entities.get(t)}byName(t){for(const e of this.entities.values())if(e.name===t)return e}ofType(t){return[...this.byType.get(t)??[]]}tagged(t){return[...this.byTag.get(t)??[]]}typeView(t){return this.byType.get(t)??ff}tagView(t){return this.byTag.get(t)??ff}brushAtTriangle(t){return this.brushByIndex(this.collision.brushForTriangle(t))}surfaceAt(t,e,n){const s=t?t.owner:e>=0?this.brushAtTriangle(e):null;return s instanceof ac?s.surfaceAt(n):null}brushByIndex(t){return this.statics.entityAt(t)}get triangleCount(){return this.collision.triangleCount}get renderTriangles(){return this.statics.renderTriangles}get builtCellCount(){return this.statics.builtCellCount}get drawDistance(){const{fog:t}=this;return t&&t.far>0?Math.max(60,t.far*1.1+12):600}get cellCount(){return this.statics.cellCount}get culledTriangles(){return this.statics.culledTriangles}get detailTriangles(){return this.statics.detailTriangles}buildables(){const t=[];for(const e of this.entities.values())e instanceof ac&&t.push(e);return t.sort((e,n)=>e.id<n.id?-1:e.id>n.id?1:0),t}beginLevel(t){this.clear(),this.idCounter=0,this.levelName=typeof t?.name=="string"?t.name:"";const e=t?.mist;return this.mist=e&&typeof e.color=="number"&&typeof e.density=="number"?{color:e.color,density:e.density}:null,this.exposure=typeof t?.exposure=="number"&&t.exposure>0?t.exposure:1,t.background!==void 0&&(this.scene.background=new Pt(t.background)),this.fog=t.fog?new Nc(t.fog.color,t.fog.near,t.fog.far):null,this.scene.fog=this.fog,Array.isArray(t?.entities)?t.entities:[]}spawnOne(t){try{this.spawn(t)}catch(e){console.warn("World: skipped an entity that failed to load",t,e)}}load(t){this.thawStill();for(const e of this.beginLevel(t))this.spawnOne(e);this.bake(),this.building||this.freezeStill()}async loadAsync(t,e,n=()=>new Promise(r=>setTimeout(r,0)),s=14){this.thawStill();const r=this.beginLevel(t),o=.25;let a=performance.now();for(let l=0;l<r.length;l++)this.spawnOne(r[l]),performance.now()-a>s&&(e?.(o*(l+1)/r.length),await n(),a=performance.now());e?.(o),this.aimStatics(),this.lastBake=await this.statics.syncAsync(this.staticBuildables(),l=>e?.(o+(1-o)*l),n,s),this.building||this.freezeStill()}async reloadChanged(t,e=()=>new Promise(s=>setTimeout(s,0)),n=14){this.thawStill();const s=Array.isArray(t?.entities)?t.entities:[],r=new Map;for(const u of s)typeof u.id=="string"&&r.set(u.id,u);let o=performance.now();const a=async()=>{performance.now()-o>n&&(await e(),o=performance.now())};for(const u of[...this.entities.values()]){const h=r.get(u.id);h!==void 0&&!u.transient&&JSON.stringify(u.serialize())===JSON.stringify(h)&&(!u.needsUpdate&&u.saveState()===void 0||u.restart())||this.remove(u),await a()}let l=0;for(const u of s)typeof u.id=="string"&&this.entities.has(u.id)||(this.spawnOne(u),l++,await a());const c=new Map;for(const u of s){const h=typeof u.id=="string"?this.entities.get(u.id):void 0;h&&c.set(h.id,h)}for(const[u,h]of this.entities)c.has(u)||c.set(u,h);this.entities.clear();for(const[u,h]of c)this.entities.set(u,h);return this.particles.clear(),this.nav.forget(),this.aimStatics(),this.lastBake=await this.statics.syncAsync(this.staticBuildables(),void 0,e,n),this.building||this.freezeStill(),l}aimStatics(){if(hS(this.buildables()),this.statics.drawDistance=this.drawDistance,!this.statics.hasCamera){const t=this.spawnPoint();t?this.statics.focus.copy(t.object.position):this.statics.focus.set(0,0,0)}}staticBuildables(){return this.buildables().filter(t=>t.isStatic)}bake(){this.aimStatics(),this.lastBake=this.statics.sync(this.staticBuildables())}updateLod(t,e=1/60,n=this.drawDistance){if((this.viewPosition??=new P).copy(t),this.lodOwed+=e,this.detail<=.5&&!this.building){const s=this.lodSkip++%3;s===0?(this.statics.drawDistance=n,this.statics.update(t)):s===1?(this.lights.update(t,this.lodOwed),this.lodOwed=0):this.batches.tick(this.building);return}this.lodOwed=0,this.statics.drawDistance=n,this.statics.update(t),this.lights.update(t,e),this.batches.tick(this.building)}lodSkip=0;lodOwed=0;tickList=[];beginFrame(){this.framed=!0,this.frameOpen=!0,this.frameEntityMs=0,this.stepEntityMs=0;const t=this.timings;for(const e in t)t[e]=0;this.navAtFrameEnd||this.navTick(1/0)}navSlice(t){this.navAtFrameEnd=!0,this.navTick(t)}navAtFrameEnd=!1;navMsLast=0;navTick(t){if(this.building)return;const e=performance.now();let n=Math.min(this.detail<=.5?hf/3:hf,t);if(n<.1){if(this.lastFrameAt&&e-this.lastFrameAt<fS){this.navMsLast=0;return}n=dS}const s=this.lastFrameAt?Math.min(.25,(e-this.lastFrameAt)/1e3):0;this.lastFrameAt=e,this.nav.current||(this.nav.ground=this.spawnPoint()?.object.position.y??0);const r=performance.now();this.nav.tick(this.playerPosition,s,n,this.collision.dynamics),this.navMsLast=performance.now()-r,this.time("nav",this.navMsLast)}timings={pose:0,decide:0,wreck:0,spawn:0,nav:0};time(t,e){this.timings[t]=(this.timings[t]??0)+e}nav=new aS(this.collision);lastFrameAt=0;frameEntityMs=0;stepEntityMs=0;framed=!1;frameOpen=!1;ticks=0;population=0;frameBudgetMs=pS;frameDeferLowS=gS;frameTurn=0;frameList=[];update(t){this.ticks++;const e=this.tickList;e.length=0;const n=this.updating;for(let c=0;c<n.length;c++)e.push(n[c]);const s=this.frameOpen||!this.framed;this.frameOpen=!1;const r=performance.now();let o=0;const a=this.frameList;a.length=0;for(let c=0;c<e.length;c++){const u=e[c];!u.enabled||u.removed||(u.tickPerFrame?(u.frameOwed+=t,s&&a.push(u)):u.onUpdate(t))}const l=a.length;if(l>0){const c=this.frameTurn%l;let u=-1;const h=this.detail<=.5,f=h?this.frameBudgetMs/2:this.frameBudgetMs,d=h?this.frameDeferLowS:mS;for(let m=0;m<l;m++){const _=a[(c+m)%l];if(_.removed)continue;if(o>=f&&_.frameOwed<d&&!_.frameUrgent){u<0&&(u=(c+m)%l);continue}const g=_.frameOwed;_.frameOwed=0;const p=performance.now();_.onUpdate(g),o+=performance.now()-p}this.frameTurn=u<0?c:u,a.length=0}e.length=0,this.frameEntityMs+=o,this.stepEntityMs+=performance.now()-r-o}spawnPoint(){for(const t of this.typeView("spawn"))return t;return null}serialize(){const t={name:this.levelName,version:1,entities:[]},e=this.scene.background;e instanceof Pt&&(t.background=e.getHex());const{fog:n}=this;n&&(t.fog={color:n.color.getHex(),near:n.near,far:n.far}),this.mist&&(t.mist={...this.mist}),this.exposure!==1&&(t.exposure=this.exposure);const s=[...this.entities.values()].sort((r,o)=>r.id<o.id?-1:r.id>o.id?1:0);for(const r of s)r.transient||t.entities.push(r.serialize());return t}clear(){for(const t of[...this.entities.values()])this.remove(t);this.entities.clear(),this.byType.clear(),this.byTag.clear(),this.updating.length=0,this.events.clear(),this.statics.clear(),this.batches.clear(),this.particles.clear(),this.nav.forget()}}new P;new P;new P;const vS=60,qn=1/vS,pf=3,xS=10,mf=.2,yS=1;class MS{constructor(t,e,n){this.fixed=t,this.render=e,this.beginFrame=n}stats={fps:0,frameMs:0,simMs:0,renderMs:0,steps:0,lateMs:0,workMs:0};frameStart=0;afterFrame=null;endFrame=null;simulate=!0;holdUntil=0;holdScale=1;slow=1;realDt=0;accumulator=0;dropBacklog=!1;last=0;running=!1;token=0;rafId=0;fpsSmooth=0;start(){this.running||(this.running=!0,this.token++,this.last=performance.now(),this.schedule())}stop(){this.running=!1,this.token++,cancelAnimationFrame(this.rafId)}schedule(){if(!this.running)return;const t=this.token;this.rafId=requestAnimationFrame(e=>{t===this.token&&this.frame(e)})}frame(t){if(!this.running)return;this.schedule();const e=t-this.last;this.last=t;const n=performance.now();this.stats.lateMs=n-t,this.step(e),this.stats.workMs=performance.now()-n,this.afterFrame?.()}hold(t,e=.05){const n=performance.now();this.dropBacklog=!0,n>=this.holdUntil?this.holdScale=e:this.holdScale=Math.min(this.holdScale,e),this.holdUntil=Math.max(this.holdUntil,n+t)}get holding(){return performance.now()<this.holdUntil}get scale(){return(performance.now()<this.holdUntil?this.holdScale:1)*this.slow}advance(t){this.step(t)}step(t){this.frameStart=performance.now();const e=t,n=Math.round(t/(qn*1e3));if(n>=1&&n<=pf&&Math.abs(t-n*qn*1e3)<yS&&(t=n*qn*1e3),this.realDt=Math.min(t,250)/1e3,this.dropBacklog&&(this.dropBacklog=!1,this.accumulator%=qn),this.simulate){const f=performance.now()<this.holdUntil?this.holdScale:1;this.accumulator+=Math.min(t,250)/1e3*f,this.beginFrame?.()}else this.accumulator=0;const s=performance.now();let r=0;const o=qn*Math.max(.01,Math.min(1,this.slow));for(this.accumulator>mf&&(this.accumulator=mf);this.simulate&&this.accumulator>=qn&&r<pf;){if(this.fixed(o),this.accumulator-=qn,r++,this.dropBacklog){this.dropBacklog=!1,this.accumulator=Math.max(0,this.accumulator)%qn;break}if(performance.now()-s>xS)break}const a=performance.now()-s,l=performance.now();this.render(Math.min(1,this.accumulator/qn));const c=performance.now()-l;this.simulate&&this.endFrame?.();const u=this.stats,h=e>0?1e3/e:0;this.fpsSmooth=this.fpsSmooth===0?h:this.fpsSmooth*.9+h*.1,u.fps=this.fpsSmooth,u.frameMs=e,u.simMs=a,u.renderMs=c,u.steps=r}}[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(i=>`Key${i}`),..."0123456789".split("").map(i=>`Digit${i}`),..."0123456789".split("").map(i=>`Numpad${i}`),...Array.from({length:12},(i,t)=>`F${t+1}`)];const SS={sens:{min:.25,max:3,step:.05},fov:{min:70,max:110,step:1},volume:{min:0,max:1,step:.05},volMusic:{min:0,max:1,step:.05},volWeapons:{min:0,max:1,step:.05},volMovement:{min:0,max:1,step:.05},volEnemies:{min:0,max:1,step:.05},volWorld:{min:0,max:1,step:.05},volVoice:{min:0,max:1,step:.05},volUi:{min:0,max:1,step:.05},fsrTarget:{min:1,max:2,step:.05},hud:{min:.7,max:1.4,step:.05}},yd={preset:[0,1,2,3,4],resolution:[0,.5,.6,.75,.9,1,1.25,1.5],frameGen:[0,1],fsr:[0,1],fsrMode:[0,1,2,3,4],frameGenMult:[2,3,4,5,6],aa:[4,2,0],effects:[0,1,2,3],nikolai:[0,1,2,3]},bS=i=>i in yd,Mc={sens:1,fov:90,volume:1,hud:1,volMusic:.6,volWeapons:1,volMovement:1,volEnemies:1,volWorld:1,volVoice:1,volUi:1,preset:3,resolution:1,frameGen:0,aa:2,fsr:0,fsrMode:2,fsrTarget:1,frameGenMult:2,effects:2,nikolai:2},wS=["resolution","aa","fsr","fsrMode","fsrTarget","frameGen","frameGenMult","effects"],ES="sanguine.settings";function TS(i,t){const e=typeof i=="number"&&Number.isFinite(i)?i:Mc[t];if(bS(t)){const s=yd[t];return s.reduce((r,o)=>Math.abs(o-e)<Math.abs(r-e)?o:r,s[0])}const n=SS[t];return Math.min(n.max,Math.max(n.min,e))}const AS=new Set;function RS(){const i={...Mc};try{const t=JSON.parse(localStorage.getItem(ES)??"{}"),e=typeof t.v=="number"?t.v:0;if(e<2&&delete t.resolution,e<5)for(const n of[...wS,"preset"])delete t[n];for(const n of Object.keys(Mc))typeof t[n]=="number"&&AS.add(n),i[n]=TS(t[n],n)}catch{}return i}RS();const CS=new Jt(0,0,0,0),PS={value:CS},LS={value:0},DS=`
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
`,sr=1024,wo=512;function cl(i){return i<0?0:i>255?255:i}function IS(){const i=ex();if(i)return i.mapping=dr,i.colorSpace=Le,i;if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=sr,t.height=wo;const e=t.getContext("2d");if(!e)return null;const n=e.createImageData(sr,wo),s=.62,r=.54;for(let a=0;a<wo;a++){const l=a/wo;for(let c=0;c<sr;c++){const u=c/sr,h=1-Math.abs(l-.5)*2,f=Math.max(0,1-l*2);let d=10+h*h*46,m=10+h*h*16,_=14+f*20+h*h*14,g=Math.abs(u-s);g>.5&&(g=1-g);const p=l-r,y=Math.exp(-(g*g)/.012-p*p/.004);d+=y*210,m+=y*74,_+=y*28;const x=Math.sin(l*Math.PI),v=ec(c*.55,a*2.1,5,64,91),M=Math.max(0,v-.48)*2.1*x,E=.25+y*1.5;d+=M*70*E,m+=M*40*E,_+=M*44*E;const b=(ec(c,a,2,128,7)-.5)*7,A=(a*sr+c)*4;n.data[A]=cl(d+b),n.data[A+1]=cl(m+b),n.data[A+2]=cl(_+b),n.data[A+3]=255}}e.putImageData(n,0,0);const o=new Fc(t);return o.mapping=dr,o.colorSpace=Le,o}function US(i){const t=IS();if(!t)return null;t.generateMipmaps=!1,t.minFilter=hn,t.mapping=wc;const e=new Go({map:t,side:ze,depthWrite:!1,fog:!1});e.onBeforeCompile=s=>{s.uniforms.uMist=PS,s.uniforms.uMistTime=LS,s.vertexShader=s.vertexShader.replace("void main() {",`varying vec3 vSkyDir;
void main() {
	vSkyDir = position;`).replace("#include <project_vertex>",`#include <project_vertex>
	gl_Position.z = gl_Position.w;`),s.fragmentShader=s.fragmentShader.replace("void main() {",`varying vec3 vSkyDir;
uniform vec4 uMist;
uniform float uMistTime;
${DS}
void main() {`).replace("#include <fog_fragment>",`#include <fog_fragment>
	if (uMist.w > 0.0) {
		vec3 sd = normalize(vSkyDir);
		float sn = mistFbm(vec3(sd.x * 3.0, sd.y * 4.5, sd.z * 3.0) + vec3(uMistTime * 0.05, 0.0, uMistTime * 0.02));
		float sm = mistFbm(vec3(sd.x * 7.0, sd.y * 9.0, sd.z * 7.0) + vec3(uMistTime * 0.11, 0.0, uMistTime * 0.05));
		vec3 sc = uMist.rgb * mix(1.0, 0.7, smoothstep(0.02, 0.75, sd.y));
		sc = mix(sc * 0.8, sc * 1.25, smoothstep(0.35, 0.8, sn)) * (0.9 + 0.2 * sm);
		gl_FragColor.rgb = mix(uMist.rgb, sc, smoothstep(0.0, 0.14, abs(sd.y) + 0.02));
	}`).replace("#include <map_fragment>",`vec4 sampledDiffuseColor = texture2D( map, equirectUv( normalize( vSkyDir ) ) );
diffuseColor *= sampledDiffuseColor;`)};const n=new Xe(new Qn(2,2,2),e);return n.name="sky",n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.raycast=()=>{},n.renderOrder=1e6,n.onBeforeRender=(s,r,o)=>{n.matrixWorld.makeTranslation(o.matrixWorld.elements[12],o.matrixWorld.elements[13],o.matrixWorld.elements[14]),n.modelViewMatrix.multiplyMatrices(o.matrixWorldInverse,n.matrixWorld)},i.background=null,i.add(n),n}function NS(i,t,e,n){const s=i.attributes.position.array;for(let r=0;r<s.length;r+=3)s[r]=s[r]+t,s[r+1]=s[r+1]+e,s[r+2]=s[r+2]+n;i.boundingBox=null,i.boundingSphere=null}function FS(i,t){const{x:e,y:n,z:s,w:r,h:o,d:a}=i,l=new Qn(r,o,a),c=sx(t),u=l.attributes.uv,h=[[a,o],[a,o],[r,a],[r,a],[r,o],[r,o]];for(let f=0;f<6;f++){const d=h[f],m=d[0]*c,_=d[1]*c;for(let g=0;g<4;g++){const p=f*4+g;u.setXY(p,u.getX(p)*m,u.getY(p)*_)}}return u.needsUpdate=!0,NS(l,e,n,s),{geometry:l,surface:t}}const BS={floor:"tile",wall:"concrete",chute:"concrete",platform:"panel",accent:"accent",hazard:"hazard"};class OS extends ac{type="brush";surface="wall";constructor(t){super(t);const e=id(t.props,"size",[1,1,1]);this.size.set(e[0],e[1],e[2]),this.surface=bs(t.props,"surface","wall"),this.solid=rc(t.props,"solid",!0),this.visible=rc(t.props,"visible",!0)}get material(){return BS[this.surface]??"concrete"}surfaceAt(){return this.material}bakeKey(){return`b|${this.surface}|${this.size.x}|${this.size.y}|${this.size.z}|${this.visible?1:0}`}buildParts(){return this.visible?[FS({x:0,y:0,z:0,w:this.size.x,h:this.size.y,d:this.size.z},this.material)]:[]}collisionBoxes(){return this.solid?[{x:0,y:0,z:0,w:this.size.x,h:this.size.y,d:this.size.z}]:[]}scalableAxes(){return[!0,!0,!0]}minSize(){return[.5,.5,.5]}get displayName(){return this.name||`${this.surface} brush`}serializeProps(){const t={size:[Po(this.size.x),Po(this.size.y),Po(this.size.z)],surface:this.surface};return this.solid||(t.solid=!1),this.visible||(t.visible=!1),t}}const ur=Po,ul=new P,gf=new P;class zS extends qo{type="spawn";get yaw(){return ul.set(0,0,-1).applyQuaternion(this.object.quaternion),Math.atan2(-ul.x,-ul.z)}}class kS extends qo{type="trigger";isStatic=!1;needsUpdate=!0;size=new P(4,4,4);event="";once=!1;interact="";armOn="";on="";inside=!1;spent=!1;spend(){this.spent=!0}armed=!0;unarm=null;unon=null;aabb=new oe;constructor(t){super(t);const e=id(t.props,"size",[4,4,4]);this.size.set(e[0],e[1],e[2]),this.event=bs(t.props,"event",""),this.once=rc(t.props,"once",!1),this.interact=bs(t.props,"interact",""),this.armOn=bs(t.props,"armOn","").trim(),this.on=bs(t.props,"on","").trim(),this.armed=!this.armOn}onSpawn(){super.onSpawn(),this.armOn&&(this.unarm=this.world.events.on(this.armOn,()=>this.armed=!0)),this.on&&(this.unon=this.world.events.on(this.on,()=>{this.spent||!this.armed||(this.world.events.emit(this.eventName,{trigger:this,event:this.eventName}),this.once&&(this.spent=!0))}))}onDestroy(){this.unarm?.(),this.unarm=null,this.unon?.(),this.unon=null,super.onDestroy()}get usable(){return this.interact!==""&&this.inside&&!this.spent&&this.armed}use(){this.usable&&(this.world.events.emit(this.eventName,{trigger:this,event:this.eventName}),this.once&&(this.spent=!0))}get eventName(){return this.event||this.name||`trigger:${this.id}`}eventsFired(){return[this.eventName,`${this.eventName}:exit`]}eventsHeard(){return[...this.on?[this.on]:[],...this.armOn?[this.armOn]:[]]}onUpdate(t){if(this.spent||!this.armed||this.on)return;const e=this.object.position;this.aabb.min.set(e.x-this.size.x/2,e.y-this.size.y/2,e.z-this.size.z/2),this.aabb.max.set(e.x+this.size.x/2,e.y+this.size.y/2,e.z+this.size.z/2);const n=this.world.playerPosition;gf.set(n.x,n.y+.9,n.z);const s=this.aabb.containsPoint(n)||this.aabb.containsPoint(gf);if(s===this.inside||(this.inside=s,this.interact))return;const r={trigger:this,event:this.eventName};s?(this.world.events.emit(this.eventName,r),this.once&&(this.spent=!0)):this.world.events.emit(`${this.eventName}:exit`,r)}saveState(){const t=this.armOn!==""&&this.armed;return this.inside||this.spent||t?{inside:this.inside,spent:this.spent,...t?{armed:t}:{}}:void 0}loadState(t){const e=t;this.inside=e?.inside===!0,this.spent=e?.spent===!0,this.armOn&&(this.armed=e?.armed===!0)}serializeProps(){const t={size:[ur(this.size.x),ur(this.size.y),ur(this.size.z)]};return this.event&&(t.event=this.event),this.once&&(t.once=!0),this.interact&&(t.interact=this.interact),this.armOn&&(t.armOn=this.armOn),this.on&&(t.on=this.on),t}}class HS extends qo{type="light";kind="point";color=16777215;intensity=1;distance=0;light=null;source=null;constructor(t){super(t),this.kind=bs(t.props,"kind","point"),this.color=Na(t.props,"color",16777215),this.intensity=Na(t.props,"intensity",1),this.distance=Na(t.props,"distance",0)}onSpawn(){switch(this.kind){case"ambient":{const t=new Pt(this.color).multiplyScalar(1.3),e=new Pt(this.color).multiplyScalar(.62);this.light=new $p(t,e,this.intensity);break}case"directional":this.light=new Zp(this.color,this.intensity);break;default:{const t=this;this.source={position:this.object.position,get color(){return t.color},get intensity(){return t.intensity},get distance(){return t.distance}},this.world.lights.register(this.source),this.world.scene.add(this.object);return}}this.object.add(this.light),this.world.scene.add(this.object)}onDestroy(){this.source&&this.world.lights.unregister(this.source),this.world.scene.remove(this.object),this.light?.dispose()}serializeProps(){const t={kind:this.kind,color:this.color,intensity:ur(this.intensity)};return this.kind==="point"&&this.distance&&(t.distance=ur(this.distance)),t}}function VS(){bo("brush",i=>new OS(i),{unbaked:Sx}),bo("spawn",i=>new zS(i)),bo("trigger",i=>new kS(i)),bo("light",i=>new HS(i))}VS();const vi=new zv({antialias:!0});vi.setPixelRatio(Math.min(devicePixelRatio,2));vi.setSize(innerWidth,innerHeight);document.body.appendChild(vi.domElement);const Gi=new nn(70,innerWidth/innerHeight,.1,400);addEventListener("resize",()=>{vi.setSize(innerWidth,innerHeight),Gi.aspect=innerWidth/innerHeight,Gi.updateProjectionMatrix()});const De=new Kc;_x(vi);US(De.scene);De.scene.add(De.statics.depthScene);vi.domElement.addEventListener("webglcontextrestored",()=>{De.statics.invalidateRender(),De.batches.invalidateRender()});const GS=new Gv(vi,De.scene),ai=(i,t,e="wall")=>({type:"brush",pos:i,props:{size:t,surface:e}}),WS={name:"example",version:1,entities:[{type:"spawn",pos:[0,1,12]},ai([0,-.5,0],[40,1,40],"floor"),ai([0,3,-20],[40,6,1]),ai([-20,3,0],[1,6,40]),ai([20,3,0],[1,6,40]),ai([-6,2.5,-4],[2,5,2],"accent"),ai([6,2.5,-4],[2,5,2],"accent"),ai([0,3,-12],[10,.5,4],"platform"),ai([0,.05,4],[6,.1,6],"hazard"),{type:"light",pos:[0,8,0],props:{kind:"point",color:16762250,intensity:40,distance:30}},{type:"light",pos:[0,0,0],props:{kind:"ambient",color:8949928,intensity:.6}},{type:"light",pos:[10,20,8],props:{kind:"directional",color:16777215,intensity:1.4}}]};De.load(WS);let _f=!1;De.particles.register("smoke",{layers:[{style:"smoke",model:"smoke",rate:9,shape:"disc",radius:.3,dir:[0,1,0],speed:2.4,spread:.12,life:5,size:.7,grow:4.5,alpha:.42,color:3815478,colorEnd:5657166,drag:.35,gravity:-.15,turbulence:.9,turbulenceFreq:.35,spin:.4}]});De.particles.register("sparks",{layers:[{style:"streak",count:24,speed:9,spread:.9,life:.6,size:.05,color:16760944,gravity:14,drag:1.2}]});const XS=De.particles.emitter("smoke");XS.position.set(6,5,-4);let hl=0;const qS=document.getElementById("info");let rr=0;const Sc=new MS(i=>{rr+=i,De.update(i),hl-=i,hl<=0&&(hl=1.2,De.particles.fire("sparks",new P(-6,5,-4),{dir:new P(0,1,0)}))},()=>{Gi.position.set(Math.sin(rr*.15)*16,6,Math.cos(rr*.15)*16),Gi.lookAt(0,2,-4),De.updateLod(Gi.position),De.particles.update(Sc.stats.frameMs/1e3,Gi),ix(rr),vx(rr),vi.render(De.scene,Gi),_f||(_f=GS.adopt()),qS.textContent=`${Sc.stats.fps.toFixed(0)} fps · ${De.renderTriangles} level triangles · ${Object.values(De.particles.live()).reduce((i,t)=>i+t,0)} particles`});Sc.start();
