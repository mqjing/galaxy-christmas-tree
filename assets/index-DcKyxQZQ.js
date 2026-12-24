(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function i(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(n){if(n.ep)return;n.ep=!0;const s=i(n);fetch(n.href,s)}})();(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const n of r)if(n.type==="childList")for(const s of n.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function e(r){const n={};return r.integrity&&(n.integrity=r.integrity),r.referrerPolicy&&(n.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?n.credentials="include":r.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(r){if(r.ep)return;r.ep=!0;const n=e(r);fetch(r.href,n)}})();/**
* @license
* Copyright 2010-2024 Three.js Authors
* SPDX-License-Identifier: MIT
*/const Kh="170",V1=0,gd=1,G1=2,Nm=1,W1=2,Sr=3,tn=0,di=1,Ni=2,Qr=0,ms=1,Pr=2,_d=3,vd=4,X1=5,xn=100,j1=101,Y1=102,q1=103,K1=104,$1=200,Z1=201,J1=202,Q1=203,Dc=204,Nc=205,e_=206,t_=207,i_=208,r_=209,n_=210,s_=211,a_=212,o_=213,l_=214,kc=0,Fc=1,Oc=2,Ms=3,Bc=4,zc=5,Hc=6,Vc=7,km=0,c_=1,h_=2,Lr=0,u_=1,d_=2,f_=3,p_=4,m_=5,g_=6,__=7,Fm=300,Ss=301,bs=302,Gc=303,Wc=304,nl=306,Xc=1e3,Er=1001,jc=1002,Si=1003,v_=1004,$a=1005,ui=1006,Ul=1007,Tr=1008,or=1009,Om=1010,Bm=1011,Ra=1012,$h=1013,Un=1014,nr=1015,zs=1016,Zh=1017,Jh=1018,ws=1020,zm=35902,Hm=1021,Vm=1022,ki=1023,Gm=1024,Wm=1025,gs=1026,Es=1027,Xm=1028,Qh=1029,jm=1030,eu=1031,tu=1033,No=33776,ko=33777,Fo=33778,Oo=33779,Yc=35840,qc=35841,Kc=35842,$c=35843,Zc=36196,Jc=37492,Qc=37496,eh=37808,th=37809,ih=37810,rh=37811,nh=37812,sh=37813,ah=37814,oh=37815,lh=37816,ch=37817,hh=37818,uh=37819,dh=37820,fh=37821,Bo=36492,ph=36494,mh=36495,Ym=36283,gh=36284,_h=36285,vh=36286,x_=3200,y_=3201,M_=0,S_=1,Zr="",si="srgb",Hs="srgb-linear",sl="linear",it="srgb",Wn=7680,xd=519,b_=512,w_=513,E_=514,qm=515,T_=516,A_=517,C_=518,R_=519,yd=35044,P_=35048,Ar="300 es",Cr=2e3,Xo=2001;class Vs{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const n=r.indexOf(i);n!==-1&&r.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let n=0,s=r.length;n<s;n++)r[n].call(this,e);e.target=null}}}const qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Md=1234567;const Sa=Math.PI/180,Pa=180/Math.PI;function Gs(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(qt[t&255]+qt[t>>8&255]+qt[t>>16&255]+qt[t>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[i&63|128]+qt[i>>8&255]+"-"+qt[i>>16&255]+qt[i>>24&255]+qt[r&255]+qt[r>>8&255]+qt[r>>16&255]+qt[r>>24&255]).toLowerCase()}function ai(t,e,i){return Math.max(e,Math.min(i,t))}function iu(t,e){return(t%e+e)%e}function L_(t,e,i,r,n){return r+(t-e)*(n-r)/(i-e)}function I_(t,e,i){return t!==e?(i-t)/(e-t):0}function ba(t,e,i){return(1-i)*t+i*e}function U_(t,e,i,r){return ba(t,e,1-Math.exp(-i*r))}function D_(t,e=1){return e-Math.abs(iu(t,e*2)-e)}function N_(t,e,i){return t<=e?0:t>=i?1:(t=(t-e)/(i-e),t*t*(3-2*t))}function k_(t,e,i){return t<=e?0:t>=i?1:(t=(t-e)/(i-e),t*t*t*(t*(t*6-15)+10))}function F_(t,e){return t+Math.floor(Math.random()*(e-t+1))}function O_(t,e){return t+Math.random()*(e-t)}function B_(t){return t*(.5-Math.random())}function z_(t){t!==void 0&&(Md=t);let e=Md+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function H_(t){return t*Sa}function V_(t){return t*Pa}function G_(t){return(t&t-1)===0&&t!==0}function W_(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function X_(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function j_(t,e,i,r,n){const s=Math.cos,a=Math.sin,o=s(i/2),l=a(i/2),c=s((e+r)/2),h=a((e+r)/2),u=s((e-r)/2),d=a((e-r)/2),f=s((r-e)/2),g=a((r-e)/2);switch(n){case"XYX":t.set(o*h,l*u,l*d,o*c);break;case"YZY":t.set(l*d,o*h,l*u,o*c);break;case"ZXZ":t.set(l*u,l*d,o*h,o*c);break;case"XZX":t.set(o*h,l*g,l*f,o*c);break;case"YXY":t.set(l*f,o*h,l*g,o*c);break;case"ZYZ":t.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function hs(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function ti(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const En={DEG2RAD:Sa,RAD2DEG:Pa,generateUUID:Gs,clamp:ai,euclideanModulo:iu,mapLinear:L_,inverseLerp:I_,lerp:ba,damp:U_,pingpong:D_,smoothstep:N_,smootherstep:k_,randInt:F_,randFloat:O_,randFloatSpread:B_,seededRandom:z_,degToRad:H_,radToDeg:V_,isPowerOfTwo:G_,ceilPowerOfTwo:W_,floorPowerOfTwo:X_,setQuaternionFromProperEuler:j_,normalize:ti,denormalize:hs};class ze{constructor(e=0,i=0){ze.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,n=e.elements;return this.x=n[0]*i+n[3]*r+n[6],this.y=n[1]*i+n[4]*r+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(ai(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),n=Math.sin(i),s=this.x-e.x,a=this.y-e.y;return this.x=s*r-a*n+e.x,this.y=s*n+a*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ke{constructor(e,i,r,n,s,a,o,l,c){ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,n,s,a,o,l,c)}set(e,i,r,n,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=i,h[4]=s,h[5]=l,h[6]=r,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,n=i.elements,s=this.elements,a=r[0],o=r[3],l=r[6],c=r[1],h=r[4],u=r[7],d=r[2],f=r[5],g=r[8],v=n[0],m=n[3],p=n[6],b=n[1],x=n[4],_=n[7],C=n[2],M=n[5],w=n[8];return s[0]=a*v+o*b+l*C,s[3]=a*m+o*x+l*M,s[6]=a*p+o*_+l*w,s[1]=c*v+h*b+u*C,s[4]=c*m+h*x+u*M,s[7]=c*p+h*_+u*w,s[2]=d*v+f*b+g*C,s[5]=d*m+f*x+g*M,s[8]=d*p+f*_+g*w,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return i*a*h-i*o*c-r*s*h+r*o*l+n*s*c-n*a*l}invert(){const e=this.elements,i=e[0],r=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,g=i*u+r*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(n*c-h*r)*v,e[2]=(o*r-n*a)*v,e[3]=d*v,e[4]=(h*i-n*l)*v,e[5]=(n*s-o*i)*v,e[6]=f*v,e[7]=(r*l-c*i)*v,e[8]=(a*i-r*s)*v,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,n,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(r*l,r*c,-r*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+i,0,0,1),this}scale(e,i){return this.premultiply(Dl.makeScale(e,i)),this}rotate(e){return this.premultiply(Dl.makeRotation(-e)),this}translate(e,i){return this.premultiply(Dl.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let n=0;n<9;n++)if(i[n]!==r[n])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Dl=new ke;function Km(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function jo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Y_(){const t=jo("canvas");return t.style.display="block",t}const Sd={};function ma(t){t in Sd||(Sd[t]=!0,console.warn(t))}function q_(t,e,i){return new Promise(function(r,n){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:n();break;case t.TIMEOUT_EXPIRED:setTimeout(s,i);break;default:r()}}setTimeout(s,i)})}function K_(t){const e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function $_(t){const e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const qe={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(t,e,i){return this.enabled===!1||e===i||!e||!i||(this.spaces[e].transfer===it&&(t.r=Ir(t.r),t.g=Ir(t.g),t.b=Ir(t.b)),this.spaces[e].primaries!==this.spaces[i].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===it&&(t.r=_s(t.r),t.g=_s(t.g),t.b=_s(t.b))),t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===Zr?sl:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,i){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function Ir(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function _s(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}const bd=[.64,.33,.3,.6,.15,.06],wd=[.2126,.7152,.0722],Ed=[.3127,.329],Td=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ad=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qe.define({[Hs]:{primaries:bd,whitePoint:Ed,transfer:sl,toXYZ:Td,fromXYZ:Ad,luminanceCoefficients:wd,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:bd,whitePoint:Ed,transfer:it,toXYZ:Td,fromXYZ:Ad,luminanceCoefficients:wd,outputColorSpaceConfig:{drawingBufferColorSpace:si}}});let Xn;class Z_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Xn===void 0&&(Xn=jo("canvas")),Xn.width=e.width,Xn.height=e.height;const r=Xn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Xn}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=jo("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const n=r.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Ir(s[a]/255)*255;return r.putImageData(n,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ir(i[r]/255)*255):i[r]=Ir(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let J_=0;class $m{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:J_++}),this.uuid=Gs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Nl(n[a].image)):s.push(Nl(n[a]))}else s=Nl(n);r.url=s}return i||(e.images[this.uuid]=r),r}}function Nl(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Z_.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Q_=0;class Xt extends Vs{constructor(e=Xt.DEFAULT_IMAGE,i=Xt.DEFAULT_MAPPING,r=Er,n=Er,s=ui,a=Tr,o=ki,l=or,c=Xt.DEFAULT_ANISOTROPY,h=Zr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Q_++}),this.uuid=Gs(),this.name="",this.source=new $m(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xc:e.x=e.x-Math.floor(e.x);break;case Er:e.x=e.x<0?0:1;break;case jc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xc:e.y=e.y-Math.floor(e.y);break;case Er:e.y=e.y<0?0:1;break;case jc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Fm;Xt.DEFAULT_ANISOTROPY=1;class At{constructor(e=0,i=0,r=0,n=1){At.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,n){return this.x=e,this.y=i,this.z=r,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*i+a[4]*r+a[8]*n+a[12]*s,this.y=a[1]*i+a[5]*r+a[9]*n+a[13]*s,this.z=a[2]*i+a[6]*r+a[10]*n+a[14]*s,this.w=a[3]*i+a[7]*r+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,n,s;const a=e.elements,o=a[0],l=a[4],c=a[8],h=a[1],u=a[5],d=a[9],f=a[2],g=a[6],v=a[10];if(Math.abs(l-h)<.01&&Math.abs(c-f)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+f)<.1&&Math.abs(d+g)<.1&&Math.abs(o+u+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const p=(o+1)/2,b=(u+1)/2,x=(v+1)/2,_=(l+h)/4,C=(c+f)/4,M=(d+g)/4;return p>b&&p>x?p<.01?(r=0,n=.707106781,s=.707106781):(r=Math.sqrt(p),n=_/r,s=C/r):b>x?b<.01?(r=.707106781,n=0,s=.707106781):(n=Math.sqrt(b),r=_/n,s=M/n):x<.01?(r=.707106781,n=.707106781,s=0):(s=Math.sqrt(x),r=C/s,n=M/s),this.set(r,n,s,i),this}let m=Math.sqrt((g-d)*(g-d)+(c-f)*(c-f)+(h-l)*(h-l));return Math.abs(m)<.001&&(m=1),this.x=(g-d)/m,this.y=(c-f)/m,this.z=(h-l)/m,this.w=Math.acos((o+u+v-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this.w=Math.max(e.w,Math.min(i.w,this.w)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this.w=Math.max(e,Math.min(i,this.w)),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ev extends Vs{constructor(e=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new At(0,0,e,i),this.scissorTest=!1,this.viewport=new At(0,0,e,i);const n={width:e,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const s=new Xt(n,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);s.flipY=!1,s.generateMipmaps=r.generateMipmaps,s.internalFormat=r.internalFormat,this.textures=[];const a=r.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=i,this.textures[n].image.depth=r;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,n=e.textures.length;r<n;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const i=Object.assign({},e.texture.image);return this.texture.source=new $m(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rn extends ev{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Zm extends Xt{constructor(e=null,i=1,r=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:n},this.magFilter=Si,this.minFilter=Si,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class tv extends Xt{constructor(e=null,i=1,r=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:n},this.magFilter=Si,this.minFilter=Si,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ka{constructor(e=0,i=0,r=0,n=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=n}static slerpFlat(e,i,r,n,s,a,o){let l=r[n+0],c=r[n+1],h=r[n+2],u=r[n+3];const d=s[a+0],f=s[a+1],g=s[a+2],v=s[a+3];if(o===0){e[i+0]=l,e[i+1]=c,e[i+2]=h,e[i+3]=u;return}if(o===1){e[i+0]=d,e[i+1]=f,e[i+2]=g,e[i+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*v,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const C=Math.sqrt(x),M=Math.atan2(C,p*b);m=Math.sin(m*M)/C,o=Math.sin(o*M)/C}const _=o*b;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+v*_,m===1-o){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[i]=l,e[i+1]=c,e[i+2]=h,e[i+3]=u}static multiplyQuaternionsFlat(e,i,r,n,s,a){const o=r[n],l=r[n+1],c=r[n+2],h=r[n+3],u=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return e[i]=o*g+h*u+l*f-c*d,e[i+1]=l*g+h*d+c*u-o*f,e[i+2]=c*g+h*f+o*d-l*u,e[i+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,n){return this._x=e,this._y=i,this._z=r,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(r/2),h=o(n/2),u=o(s/2),d=l(r/2),f=l(n/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,n=Math.sin(r);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],n=i[4],s=i[8],a=i[1],o=i[5],l=i[9],c=i[2],h=i[6],u=i[10],d=r+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-n)*f}else if(r>o&&r>u){const f=2*Math.sqrt(1+r-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-r-u);this._w=(s-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-r-o);this._w=(a-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ai(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const n=Math.min(1,i/r);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,n=e._y,s=e._z,a=e._w,o=i._x,l=i._y,c=i._z,h=i._w;return this._x=r*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-r*c,this._z=s*h+a*c+r*l-n*o,this._w=a*h-r*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,n=this._y,s=this._z,a=this._w;let o=a*e._w+r*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=r,this._y=n,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-i;return this._w=f*a+i*this._w,this._x=f*r+i*this._x,this._y=f*n+i*this._y,this._z=f*s+i*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-i)*h)/c,d=Math.sin(i*h)/c;return this._w=a*u+this._w*d,this._x=r*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),n=Math.sqrt(1-r),s=Math.sqrt(r);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(i),s*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,i=0,r=0){U.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Cd.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Cd.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,n=this.z,s=e.elements;return this.x=s[0]*i+s[3]*r+s[6]*n,this.y=s[1]*i+s[4]*r+s[7]*n,this.z=s[2]*i+s[5]*r+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,n=this.z,s=e.elements,a=1/(s[3]*i+s[7]*r+s[11]*n+s[15]);return this.x=(s[0]*i+s[4]*r+s[8]*n+s[12])*a,this.y=(s[1]*i+s[5]*r+s[9]*n+s[13])*a,this.z=(s[2]*i+s[6]*r+s[10]*n+s[14])*a,this}applyQuaternion(e){const i=this.x,r=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*r),h=2*(o*i-s*n),u=2*(s*r-a*i);return this.x=i+l*c+a*u-o*h,this.y=r+l*h+o*c-s*u,this.z=n+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,n=this.z,s=e.elements;return this.x=s[0]*i+s[4]*r+s[8]*n,this.y=s[1]*i+s[5]*r+s[9]*n,this.z=s[2]*i+s[6]*r+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,n=e.y,s=e.z,a=i.x,o=i.y,l=i.z;return this.x=n*l-s*o,this.y=s*a-r*l,this.z=r*o-n*a,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return kl.copy(this).projectOnVector(e),this.sub(kl)}reflect(e){return this.sub(kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(ai(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,n=this.z-e.z;return i*i+r*r+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const n=Math.sin(i)*e;return this.x=n*Math.sin(r),this.y=Math.cos(i)*e,this.z=n*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=n,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const kl=new U,Cd=new ka;class Fa{constructor(e=new U(1/0,1/0,1/0),i=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Vi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Vi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Vi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const s=r.getAttribute("position");if(i===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vi):Vi.fromBufferAttribute(s,a),Vi.applyMatrix4(e.matrixWorld),this.expandByPoint(Vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Za.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Za.copy(r.boundingBox)),Za.applyMatrix4(e.matrixWorld),this.union(Za)}const n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vi),Vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(aa),Ja.subVectors(this.max,aa),jn.subVectors(e.a,aa),Yn.subVectors(e.b,aa),qn.subVectors(e.c,aa),Br.subVectors(Yn,jn),zr.subVectors(qn,Yn),hn.subVectors(jn,qn);let i=[0,-Br.z,Br.y,0,-zr.z,zr.y,0,-hn.z,hn.y,Br.z,0,-Br.x,zr.z,0,-zr.x,hn.z,0,-hn.x,-Br.y,Br.x,0,-zr.y,zr.x,0,-hn.y,hn.x,0];return!Fl(i,jn,Yn,qn,Ja)||(i=[1,0,0,0,1,0,0,0,1],!Fl(i,jn,Yn,qn,Ja))?!1:(Qa.crossVectors(Br,zr),i=[Qa.x,Qa.y,Qa.z],Fl(i,jn,Yn,qn,Ja))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const mr=[new U,new U,new U,new U,new U,new U,new U,new U],Vi=new U,Za=new Fa,jn=new U,Yn=new U,qn=new U,Br=new U,zr=new U,hn=new U,aa=new U,Ja=new U,Qa=new U,un=new U;function Fl(t,e,i,r,n){for(let s=0,a=t.length-3;s<=a;s+=3){un.fromArray(t,s);const o=n.x*Math.abs(un.x)+n.y*Math.abs(un.y)+n.z*Math.abs(un.z),l=e.dot(un),c=i.dot(un),h=r.dot(un);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const iv=new Fa,oa=new U,Ol=new U;class al{constructor(e=new U,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):iv.setFromPoints(e).getCenter(r);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,r.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oa.subVectors(e,this.center);const i=oa.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),n=(r-this.radius)*.5;this.center.addScaledVector(oa,n/r),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oa.copy(e.center).add(Ol)),this.expandByPoint(oa.copy(e.center).sub(Ol))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const gr=new U,Bl=new U,eo=new U,Hr=new U,zl=new U,to=new U,Hl=new U;class ol{constructor(e=new U,i=new U(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gr)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=gr.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(gr.copy(this.origin).addScaledVector(this.direction,i),gr.distanceToSquared(e))}distanceSqToSegment(e,i,r,n){Bl.copy(e).add(i).multiplyScalar(.5),eo.copy(i).sub(e).normalize(),Hr.copy(this.origin).sub(Bl);const s=e.distanceTo(i)*.5,a=-this.direction.dot(eo),o=Hr.dot(this.direction),l=-Hr.dot(eo),c=Hr.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return r&&r.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Bl).addScaledVector(eo,d),f}intersectSphere(e,i){gr.subVectors(e.center,this.origin);const r=gr.dot(this.direction),n=gr.dot(gr)-r*r,s=e.radius*e.radius;if(n>s)return null;const a=Math.sqrt(s-n),o=r-a,l=r+a;return l<0?null:o<0?this.at(l,i):this.at(o,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,n,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(r=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(r=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),r>a||s>n||((s>r||isNaN(r))&&(r=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),r>l||o>n)||((o>r||r!==r)&&(r=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(r>=0?r:n,i)}intersectsBox(e){return this.intersectBox(e,gr)!==null}intersectTriangle(e,i,r,n,s){zl.subVectors(i,e),to.subVectors(r,e),Hl.crossVectors(zl,to);let a=this.direction.dot(Hl),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hr.subVectors(this.origin,e);const l=o*this.direction.dot(to.crossVectors(Hr,to));if(l<0)return null;const c=o*this.direction.dot(zl.cross(Hr));if(c<0||l+c>a)return null;const h=-o*Hr.dot(Hl);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yt{constructor(e,i,r,n,s,a,o,l,c,h,u,d,f,g,v,m){yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,n,s,a,o,l,c,h,u,d,f,g,v,m)}set(e,i,r,n,s,a,o,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=i,p[8]=r,p[12]=n,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yt().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,n=1/Kn.setFromMatrixColumn(e,0).length(),s=1/Kn.setFromMatrixColumn(e,1).length(),a=1/Kn.setFromMatrixColumn(e,2).length();return i[0]=r[0]*n,i[1]=r[1]*n,i[2]=r[2]*n,i[3]=0,i[4]=r[4]*s,i[5]=r[5]*s,i[6]=r[6]*s,i[7]=0,i[8]=r[8]*a,i[9]=r[9]*a,i[10]=r[10]*a,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,n=e.y,s=e.z,a=Math.cos(r),o=Math.sin(r),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=a*h,f=a*u,g=o*h,v=o*u;i[0]=l*h,i[4]=-l*u,i[8]=c,i[1]=f+g*c,i[5]=d-v*c,i[9]=-o*l,i[2]=v-d*c,i[6]=g+f*c,i[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;i[0]=d+v*o,i[4]=g*o-f,i[8]=a*c,i[1]=a*u,i[5]=a*h,i[9]=-o,i[2]=f*o-g,i[6]=v+d*o,i[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;i[0]=d-v*o,i[4]=-a*u,i[8]=g+f*o,i[1]=f+g*o,i[5]=a*h,i[9]=v-d*o,i[2]=-a*c,i[6]=o,i[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,g=o*h,v=o*u;i[0]=l*h,i[4]=g*c-f,i[8]=d*c+v,i[1]=l*u,i[5]=v*c+d,i[9]=f*c-g,i[2]=-c,i[6]=o*l,i[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,g=o*l,v=o*c;i[0]=l*h,i[4]=v-d*u,i[8]=g*u+f,i[1]=u,i[5]=a*h,i[9]=-o*h,i[2]=-c*h,i[6]=f*u+g,i[10]=d-v*u}else if(e.order==="XZY"){const d=a*l,f=a*c,g=o*l,v=o*c;i[0]=l*h,i[4]=-u,i[8]=c*h,i[1]=d*u+v,i[5]=a*h,i[9]=f*u-g,i[2]=g*u-f,i[6]=o*h,i[10]=v*u+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rv,e,nv)}lookAt(e,i,r){const n=this.elements;return mi.subVectors(e,i),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Vr.crossVectors(r,mi),Vr.lengthSq()===0&&(Math.abs(r.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Vr.crossVectors(r,mi)),Vr.normalize(),io.crossVectors(mi,Vr),n[0]=Vr.x,n[4]=io.x,n[8]=mi.x,n[1]=Vr.y,n[5]=io.y,n[9]=mi.y,n[2]=Vr.z,n[6]=io.z,n[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,n=i.elements,s=this.elements,a=r[0],o=r[4],l=r[8],c=r[12],h=r[1],u=r[5],d=r[9],f=r[13],g=r[2],v=r[6],m=r[10],p=r[14],b=r[3],x=r[7],_=r[11],C=r[15],M=n[0],w=n[4],A=n[8],S=n[12],y=n[1],R=n[5],L=n[9],I=n[13],k=n[2],j=n[6],W=n[10],Z=n[14],G=n[3],te=n[7],he=n[11],Pe=n[15];return s[0]=a*M+o*y+l*k+c*G,s[4]=a*w+o*R+l*j+c*te,s[8]=a*A+o*L+l*W+c*he,s[12]=a*S+o*I+l*Z+c*Pe,s[1]=h*M+u*y+d*k+f*G,s[5]=h*w+u*R+d*j+f*te,s[9]=h*A+u*L+d*W+f*he,s[13]=h*S+u*I+d*Z+f*Pe,s[2]=g*M+v*y+m*k+p*G,s[6]=g*w+v*R+m*j+p*te,s[10]=g*A+v*L+m*W+p*he,s[14]=g*S+v*I+m*Z+p*Pe,s[3]=b*M+x*y+_*k+C*G,s[7]=b*w+x*R+_*j+C*te,s[11]=b*A+x*L+_*W+C*he,s[15]=b*S+x*I+_*Z+C*Pe,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*l*u-n*c*u-s*o*d+r*c*d+n*o*f-r*l*f)+v*(+i*l*f-i*c*d+s*a*d-n*a*f+n*c*h-s*l*h)+m*(+i*c*u-i*o*f-s*a*u+r*a*f+s*o*h-r*c*h)+p*(-n*o*h-i*l*u+i*o*d+n*a*u-r*a*d+r*l*h)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=i,n[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],b=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,x=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,_=h*v*c-g*u*c+g*o*f-a*v*f-h*o*p+a*u*p,C=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,M=i*b+r*x+n*_+s*C;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/M;return e[0]=b*w,e[1]=(v*d*s-u*m*s-v*n*f+r*m*f+u*n*p-r*d*p)*w,e[2]=(o*m*s-v*l*s+v*n*c-r*m*c-o*n*p+r*l*p)*w,e[3]=(u*l*s-o*d*s-u*n*c+r*d*c+o*n*f-r*l*f)*w,e[4]=x*w,e[5]=(h*m*s-g*d*s+g*n*f-i*m*f-h*n*p+i*d*p)*w,e[6]=(g*l*s-a*m*s-g*n*c+i*m*c+a*n*p-i*l*p)*w,e[7]=(a*d*s-h*l*s+h*n*c-i*d*c-a*n*f+i*l*f)*w,e[8]=_*w,e[9]=(g*u*s-h*v*s-g*r*f+i*v*f+h*r*p-i*u*p)*w,e[10]=(a*v*s-g*o*s+g*r*c-i*v*c-a*r*p+i*o*p)*w,e[11]=(h*o*s-a*u*s-h*r*c+i*u*c+a*r*f-i*o*f)*w,e[12]=C*w,e[13]=(h*v*n-g*u*n+g*r*d-i*v*d-h*r*m+i*u*m)*w,e[14]=(g*o*n-a*v*n-g*r*l+i*v*l+a*r*m-i*o*m)*w,e[15]=(a*u*n-h*o*n+h*r*l-i*u*l-a*r*d+i*o*d)*w,this}scale(e){const i=this.elements,r=e.x,n=e.y,s=e.z;return i[0]*=r,i[4]*=n,i[8]*=s,i[1]*=r,i[5]*=n,i[9]*=s,i[2]*=r,i[6]*=n,i[10]*=s,i[3]*=r,i[7]*=n,i[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,n))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),n=Math.sin(i),s=1-r,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+r,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+r,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,n,s,a){return this.set(1,r,s,0,e,1,a,0,i,n,1,0,0,0,0,1),this}compose(e,i,r){const n=this.elements,s=i._x,a=i._y,o=i._z,l=i._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,g=s*u,v=a*h,m=a*u,p=o*u,b=l*c,x=l*h,_=l*u,C=r.x,M=r.y,w=r.z;return n[0]=(1-(v+p))*C,n[1]=(f+_)*C,n[2]=(g-x)*C,n[3]=0,n[4]=(f-_)*M,n[5]=(1-(d+p))*M,n[6]=(m+b)*M,n[7]=0,n[8]=(g+x)*w,n[9]=(m-b)*w,n[10]=(1-(d+v))*w,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,i,r){const n=this.elements;let s=Kn.set(n[0],n[1],n[2]).length();const a=Kn.set(n[4],n[5],n[6]).length(),o=Kn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],Gi.copy(this);const l=1/s,c=1/a,h=1/o;return Gi.elements[0]*=l,Gi.elements[1]*=l,Gi.elements[2]*=l,Gi.elements[4]*=c,Gi.elements[5]*=c,Gi.elements[6]*=c,Gi.elements[8]*=h,Gi.elements[9]*=h,Gi.elements[10]*=h,i.setFromRotationMatrix(Gi),r.x=s,r.y=a,r.z=o,this}makePerspective(e,i,r,n,s,a,o=Cr){const l=this.elements,c=2*s/(i-e),h=2*s/(r-n),u=(i+e)/(i-e),d=(r+n)/(r-n);let f,g;if(o===Cr)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Xo)f=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,i,r,n,s,a,o=Cr){const l=this.elements,c=1/(i-e),h=1/(r-n),u=1/(a-s),d=(i+e)*c,f=(r+n)*h;let g,v;if(o===Cr)g=(a+s)*u,v=-2*u;else if(o===Xo)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let n=0;n<16;n++)if(i[n]!==r[n])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const Kn=new U,Gi=new yt,rv=new U(0,0,0),nv=new U(1,1,1),Vr=new U,io=new U,mi=new U,Rd=new yt,Pd=new ka;class Ur{constructor(e=0,i=0,r=0,n=Ur.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,n=this._order){return this._x=e,this._y=i,this._z=r,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(i){case"XYZ":this._y=Math.asin(ai(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ai(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ai(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ai(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ai(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ai(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return Rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rd,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Pd.setFromEuler(this),this.setFromQuaternion(Pd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ur.DEFAULT_ORDER="XYZ";class ru{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let sv=0;const Ld=new U,$n=new ka,_r=new yt,ro=new U,la=new U,av=new U,ov=new ka,Id=new U(1,0,0),Ud=new U(0,1,0),Dd=new U(0,0,1),Nd={type:"added"},lv={type:"removed"},Zn={type:"childadded",child:null},Vl={type:"childremoved",child:null};class oi extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sv++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=oi.DEFAULT_UP.clone();const e=new U,i=new Ur,r=new ka,n=new U(1,1,1);function s(){r.setFromEuler(i,!1)}function a(){i.setFromQuaternion(r,void 0,!1)}i._onChange(s),r._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new yt},normalMatrix:{value:new ke}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=oi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ru,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return $n.setFromAxisAngle(e,i),this.quaternion.multiply($n),this}rotateOnWorldAxis(e,i){return $n.setFromAxisAngle(e,i),this.quaternion.premultiply($n),this}rotateX(e){return this.rotateOnAxis(Id,e)}rotateY(e){return this.rotateOnAxis(Ud,e)}rotateZ(e){return this.rotateOnAxis(Dd,e)}translateOnAxis(e,i){return Ld.copy(e).applyQuaternion(this.quaternion),this.position.add(Ld.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Id,e)}translateY(e){return this.translateOnAxis(Ud,e)}translateZ(e){return this.translateOnAxis(Dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_r.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?ro.copy(e):ro.set(e,i,r);const n=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_r.lookAt(la,ro,this.up):_r.lookAt(ro,la,this.up),this.quaternion.setFromRotationMatrix(_r),n&&(_r.extractRotation(n.matrixWorld),$n.setFromRotationMatrix(_r),this.quaternion.premultiply($n.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nd),Zn.child=e,this.dispatchEvent(Zn),Zn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(lv),Vl.child=e,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_r.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_r.multiply(e.parent.matrixWorld)),e.applyMatrix4(_r),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nd),Zn.child=e,this.dispatchEvent(Zn),Zn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,n=this.children.length;r<n;r++){const s=this.children[r].getObjectByProperty(e,i);if(s!==void 0)return s}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,e,av),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,ov,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,n=i.length;r<n;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,n=i.length;r<n;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,n=i.length;r<n;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(s(e.animations,l))}}if(i){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),h.length>0&&(r.images=h),u.length>0&&(r.shapes=u),d.length>0&&(r.skeletons=d),f.length>0&&(r.animations=f),g.length>0&&(r.nodes=g)}return r.object=n,r;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const n=e.children[r];this.add(n.clone())}return this}}oi.DEFAULT_UP=new U(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wi=new U,vr=new U,Gl=new U,xr=new U,Jn=new U,Qn=new U,kd=new U,Wl=new U,Xl=new U,jl=new U,Yl=new At,ql=new At,Kl=new At;class ji{constructor(e=new U,i=new U,r=new U){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,n){n.subVectors(r,i),Wi.subVectors(e,i),n.cross(Wi);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,i,r,n,s){Wi.subVectors(n,i),vr.subVectors(r,i),Gl.subVectors(e,i);const a=Wi.dot(Wi),o=Wi.dot(vr),l=Wi.dot(Gl),c=vr.dot(vr),h=vr.dot(Gl),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,i,r,n){return this.getBarycoord(e,i,r,n,xr)===null?!1:xr.x>=0&&xr.y>=0&&xr.x+xr.y<=1}static getInterpolation(e,i,r,n,s,a,o,l){return this.getBarycoord(e,i,r,n,xr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,xr.x),l.addScaledVector(a,xr.y),l.addScaledVector(o,xr.z),l)}static getInterpolatedAttribute(e,i,r,n,s,a){return Yl.setScalar(0),ql.setScalar(0),Kl.setScalar(0),Yl.fromBufferAttribute(e,i),ql.fromBufferAttribute(e,r),Kl.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Yl,s.x),a.addScaledVector(ql,s.y),a.addScaledVector(Kl,s.z),a}static isFrontFacing(e,i,r,n){return Wi.subVectors(r,i),vr.subVectors(e,i),Wi.cross(vr).dot(n)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,n){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,i,r,n){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),vr.subVectors(this.a,this.b),Wi.cross(vr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ji.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return ji.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,n,s){return ji.getInterpolation(e,this.a,this.b,this.c,i,r,n,s)}containsPoint(e){return ji.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ji.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,n=this.b,s=this.c;let a,o;Jn.subVectors(n,r),Qn.subVectors(s,r),Wl.subVectors(e,r);const l=Jn.dot(Wl),c=Qn.dot(Wl);if(l<=0&&c<=0)return i.copy(r);Xl.subVectors(e,n);const h=Jn.dot(Xl),u=Qn.dot(Xl);if(h>=0&&u<=h)return i.copy(n);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),i.copy(r).addScaledVector(Jn,a);jl.subVectors(e,s);const f=Jn.dot(jl),g=Qn.dot(jl);if(g>=0&&f<=g)return i.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),i.copy(r).addScaledVector(Qn,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return kd.subVectors(s,n),o=(u-h)/(u-h+(f-g)),i.copy(n).addScaledVector(kd,o);const p=1/(m+v+d);return a=v*p,o=d*p,i.copy(r).addScaledVector(Jn,a).addScaledVector(Qn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Jm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gr={h:0,s:0,l:0},no={h:0,s:0,l:0};function $l(t,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?t+(e-t)*6*i:i<1/2?e:i<2/3?t+(e-t)*6*(2/3-i):t}class Ke{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.toWorkingColorSpace(this,i),this}setRGB(e,i,r,n=qe.workingColorSpace){return this.r=e,this.g=i,this.b=r,qe.toWorkingColorSpace(this,n),this}setHSL(e,i,r,n=qe.workingColorSpace){if(e=iu(e,1),i=ai(i,0,1),r=ai(r,0,1),i===0)this.r=this.g=this.b=r;else{const s=r<=.5?r*(1+i):r+i-r*i,a=2*r-s;this.r=$l(a,s,e+1/3),this.g=$l(a,s,e),this.b=$l(a,s,e-1/3)}return qe.toWorkingColorSpace(this,n),this}setStyle(e,i=si){function r(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,i);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,i);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,i);if(a===6)return this.setHex(parseInt(s,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=si){const r=Jm[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}copyLinearToSRGB(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=si){return qe.fromWorkingColorSpace(Kt.copy(this),e),Math.round(ai(Kt.r*255,0,255))*65536+Math.round(ai(Kt.g*255,0,255))*256+Math.round(ai(Kt.b*255,0,255))}getHexString(e=si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=qe.workingColorSpace){qe.fromWorkingColorSpace(Kt.copy(this),i);const r=Kt.r,n=Kt.g,s=Kt.b,a=Math.max(r,n,s),o=Math.min(r,n,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case r:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-r)/u+2;break;case s:l=(r-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,i=qe.workingColorSpace){return qe.fromWorkingColorSpace(Kt.copy(this),i),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=si){qe.fromWorkingColorSpace(Kt.copy(this),e);const i=Kt.r,r=Kt.g,n=Kt.b;return e!==si?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(n*255)})`}offsetHSL(e,i,r){return this.getHSL(Gr),this.setHSL(Gr.h+e,Gr.s+i,Gr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(Gr),e.getHSL(no);const r=ba(Gr.h,no.h,i),n=ba(Gr.s,no.s,i),s=ba(Gr.l,no.l,i);return this.setHSL(r,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,n=this.b,s=e.elements;return this.r=s[0]*i+s[3]*r+s[6]*n,this.g=s[1]*i+s[4]*r+s[7]*n,this.b=s[2]*i+s[5]*r+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kt=new Ke;Ke.NAMES=Jm;let cv=0;class Oa extends Vs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=Gs(),this.name="",this.blending=ms,this.side=tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=Nc,this.blendEquation=xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wn,this.stencilZFail=Wn,this.stencilZPass=Wn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const n=this[i];if(n===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(r):n&&n.isVector3&&r&&r.isVector3?n.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ms&&(r.blending=this.blending),this.side!==tn&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Dc&&(r.blendSrc=this.blendSrc),this.blendDst!==Nc&&(r.blendDst=this.blendDst),this.blendEquation!==xn&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xd&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wn&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Wn&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Wn&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function n(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(i){const s=n(e.textures),a=n(e.images);s.length>0&&(r.textures=s),a.length>0&&(r.images=a)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const n=i.length;r=new Array(n);for(let s=0;s!==n;++s)r[s]=i[s].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class wa extends Oa{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ur,this.combine=km,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pt=new U,so=new ze;class lt{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=yd,this.updateRanges=[],this.gpuType=nr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=i.array[r+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)so.fromBufferAttribute(this,i),so.applyMatrix3(e),this.setXY(i,so.x,so.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)Pt.fromBufferAttribute(this,i),Pt.applyMatrix3(e),this.setXYZ(i,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)Pt.fromBufferAttribute(this,i),Pt.applyMatrix4(e),this.setXYZ(i,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)Pt.fromBufferAttribute(this,i),Pt.applyNormalMatrix(e),this.setXYZ(i,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)Pt.fromBufferAttribute(this,i),Pt.transformDirection(e),this.setXYZ(i,Pt.x,Pt.y,Pt.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=hs(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=ti(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=hs(i,this.array)),i}setX(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=hs(i,this.array)),i}setY(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=hs(i,this.array)),i}setZ(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=hs(i,this.array)),i}setW(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),r=ti(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,n){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),r=ti(r,this.array),n=ti(n,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=n,this}setXYZW(e,i,r,n,s){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),r=ti(r,this.array),n=ti(n,this.array),s=ti(s,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yd&&(e.usage=this.usage),e}}class Qm extends lt{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class eg extends lt{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class pt extends lt{constructor(e,i,r){super(new Float32Array(e),i,r)}}let hv=0;const Li=new yt,Zl=new oi,es=new U,gi=new Fa,ca=new Fa,Ht=new U;class Nt extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Km(e)?eg:Qm)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const s=new ke().getNormalMatrix(e);r.applyNormalMatrix(s),r.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Li.makeRotationFromQuaternion(e),this.applyMatrix4(Li),this}rotateX(e){return Li.makeRotationX(e),this.applyMatrix4(Li),this}rotateY(e){return Li.makeRotationY(e),this.applyMatrix4(Li),this}rotateZ(e){return Li.makeRotationZ(e),this.applyMatrix4(Li),this}translate(e,i,r){return Li.makeTranslation(e,i,r),this.applyMatrix4(Li),this}scale(e,i,r){return Li.makeScale(e,i,r),this.applyMatrix4(Li),this}lookAt(e){return Zl.lookAt(e),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let n=0,s=e.length;n<s;n++){const a=e[n];r.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(r,3))}else{for(let r=0,n=i.count;r<n;r++){const s=e[r];i.setXYZ(r,s.x,s.y,s.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fa);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,n=i.length;r<n;r++){const s=i[r];gi.setFromBufferAttribute(s),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new al);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const r=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),i)for(let s=0,a=i.length;s<a;s++){const o=i[s];ca.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(gi.min,ca.min),gi.expandByPoint(Ht),Ht.addVectors(gi.max,ca.max),gi.expandByPoint(Ht)):(gi.expandByPoint(ca.min),gi.expandByPoint(ca.max))}gi.getCenter(r);let n=0;for(let s=0,a=e.count;s<a;s++)Ht.fromBufferAttribute(e,s),n=Math.max(n,r.distanceToSquared(Ht));if(i)for(let s=0,a=i.length;s<a;s++){const o=i[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ht.fromBufferAttribute(o,c),l&&(es.fromBufferAttribute(e,c),Ht.add(es)),n=Math.max(n,r.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,n=i.normal,s=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new lt(new Float32Array(4*r.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<r.count;A++)o[A]=new U,l[A]=new U;const c=new U,h=new U,u=new U,d=new ze,f=new ze,g=new ze,v=new U,m=new U;function p(A,S,y){c.fromBufferAttribute(r,A),h.fromBufferAttribute(r,S),u.fromBufferAttribute(r,y),d.fromBufferAttribute(s,A),f.fromBufferAttribute(s,S),g.fromBufferAttribute(s,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),o[A].add(v),o[S].add(v),o[y].add(v),l[A].add(m),l[S].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let A=0,S=b.length;A<S;++A){const y=b[A],R=y.start,L=y.count;for(let I=R,k=R+L;I<k;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const x=new U,_=new U,C=new U,M=new U;function w(A){C.fromBufferAttribute(n,A),M.copy(C);const S=o[A];x.copy(S),x.sub(C.multiplyScalar(C.dot(S))).normalize(),_.crossVectors(M,S);const y=_.dot(l[A])<0?-1:1;a.setXYZW(A,x.x,x.y,x.z,y)}for(let A=0,S=b.length;A<S;++A){const y=b[A],R=y.start,L=y.count;for(let I=R,k=R+L;I<k;I+=3)w(e.getX(I+0)),w(e.getX(I+1)),w(e.getX(I+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new lt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,f=r.count;d<f;d++)r.setXYZ(d,0,0,0);const n=new U,s=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(i,g),s.fromBufferAttribute(i,v),a.fromBufferAttribute(i,m),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(r,g),l.fromBufferAttribute(r,v),c.fromBufferAttribute(r,m),o.add(h),l.add(h),c.add(h),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=i.count;d<f;d+=3)n.fromBufferAttribute(i,d+0),s.fromBufferAttribute(i,d+1),a.fromBufferAttribute(i,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),r.setXYZ(d+0,h.x,h.y,h.z),r.setXYZ(d+1,h.x,h.y,h.z),r.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Ht.fromBufferAttribute(e,i),Ht.normalize(),e.setXYZ(i,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new lt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Nt,r=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=e(l,r);i.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,r);l.push(f)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const l in r){const c=r[l];e.data.attributes[l]=c.toJSON(e.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(i));const n=e.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(i))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(i));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fd=new yt,dn=new ol,ao=new al,Od=new U,oo=new U,lo=new U,co=new U,Jl=new U,ho=new U,Bd=new U,uo=new U;class Wt extends oi{constructor(e=new Nt,i=new wa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=r.length;n<s;n++){const a=r[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,i){const r=this.geometry,n=r.attributes.position,s=r.morphAttributes.position,a=r.morphTargetsRelative;i.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(s&&o){ho.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(Jl.fromBufferAttribute(u,e),a?ho.addScaledVector(Jl,h):ho.addScaledVector(Jl.sub(i),h))}i.add(ho)}return i}raycast(e,i){const r=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ao.copy(r.boundingSphere),ao.applyMatrix4(s),dn.copy(e.ray).recast(e.near),!(ao.containsPoint(dn.origin)===!1&&(dn.intersectSphere(ao,Od)===null||dn.origin.distanceToSquared(Od)>(e.far-e.near)**2))&&(Fd.copy(s).invert(),dn.copy(e.ray).applyMatrix4(Fd),!(r.boundingBox!==null&&dn.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,dn)))}_computeIntersections(e,i,r){let n;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,C=x;_<C;_+=3){const M=o.getX(_),w=o.getX(_+1),A=o.getX(_+2);n=fo(this,p,e,r,c,h,u,M,w,A),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,i.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const b=o.getX(m),x=o.getX(m+1),_=o.getX(m+2);n=fo(this,a,e,r,c,h,u,b,x,_),n&&(n.faceIndex=Math.floor(m/3),i.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,C=x;_<C;_+=3){const M=_,w=_+1,A=_+2;n=fo(this,p,e,r,c,h,u,M,w,A),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,i.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const b=m,x=m+1,_=m+2;n=fo(this,a,e,r,c,h,u,b,x,_),n&&(n.faceIndex=Math.floor(m/3),i.push(n))}}}}function uv(t,e,i,r,n,s,a,o){let l;if(e.side===di?l=r.intersectTriangle(a,s,n,!0,o):l=r.intersectTriangle(n,s,a,e.side===tn,o),l===null)return null;uo.copy(o),uo.applyMatrix4(t.matrixWorld);const c=i.ray.origin.distanceTo(uo);return c<i.near||c>i.far?null:{distance:c,point:uo.clone(),object:t}}function fo(t,e,i,r,n,s,a,o,l,c){t.getVertexPosition(o,oo),t.getVertexPosition(l,lo),t.getVertexPosition(c,co);const h=uv(t,e,i,r,oo,lo,co,Bd);if(h){const u=new U;ji.getBarycoord(Bd,oo,lo,co,u),n&&(h.uv=ji.getInterpolatedAttribute(n,o,l,c,u,new ze)),s&&(h.uv1=ji.getInterpolatedAttribute(s,o,l,c,u,new ze)),a&&(h.normal=ji.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new U,materialIndex:0};ji.getNormal(oo,lo,co,d.normal),h.face=d,h.barycoord=u}return h}class Ba extends Nt{constructor(e=1,i=1,r=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:n,heightSegments:s,depthSegments:a};const o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,r,i,e,a,s,0),g("z","y","x",1,-1,r,i,-e,a,s,1),g("x","z","y",1,1,e,r,i,n,a,2),g("x","z","y",1,-1,e,r,-i,n,a,3),g("x","y","z",1,-1,e,i,r,n,s,4),g("x","y","z",-1,-1,e,i,-r,n,s,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2));function g(v,m,p,b,x,_,C,M,w,A,S){const y=_/w,R=C/A,L=_/2,I=C/2,k=M/2,j=w+1,W=A+1;let Z=0,G=0;const te=new U;for(let he=0;he<W;he++){const Pe=he*R-I;for(let Fe=0;Fe<j;Fe++){const Je=Fe*y-L;te[v]=Je*b,te[m]=Pe*x,te[p]=k,c.push(te.x,te.y,te.z),te[v]=0,te[m]=0,te[p]=M>0?1:-1,h.push(te.x,te.y,te.z),u.push(Fe/w),u.push(1-he/A),Z+=1}}for(let he=0;he<A;he++)for(let Pe=0;Pe<w;Pe++){const Fe=d+Pe+j*he,Je=d+Pe+j*(he+1),X=d+(Pe+1)+j*(he+1),Q=d+(Pe+1)+j*he;l.push(Fe,Je,Q),l.push(Je,X,Q),G+=6}o.addGroup(f,G,S),f+=G,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ba(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ts(t){const e={};for(const i in t){e[i]={};for(const r in t[i]){const n=t[i][r];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=n.clone():Array.isArray(n)?e[i][r]=n.slice():e[i][r]=n}}return e}function ii(t){const e={};for(let i=0;i<t.length;i++){const r=Ts(t[i]);for(const n in r)e[n]=r[n]}return e}function dv(t){const e=[];for(let i=0;i<t.length;i++)e.push(t[i].clone());return e}function tg(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}const fv={clone:Ts,merge:ii};var pv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ct extends Oa{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pv,this.fragmentShader=mv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=dv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const n in this.uniforms){const s=this.uniforms[n].value;s&&s.isTexture?i.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?i.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?i.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?i.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?i.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?i.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?i.uniforms[n]={type:"m4",value:s.toArray()}:i.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const n in this.extensions)this.extensions[n]===!0&&(r[n]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class ig extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Cr}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wr=new U,zd=new ze,Hd=new ze;class Mi extends ig{constructor(e=50,i=1,r=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=n,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Pa*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pa*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){Wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wr.x,Wr.y).multiplyScalar(-e/Wr.z),Wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Wr.x,Wr.y).multiplyScalar(-e/Wr.z)}getViewSize(e,i){return this.getViewBounds(e,zd,Hd),i.subVectors(Hd,zd)}setViewOffset(e,i,r,n,s,a){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Sa*.5*this.fov)/this.zoom,r=2*i,n=this.aspect*r,s=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,i-=a.offsetY*r/c,n*=a.width/l,r*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,i,i-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const ts=-90,is=1;class gv extends oi{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Mi(ts,is,e,i);n.layers=this.layers,this.add(n);const s=new Mi(ts,is,e,i);s.layers=this.layers,this.add(s);const a=new Mi(ts,is,e,i);a.layers=this.layers,this.add(a);const o=new Mi(ts,is,e,i);o.layers=this.layers,this.add(o);const l=new Mi(ts,is,e,i);l.layers=this.layers,this.add(l);const c=new Mi(ts,is,e,i);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,n,s,a,o,l]=i;for(const c of i)this.remove(c);if(e===Cr)r.up.set(0,1,0),r.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xo)r.up.set(0,-1,0),r.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of i)this.add(c),c.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,n),e.render(i,s),e.setRenderTarget(r,1,n),e.render(i,a),e.setRenderTarget(r,2,n),e.render(i,o),e.setRenderTarget(r,3,n),e.render(i,l),e.setRenderTarget(r,4,n),e.render(i,c),r.texture.generateMipmaps=v,e.setRenderTarget(r,5,n),e.render(i,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,r.texture.needsPMREMUpdate=!0}}class rg extends Xt{constructor(e,i,r,n,s,a,o,l,c,h){e=e!==void 0?e:[],i=i!==void 0?i:Ss,super(e,i,r,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _v extends rn{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},n=[r,r,r,r,r,r];this.texture=new rg(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:ui}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ba(5,5,5),s=new Ct({name:"CubemapFromEquirect",uniforms:Ts(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:di,blending:Qr});s.uniforms.tEquirect.value=i;const a=new Wt(n,s),o=i.minFilter;return i.minFilter===Tr&&(i.minFilter=ui),new gv(1,10,this).update(e,a),i.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,i,r,n){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(i,r,n);e.setRenderTarget(s)}}const Ql=new U,vv=new U,xv=new ke;class Kr{constructor(e=new U(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,n){return this.normal.set(e,i,r),this.constant=n,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const n=Ql.subVectors(r,i).cross(vv.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Ql),n=this.normal.dot(r);if(n===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:i.copy(e.start).addScaledVector(r,s)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||xv.getNormalMatrix(e),n=this.coplanarPoint(Ql).applyMatrix4(e),s=this.normal.applyMatrix3(r).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fn=new al,po=new U;class ng{constructor(e=new Kr,i=new Kr,r=new Kr,n=new Kr,s=new Kr,a=new Kr){this.planes=[e,i,r,n,s,a]}set(e,i,r,n,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(i),o[2].copy(r),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Cr){const r=this.planes,n=e.elements,s=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],g=n[9],v=n[10],m=n[11],p=n[12],b=n[13],x=n[14],_=n[15];if(r[0].setComponents(l-s,d-c,m-f,_-p).normalize(),r[1].setComponents(l+s,d+c,m+f,_+p).normalize(),r[2].setComponents(l+a,d+h,m+g,_+b).normalize(),r[3].setComponents(l-a,d-h,m-g,_-b).normalize(),r[4].setComponents(l-o,d-u,m-v,_-x).normalize(),i===Cr)r[5].setComponents(l+o,d+u,m+v,_+x).normalize();else if(i===Xo)r[5].setComponents(o,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),fn.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fn)}intersectsSprite(e){return fn.center.set(0,0,0),fn.radius=.7071067811865476,fn.applyMatrix4(e.matrixWorld),this.intersectsSphere(fn)}intersectsSphere(e){const i=this.planes,r=e.center,n=-e.radius;for(let s=0;s<6;s++)if(i[s].distanceToPoint(r)<n)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const n=i[r];if(po.x=n.normal.x>0?e.max.x:e.min.x,po.y=n.normal.y>0?e.max.y:e.min.y,po.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(po)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function sg(){let t=null,e=!1,i=null,r=null;function n(s,a){i(s,a),r=t.requestAnimationFrame(n)}return{start:function(){e!==!0&&i!==null&&(r=t.requestAnimationFrame(n),e=!0)},stop:function(){t.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(s){i=s},setContext:function(s){t=s}}}function yv(t){const e=new WeakMap;function i(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=t.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=t.HALF_FLOAT:f=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=t.SHORT;else if(c instanceof Uint32Array)f=t.UNSIGNED_INT;else if(c instanceof Int32Array)f=t.INT;else if(c instanceof Int8Array)f=t.BYTE;else if(c instanceof Uint8Array)f=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function r(o,l,c){const h=l.array,u=l.updateRanges;if(t.bindBuffer(c,o),u.length===0)t.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];t.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,i(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:a}}class Dn extends Nt{constructor(e=1,i=1,r=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:n};const s=e/2,a=i/2,o=Math.floor(r),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=i/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const b=p*d-a;for(let x=0;x<c;x++){const _=x*u-s;g.push(_,-b,0),v.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){const x=b+c*p,_=b+c*(p+1),C=b+1+c*(p+1),M=b+1+c*p;f.push(x,_,M),f.push(_,C,M)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dn(e.width,e.height,e.widthSegments,e.heightSegments)}}var Mv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sv=`#ifdef USE_ALPHAHASH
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
#endif`,bv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ev=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Av=`#ifdef USE_AOMAP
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
#endif`,Cv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rv=`#ifdef USE_BATCHING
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
#endif`,Pv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dv=`#ifdef USE_IRIDESCENCE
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
#endif`,Nv=`#ifdef USE_BUMPMAP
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
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wv=`#define PI 3.141592653589793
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
} // validated`,Xv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jv=`vec3 transformedNormal = objectNormal;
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
#endif`,Yv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$v=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qv=`#ifdef USE_ENVMAP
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
#endif`,e2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,t2=`#ifdef USE_ENVMAP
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
#endif`,i2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r2=`#ifdef USE_ENVMAP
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
#endif`,n2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l2=`#ifdef USE_GRADIENTMAP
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
}`,c2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d2=`uniform bool receiveShadow;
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
#endif`,f2=`#ifdef USE_ENVMAP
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
#endif`,p2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v2=`PhysicalMaterial material;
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
#endif`,x2=`struct PhysicalMaterial {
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
}`,y2=`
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
#endif`,M2=`#if defined( RE_IndirectDiffuse )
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
#endif`,S2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P2=`#if defined( USE_POINTS_UV )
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
#endif`,L2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,N2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k2=`#ifdef USE_MORPHTARGETS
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
#endif`,F2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,G2=`#ifdef USE_NORMALMAP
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
#endif`,W2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,r3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s3=`float getShadowMask() {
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
}`,a3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o3=`#ifdef USE_SKINNING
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
#endif`,l3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c3=`#ifdef USE_SKINNING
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
#endif`,h3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p3=`#ifdef USE_TRANSMISSION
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
#endif`,m3=`#ifdef USE_TRANSMISSION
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
#endif`,g3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const y3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M3=`uniform sampler2D t2D;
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
}`,S3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,w3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T3=`#include <common>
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
}`,A3=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,C3=`#define DISTANCE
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
}`,R3=`#define DISTANCE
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
}`,P3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I3=`uniform float scale;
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
}`,U3=`uniform vec3 diffuse;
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
}`,D3=`#include <common>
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
}`,N3=`uniform vec3 diffuse;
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
}`,k3=`#define LAMBERT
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
}`,F3=`#define LAMBERT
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
}`,O3=`#define MATCAP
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
}`,B3=`#define MATCAP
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
}`,z3=`#define NORMAL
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
}`,H3=`#define NORMAL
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
}`,V3=`#define PHONG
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
}`,G3=`#define PHONG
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
}`,W3=`#define STANDARD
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
}`,X3=`#define STANDARD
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
}`,j3=`#define TOON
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
}`,Y3=`#define TOON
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
}`,q3=`uniform float size;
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
}`,K3=`uniform vec3 diffuse;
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
}`,$3=`#include <common>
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
}`,Z3=`uniform vec3 color;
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
}`,J3=`uniform float rotation;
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
}`,Q3=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:Mv,alphahash_pars_fragment:Sv,alphamap_fragment:bv,alphamap_pars_fragment:wv,alphatest_fragment:Ev,alphatest_pars_fragment:Tv,aomap_fragment:Av,aomap_pars_fragment:Cv,batching_pars_vertex:Rv,batching_vertex:Pv,begin_vertex:Lv,beginnormal_vertex:Iv,bsdfs:Uv,iridescence_fragment:Dv,bumpmap_pars_fragment:Nv,clipping_planes_fragment:kv,clipping_planes_pars_fragment:Fv,clipping_planes_pars_vertex:Ov,clipping_planes_vertex:Bv,color_fragment:zv,color_pars_fragment:Hv,color_pars_vertex:Vv,color_vertex:Gv,common:Wv,cube_uv_reflection_fragment:Xv,defaultnormal_vertex:jv,displacementmap_pars_vertex:Yv,displacementmap_vertex:qv,emissivemap_fragment:Kv,emissivemap_pars_fragment:$v,colorspace_fragment:Zv,colorspace_pars_fragment:Jv,envmap_fragment:Qv,envmap_common_pars_fragment:e2,envmap_pars_fragment:t2,envmap_pars_vertex:i2,envmap_physical_pars_fragment:f2,envmap_vertex:r2,fog_vertex:n2,fog_pars_vertex:s2,fog_fragment:a2,fog_pars_fragment:o2,gradientmap_pars_fragment:l2,lightmap_pars_fragment:c2,lights_lambert_fragment:h2,lights_lambert_pars_fragment:u2,lights_pars_begin:d2,lights_toon_fragment:p2,lights_toon_pars_fragment:m2,lights_phong_fragment:g2,lights_phong_pars_fragment:_2,lights_physical_fragment:v2,lights_physical_pars_fragment:x2,lights_fragment_begin:y2,lights_fragment_maps:M2,lights_fragment_end:S2,logdepthbuf_fragment:b2,logdepthbuf_pars_fragment:w2,logdepthbuf_pars_vertex:E2,logdepthbuf_vertex:T2,map_fragment:A2,map_pars_fragment:C2,map_particle_fragment:R2,map_particle_pars_fragment:P2,metalnessmap_fragment:L2,metalnessmap_pars_fragment:I2,morphinstance_vertex:U2,morphcolor_vertex:D2,morphnormal_vertex:N2,morphtarget_pars_vertex:k2,morphtarget_vertex:F2,normal_fragment_begin:O2,normal_fragment_maps:B2,normal_pars_fragment:z2,normal_pars_vertex:H2,normal_vertex:V2,normalmap_pars_fragment:G2,clearcoat_normal_fragment_begin:W2,clearcoat_normal_fragment_maps:X2,clearcoat_pars_fragment:j2,iridescence_pars_fragment:Y2,opaque_fragment:q2,packing:K2,premultiplied_alpha_fragment:$2,project_vertex:Z2,dithering_fragment:J2,dithering_pars_fragment:Q2,roughnessmap_fragment:e3,roughnessmap_pars_fragment:t3,shadowmap_pars_fragment:i3,shadowmap_pars_vertex:r3,shadowmap_vertex:n3,shadowmask_pars_fragment:s3,skinbase_vertex:a3,skinning_pars_vertex:o3,skinning_vertex:l3,skinnormal_vertex:c3,specularmap_fragment:h3,specularmap_pars_fragment:u3,tonemapping_fragment:d3,tonemapping_pars_fragment:f3,transmission_fragment:p3,transmission_pars_fragment:m3,uv_pars_fragment:g3,uv_pars_vertex:_3,uv_vertex:v3,worldpos_vertex:x3,background_vert:y3,background_frag:M3,backgroundCube_vert:S3,backgroundCube_frag:b3,cube_vert:w3,cube_frag:E3,depth_vert:T3,depth_frag:A3,distanceRGBA_vert:C3,distanceRGBA_frag:R3,equirect_vert:P3,equirect_frag:L3,linedashed_vert:I3,linedashed_frag:U3,meshbasic_vert:D3,meshbasic_frag:N3,meshlambert_vert:k3,meshlambert_frag:F3,meshmatcap_vert:O3,meshmatcap_frag:B3,meshnormal_vert:z3,meshnormal_frag:H3,meshphong_vert:V3,meshphong_frag:G3,meshphysical_vert:W3,meshphysical_frag:X3,meshtoon_vert:j3,meshtoon_frag:Y3,points_vert:q3,points_frag:K3,shadow_vert:$3,shadow_frag:Z3,sprite_vert:J3,sprite_frag:Q3},ne={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},rr={basic:{uniforms:ii([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:ii([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:ii([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:ii([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:ii([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:ii([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:ii([ne.points,ne.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:ii([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:ii([ne.common,ne.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:ii([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:ii([ne.sprite,ne.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:ii([ne.common,ne.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:ii([ne.lights,ne.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};rr.physical={uniforms:ii([rr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};const mo={r:0,b:0,g:0},pn=new Ur,ex=new yt;function tx(t,e,i,r,n,s,a){const o=new Ke(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?i:e).get(x)),x}function v(b){let x=!1;const _=g(b);_===null?p(o,l):_&&_.isColor&&(p(_,1),x=!0);const C=t.xr.getEnvironmentBlendMode();C==="additive"?r.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,a),(t.autoClear||x)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(b,x){const _=g(x);_&&(_.isCubeTexture||_.mapping===nl)?(h===void 0&&(h=new Wt(new Ba(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:Ts(rr.backgroundCube.uniforms),vertexShader:rr.backgroundCube.vertexShader,fragmentShader:rr.backgroundCube.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,M,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),pn.copy(x.backgroundRotation),pn.x*=-1,pn.y*=-1,pn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(pn.y*=-1,pn.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ex.makeRotationFromEuler(pn)),h.material.toneMapped=qe.getTransfer(_.colorSpace)!==it,(u!==_||d!==_.version||f!==t.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=t.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Wt(new Dn(2,2),new Ct({name:"BackgroundMaterial",uniforms:Ts(rr.background.uniforms),vertexShader:rr.background.vertexShader,fragmentShader:rr.background.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=qe.getTransfer(_.colorSpace)!==it,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==t.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=t.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,x){b.getRGB(mo,tg(t)),r.buffers.color.setClear(mo.r,mo.g,mo.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(b,x=1){o.set(b),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:v,addToRenderList:m}}function ix(t,e){const i=t.getParameter(t.MAX_VERTEX_ATTRIBS),r={},n=d(null);let s=n,a=!1;function o(y,R,L,I,k){let j=!1;const W=u(I,L,R);s!==W&&(s=W,c(s.object)),j=f(y,I,L,k),j&&g(y,I,L,k),k!==null&&e.update(k,t.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,_(y,R,L,I),k!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return t.createVertexArray()}function c(y){return t.bindVertexArray(y)}function h(y){return t.deleteVertexArray(y)}function u(y,R,L){const I=L.wireframe===!0;let k=r[y.id];k===void 0&&(k={},r[y.id]=k);let j=k[R.id];j===void 0&&(j={},k[R.id]=j);let W=j[I];return W===void 0&&(W=d(l()),j[I]=W),W}function d(y){const R=[],L=[],I=[];for(let k=0;k<i;k++)R[k]=0,L[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:I,object:y,attributes:{},index:null}}function f(y,R,L,I){const k=s.attributes,j=R.attributes;let W=0;const Z=L.getAttributes();for(const G in Z)if(Z[G].location>=0){const te=k[G];let he=j[G];if(he===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(he=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(he=y.instanceColor)),te===void 0||te.attribute!==he||he&&te.data!==he.data)return!0;W++}return s.attributesNum!==W||s.index!==I}function g(y,R,L,I){const k={},j=R.attributes;let W=0;const Z=L.getAttributes();for(const G in Z)if(Z[G].location>=0){let te=j[G];te===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(te=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(te=y.instanceColor));const he={};he.attribute=te,te&&te.data&&(he.data=te.data),k[G]=he,W++}s.attributes=k,s.attributesNum=W,s.index=I}function v(){const y=s.newAttributes;for(let R=0,L=y.length;R<L;R++)y[R]=0}function m(y){p(y,0)}function p(y,R){const L=s.newAttributes,I=s.enabledAttributes,k=s.attributeDivisors;L[y]=1,I[y]===0&&(t.enableVertexAttribArray(y),I[y]=1),k[y]!==R&&(t.vertexAttribDivisor(y,R),k[y]=R)}function b(){const y=s.newAttributes,R=s.enabledAttributes;for(let L=0,I=R.length;L<I;L++)R[L]!==y[L]&&(t.disableVertexAttribArray(L),R[L]=0)}function x(y,R,L,I,k,j,W){W===!0?t.vertexAttribIPointer(y,R,L,k,j):t.vertexAttribPointer(y,R,L,I,k,j)}function _(y,R,L,I){v();const k=I.attributes,j=L.getAttributes(),W=R.defaultAttributeValues;for(const Z in j){const G=j[Z];if(G.location>=0){let te=k[Z];if(te===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(te=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(te=y.instanceColor)),te!==void 0){const he=te.normalized,Pe=te.itemSize,Fe=e.get(te);if(Fe===void 0)continue;const Je=Fe.buffer,X=Fe.type,Q=Fe.bytesPerElement,pe=X===t.INT||X===t.UNSIGNED_INT||te.gpuType===$h;if(te.isInterleavedBufferAttribute){const ie=te.data,ve=ie.stride,Ae=te.offset;if(ie.isInstancedInterleavedBuffer){for(let De=0;De<G.locationSize;De++)p(G.location+De,ie.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let De=0;De<G.locationSize;De++)m(G.location+De);t.bindBuffer(t.ARRAY_BUFFER,Je);for(let De=0;De<G.locationSize;De++)x(G.location+De,Pe/G.locationSize,X,he,ve*Q,(Ae+Pe/G.locationSize*De)*Q,pe)}else{if(te.isInstancedBufferAttribute){for(let ie=0;ie<G.locationSize;ie++)p(G.location+ie,te.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ie=0;ie<G.locationSize;ie++)m(G.location+ie);t.bindBuffer(t.ARRAY_BUFFER,Je);for(let ie=0;ie<G.locationSize;ie++)x(G.location+ie,Pe/G.locationSize,X,he,Pe*Q,Pe/G.locationSize*ie*Q,pe)}}else if(W!==void 0){const he=W[Z];if(he!==void 0)switch(he.length){case 2:t.vertexAttrib2fv(G.location,he);break;case 3:t.vertexAttrib3fv(G.location,he);break;case 4:t.vertexAttrib4fv(G.location,he);break;default:t.vertexAttrib1fv(G.location,he)}}}}b()}function C(){A();for(const y in r){const R=r[y];for(const L in R){const I=R[L];for(const k in I)h(I[k].object),delete I[k];delete R[L]}delete r[y]}}function M(y){if(r[y.id]===void 0)return;const R=r[y.id];for(const L in R){const I=R[L];for(const k in I)h(I[k].object),delete I[k];delete R[L]}delete r[y.id]}function w(y){for(const R in r){const L=r[R];if(L[y.id]===void 0)continue;const I=L[y.id];for(const k in I)h(I[k].object),delete I[k];delete L[y.id]}}function A(){S(),a=!0,s!==n&&(s=n,c(s.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:A,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:M,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function rx(t,e,i){let r;function n(c){r=c}function s(c,h){t.drawArrays(r,c,h),i.update(h,r,1)}function a(c,h,u){u!==0&&(t.drawArraysInstanced(r,c,h,u),i.update(h,r,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,c,0,h,0,u);let d=0;for(let f=0;f<u;f++)d+=h[f];i.update(d,r,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(r,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];i.update(g,r,1)}}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function nx(t,e,i,r){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");n=t.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(w){return!(w!==ki&&r.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const A=w===zs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==or&&r.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==nr&&!A)}function l(w){if(w==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision!==void 0?i.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=i.logarithmicDepthBuffer===!0,d=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),b=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),x=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,M=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:C,maxSamples:M}}function sx(t){const e=this;let i=null,r=0,n=!1,s=!1;const a=new Kr,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||r!==0||n;return n=d,r=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){i=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=t.get(u);if(!n||g===null||g.length===0||s&&!m)s?h(null):c();else{const b=s?0:r,x=b*4;let _=p.clippingState||null;l.value=_,_=h(g,d,x,f);for(let C=0;C!==x;++C)_[C]=i[C];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=f;x!==v;++x,_+=4)a.copy(u[x]).applyMatrix4(b,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function ax(t){let e=new WeakMap;function i(a,o){return o===Gc?a.mapping=Ss:o===Wc&&(a.mapping=bs),a}function r(a){if(a&&a.isTexture){const o=a.mapping;if(o===Gc||o===Wc)if(e.has(a)){const l=e.get(a).texture;return i(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new _v(l.height);return c.fromEquirectangularTexture(t,a),e.set(a,c),a.addEventListener("dispose",n),i(c.texture,a.mapping)}else return null}}return a}function n(a){const o=a.target;o.removeEventListener("dispose",n);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:r,dispose:s}}class ag extends ig{constructor(e=-1,i=1,r=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=r-e,a=r+e,o=n+i,l=n-i;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const fs=4,Vd=[.125,.215,.35,.446,.526,.582],yn=20,ec=new ag,Gd=new Ke;let tc=null,ic=0,rc=0,nc=!1;const _n=(1+Math.sqrt(5))/2,rs=1/_n,Wd=[new U(-_n,rs,0),new U(_n,rs,0),new U(-rs,0,_n),new U(rs,0,_n),new U(0,_n,-rs),new U(0,_n,rs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class Xd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,n=100){tc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,r,n,s),i>0&&this._blur(s,0,0,i),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tc,ic,rc),this._renderer.xr.enabled=nc,e.scissorTest=!1,go(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Ss||e.mapping===bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:zs,format:ki,colorSpace:Hs,depthBuffer:!1},n=jd(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jd(e,i,r);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ox(s)),this._blurMaterial=lx(s,e,i)}return n}_compileMaterial(e){const i=new Wt(this._lodPlanes[0],e);this._renderer.compile(i,ec)}_sceneToCubeUV(e,i,r,n){const s=new Mi(90,1,i,r),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Gd),l.toneMapping=Lr,l.autoClear=!1;const u=new wa({name:"PMREM.Background",side:di,depthWrite:!1,depthTest:!1}),d=new Wt(new Ba,u);let f=!1;const g=e.background;g?g.isColor&&(u.color.copy(g),e.background=null,f=!0):(u.color.copy(Gd),f=!0);for(let v=0;v<6;v++){const m=v%3;m===0?(s.up.set(0,a[v],0),s.lookAt(o[v],0,0)):m===1?(s.up.set(0,0,a[v]),s.lookAt(0,o[v],0)):(s.up.set(0,a[v],0),s.lookAt(0,0,o[v]));const p=this._cubeSize;go(n,m*p,v>2?p:0,p,p),l.setRenderTarget(n),f&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=g}_textureToCubeUV(e,i){const r=this._renderer,n=e.mapping===Ss||e.mapping===bs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=qd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yd());const s=n?this._cubemapMaterial:this._equirectMaterial,a=new Wt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;go(i,0,0,3*l,2*l),r.setRenderTarget(i),r.render(a,ec)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Wd[(n-s-1)%Wd.length];this._blur(e,s-1,s,a,o)}i.autoClear=r}_blur(e,i,r,n,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,i,r,n,"latitudinal",s),this._halfBlur(a,e,r,r,n,"longitudinal",s)}_halfBlur(e,i,r,n,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Wt(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[r]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*yn-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):yn;m>yn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${yn}`);const p=[];let b=0;for(let w=0;w<yn;++w){const A=w/v,S=Math.exp(-A*A/2);p.push(S),w===0?b+=S:w<m&&(b+=2*S)}for(let w=0;w<p.length;w++)p[w]=p[w]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-r;const _=this._sizeLods[n],C=3*_*(n>x-fs?n-x+fs:0),M=4*(this._cubeSize-_);go(i,C,M,3*_,2*_),l.setRenderTarget(i),l.render(u,ec)}}function ox(t){const e=[],i=[],r=[];let n=t;const s=t-fs+1+Vd.length;for(let a=0;a<s;a++){const o=Math.pow(2,n);i.push(o);let l=1/o;a>t-fs?l=Vd[a-t+fs-1]:a===0&&(l=0),r.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*f),x=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let M=0;M<f;M++){const w=M%3*2/3-1,A=M>2?0:-1,S=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];b.set(S,v*g*M),x.set(d,m*g*M);const y=[M,M,M,M,M,M];_.set(y,p*g*M)}const C=new Nt;C.setAttribute("position",new lt(b,v)),C.setAttribute("uv",new lt(x,m)),C.setAttribute("faceIndex",new lt(_,p)),e.push(C),n>fs&&n--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function jd(t,e,i){const r=new rn(t,e,i);return r.texture.mapping=nl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function go(t,e,i,r,n){t.viewport.set(e,i,r,n),t.scissor.set(e,i,r,n)}function lx(t,e,i){const r=new Float32Array(yn),n=new U(0,1,0);return new Ct({name:"SphericalGaussianBlur",defines:{n:yn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:nu(),fragmentShader:`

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
		`,blending:Qr,depthTest:!1,depthWrite:!1})}function Yd(){return new Ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nu(),fragmentShader:`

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
		`,blending:Qr,depthTest:!1,depthWrite:!1})}function qd(){return new Ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qr,depthTest:!1,depthWrite:!1})}function nu(){return`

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
	`}function cx(t){let e=new WeakMap,i=null;function r(o){if(o&&o.isTexture){const l=o.mapping,c=l===Gc||l===Wc,h=l===Ss||l===bs;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return i===null&&(i=new Xd(t)),u=c?i.fromEquirectangular(o,u):i.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&n(f)?(i===null&&(i=new Xd(t)),u=c?i.fromEquirectangular(o):i.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function n(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:a}}function hx(t){const e={};function i(r){if(e[r]!==void 0)return e[r];let n;switch(r){case"WEBGL_depth_texture":n=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=t.getExtension(r)}return e[r]=n,n}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const n=i(r);return n===null&&ma("THREE.WebGLRenderer: "+r+" extension not supported."),n}}}function ux(t,e,i,r){const n={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}d.removeEventListener("dispose",a),delete n[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,i.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",a),n[d.id]=!0,i.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)e.update(d[g],t.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],t.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const b=f.array;v=f.version;for(let x=0,_=b.length;x<_;x+=3){const C=b[x+0],M=b[x+1],w=b[x+2];d.push(C,M,M,w,w,C)}}else if(g!==void 0){const b=g.array;v=g.version;for(let x=0,_=b.length/3-1;x<_;x+=3){const C=x+0,M=x+1,w=x+2;d.push(C,M,M,w,w,C)}}else return;const m=new(Km(d)?eg:Qm)(d,1);m.version=v;const p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function dx(t,e,i){let r;function n(d){r=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){t.drawElements(r,f,s,d*a),i.update(f,r,1)}function c(d,f,g){g!==0&&(t.drawElementsInstanced(r,f,s,d*a,g),i.update(f,r,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,f,0,s,d,0,g);let v=0;for(let m=0;m<g;m++)v+=f[m];i.update(v,r,1)}function u(d,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(r,f,0,s,d,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*v[b];i.update(p,r,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function fx(t){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(s,a,o){switch(i.calls++,a){case t.TRIANGLES:i.triangles+=o*(s/3);break;case t.LINES:i.lines+=o*(s/2);break;case t.LINE_STRIP:i.lines+=o*(s-1);break;case t.LINE_LOOP:i.lines+=o*s;break;case t.POINTS:i.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:n,update:r}}function px(t,e,i){const r=new WeakMap,n=new At;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=r.get(o);if(d===void 0||d.count!==u){let f=function(){A.dispose(),r.delete(o),o.removeEventListener("dispose",f)};d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let C=o.attributes.position.count*_,M=1;C>e.maxTextureSize&&(M=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const w=new Float32Array(C*M*4*u),A=new Zm(w,C,M,u);A.type=nr,A.needsUpdate=!0;const S=_*4;for(let y=0;y<u;y++){const R=p[y],L=b[y],I=x[y],k=C*M*4*y;for(let j=0;j<R.count;j++){const W=j*S;g===!0&&(n.fromBufferAttribute(R,j),w[k+W+0]=n.x,w[k+W+1]=n.y,w[k+W+2]=n.z,w[k+W+3]=0),v===!0&&(n.fromBufferAttribute(L,j),w[k+W+4]=n.x,w[k+W+5]=n.y,w[k+W+6]=n.z,w[k+W+7]=0),m===!0&&(n.fromBufferAttribute(I,j),w[k+W+8]=n.x,w[k+W+9]=n.y,w[k+W+10]=n.z,w[k+W+11]=I.itemSize===4?n.w:1)}}d={count:u,texture:A,size:new ze(C,M)},r.set(o,d),o.addEventListener("dispose",f)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,i);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function mx(t,e,i,r){let n=new WeakMap;function s(l){const c=r.render.frame,h=l.geometry,u=e.get(l,h);if(n.get(u)!==c&&(e.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(i.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,t.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function a(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:s,dispose:a}}class og extends Xt{constructor(e,i,r,n,s,a,o,l,c,h=gs){if(h!==gs&&h!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&h===gs&&(r=Un),r===void 0&&h===Es&&(r=ws),super(null,n,s,a,o,l,h,r,c),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=o!==void 0?o:Si,this.minFilter=l!==void 0?l:Si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const lg=new Xt,Kd=new og(1,1),cg=new Zm,hg=new tv,ug=new rg,$d=[],Zd=[],Jd=new Float32Array(16),Qd=new Float32Array(9),ef=new Float32Array(4);function Ws(t,e,i){const r=t[0];if(r<=0||r>0)return t;const n=e*i;let s=$d[n];if(s===void 0&&(s=new Float32Array(n),$d[n]=s),e!==0){r.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=i,t[a].toArray(s,o)}return s}function Ot(t,e){if(t.length!==e.length)return!1;for(let i=0,r=t.length;i<r;i++)if(t[i]!==e[i])return!1;return!0}function Bt(t,e){for(let i=0,r=e.length;i<r;i++)t[i]=e[i]}function ll(t,e){let i=Zd[e];i===void 0&&(i=new Int32Array(e),Zd[e]=i);for(let r=0;r!==e;++r)i[r]=t.allocateTextureUnit();return i}function gx(t,e){const i=this.cache;i[0]!==e&&(t.uniform1f(this.addr,e),i[0]=e)}function _x(t,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Ot(i,e))return;t.uniform2fv(this.addr,e),Bt(i,e)}}function vx(t,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Ot(i,e))return;t.uniform3fv(this.addr,e),Bt(i,e)}}function xx(t,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Ot(i,e))return;t.uniform4fv(this.addr,e),Bt(i,e)}}function yx(t,e){const i=this.cache,r=e.elements;if(r===void 0){if(Ot(i,e))return;t.uniformMatrix2fv(this.addr,!1,e),Bt(i,e)}else{if(Ot(i,r))return;ef.set(r),t.uniformMatrix2fv(this.addr,!1,ef),Bt(i,r)}}function Mx(t,e){const i=this.cache,r=e.elements;if(r===void 0){if(Ot(i,e))return;t.uniformMatrix3fv(this.addr,!1,e),Bt(i,e)}else{if(Ot(i,r))return;Qd.set(r),t.uniformMatrix3fv(this.addr,!1,Qd),Bt(i,r)}}function Sx(t,e){const i=this.cache,r=e.elements;if(r===void 0){if(Ot(i,e))return;t.uniformMatrix4fv(this.addr,!1,e),Bt(i,e)}else{if(Ot(i,r))return;Jd.set(r),t.uniformMatrix4fv(this.addr,!1,Jd),Bt(i,r)}}function bx(t,e){const i=this.cache;i[0]!==e&&(t.uniform1i(this.addr,e),i[0]=e)}function wx(t,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Ot(i,e))return;t.uniform2iv(this.addr,e),Bt(i,e)}}function Ex(t,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Ot(i,e))return;t.uniform3iv(this.addr,e),Bt(i,e)}}function Tx(t,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Ot(i,e))return;t.uniform4iv(this.addr,e),Bt(i,e)}}function Ax(t,e){const i=this.cache;i[0]!==e&&(t.uniform1ui(this.addr,e),i[0]=e)}function Cx(t,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Ot(i,e))return;t.uniform2uiv(this.addr,e),Bt(i,e)}}function Rx(t,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Ot(i,e))return;t.uniform3uiv(this.addr,e),Bt(i,e)}}function Px(t,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Ot(i,e))return;t.uniform4uiv(this.addr,e),Bt(i,e)}}function Lx(t,e,i){const r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(t.uniform1i(this.addr,n),r[0]=n);let s;this.type===t.SAMPLER_2D_SHADOW?(Kd.compareFunction=qm,s=Kd):s=lg,i.setTexture2D(e||s,n)}function Ix(t,e,i){const r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(t.uniform1i(this.addr,n),r[0]=n),i.setTexture3D(e||hg,n)}function Ux(t,e,i){const r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(t.uniform1i(this.addr,n),r[0]=n),i.setTextureCube(e||ug,n)}function Dx(t,e,i){const r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(t.uniform1i(this.addr,n),r[0]=n),i.setTexture2DArray(e||cg,n)}function Nx(t){switch(t){case 5126:return gx;case 35664:return _x;case 35665:return vx;case 35666:return xx;case 35674:return yx;case 35675:return Mx;case 35676:return Sx;case 5124:case 35670:return bx;case 35667:case 35671:return wx;case 35668:case 35672:return Ex;case 35669:case 35673:return Tx;case 5125:return Ax;case 36294:return Cx;case 36295:return Rx;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Lx;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Dx}}function kx(t,e){t.uniform1fv(this.addr,e)}function Fx(t,e){const i=Ws(e,this.size,2);t.uniform2fv(this.addr,i)}function Ox(t,e){const i=Ws(e,this.size,3);t.uniform3fv(this.addr,i)}function Bx(t,e){const i=Ws(e,this.size,4);t.uniform4fv(this.addr,i)}function zx(t,e){const i=Ws(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,i)}function Hx(t,e){const i=Ws(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,i)}function Vx(t,e){const i=Ws(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,i)}function Gx(t,e){t.uniform1iv(this.addr,e)}function Wx(t,e){t.uniform2iv(this.addr,e)}function Xx(t,e){t.uniform3iv(this.addr,e)}function jx(t,e){t.uniform4iv(this.addr,e)}function Yx(t,e){t.uniform1uiv(this.addr,e)}function qx(t,e){t.uniform2uiv(this.addr,e)}function Kx(t,e){t.uniform3uiv(this.addr,e)}function $x(t,e){t.uniform4uiv(this.addr,e)}function Zx(t,e,i){const r=this.cache,n=e.length,s=ll(i,n);Ot(r,s)||(t.uniform1iv(this.addr,s),Bt(r,s));for(let a=0;a!==n;++a)i.setTexture2D(e[a]||lg,s[a])}function Jx(t,e,i){const r=this.cache,n=e.length,s=ll(i,n);Ot(r,s)||(t.uniform1iv(this.addr,s),Bt(r,s));for(let a=0;a!==n;++a)i.setTexture3D(e[a]||hg,s[a])}function Qx(t,e,i){const r=this.cache,n=e.length,s=ll(i,n);Ot(r,s)||(t.uniform1iv(this.addr,s),Bt(r,s));for(let a=0;a!==n;++a)i.setTextureCube(e[a]||ug,s[a])}function ey(t,e,i){const r=this.cache,n=e.length,s=ll(i,n);Ot(r,s)||(t.uniform1iv(this.addr,s),Bt(r,s));for(let a=0;a!==n;++a)i.setTexture2DArray(e[a]||cg,s[a])}function ty(t){switch(t){case 5126:return kx;case 35664:return Fx;case 35665:return Ox;case 35666:return Bx;case 35674:return zx;case 35675:return Hx;case 35676:return Vx;case 5124:case 35670:return Gx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return jx;case 5125:return Yx;case 36294:return qx;case 36295:return Kx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return ey}}class iy{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=Nx(i.type)}}class ry{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=ty(i.type)}}class ny{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const n=this.seq;for(let s=0,a=n.length;s!==a;++s){const o=n[s];o.setValue(e,i[o.id],r)}}}const sc=/(\w+)(\])?(\[|\.)?/g;function tf(t,e){t.seq.push(e),t.map[e.id]=e}function sy(t,e,i){const r=t.name,n=r.length;for(sc.lastIndex=0;;){const s=sc.exec(r),a=sc.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){tf(i,c===void 0?new iy(o,t,e):new ry(o,t,e));break}else{let h=i.map[o];h===void 0&&(h=new ny(o),tf(i,h)),i=h}}}class zo{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let n=0;n<r;++n){const s=e.getActiveUniform(i,n),a=e.getUniformLocation(i,s.name);sy(s,a,this)}}setValue(e,i,r,n){const s=this.map[i];s!==void 0&&s.setValue(e,r,n)}setOptional(e,i,r){const n=i[r];n!==void 0&&this.setValue(e,r,n)}static upload(e,i,r,n){for(let s=0,a=i.length;s!==a;++s){const o=i[s],l=r[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,i){const r=[];for(let n=0,s=e.length;n!==s;++n){const a=e[n];a.id in i&&r.push(a)}return r}}function rf(t,e,i){const r=t.createShader(e);return t.shaderSource(r,i),t.compileShader(r),r}const ay=37297;let oy=0;function ly(t,e){const i=t.split(`
`),r=[],n=Math.max(e-6,0),s=Math.min(e+6,i.length);for(let a=n;a<s;a++){const o=a+1;r.push(`${o===e?">":" "} ${o}: ${i[a]}`)}return r.join(`
`)}const nf=new ke;function cy(t){qe._getMatrix(nf,qe.workingColorSpace,t);const e=`mat3( ${nf.elements.map(i=>i.toFixed(4))} )`;switch(qe.getTransfer(t)){case sl:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function sf(t,e,i){const r=t.getShaderParameter(e,t.COMPILE_STATUS),n=t.getShaderInfoLog(e).trim();if(r&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const a=parseInt(s[1]);return i.toUpperCase()+`

`+n+`

`+ly(t.getShaderSource(e),a)}else return n}function hy(t,e){const i=cy(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function uy(t,e){let i;switch(e){case u_:i="Linear";break;case d_:i="Reinhard";break;case f_:i="Cineon";break;case p_:i="ACESFilmic";break;case g_:i="AgX";break;case __:i="Neutral";break;case m_:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+t+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const _o=new U;function dy(){qe.getLuminanceCoefficients(_o);const t=_o.x.toFixed(4),e=_o.y.toFixed(4),i=_o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fy(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function py(t){const e=[];for(const i in t){const r=t[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function my(t,e){const i={},r=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let n=0;n<r;n++){const s=t.getActiveAttrib(e,n),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),i[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return i}function ga(t){return t!==""}function af(t,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function of(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const gy=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(t){return t.replace(gy,vy)}const _y=new Map;function vy(t,e){let i=Be[e];if(i===void 0){const r=_y.get(e);if(r!==void 0)i=Be[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return xh(i)}const xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lf(t){return t.replace(xy,yy)}function yy(t,e,i,r){let n="";for(let s=parseInt(e);s<parseInt(i);s++)n+=r.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function cf(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function My(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Nm?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===W1?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Sr&&(e="SHADOWMAP_TYPE_VSM"),e}function Sy(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Ss:case bs:e="ENVMAP_TYPE_CUBE";break;case nl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function by(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case bs:e="ENVMAP_MODE_REFRACTION";break}return e}function wy(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case km:e="ENVMAP_BLENDING_MULTIPLY";break;case c_:e="ENVMAP_BLENDING_MIX";break;case h_:e="ENVMAP_BLENDING_ADD";break}return e}function Ey(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function Ty(t,e,i,r){const n=t.getContext(),s=i.defines;let a=i.vertexShader,o=i.fragmentShader;const l=My(i),c=Sy(i),h=by(i),u=wy(i),d=Ey(i),f=fy(i),g=py(s),v=n.createProgram();let m,p,b=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(ga).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(ga).join(`
`),p.length>0&&(p+=`
`)):(m=[cf(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),p=[cf(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",i.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Lr?"#define TONE_MAPPING":"",i.toneMapping!==Lr?Be.tonemapping_pars_fragment:"",i.toneMapping!==Lr?uy("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,hy("linearToOutputTexel",i.outputColorSpace),dy(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ga).join(`
`)),a=xh(a),a=af(a,i),a=of(a,i),o=xh(o),o=af(o,i),o=of(o,i),a=lf(a),o=lf(o),i.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",i.glslVersion===Ar?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Ar?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=b+m+a,_=b+p+o,C=rf(n,n.VERTEX_SHADER,x),M=rf(n,n.FRAGMENT_SHADER,_);n.attachShader(v,C),n.attachShader(v,M),i.index0AttributeName!==void 0?n.bindAttribLocation(v,0,i.index0AttributeName):i.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function w(R){if(t.debug.checkShaderErrors){const L=n.getProgramInfoLog(v).trim(),I=n.getShaderInfoLog(C).trim(),k=n.getShaderInfoLog(M).trim();let j=!0,W=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(j=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(n,v,C,M);else{const Z=sf(n,C,"vertex"),G=sf(n,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+Z+`
`+G)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(I===""||k==="")&&(W=!1);W&&(R.diagnostics={runnable:j,programLog:L,vertexShader:{log:I,prefix:m},fragmentShader:{log:k,prefix:p}})}n.deleteShader(C),n.deleteShader(M),A=new zo(n,v),S=my(n,v)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let y=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=n.getProgramParameter(v,ay)),y},this.destroy=function(){r.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=oy++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=M,this}let Ay=0;class Cy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,n=this._getShaderStage(i),s=this._getShaderStage(r),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new Ry(e),i.set(e,r)),r}}class Ry{constructor(e){this.id=Ay++,this.code=e,this.usedTimes=0}}function Py(t,e,i,r,n,s,a){const o=new ru,l=new Cy,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures;let f=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,R,L,I){const k=L.fog,j=I.geometry,W=S.isMeshStandardMaterial?L.environment:null,Z=(S.isMeshStandardMaterial?i:e).get(S.envMap||W),G=Z&&Z.mapping===nl?Z.image.height:null,te=g[S.type];S.precision!==null&&(f=n.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const he=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Pe=he!==void 0?he.length:0;let Fe=0;j.morphAttributes.position!==void 0&&(Fe=1),j.morphAttributes.normal!==void 0&&(Fe=2),j.morphAttributes.color!==void 0&&(Fe=3);let Je,X,Q,pe;if(te){const tt=rr[te];Je=tt.vertexShader,X=tt.fragmentShader}else Je=S.vertexShader,X=S.fragmentShader,l.update(S),Q=l.getVertexShaderID(S),pe=l.getFragmentShaderID(S);const ie=t.getRenderTarget(),ve=t.state.buffers.depth.getReversed(),Ae=I.isInstancedMesh===!0,De=I.isBatchedMesh===!0,gt=!!S.map,je=!!S.matcap,Et=!!Z,O=!!S.aoMap,Pi=!!S.lightMap,He=!!S.bumpMap,Ve=!!S.normalMap,Ce=!!S.displacementMap,at=!!S.emissiveMap,Ee=!!S.metalnessMap,P=!!S.roughnessMap,E=S.anisotropy>0,B=S.clearcoat>0,q=S.dispersion>0,$=S.iridescence>0,Y=S.sheen>0,ye=S.transmission>0,ae=E&&!!S.anisotropyMap,fe=B&&!!S.clearcoatMap,Ye=B&&!!S.clearcoatNormalMap,ee=B&&!!S.clearcoatRoughnessMap,ue=$&&!!S.iridescenceMap,Re=$&&!!S.iridescenceThicknessMap,Le=Y&&!!S.sheenColorMap,de=Y&&!!S.sheenRoughnessMap,Ge=!!S.specularMap,Oe=!!S.specularColorMap,st=!!S.specularIntensityMap,N=ye&&!!S.transmissionMap,se=ye&&!!S.thicknessMap,V=!!S.gradientMap,K=!!S.alphaMap,oe=S.alphaTest>0,re=!!S.alphaHash,We=!!S.extensions;let St=Lr;S.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(St=t.toneMapping);const Yt={shaderID:te,shaderType:S.type,shaderName:S.name,vertexShader:Je,fragmentShader:X,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:pe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:De,batchingColor:De&&I._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&I.instanceColor!==null,instancingMorph:Ae&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?t.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Hs,alphaToCoverage:!!S.alphaToCoverage,map:gt,matcap:je,envMap:Et,envMapMode:Et&&Z.mapping,envMapCubeUVHeight:G,aoMap:O,lightMap:Pi,bumpMap:He,normalMap:Ve,displacementMap:d&&Ce,emissiveMap:at,normalMapObjectSpace:Ve&&S.normalMapType===S_,normalMapTangentSpace:Ve&&S.normalMapType===M_,metalnessMap:Ee,roughnessMap:P,anisotropy:E,anisotropyMap:ae,clearcoat:B,clearcoatMap:fe,clearcoatNormalMap:Ye,clearcoatRoughnessMap:ee,dispersion:q,iridescence:$,iridescenceMap:ue,iridescenceThicknessMap:Re,sheen:Y,sheenColorMap:Le,sheenRoughnessMap:de,specularMap:Ge,specularColorMap:Oe,specularIntensityMap:st,transmission:ye,transmissionMap:N,thicknessMap:se,gradientMap:V,opaque:S.transparent===!1&&S.blending===ms&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:oe,alphaHash:re,combine:S.combine,mapUv:gt&&v(S.map.channel),aoMapUv:O&&v(S.aoMap.channel),lightMapUv:Pi&&v(S.lightMap.channel),bumpMapUv:He&&v(S.bumpMap.channel),normalMapUv:Ve&&v(S.normalMap.channel),displacementMapUv:Ce&&v(S.displacementMap.channel),emissiveMapUv:at&&v(S.emissiveMap.channel),metalnessMapUv:Ee&&v(S.metalnessMap.channel),roughnessMapUv:P&&v(S.roughnessMap.channel),anisotropyMapUv:ae&&v(S.anisotropyMap.channel),clearcoatMapUv:fe&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:de&&v(S.sheenRoughnessMap.channel),specularMapUv:Ge&&v(S.specularMap.channel),specularColorMapUv:Oe&&v(S.specularColorMap.channel),specularIntensityMapUv:st&&v(S.specularIntensityMap.channel),transmissionMapUv:N&&v(S.transmissionMap.channel),thicknessMapUv:se&&v(S.thicknessMap.channel),alphaMapUv:K&&v(S.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Ve||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!j.attributes.uv&&(gt||K),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ve,skinning:I.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:Fe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:St,decodeVideoTexture:gt&&S.map.isVideoTexture===!0&&qe.getTransfer(S.map.colorSpace)===it,decodeVideoTextureEmissive:at&&S.emissiveMap.isVideoTexture===!0&&qe.getTransfer(S.emissiveMap.colorSpace)===it,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ni,flipSided:S.side===di,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:We&&S.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&S.extensions.multiDraw===!0||De)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)y.push(R),y.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(b(y,S),x(y,S),y.push(t.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function b(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function x(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){const y=g[S.type];let R;if(y){const L=rr[y];R=fv.clone(L.uniforms)}else R=S.uniforms;return R}function C(S,y){let R;for(let L=0,I=h.length;L<I;L++){const k=h[L];if(k.cacheKey===y){R=k,++R.usedTimes;break}}return R===void 0&&(R=new Ty(t,y,S,s),h.push(R)),R}function M(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:C,releaseProgram:M,releaseShaderCache:w,programs:h,dispose:A}}function Ly(){let t=new WeakMap;function e(a){return t.has(a)}function i(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function r(a){t.delete(a)}function n(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:i,remove:r,update:n,dispose:s}}function Iy(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function hf(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function uf(){const t=[];let e=0;const i=[],r=[],n=[];function s(){e=0,i.length=0,r.length=0,n.length=0}function a(u,d,f,g,v,m){let p=t[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},t[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?r.push(p):f.transparent===!0?n.push(p):i.push(p)}function l(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?r.unshift(p):f.transparent===!0?n.unshift(p):i.unshift(p)}function c(u,d){i.length>1&&i.sort(u||Iy),r.length>1&&r.sort(d||hf),n.length>1&&n.sort(d||hf)}function h(){for(let u=e,d=t.length;u<d;u++){const f=t[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:i,transmissive:r,transparent:n,init:s,push:o,unshift:l,finish:h,sort:c}}function Uy(){let t=new WeakMap;function e(r,n){const s=t.get(r);let a;return s===void 0?(a=new uf,t.set(r,[a])):n>=s.length?(a=new uf,s.push(a)):a=s[n],a}function i(){t=new WeakMap}return{get:e,dispose:i}}function Dy(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new U,color:new Ke};break;case"SpotLight":i={position:new U,direction:new U,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new U,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":i={direction:new U,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":i={color:new Ke,position:new U,halfWidth:new U,halfHeight:new U};break}return t[e.id]=i,i}}}function Ny(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=i,i}}}let ky=0;function Fy(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Oy(t){const e=new Dy,i=Ny(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new U);const n=new U,s=new yt,a=new yt;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)r.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,b=0,x=0,_=0,C=0,M=0,w=0;c.sort(Fy);for(let S=0,y=c.length;S<y;S++){const R=c[S],L=R.color,I=R.intensity,k=R.distance,j=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*I,u+=L.g*I,d+=L.b*I;else if(R.isLightProbe){for(let W=0;W<9;W++)r.probe[W].addScaledVector(R.sh.coefficients[W],I);w++}else if(R.isDirectionalLight){const W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Z=R.shadow,G=i.get(R);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,r.directionalShadow[f]=G,r.directionalShadowMap[f]=j,r.directionalShadowMatrix[f]=R.shadow.matrix,b++}r.directional[f]=W,f++}else if(R.isSpotLight){const W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(L).multiplyScalar(I),W.distance=k,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,r.spot[v]=W;const Z=R.shadow;if(R.map&&(r.spotLightMap[C]=R.map,C++,Z.updateMatrices(R),R.castShadow&&M++),r.spotLightMatrix[v]=Z.matrix,R.castShadow){const G=i.get(R);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,r.spotShadow[v]=G,r.spotShadowMap[v]=j,_++}v++}else if(R.isRectAreaLight){const W=e.get(R);W.color.copy(L).multiplyScalar(I),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),r.rectArea[m]=W,m++}else if(R.isPointLight){const W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){const Z=R.shadow,G=i.get(R);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,G.shadowCameraNear=Z.camera.near,G.shadowCameraFar=Z.camera.far,r.pointShadow[g]=G,r.pointShadowMap[g]=j,r.pointShadowMatrix[g]=R.shadow.matrix,x++}r.point[g]=W,g++}else if(R.isHemisphereLight){const W=e.get(R);W.skyColor.copy(R.color).multiplyScalar(I),W.groundColor.copy(R.groundColor).multiplyScalar(I),r.hemi[p]=W,p++}}m>0&&(t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ne.LTC_FLOAT_1,r.rectAreaLTC2=ne.LTC_FLOAT_2):(r.rectAreaLTC1=ne.LTC_HALF_1,r.rectAreaLTC2=ne.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=u,r.ambient[2]=d;const A=r.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==b||A.numPointShadows!==x||A.numSpotShadows!==_||A.numSpotMaps!==C||A.numLightProbes!==w)&&(r.directional.length=f,r.spot.length=v,r.rectArea.length=m,r.point.length=g,r.hemi.length=p,r.directionalShadow.length=b,r.directionalShadowMap.length=b,r.pointShadow.length=x,r.pointShadowMap.length=x,r.spotShadow.length=_,r.spotShadowMap.length=_,r.directionalShadowMatrix.length=b,r.pointShadowMatrix.length=x,r.spotLightMatrix.length=_+C-M,r.spotLightMap.length=C,r.numSpotLightShadowsWithMaps=M,r.numLightProbes=w,A.directionalLength=f,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=b,A.numPointShadows=x,A.numSpotShadows=_,A.numSpotMaps=C,A.numLightProbes=w,r.version=ky++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const x=c[p];if(x.isDirectionalLight){const _=r.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),u++}else if(x.isSpotLight){const _=r.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const _=r.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(x.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const _=r.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const _=r.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:r}}function df(t){const e=new Oy(t),i=[],r=[];function n(h){c.camera=h,i.length=0,r.length=0}function s(h){i.push(h)}function a(h){r.push(h)}function o(){e.setup(i)}function l(h){e.setupView(i,h)}const c={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function By(t){let e=new WeakMap;function i(n,s=0){const a=e.get(n);let o;return a===void 0?(o=new df(t),e.set(n,[o])):s>=a.length?(o=new df(t),a.push(o)):o=a[s],o}function r(){e=new WeakMap}return{get:i,dispose:r}}class zy extends Oa{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=x_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hy extends Oa{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gy=`uniform sampler2D shadow_pass;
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
}`;function Wy(t,e,i){let r=new ng;const n=new ze,s=new ze,a=new At,o=new zy({depthPacking:y_}),l=new Hy,c={},h=i.maxTextureSize,u={[tn]:di,[di]:tn,[Ni]:Ni},d=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:Vy,fragmentShader:Gy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Nt;g.setAttribute("position",new lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Wt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nm;let p=this.type;this.render=function(M,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const S=t.getRenderTarget(),y=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),L=t.state;L.setBlending(Qr),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=p!==Sr&&this.type===Sr,k=p===Sr&&this.type!==Sr;for(let j=0,W=M.length;j<W;j++){const Z=M[j],G=Z.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);const te=G.getFrameExtents();if(n.multiply(te),s.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/te.x),n.x=s.x*te.x,G.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/te.y),n.y=s.y*te.y,G.mapSize.y=s.y)),G.map===null||I===!0||k===!0){const Pe=this.type!==Sr?{minFilter:Si,magFilter:Si}:{};G.map!==null&&G.map.dispose(),G.map=new rn(n.x,n.y,Pe),G.map.texture.name=Z.name+".shadowMap",G.camera.updateProjectionMatrix()}t.setRenderTarget(G.map),t.clear();const he=G.getViewportCount();for(let Pe=0;Pe<he;Pe++){const Fe=G.getViewport(Pe);a.set(s.x*Fe.x,s.y*Fe.y,s.x*Fe.z,s.y*Fe.w),L.viewport(a),G.updateMatrices(Z,Pe),r=G.getFrustum(),_(w,A,G.camera,Z,this.type)}G.isPointLightShadow!==!0&&this.type===Sr&&b(G,A),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,t.setRenderTarget(S,y,R)};function b(M,w){const A=e.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new rn(n.x,n.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,t.setRenderTarget(M.mapPass),t.clear(),t.renderBufferDirect(w,null,A,d,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,t.setRenderTarget(M.map),t.clear(),t.renderBufferDirect(w,null,A,f,v,null)}function x(M,w,A,S){let y=null;const R=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)y=R;else if(y=A.isPointLight===!0?l:o,t.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const L=y.uuid,I=w.uuid;let k=c[L];k===void 0&&(k={},c[L]=k);let j=k[I];j===void 0&&(j=y.clone(),k[I]=j,w.addEventListener("dispose",C)),y=j}if(y.visible=w.visible,y.wireframe=w.wireframe,S===Sr?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:u[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const L=t.properties.get(y);L.light=A}return y}function _(M,w,A,S,y){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===Sr)&&(!M.frustumCulled||r.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);const L=e.update(M),I=M.material;if(Array.isArray(I)){const k=L.groups;for(let j=0,W=k.length;j<W;j++){const Z=k[j],G=I[Z.materialIndex];if(G&&G.visible){const te=x(M,G,S,y);M.onBeforeShadow(t,M,w,A,L,te,Z),t.renderBufferDirect(A,null,L,te,M,Z),M.onAfterShadow(t,M,w,A,L,te,Z)}}}else if(I.visible){const k=x(M,I,S,y);M.onBeforeShadow(t,M,w,A,L,k,null),t.renderBufferDirect(A,null,L,k,M,null),M.onAfterShadow(t,M,w,A,L,k,null)}}const R=M.children;for(let L=0,I=R.length;L<I;L++)_(R[L],w,A,S,y)}function C(M){M.target.removeEventListener("dispose",C);for(const w in c){const A=c[w],S=M.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}const Xy={[kc]:Fc,[Oc]:Hc,[Bc]:Vc,[Ms]:zc,[Fc]:kc,[Hc]:Oc,[Vc]:Bc,[zc]:Ms};function jy(t,e){function i(){let N=!1;const se=new At;let V=null;const K=new At(0,0,0,0);return{setMask:function(oe){V!==oe&&!N&&(t.colorMask(oe,oe,oe,oe),V=oe)},setLocked:function(oe){N=oe},setClear:function(oe,re,We,St,Yt){Yt===!0&&(oe*=St,re*=St,We*=St),se.set(oe,re,We,St),K.equals(se)===!1&&(t.clearColor(oe,re,We,St),K.copy(se))},reset:function(){N=!1,V=null,K.set(-1,0,0,0)}}}function r(){let N=!1,se=!1,V=null,K=null,oe=null;return{setReversed:function(re){if(se!==re){const We=e.get("EXT_clip_control");se?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);const St=oe;oe=null,this.setClear(St)}se=re},getReversed:function(){return se},setTest:function(re){re?ie(t.DEPTH_TEST):ve(t.DEPTH_TEST)},setMask:function(re){V!==re&&!N&&(t.depthMask(re),V=re)},setFunc:function(re){if(se&&(re=Xy[re]),K!==re){switch(re){case kc:t.depthFunc(t.NEVER);break;case Fc:t.depthFunc(t.ALWAYS);break;case Oc:t.depthFunc(t.LESS);break;case Ms:t.depthFunc(t.LEQUAL);break;case Bc:t.depthFunc(t.EQUAL);break;case zc:t.depthFunc(t.GEQUAL);break;case Hc:t.depthFunc(t.GREATER);break;case Vc:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}K=re}},setLocked:function(re){N=re},setClear:function(re){oe!==re&&(se&&(re=1-re),t.clearDepth(re),oe=re)},reset:function(){N=!1,V=null,K=null,oe=null,se=!1}}}function n(){let N=!1,se=null,V=null,K=null,oe=null,re=null,We=null,St=null,Yt=null;return{setTest:function(tt){N||(tt?ie(t.STENCIL_TEST):ve(t.STENCIL_TEST))},setMask:function(tt){se!==tt&&!N&&(t.stencilMask(tt),se=tt)},setFunc:function(tt,zi,pr){(V!==tt||K!==zi||oe!==pr)&&(t.stencilFunc(tt,zi,pr),V=tt,K=zi,oe=pr)},setOp:function(tt,zi,pr){(re!==tt||We!==zi||St!==pr)&&(t.stencilOp(tt,zi,pr),re=tt,We=zi,St=pr)},setLocked:function(tt){N=tt},setClear:function(tt){Yt!==tt&&(t.clearStencil(tt),Yt=tt)},reset:function(){N=!1,se=null,V=null,K=null,oe=null,re=null,We=null,St=null,Yt=null}}}const s=new i,a=new r,o=new n,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,x=null,_=null,C=null,M=null,w=new Ke(0,0,0),A=0,S=!1,y=null,R=null,L=null,I=null,k=null;const j=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Z=0;const G=t.getParameter(t.VERSION);G.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=Z>=1):G.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=Z>=2);let te=null,he={};const Pe=t.getParameter(t.SCISSOR_BOX),Fe=t.getParameter(t.VIEWPORT),Je=new At().fromArray(Pe),X=new At().fromArray(Fe);function Q(N,se,V,K){const oe=new Uint8Array(4),re=t.createTexture();t.bindTexture(N,re),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let We=0;We<V;We++)N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?t.texImage3D(se,0,t.RGBA,1,1,K,0,t.RGBA,t.UNSIGNED_BYTE,oe):t.texImage2D(se+We,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,oe);return re}const pe={};pe[t.TEXTURE_2D]=Q(t.TEXTURE_2D,t.TEXTURE_2D,1),pe[t.TEXTURE_CUBE_MAP]=Q(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[t.TEXTURE_2D_ARRAY]=Q(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),pe[t.TEXTURE_3D]=Q(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(t.DEPTH_TEST),a.setFunc(Ms),He(!1),Ve(gd),ie(t.CULL_FACE),O(Qr);function ie(N){h[N]!==!0&&(t.enable(N),h[N]=!0)}function ve(N){h[N]!==!1&&(t.disable(N),h[N]=!1)}function Ae(N,se){return u[N]!==se?(t.bindFramebuffer(N,se),u[N]=se,N===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=se),N===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=se),!0):!1}function De(N,se){let V=f,K=!1;if(N){V=d.get(se),V===void 0&&(V=[],d.set(se,V));const oe=N.textures;if(V.length!==oe.length||V[0]!==t.COLOR_ATTACHMENT0){for(let re=0,We=oe.length;re<We;re++)V[re]=t.COLOR_ATTACHMENT0+re;V.length=oe.length,K=!0}}else V[0]!==t.BACK&&(V[0]=t.BACK,K=!0);K&&t.drawBuffers(V)}function gt(N){return g!==N?(t.useProgram(N),g=N,!0):!1}const je={[xn]:t.FUNC_ADD,[j1]:t.FUNC_SUBTRACT,[Y1]:t.FUNC_REVERSE_SUBTRACT};je[q1]=t.MIN,je[K1]=t.MAX;const Et={[$1]:t.ZERO,[Z1]:t.ONE,[J1]:t.SRC_COLOR,[Dc]:t.SRC_ALPHA,[n_]:t.SRC_ALPHA_SATURATE,[i_]:t.DST_COLOR,[e_]:t.DST_ALPHA,[Q1]:t.ONE_MINUS_SRC_COLOR,[Nc]:t.ONE_MINUS_SRC_ALPHA,[r_]:t.ONE_MINUS_DST_COLOR,[t_]:t.ONE_MINUS_DST_ALPHA,[s_]:t.CONSTANT_COLOR,[a_]:t.ONE_MINUS_CONSTANT_COLOR,[o_]:t.CONSTANT_ALPHA,[l_]:t.ONE_MINUS_CONSTANT_ALPHA};function O(N,se,V,K,oe,re,We,St,Yt,tt){if(N===Qr){v===!0&&(ve(t.BLEND),v=!1);return}if(v===!1&&(ie(t.BLEND),v=!0),N!==X1){if(N!==m||tt!==S){if((p!==xn||_!==xn)&&(t.blendEquation(t.FUNC_ADD),p=xn,_=xn),tt)switch(N){case ms:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Pr:t.blendFunc(t.ONE,t.ONE);break;case _d:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case vd:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ms:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Pr:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case _d:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case vd:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,x=null,C=null,M=null,w.set(0,0,0),A=0,m=N,S=tt}return}oe=oe||se,re=re||V,We=We||K,(se!==p||oe!==_)&&(t.blendEquationSeparate(je[se],je[oe]),p=se,_=oe),(V!==b||K!==x||re!==C||We!==M)&&(t.blendFuncSeparate(Et[V],Et[K],Et[re],Et[We]),b=V,x=K,C=re,M=We),(St.equals(w)===!1||Yt!==A)&&(t.blendColor(St.r,St.g,St.b,Yt),w.copy(St),A=Yt),m=N,S=!1}function Pi(N,se){N.side===Ni?ve(t.CULL_FACE):ie(t.CULL_FACE);let V=N.side===di;se&&(V=!V),He(V),N.blending===ms&&N.transparent===!1?O(Qr):O(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const K=N.stencilWrite;o.setTest(K),K&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),at(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ie(t.SAMPLE_ALPHA_TO_COVERAGE):ve(t.SAMPLE_ALPHA_TO_COVERAGE)}function He(N){y!==N&&(N?t.frontFace(t.CW):t.frontFace(t.CCW),y=N)}function Ve(N){N!==V1?(ie(t.CULL_FACE),N!==R&&(N===gd?t.cullFace(t.BACK):N===G1?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ve(t.CULL_FACE),R=N}function Ce(N){N!==L&&(W&&t.lineWidth(N),L=N)}function at(N,se,V){N?(ie(t.POLYGON_OFFSET_FILL),(I!==se||k!==V)&&(t.polygonOffset(se,V),I=se,k=V)):ve(t.POLYGON_OFFSET_FILL)}function Ee(N){N?ie(t.SCISSOR_TEST):ve(t.SCISSOR_TEST)}function P(N){N===void 0&&(N=t.TEXTURE0+j-1),te!==N&&(t.activeTexture(N),te=N)}function E(N,se,V){V===void 0&&(te===null?V=t.TEXTURE0+j-1:V=te);let K=he[V];K===void 0&&(K={type:void 0,texture:void 0},he[V]=K),(K.type!==N||K.texture!==se)&&(te!==V&&(t.activeTexture(V),te=V),t.bindTexture(N,se||pe[N]),K.type=N,K.texture=se)}function B(){const N=he[te];N!==void 0&&N.type!==void 0&&(t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function q(){try{t.compressedTexImage2D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{t.compressedTexImage3D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{t.texSubImage2D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ye(){try{t.texSubImage3D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function fe(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ye(){try{t.texStorage2D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{t.texStorage3D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(){try{t.texImage2D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{t.texImage3D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Le(N){Je.equals(N)===!1&&(t.scissor(N.x,N.y,N.z,N.w),Je.copy(N))}function de(N){X.equals(N)===!1&&(t.viewport(N.x,N.y,N.z,N.w),X.copy(N))}function Ge(N,se){let V=c.get(se);V===void 0&&(V=new WeakMap,c.set(se,V));let K=V.get(N);K===void 0&&(K=t.getUniformBlockIndex(se,N.name),V.set(N,K))}function Oe(N,se){const V=c.get(se).get(N);l.get(se)!==V&&(t.uniformBlockBinding(se,V,N.__bindingPointIndex),l.set(se,V))}function st(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),h={},te=null,he={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,x=null,_=null,C=null,M=null,w=new Ke(0,0,0),A=0,S=!1,y=null,R=null,L=null,I=null,k=null,Je.set(0,0,t.canvas.width,t.canvas.height),X.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ie,disable:ve,bindFramebuffer:Ae,drawBuffers:De,useProgram:gt,setBlending:O,setMaterial:Pi,setFlipSided:He,setCullFace:Ve,setLineWidth:Ce,setPolygonOffset:at,setScissorTest:Ee,activeTexture:P,bindTexture:E,unbindTexture:B,compressedTexImage2D:q,compressedTexImage3D:$,texImage2D:ue,texImage3D:Re,updateUBOMapping:Ge,uniformBlockBinding:Oe,texStorage2D:Ye,texStorage3D:ee,texSubImage2D:Y,texSubImage3D:ye,compressedTexSubImage2D:ae,compressedTexSubImage3D:fe,scissor:Le,viewport:de,reset:st}}function ff(t,e,i,r){const n=Yy(r);switch(i){case Hm:return t*e;case Gm:return t*e;case Wm:return t*e*2;case Xm:return t*e/n.components*n.byteLength;case Qh:return t*e/n.components*n.byteLength;case jm:return t*e*2/n.components*n.byteLength;case eu:return t*e*2/n.components*n.byteLength;case Vm:return t*e*3/n.components*n.byteLength;case ki:return t*e*4/n.components*n.byteLength;case tu:return t*e*4/n.components*n.byteLength;case No:case ko:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Fo:case Oo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case qc:case $c:return Math.max(t,16)*Math.max(e,8)/4;case Yc:case Kc:return Math.max(t,8)*Math.max(e,8)/2;case Zc:case Jc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Qc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case eh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case th:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case ih:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case rh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case nh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case sh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case ah:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case oh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case lh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case ch:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case hh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case uh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case dh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case fh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Bo:case ph:case mh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Ym:case gh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case _h:case vh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Yy(t){switch(t){case or:case Om:return{byteLength:1,components:1};case Ra:case Bm:case zs:return{byteLength:2,components:1};case Zh:case Jh:return{byteLength:2,components:4};case Un:case $h:case nr:return{byteLength:4,components:1};case zm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function qy(t,e,i,r,n,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return f?new OffscreenCanvas(P,E):jo("canvas")}function v(P,E,B){let q=1;const $=Ee(P);if(($.width>B||$.height>B)&&(q=B/Math.max($.width,$.height)),q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Y=Math.floor(q*$.width),ye=Math.floor(q*$.height);u===void 0&&(u=g(Y,ye));const ae=E?g(Y,ye):u;return ae.width=Y,ae.height=ye,ae.getContext("2d").drawImage(P,0,0,Y,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+Y+"x"+ye+")."),ae}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){t.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?t.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function x(P,E,B,q,$=!1){if(P!==null){if(t[P]!==void 0)return t[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Y=E;if(E===t.RED&&(B===t.FLOAT&&(Y=t.R32F),B===t.HALF_FLOAT&&(Y=t.R16F),B===t.UNSIGNED_BYTE&&(Y=t.R8)),E===t.RED_INTEGER&&(B===t.UNSIGNED_BYTE&&(Y=t.R8UI),B===t.UNSIGNED_SHORT&&(Y=t.R16UI),B===t.UNSIGNED_INT&&(Y=t.R32UI),B===t.BYTE&&(Y=t.R8I),B===t.SHORT&&(Y=t.R16I),B===t.INT&&(Y=t.R32I)),E===t.RG&&(B===t.FLOAT&&(Y=t.RG32F),B===t.HALF_FLOAT&&(Y=t.RG16F),B===t.UNSIGNED_BYTE&&(Y=t.RG8)),E===t.RG_INTEGER&&(B===t.UNSIGNED_BYTE&&(Y=t.RG8UI),B===t.UNSIGNED_SHORT&&(Y=t.RG16UI),B===t.UNSIGNED_INT&&(Y=t.RG32UI),B===t.BYTE&&(Y=t.RG8I),B===t.SHORT&&(Y=t.RG16I),B===t.INT&&(Y=t.RG32I)),E===t.RGB_INTEGER&&(B===t.UNSIGNED_BYTE&&(Y=t.RGB8UI),B===t.UNSIGNED_SHORT&&(Y=t.RGB16UI),B===t.UNSIGNED_INT&&(Y=t.RGB32UI),B===t.BYTE&&(Y=t.RGB8I),B===t.SHORT&&(Y=t.RGB16I),B===t.INT&&(Y=t.RGB32I)),E===t.RGBA_INTEGER&&(B===t.UNSIGNED_BYTE&&(Y=t.RGBA8UI),B===t.UNSIGNED_SHORT&&(Y=t.RGBA16UI),B===t.UNSIGNED_INT&&(Y=t.RGBA32UI),B===t.BYTE&&(Y=t.RGBA8I),B===t.SHORT&&(Y=t.RGBA16I),B===t.INT&&(Y=t.RGBA32I)),E===t.RGB&&B===t.UNSIGNED_INT_5_9_9_9_REV&&(Y=t.RGB9_E5),E===t.RGBA){const ye=$?sl:qe.getTransfer(q);B===t.FLOAT&&(Y=t.RGBA32F),B===t.HALF_FLOAT&&(Y=t.RGBA16F),B===t.UNSIGNED_BYTE&&(Y=ye===it?t.SRGB8_ALPHA8:t.RGBA8),B===t.UNSIGNED_SHORT_4_4_4_4&&(Y=t.RGBA4),B===t.UNSIGNED_SHORT_5_5_5_1&&(Y=t.RGB5_A1)}return(Y===t.R16F||Y===t.R32F||Y===t.RG16F||Y===t.RG32F||Y===t.RGBA16F||Y===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function _(P,E){let B;return P?E===null||E===Un||E===ws?B=t.DEPTH24_STENCIL8:E===nr?B=t.DEPTH32F_STENCIL8:E===Ra&&(B=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Un||E===ws?B=t.DEPTH_COMPONENT24:E===nr?B=t.DEPTH_COMPONENT32F:E===Ra&&(B=t.DEPTH_COMPONENT16),B}function C(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Si&&P.minFilter!==ui?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function M(P){const E=P.target;E.removeEventListener("dispose",M),A(E),E.isVideoTexture&&h.delete(E)}function w(P){const E=P.target;E.removeEventListener("dispose",w),y(E)}function A(P){const E=r.get(P);if(E.__webglInit===void 0)return;const B=P.source,q=d.get(B);if(q){const $=q[E.__cacheKey];$.usedTimes--,$.usedTimes===0&&S(P),Object.keys(q).length===0&&d.delete(B)}r.remove(P)}function S(P){const E=r.get(P);t.deleteTexture(E.__webglTexture);const B=P.source,q=d.get(B);delete q[E.__cacheKey],a.memory.textures--}function y(P){const E=r.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),r.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(E.__webglFramebuffer[q]))for(let $=0;$<E.__webglFramebuffer[q].length;$++)t.deleteFramebuffer(E.__webglFramebuffer[q][$]);else t.deleteFramebuffer(E.__webglFramebuffer[q]);E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer[q])}else{if(Array.isArray(E.__webglFramebuffer))for(let q=0;q<E.__webglFramebuffer.length;q++)t.deleteFramebuffer(E.__webglFramebuffer[q]);else t.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&t.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let q=0;q<E.__webglColorRenderbuffer.length;q++)E.__webglColorRenderbuffer[q]&&t.deleteRenderbuffer(E.__webglColorRenderbuffer[q]);E.__webglDepthRenderbuffer&&t.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const B=P.textures;for(let q=0,$=B.length;q<$;q++){const Y=r.get(B[q]);Y.__webglTexture&&(t.deleteTexture(Y.__webglTexture),a.memory.textures--),r.remove(B[q])}r.remove(P)}let R=0;function L(){R=0}function I(){const P=R;return P>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+n.maxTextures),R+=1,P}function k(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function j(P,E){const B=r.get(P);if(P.isVideoTexture&&Ce(P),P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){const q=P.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(B,P,E);return}}i.bindTexture(t.TEXTURE_2D,B.__webglTexture,t.TEXTURE0+E)}function W(P,E){const B=r.get(P);if(P.version>0&&B.__version!==P.version){X(B,P,E);return}i.bindTexture(t.TEXTURE_2D_ARRAY,B.__webglTexture,t.TEXTURE0+E)}function Z(P,E){const B=r.get(P);if(P.version>0&&B.__version!==P.version){X(B,P,E);return}i.bindTexture(t.TEXTURE_3D,B.__webglTexture,t.TEXTURE0+E)}function G(P,E){const B=r.get(P);if(P.version>0&&B.__version!==P.version){Q(B,P,E);return}i.bindTexture(t.TEXTURE_CUBE_MAP,B.__webglTexture,t.TEXTURE0+E)}const te={[Xc]:t.REPEAT,[Er]:t.CLAMP_TO_EDGE,[jc]:t.MIRRORED_REPEAT},he={[Si]:t.NEAREST,[v_]:t.NEAREST_MIPMAP_NEAREST,[$a]:t.NEAREST_MIPMAP_LINEAR,[ui]:t.LINEAR,[Ul]:t.LINEAR_MIPMAP_NEAREST,[Tr]:t.LINEAR_MIPMAP_LINEAR},Pe={[b_]:t.NEVER,[R_]:t.ALWAYS,[w_]:t.LESS,[qm]:t.LEQUAL,[E_]:t.EQUAL,[C_]:t.GEQUAL,[T_]:t.GREATER,[A_]:t.NOTEQUAL};function Fe(P,E){if(E.type===nr&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===ui||E.magFilter===Ul||E.magFilter===$a||E.magFilter===Tr||E.minFilter===ui||E.minFilter===Ul||E.minFilter===$a||E.minFilter===Tr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(P,t.TEXTURE_WRAP_S,te[E.wrapS]),t.texParameteri(P,t.TEXTURE_WRAP_T,te[E.wrapT]),(P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)&&t.texParameteri(P,t.TEXTURE_WRAP_R,te[E.wrapR]),t.texParameteri(P,t.TEXTURE_MAG_FILTER,he[E.magFilter]),t.texParameteri(P,t.TEXTURE_MIN_FILTER,he[E.minFilter]),E.compareFunction&&(t.texParameteri(P,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(P,t.TEXTURE_COMPARE_FUNC,Pe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Si||E.minFilter!==$a&&E.minFilter!==Tr||E.type===nr&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");t.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function Je(P,E){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",M));const q=E.source;let $=d.get(q);$===void 0&&($={},d.set(q,$));const Y=k(E);if(Y!==P.__cacheKey){$[Y]===void 0&&($[Y]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,B=!0),$[Y].usedTimes++;const ye=$[P.__cacheKey];ye!==void 0&&($[P.__cacheKey].usedTimes--,ye.usedTimes===0&&S(E)),P.__cacheKey=Y,P.__webglTexture=$[Y].texture}return B}function X(P,E,B){let q=t.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(q=t.TEXTURE_2D_ARRAY),E.isData3DTexture&&(q=t.TEXTURE_3D);const $=Je(P,E),Y=E.source;i.bindTexture(q,P.__webglTexture,t.TEXTURE0+B);const ye=r.get(Y);if(Y.version!==ye.__version||$===!0){i.activeTexture(t.TEXTURE0+B);const ae=qe.getPrimaries(qe.workingColorSpace),fe=E.colorSpace===Zr?null:qe.getPrimaries(E.colorSpace),Ye=E.colorSpace===Zr||ae===fe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let ee=v(E.image,!1,n.maxTextureSize);ee=at(E,ee);const ue=s.convert(E.format,E.colorSpace),Re=s.convert(E.type);let Le=x(E.internalFormat,ue,Re,E.colorSpace,E.isVideoTexture);Fe(q,E);let de;const Ge=E.mipmaps,Oe=E.isVideoTexture!==!0,st=ye.__version===void 0||$===!0,N=Y.dataReady,se=C(E,ee);if(E.isDepthTexture)Le=_(E.format===Es,E.type),st&&(Oe?i.texStorage2D(t.TEXTURE_2D,1,Le,ee.width,ee.height):i.texImage2D(t.TEXTURE_2D,0,Le,ee.width,ee.height,0,ue,Re,null));else if(E.isDataTexture)if(Ge.length>0){Oe&&st&&i.texStorage2D(t.TEXTURE_2D,se,Le,Ge[0].width,Ge[0].height);for(let V=0,K=Ge.length;V<K;V++)de=Ge[V],Oe?N&&i.texSubImage2D(t.TEXTURE_2D,V,0,0,de.width,de.height,ue,Re,de.data):i.texImage2D(t.TEXTURE_2D,V,Le,de.width,de.height,0,ue,Re,de.data);E.generateMipmaps=!1}else Oe?(st&&i.texStorage2D(t.TEXTURE_2D,se,Le,ee.width,ee.height),N&&i.texSubImage2D(t.TEXTURE_2D,0,0,0,ee.width,ee.height,ue,Re,ee.data)):i.texImage2D(t.TEXTURE_2D,0,Le,ee.width,ee.height,0,ue,Re,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Oe&&st&&i.texStorage3D(t.TEXTURE_2D_ARRAY,se,Le,Ge[0].width,Ge[0].height,ee.depth);for(let V=0,K=Ge.length;V<K;V++)if(de=Ge[V],E.format!==ki)if(ue!==null)if(Oe){if(N)if(E.layerUpdates.size>0){const oe=ff(de.width,de.height,E.format,E.type);for(const re of E.layerUpdates){const We=de.data.subarray(re*oe/de.data.BYTES_PER_ELEMENT,(re+1)*oe/de.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,V,0,0,re,de.width,de.height,1,ue,We)}E.clearLayerUpdates()}else i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,V,0,0,0,de.width,de.height,ee.depth,ue,de.data)}else i.compressedTexImage3D(t.TEXTURE_2D_ARRAY,V,Le,de.width,de.height,ee.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?N&&i.texSubImage3D(t.TEXTURE_2D_ARRAY,V,0,0,0,de.width,de.height,ee.depth,ue,Re,de.data):i.texImage3D(t.TEXTURE_2D_ARRAY,V,Le,de.width,de.height,ee.depth,0,ue,Re,de.data)}else{Oe&&st&&i.texStorage2D(t.TEXTURE_2D,se,Le,Ge[0].width,Ge[0].height);for(let V=0,K=Ge.length;V<K;V++)de=Ge[V],E.format!==ki?ue!==null?Oe?N&&i.compressedTexSubImage2D(t.TEXTURE_2D,V,0,0,de.width,de.height,ue,de.data):i.compressedTexImage2D(t.TEXTURE_2D,V,Le,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?N&&i.texSubImage2D(t.TEXTURE_2D,V,0,0,de.width,de.height,ue,Re,de.data):i.texImage2D(t.TEXTURE_2D,V,Le,de.width,de.height,0,ue,Re,de.data)}else if(E.isDataArrayTexture)if(Oe){if(st&&i.texStorage3D(t.TEXTURE_2D_ARRAY,se,Le,ee.width,ee.height,ee.depth),N)if(E.layerUpdates.size>0){const V=ff(ee.width,ee.height,E.format,E.type);for(const K of E.layerUpdates){const oe=ee.data.subarray(K*V/ee.data.BYTES_PER_ELEMENT,(K+1)*V/ee.data.BYTES_PER_ELEMENT);i.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,K,ee.width,ee.height,1,ue,Re,oe)}E.clearLayerUpdates()}else i.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ue,Re,ee.data)}else i.texImage3D(t.TEXTURE_2D_ARRAY,0,Le,ee.width,ee.height,ee.depth,0,ue,Re,ee.data);else if(E.isData3DTexture)Oe?(st&&i.texStorage3D(t.TEXTURE_3D,se,Le,ee.width,ee.height,ee.depth),N&&i.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ue,Re,ee.data)):i.texImage3D(t.TEXTURE_3D,0,Le,ee.width,ee.height,ee.depth,0,ue,Re,ee.data);else if(E.isFramebufferTexture){if(st)if(Oe)i.texStorage2D(t.TEXTURE_2D,se,Le,ee.width,ee.height);else{let V=ee.width,K=ee.height;for(let oe=0;oe<se;oe++)i.texImage2D(t.TEXTURE_2D,oe,Le,V,K,0,ue,Re,null),V>>=1,K>>=1}}else if(Ge.length>0){if(Oe&&st){const V=Ee(Ge[0]);i.texStorage2D(t.TEXTURE_2D,se,Le,V.width,V.height)}for(let V=0,K=Ge.length;V<K;V++)de=Ge[V],Oe?N&&i.texSubImage2D(t.TEXTURE_2D,V,0,0,ue,Re,de):i.texImage2D(t.TEXTURE_2D,V,Le,ue,Re,de);E.generateMipmaps=!1}else if(Oe){if(st){const V=Ee(ee);i.texStorage2D(t.TEXTURE_2D,se,Le,V.width,V.height)}N&&i.texSubImage2D(t.TEXTURE_2D,0,0,0,ue,Re,ee)}else i.texImage2D(t.TEXTURE_2D,0,Le,ue,Re,ee);m(E)&&p(q),ye.__version=Y.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Q(P,E,B){if(E.image.length!==6)return;const q=Je(P,E),$=E.source;i.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+B);const Y=r.get($);if($.version!==Y.__version||q===!0){i.activeTexture(t.TEXTURE0+B);const ye=qe.getPrimaries(qe.workingColorSpace),ae=E.colorSpace===Zr?null:qe.getPrimaries(E.colorSpace),fe=E.colorSpace===Zr||ye===ae?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const Ye=E.isCompressedTexture||E.image[0].isCompressedTexture,ee=E.image[0]&&E.image[0].isDataTexture,ue=[];for(let K=0;K<6;K++)!Ye&&!ee?ue[K]=v(E.image[K],!0,n.maxCubemapSize):ue[K]=ee?E.image[K].image:E.image[K],ue[K]=at(E,ue[K]);const Re=ue[0],Le=s.convert(E.format,E.colorSpace),de=s.convert(E.type),Ge=x(E.internalFormat,Le,de,E.colorSpace),Oe=E.isVideoTexture!==!0,st=Y.__version===void 0||q===!0,N=$.dataReady;let se=C(E,Re);Fe(t.TEXTURE_CUBE_MAP,E);let V;if(Ye){Oe&&st&&i.texStorage2D(t.TEXTURE_CUBE_MAP,se,Ge,Re.width,Re.height);for(let K=0;K<6;K++){V=ue[K].mipmaps;for(let oe=0;oe<V.length;oe++){const re=V[oe];E.format!==ki?Le!==null?Oe?N&&i.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,oe,0,0,re.width,re.height,Le,re.data):i.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,oe,Ge,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?N&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,oe,0,0,re.width,re.height,Le,de,re.data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,oe,Ge,re.width,re.height,0,Le,de,re.data)}}}else{if(V=E.mipmaps,Oe&&st){V.length>0&&se++;const K=Ee(ue[0]);i.texStorage2D(t.TEXTURE_CUBE_MAP,se,Ge,K.width,K.height)}for(let K=0;K<6;K++)if(ee){Oe?N&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ue[K].width,ue[K].height,Le,de,ue[K].data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ge,ue[K].width,ue[K].height,0,Le,de,ue[K].data);for(let oe=0;oe<V.length;oe++){const re=V[oe].image[K].image;Oe?N&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,oe+1,0,0,re.width,re.height,Le,de,re.data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,oe+1,Ge,re.width,re.height,0,Le,de,re.data)}}else{Oe?N&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Le,de,ue[K]):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ge,Le,de,ue[K]);for(let oe=0;oe<V.length;oe++){const re=V[oe];Oe?N&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,oe+1,0,0,Le,de,re.image[K]):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,oe+1,Ge,Le,de,re.image[K])}}}m(E)&&p(t.TEXTURE_CUBE_MAP),Y.__version=$.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function pe(P,E,B,q,$,Y){const ye=s.convert(B.format,B.colorSpace),ae=s.convert(B.type),fe=x(B.internalFormat,ye,ae,B.colorSpace),Ye=r.get(E),ee=r.get(B);if(ee.__renderTarget=E,!Ye.__hasExternalTextures){const ue=Math.max(1,E.width>>Y),Re=Math.max(1,E.height>>Y);$===t.TEXTURE_3D||$===t.TEXTURE_2D_ARRAY?i.texImage3D($,Y,fe,ue,Re,E.depth,0,ye,ae,null):i.texImage2D($,Y,fe,ue,Re,0,ye,ae,null)}i.bindFramebuffer(t.FRAMEBUFFER,P),Ve(E)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,q,$,ee.__webglTexture,0,He(E)):($===t.TEXTURE_2D||$>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,q,$,ee.__webglTexture,Y),i.bindFramebuffer(t.FRAMEBUFFER,null)}function ie(P,E,B){if(t.bindRenderbuffer(t.RENDERBUFFER,P),E.depthBuffer){const q=E.depthTexture,$=q&&q.isDepthTexture?q.type:null,Y=_(E.stencilBuffer,$),ye=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ae=He(E);Ve(E)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ae,Y,E.width,E.height):B?t.renderbufferStorageMultisample(t.RENDERBUFFER,ae,Y,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,Y,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ye,t.RENDERBUFFER,P)}else{const q=E.textures;for(let $=0;$<q.length;$++){const Y=q[$],ye=s.convert(Y.format,Y.colorSpace),ae=s.convert(Y.type),fe=x(Y.internalFormat,ye,ae,Y.colorSpace),Ye=He(E);B&&Ve(E)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ye,fe,E.width,E.height):Ve(E)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ye,fe,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,fe,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ve(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(t.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const B=r.get(E.depthTexture);B.__renderTarget=E,(!B.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),j(E.depthTexture,0);const q=B.__webglTexture,$=He(E);if(E.depthTexture.format===gs)Ve(E)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,q,0,$):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,q,0);else if(E.depthTexture.format===Es)Ve(E)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,q,0,$):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function Ae(P){const E=r.get(P),B=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const q=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),q){const $=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,q.removeEventListener("dispose",$)};q.addEventListener("dispose",$),E.__depthDisposeCallback=$}E.__boundDepthTexture=q}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");ve(E.__webglFramebuffer,P)}else if(B){E.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(i.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[q]),E.__webglDepthbuffer[q]===void 0)E.__webglDepthbuffer[q]=t.createRenderbuffer(),ie(E.__webglDepthbuffer[q],P,!1);else{const $=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer[q];t.bindRenderbuffer(t.RENDERBUFFER,Y),t.framebufferRenderbuffer(t.FRAMEBUFFER,$,t.RENDERBUFFER,Y)}}else if(i.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=t.createRenderbuffer(),ie(E.__webglDepthbuffer,P,!1);else{const q=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,$),t.framebufferRenderbuffer(t.FRAMEBUFFER,q,t.RENDERBUFFER,$)}i.bindFramebuffer(t.FRAMEBUFFER,null)}function De(P,E,B){const q=r.get(P);E!==void 0&&pe(q.__webglFramebuffer,P,P.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),B!==void 0&&Ae(P)}function gt(P){const E=P.texture,B=r.get(P),q=r.get(E);P.addEventListener("dispose",w);const $=P.textures,Y=P.isWebGLCubeRenderTarget===!0,ye=$.length>1;if(ye||(q.__webglTexture===void 0&&(q.__webglTexture=t.createTexture()),q.__version=E.version,a.memory.textures++),Y){B.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer[ae]=[];for(let fe=0;fe<E.mipmaps.length;fe++)B.__webglFramebuffer[ae][fe]=t.createFramebuffer()}else B.__webglFramebuffer[ae]=t.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer=[];for(let ae=0;ae<E.mipmaps.length;ae++)B.__webglFramebuffer[ae]=t.createFramebuffer()}else B.__webglFramebuffer=t.createFramebuffer();if(ye)for(let ae=0,fe=$.length;ae<fe;ae++){const Ye=r.get($[ae]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=t.createTexture(),a.memory.textures++)}if(P.samples>0&&Ve(P)===!1){B.__webglMultisampledFramebuffer=t.createFramebuffer(),B.__webglColorRenderbuffer=[],i.bindFramebuffer(t.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ae=0;ae<$.length;ae++){const fe=$[ae];B.__webglColorRenderbuffer[ae]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,B.__webglColorRenderbuffer[ae]);const Ye=s.convert(fe.format,fe.colorSpace),ee=s.convert(fe.type),ue=x(fe.internalFormat,Ye,ee,fe.colorSpace,P.isXRRenderTarget===!0),Re=He(P);t.renderbufferStorageMultisample(t.RENDERBUFFER,Re,ue,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ae,t.RENDERBUFFER,B.__webglColorRenderbuffer[ae])}t.bindRenderbuffer(t.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=t.createRenderbuffer(),ie(B.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Y){i.bindTexture(t.TEXTURE_CUBE_MAP,q.__webglTexture),Fe(t.TEXTURE_CUBE_MAP,E);for(let ae=0;ae<6;ae++)if(E.mipmaps&&E.mipmaps.length>0)for(let fe=0;fe<E.mipmaps.length;fe++)pe(B.__webglFramebuffer[ae][fe],P,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,fe);else pe(B.__webglFramebuffer[ae],P,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(E)&&p(t.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(ye){for(let ae=0,fe=$.length;ae<fe;ae++){const Ye=$[ae],ee=r.get(Ye);i.bindTexture(t.TEXTURE_2D,ee.__webglTexture),Fe(t.TEXTURE_2D,Ye),pe(B.__webglFramebuffer,P,Ye,t.COLOR_ATTACHMENT0+ae,t.TEXTURE_2D,0),m(Ye)&&p(t.TEXTURE_2D)}i.unbindTexture()}else{let ae=t.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ae=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),i.bindTexture(ae,q.__webglTexture),Fe(ae,E),E.mipmaps&&E.mipmaps.length>0)for(let fe=0;fe<E.mipmaps.length;fe++)pe(B.__webglFramebuffer[fe],P,E,t.COLOR_ATTACHMENT0,ae,fe);else pe(B.__webglFramebuffer,P,E,t.COLOR_ATTACHMENT0,ae,0);m(E)&&p(ae),i.unbindTexture()}P.depthBuffer&&Ae(P)}function je(P){const E=P.textures;for(let B=0,q=E.length;B<q;B++){const $=E[B];if(m($)){const Y=b(P),ye=r.get($).__webglTexture;i.bindTexture(Y,ye),p(Y),i.unbindTexture()}}}const Et=[],O=[];function Pi(P){if(P.samples>0){if(Ve(P)===!1){const E=P.textures,B=P.width,q=P.height;let $=t.COLOR_BUFFER_BIT;const Y=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ye=r.get(P),ae=E.length>1;if(ae)for(let fe=0;fe<E.length;fe++)i.bindFramebuffer(t.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.RENDERBUFFER,null),i.bindFramebuffer(t.FRAMEBUFFER,ye.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.TEXTURE_2D,null,0);i.bindFramebuffer(t.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.bindFramebuffer(t.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let fe=0;fe<E.length;fe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&($|=t.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&($|=t.STENCIL_BUFFER_BIT)),ae){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ye.__webglColorRenderbuffer[fe]);const Ye=r.get(E[fe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ye,0)}t.blitFramebuffer(0,0,B,q,0,0,B,q,$,t.NEAREST),l===!0&&(Et.length=0,O.length=0,Et.push(t.COLOR_ATTACHMENT0+fe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Et.push(Y),O.push(Y),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,O)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Et))}if(i.bindFramebuffer(t.READ_FRAMEBUFFER,null),i.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ae)for(let fe=0;fe<E.length;fe++){i.bindFramebuffer(t.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.RENDERBUFFER,ye.__webglColorRenderbuffer[fe]);const Ye=r.get(E[fe]).__webglTexture;i.bindFramebuffer(t.FRAMEBUFFER,ye.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.TEXTURE_2D,Ye,0)}i.bindFramebuffer(t.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const E=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[E])}}}function He(P){return Math.min(n.maxSamples,P.samples)}function Ve(P){const E=r.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ce(P){const E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function at(P,E){const B=P.colorSpace,q=P.format,$=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==Hs&&B!==Zr&&(qe.getTransfer(B)===it?(q!==ki||$!==or)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),E}function Ee(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=j,this.setTexture2DArray=W,this.setTexture3D=Z,this.setTextureCube=G,this.rebindTextures=De,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Pi,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Ve}function Ky(t,e){function i(r,n=Zr){let s;const a=qe.getTransfer(n);if(r===or)return t.UNSIGNED_BYTE;if(r===Zh)return t.UNSIGNED_SHORT_4_4_4_4;if(r===Jh)return t.UNSIGNED_SHORT_5_5_5_1;if(r===zm)return t.UNSIGNED_INT_5_9_9_9_REV;if(r===Om)return t.BYTE;if(r===Bm)return t.SHORT;if(r===Ra)return t.UNSIGNED_SHORT;if(r===$h)return t.INT;if(r===Un)return t.UNSIGNED_INT;if(r===nr)return t.FLOAT;if(r===zs)return t.HALF_FLOAT;if(r===Hm)return t.ALPHA;if(r===Vm)return t.RGB;if(r===ki)return t.RGBA;if(r===Gm)return t.LUMINANCE;if(r===Wm)return t.LUMINANCE_ALPHA;if(r===gs)return t.DEPTH_COMPONENT;if(r===Es)return t.DEPTH_STENCIL;if(r===Xm)return t.RED;if(r===Qh)return t.RED_INTEGER;if(r===jm)return t.RG;if(r===eu)return t.RG_INTEGER;if(r===tu)return t.RGBA_INTEGER;if(r===No||r===ko||r===Fo||r===Oo)if(a===it)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(r===No)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(r===No)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ko)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Fo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Oo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Yc||r===qc||r===Kc||r===$c)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(r===Yc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===qc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Kc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===$c)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Zc||r===Jc||r===Qc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(r===Zc||r===Jc)return a===it?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===Qc)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===eh||r===th||r===ih||r===rh||r===nh||r===sh||r===ah||r===oh||r===lh||r===ch||r===hh||r===uh||r===dh||r===fh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(r===eh)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===th)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ih)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===rh)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===nh)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===sh)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ah)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===oh)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===lh)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ch)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===hh)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===uh)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===dh)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===fh)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Bo||r===ph||r===mh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(r===Bo)return a===it?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ph)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===mh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ym||r===gh||r===_h||r===vh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(r===Bo)return s.COMPRESSED_RED_RGTC1_EXT;if(r===gh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===_h)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===vh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ws?t.UNSIGNED_INT_24_8:t[r]!==void 0?t[r]:null}return{convert:i}}class $y extends Mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Rr extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Zy={type:"move"};class ac{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let n=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=i.getJointPose(v,r),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=i.getPose(e.gripSpace,r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=i.getPose(e.targetRaySpace,r),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zy)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new Rr;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}const Jy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qy=`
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

}`;class eM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,r){if(this.texture===null){const n=new Xt,s=e.properties.get(n);s.__webglTexture=i.texture,(i.depthNear!=r.depthNear||i.depthFar!=r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new Ct({vertexShader:Jy,fragmentShader:Qy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Wt(new Dn(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tM extends Vs{constructor(e,i){super();const r=this;let n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=new eM,m=i.getContextAttributes();let p=null,b=null;const x=[],_=[],C=new ze;let M=null;const w=new Mi;w.viewport=new At;const A=new Mi;A.viewport=new At;const S=[w,A],y=new $y;let R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=x[X];return Q===void 0&&(Q=new ac,x[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=x[X];return Q===void 0&&(Q=new ac,x[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=x[X];return Q===void 0&&(Q=new ac,x[X]=Q),Q.getHandSpace()};function I(X){const Q=_.indexOf(X.inputSource);if(Q===-1)return;const pe=x[Q];pe!==void 0&&(pe.update(X.inputSource,X.frame,c||a),pe.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){n.removeEventListener("select",I),n.removeEventListener("selectstart",I),n.removeEventListener("selectend",I),n.removeEventListener("squeeze",I),n.removeEventListener("squeezestart",I),n.removeEventListener("squeezeend",I),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",j);for(let X=0;X<x.length;X++){const Q=_[X];Q!==null&&(_[X]=null,x[X].disconnect(Q))}R=null,L=null,v.reset(),e.setRenderTarget(p),f=null,d=null,u=null,n=null,b=null,Je.stop(),r.isPresenting=!1,e.setPixelRatio(M),e.setSize(C.width,C.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(p=e.getRenderTarget(),n.addEventListener("select",I),n.addEventListener("selectstart",I),n.addEventListener("selectend",I),n.addEventListener("squeeze",I),n.addEventListener("squeezestart",I),n.addEventListener("squeezeend",I),n.addEventListener("end",k),n.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await i.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(C),n.renderState.layers===void 0){const Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,i,Q),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new rn(f.framebufferWidth,f.framebufferHeight,{format:ki,type:or,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,pe=null,ie=null;m.depth&&(ie=m.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Q=m.stencil?Es:gs,pe=m.stencil?ws:Un);const ve={colorFormat:i.RGBA8,depthFormat:ie,scaleFactor:s};u=new XRWebGLBinding(n,i),d=u.createProjectionLayer(ve),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new rn(d.textureWidth,d.textureHeight,{format:ki,type:or,depthTexture:new og(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Je.setContext(n),Je.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function j(X){for(let Q=0;Q<X.removed.length;Q++){const pe=X.removed[Q],ie=_.indexOf(pe);ie>=0&&(_[ie]=null,x[ie].disconnect(pe))}for(let Q=0;Q<X.added.length;Q++){const pe=X.added[Q];let ie=_.indexOf(pe);if(ie===-1){for(let Ae=0;Ae<x.length;Ae++)if(Ae>=_.length){_.push(pe),ie=Ae;break}else if(_[Ae]===null){_[Ae]=pe,ie=Ae;break}if(ie===-1)break}const ve=x[ie];ve&&ve.connect(pe)}}const W=new U,Z=new U;function G(X,Q,pe){W.setFromMatrixPosition(Q.matrixWorld),Z.setFromMatrixPosition(pe.matrixWorld);const ie=W.distanceTo(Z),ve=Q.projectionMatrix.elements,Ae=pe.projectionMatrix.elements,De=ve[14]/(ve[10]-1),gt=ve[14]/(ve[10]+1),je=(ve[9]+1)/ve[5],Et=(ve[9]-1)/ve[5],O=(ve[8]-1)/ve[0],Pi=(Ae[8]+1)/Ae[0],He=De*O,Ve=De*Pi,Ce=ie/(-O+Pi),at=Ce*-O;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(at),X.translateZ(Ce),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ve[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Ee=De+Ce,P=gt+Ce,E=He-at,B=Ve+(ie-at),q=je*gt/P*Ee,$=Et*gt/P*Ee;X.projectionMatrix.makePerspective(E,B,q,$,Ee,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function te(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let Q=X.near,pe=X.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(pe=v.depthFar)),y.near=A.near=w.near=Q,y.far=A.far=w.far=pe,(R!==y.near||L!==y.far)&&(n.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,L=y.far),w.layers.mask=X.layers.mask|2,A.layers.mask=X.layers.mask|4,y.layers.mask=w.layers.mask|A.layers.mask;const ie=X.parent,ve=y.cameras;te(y,ie);for(let Ae=0;Ae<ve.length;Ae++)te(ve[Ae],ie);ve.length===2?G(y,w,A):y.projectionMatrix.copy(w.projectionMatrix),he(X,y,ie)};function he(X,Q,pe){pe===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(pe.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Pa*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let Pe=null;function Fe(X,Q){if(h=Q.getViewerPose(c||a),g=Q,h!==null){const pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let ie=!1;pe.length!==y.cameras.length&&(y.cameras.length=0,ie=!0);for(let Ae=0;Ae<pe.length;Ae++){const De=pe[Ae];let gt=null;if(f!==null)gt=f.getViewport(De);else{const Et=u.getViewSubImage(d,De);gt=Et.viewport,Ae===0&&(e.setRenderTargetTextures(b,Et.colorTexture,d.ignoreDepthValues?void 0:Et.depthStencilTexture),e.setRenderTarget(b))}let je=S[Ae];je===void 0&&(je=new Mi,je.layers.enable(Ae),je.viewport=new At,S[Ae]=je),je.matrix.fromArray(De.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(De.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(gt.x,gt.y,gt.width,gt.height),Ae===0&&(y.matrix.copy(je.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ie===!0&&y.cameras.push(je)}const ve=n.enabledFeatures;if(ve&&ve.includes("depth-sensing")){const Ae=u.getDepthInformation(pe[0]);Ae&&Ae.isValid&&Ae.texture&&v.init(e,Ae,n.renderState)}}for(let pe=0;pe<x.length;pe++){const ie=_[pe],ve=x[pe];ie!==null&&ve!==void 0&&ve.update(ie,Q,c||a)}Pe&&Pe(X,Q),Q.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:Q}),g=null}const Je=new sg;Je.setAnimationLoop(Fe),this.setAnimationLoop=function(X){Pe=X},this.dispose=function(){}}}const mn=new Ur,iM=new yt;function rM(t,e){function i(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function r(m,p){p.color.getRGB(m.fogColor.value,tg(t)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,b,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,i(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,i(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===di&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,i(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===di&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,i(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,i(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,i(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=e.get(p),x=b.envMap,_=b.envMapRotation;x&&(m.envMap.value=x,mn.copy(_),mn.x*=-1,mn.y*=-1,mn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(mn.y*=-1,mn.z*=-1),m.envMapRotation.value.setFromMatrix4(iM.makeRotationFromEuler(mn)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,i(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,i(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,i(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=x*.5,p.map&&(m.map.value=p.map,i(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,i(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,i(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,i(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,i(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,i(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,i(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,i(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,i(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===di&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,i(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,i(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,i(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,i(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,i(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,i(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,i(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:n}}function nM(t,e,i,r){let n={},s={},a=[];const o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,x){const _=x.program;r.uniformBlockBinding(b,_)}function c(b,x){let _=n[b.id];_===void 0&&(g(b),_=h(b),n[b.id]=_,b.addEventListener("dispose",m));const C=x.program;r.updateUBOMapping(b,C);const M=e.render.frame;s[b.id]!==M&&(d(b),s[b.id]=M)}function h(b){const x=u();b.__bindingPointIndex=x;const _=t.createBuffer(),C=b.__size,M=b.usage;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,C,M),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,x,_),_}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const x=n[b.id],_=b.uniforms,C=b.__cache;t.bindBuffer(t.UNIFORM_BUFFER,x);for(let M=0,w=_.length;M<w;M++){const A=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,y=A.length;S<y;S++){const R=A[S];if(f(R,M,S,C)===!0){const L=R.__offset,I=Array.isArray(R.value)?R.value:[R.value];let k=0;for(let j=0;j<I.length;j++){const W=I[j],Z=v(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,t.bufferSubData(t.UNIFORM_BUFFER,L+k,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,k),k+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,L,R.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(b,x,_,C){const M=b.value,w=x+"_"+_;if(C[w]===void 0)return typeof M=="number"||typeof M=="boolean"?C[w]=M:C[w]=M.clone(),!0;{const A=C[w];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return C[w]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function g(b){const x=b.uniforms;let _=0;const C=16;for(let w=0,A=x.length;w<A;w++){const S=Array.isArray(x[w])?x[w]:[x[w]];for(let y=0,R=S.length;y<R;y++){const L=S[y],I=Array.isArray(L.value)?L.value:[L.value];for(let k=0,j=I.length;k<j;k++){const W=I[k],Z=v(W),G=_%C,te=G%Z.boundary,he=G+te;_+=te,he!==0&&C-he<Z.storage&&(_+=C-he),L.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=Z.storage}}}const M=_%C;return M>0&&(_+=C-M),b.__size=_,b.__cache={},this}function v(b){const x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){const x=b.target;x.removeEventListener("dispose",m);const _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),t.deleteBuffer(n[x.id]),delete n[x.id],delete s[x.id]}function p(){for(const b in n)t.deleteBuffer(n[b]);a=[],n={},s={}}return{bind:l,update:c,dispose:p}}class sM{constructor(e={}){const{canvas:i=Y_(),context:r=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=r.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const b=[],x=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=si,this.toneMapping=Lr,this.toneMappingExposure=1;const _=this;let C=!1,M=0,w=0,A=null,S=-1,y=null;const R=new At,L=new At;let I=null;const k=new Ke(0);let j=0,W=i.width,Z=i.height,G=1,te=null,he=null;const Pe=new At(0,0,W,Z),Fe=new At(0,0,W,Z);let Je=!1;const X=new ng;let Q=!1,pe=!1;const ie=new yt,ve=new yt,Ae=new U,De=new At,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let je=!1;function Et(){return A===null?G:1}let O=r;function Pi(T,F){return i.getContext(T,F)}try{const T={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Kh}`),i.addEventListener("webglcontextlost",K,!1),i.addEventListener("webglcontextrestored",oe,!1),i.addEventListener("webglcontextcreationerror",re,!1),O===null){const F="webgl2";if(O=Pi(F,T),O===null)throw Pi(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let He,Ve,Ce,at,Ee,P,E,B,q,$,Y,ye,ae,fe,Ye,ee,ue,Re,Le,de,Ge,Oe,st,N;function se(){He=new hx(O),He.init(),Oe=new Ky(O,He),Ve=new nx(O,He,e,Oe),Ce=new jy(O,He),Ve.reverseDepthBuffer&&d&&Ce.buffers.depth.setReversed(!0),at=new fx(O),Ee=new Ly,P=new qy(O,He,Ce,Ee,Ve,Oe,at),E=new ax(_),B=new cx(_),q=new yv(O),st=new ix(O,q),$=new ux(O,q,at,st),Y=new mx(O,$,q,at),Le=new px(O,Ve,P),ee=new sx(Ee),ye=new Py(_,E,B,He,Ve,st,ee),ae=new rM(_,Ee),fe=new Uy,Ye=new By(He),Re=new tx(_,E,B,Ce,Y,f,l),ue=new Wy(_,Y,Ve),N=new nM(O,at,Ve,Ce),de=new rx(O,He,at),Ge=new dx(O,He,at),at.programs=ye.programs,_.capabilities=Ve,_.extensions=He,_.properties=Ee,_.renderLists=fe,_.shadowMap=ue,_.state=Ce,_.info=at}se();const V=new tM(_,O);this.xr=V,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const T=He.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=He.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(W,Z,!1))},this.getSize=function(T){return T.set(W,Z)},this.setSize=function(T,F,z=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,Z=F,i.width=Math.floor(T*G),i.height=Math.floor(F*G),z===!0&&(i.style.width=T+"px",i.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(W*G,Z*G).floor()},this.setDrawingBufferSize=function(T,F,z){W=T,Z=F,G=z,i.width=Math.floor(T*z),i.height=Math.floor(F*z),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(Pe)},this.setViewport=function(T,F,z,H){T.isVector4?Pe.set(T.x,T.y,T.z,T.w):Pe.set(T,F,z,H),Ce.viewport(R.copy(Pe).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(Fe)},this.setScissor=function(T,F,z,H){T.isVector4?Fe.set(T.x,T.y,T.z,T.w):Fe.set(T,F,z,H),Ce.scissor(L.copy(Fe).multiplyScalar(G).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(T){Ce.setScissorTest(Je=T)},this.setOpaqueSort=function(T){te=T},this.setTransparentSort=function(T){he=T},this.getClearColor=function(T){return T.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(T=!0,F=!0,z=!0){let H=0;if(T){let D=!1;if(A!==null){const J=A.texture.format;D=J===tu||J===eu||J===Qh}if(D){const J=A.texture.type,le=J===or||J===Un||J===Ra||J===ws||J===Zh||J===Jh,me=Re.getClearColor(),Me=Re.getClearAlpha(),Ie=me.r,Ue=me.g,Te=me.b;le?(g[0]=Ie,g[1]=Ue,g[2]=Te,g[3]=Me,O.clearBufferuiv(O.COLOR,0,g)):(v[0]=Ie,v[1]=Ue,v[2]=Te,v[3]=Me,O.clearBufferiv(O.COLOR,0,v))}else H|=O.COLOR_BUFFER_BIT}F&&(H|=O.DEPTH_BUFFER_BIT),z&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",K,!1),i.removeEventListener("webglcontextrestored",oe,!1),i.removeEventListener("webglcontextcreationerror",re,!1),fe.dispose(),Ye.dispose(),Ee.dispose(),E.dispose(),B.dispose(),Y.dispose(),st.dispose(),N.dispose(),ye.dispose(),V.dispose(),V.removeEventListener("sessionstart",ld),V.removeEventListener("sessionend",cd),on.stop()};function K(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function oe(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const T=at.autoReset,F=ue.enabled,z=ue.autoUpdate,H=ue.needsUpdate,D=ue.type;se(),at.autoReset=T,ue.enabled=F,ue.autoUpdate=z,ue.needsUpdate=H,ue.type=D}function re(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function We(T){const F=T.target;F.removeEventListener("dispose",We),St(F)}function St(T){Yt(T),Ee.remove(T)}function Yt(T){const F=Ee.get(T).programs;F!==void 0&&(F.forEach(function(z){ye.releaseProgram(z)}),T.isShaderMaterial&&ye.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,z,H,D,J){F===null&&(F=gt);const le=D.isMesh&&D.matrixWorld.determinant()<0,me=B1(T,F,z,H,D);Ce.setMaterial(H,le);let Me=z.index,Ie=1;if(H.wireframe===!0){if(Me=$.getWireframeAttribute(z),Me===void 0)return;Ie=2}const Ue=z.drawRange,Te=z.attributes.position;let Qe=Ue.start*Ie,ct=(Ue.start+Ue.count)*Ie;J!==null&&(Qe=Math.max(Qe,J.start*Ie),ct=Math.min(ct,(J.start+J.count)*Ie)),Me!==null?(Qe=Math.max(Qe,0),ct=Math.min(ct,Me.count)):Te!=null&&(Qe=Math.max(Qe,0),ct=Math.min(ct,Te.count));const ht=ct-Qe;if(ht<0||ht===1/0)return;st.setup(D,H,me,z,Me);let Rt,ut=de;if(Me!==null&&(Rt=q.get(Me),ut=Ge,ut.setIndex(Rt)),D.isMesh)H.wireframe===!0?(Ce.setLineWidth(H.wireframeLinewidth*Et()),ut.setMode(O.LINES)):ut.setMode(O.TRIANGLES);else if(D.isLine){let Se=H.linewidth;Se===void 0&&(Se=1),Ce.setLineWidth(Se*Et()),D.isLineSegments?ut.setMode(O.LINES):D.isLineLoop?ut.setMode(O.LINE_LOOP):ut.setMode(O.LINE_STRIP)}else D.isPoints?ut.setMode(O.POINTS):D.isSprite&&ut.setMode(O.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)ut.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))ut.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{const Se=D._multiDrawStarts,ln=D._multiDrawCounts,cn=D._multiDrawCount,Hi=Me?q.get(Me).bytesPerElement:1,Gn=Ee.get(H).currentProgram.getUniforms();for(let pi=0;pi<cn;pi++)Gn.setValue(O,"_gl_DrawID",pi),ut.render(Se[pi]/Hi,ln[pi])}else if(D.isInstancedMesh)ut.renderInstances(Qe,ht,D.count);else if(z.isInstancedBufferGeometry){const Se=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,ln=Math.min(z.instanceCount,Se);ut.renderInstances(Qe,ht,ln)}else ut.render(Qe,ht)};function tt(T,F,z){T.transparent===!0&&T.side===Ni&&T.forceSinglePass===!1?(T.side=di,T.needsUpdate=!0,Ka(T,F,z),T.side=tn,T.needsUpdate=!0,Ka(T,F,z),T.side=Ni):Ka(T,F,z)}this.compile=function(T,F,z=null){z===null&&(z=T),p=Ye.get(z),p.init(F),x.push(p),z.traverseVisible(function(D){D.isLight&&D.layers.test(F.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),T!==z&&T.traverseVisible(function(D){D.isLight&&D.layers.test(F.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),p.setupLights();const H=new Set;return T.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;const J=D.material;if(J)if(Array.isArray(J))for(let le=0;le<J.length;le++){const me=J[le];tt(me,z,D),H.add(me)}else tt(J,z,D),H.add(J)}),x.pop(),p=null,H},this.compileAsync=function(T,F,z=null){const H=this.compile(T,F,z);return new Promise(D=>{function J(){if(H.forEach(function(le){Ee.get(le).currentProgram.isReady()&&H.delete(le)}),H.size===0){D(T);return}setTimeout(J,10)}He.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let zi=null;function pr(T){zi&&zi(T)}function ld(){on.stop()}function cd(){on.start()}const on=new sg;on.setAnimationLoop(pr),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(T){zi=T,V.setAnimationLoop(T),T===null?on.stop():on.start()},V.addEventListener("sessionstart",ld),V.addEventListener("sessionend",cd),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(F),F=V.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,F,A),p=Ye.get(T,x.length),p.init(F),x.push(p),ve.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),X.setFromProjectionMatrix(ve),pe=this.localClippingEnabled,Q=ee.init(this.clippingPlanes,pe),m=fe.get(T,b.length),m.init(),b.push(m),V.enabled===!0&&V.isPresenting===!0){const J=_.xr.getDepthSensingMesh();J!==null&&Il(J,F,-1/0,_.sortObjects)}Il(T,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(te,he),je=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,je&&Re.addToRenderList(m,T),this.info.render.frame++,Q===!0&&ee.beginShadows();const z=p.state.shadowsArray;ue.render(z,T,F),Q===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,D=m.transmissive;if(p.setupLights(),F.isArrayCamera){const J=F.cameras;if(D.length>0)for(let le=0,me=J.length;le<me;le++){const Me=J[le];ud(H,D,T,Me)}je&&Re.render(T);for(let le=0,me=J.length;le<me;le++){const Me=J[le];hd(m,T,Me,Me.viewport)}}else D.length>0&&ud(H,D,T,F),je&&Re.render(T),hd(m,T,F);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(_,T,F),st.resetDefaultState(),S=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],Q===!0&&ee.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Il(T,F,z,H){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||X.intersectsSprite(T)){H&&De.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ve);const J=Y.update(T),le=T.material;le.visible&&m.push(T,J,le,z,De.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||X.intersectsObject(T))){const J=Y.update(T),le=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),De.copy(T.boundingSphere.center)):(J.boundingSphere===null&&J.computeBoundingSphere(),De.copy(J.boundingSphere.center)),De.applyMatrix4(T.matrixWorld).applyMatrix4(ve)),Array.isArray(le)){const me=J.groups;for(let Me=0,Ie=me.length;Me<Ie;Me++){const Ue=me[Me],Te=le[Ue.materialIndex];Te&&Te.visible&&m.push(T,J,Te,z,De.z,Ue)}}else le.visible&&m.push(T,J,le,z,De.z,null)}}const D=T.children;for(let J=0,le=D.length;J<le;J++)Il(D[J],F,z,H)}function hd(T,F,z,H){const D=T.opaque,J=T.transmissive,le=T.transparent;p.setupLightsView(z),Q===!0&&ee.setGlobalState(_.clippingPlanes,z),H&&Ce.viewport(R.copy(H)),D.length>0&&qa(D,F,z),J.length>0&&qa(J,F,z),le.length>0&&qa(le,F,z),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function ud(T,F,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new rn(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?zs:or,minFilter:Tr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));const D=p.state.transmissionRenderTarget[H.id],J=H.viewport||R;D.setSize(J.z,J.w);const le=_.getRenderTarget();_.setRenderTarget(D),_.getClearColor(k),j=_.getClearAlpha(),j<1&&_.setClearColor(16777215,.5),_.clear(),je&&Re.render(z);const me=_.toneMapping;_.toneMapping=Lr;const Me=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),Q===!0&&ee.setGlobalState(_.clippingPlanes,H),qa(T,z,H),P.updateMultisampleRenderTarget(D),P.updateRenderTargetMipmap(D),He.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let Ue=0,Te=F.length;Ue<Te;Ue++){const Qe=F[Ue],ct=Qe.object,ht=Qe.geometry,Rt=Qe.material,ut=Qe.group;if(Rt.side===Ni&&ct.layers.test(H.layers)){const Se=Rt.side;Rt.side=di,Rt.needsUpdate=!0,dd(ct,z,H,ht,Rt,ut),Rt.side=Se,Rt.needsUpdate=!0,Ie=!0}}Ie===!0&&(P.updateMultisampleRenderTarget(D),P.updateRenderTargetMipmap(D))}_.setRenderTarget(le),_.setClearColor(k,j),Me!==void 0&&(H.viewport=Me),_.toneMapping=me}function qa(T,F,z){const H=F.isScene===!0?F.overrideMaterial:null;for(let D=0,J=T.length;D<J;D++){const le=T[D],me=le.object,Me=le.geometry,Ie=H===null?le.material:H,Ue=le.group;me.layers.test(z.layers)&&dd(me,F,z,Me,Ie,Ue)}}function dd(T,F,z,H,D,J){T.onBeforeRender(_,F,z,H,D,J),T.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),D.onBeforeRender(_,F,z,H,T,J),D.transparent===!0&&D.side===Ni&&D.forceSinglePass===!1?(D.side=di,D.needsUpdate=!0,_.renderBufferDirect(z,F,H,D,T,J),D.side=tn,D.needsUpdate=!0,_.renderBufferDirect(z,F,H,D,T,J),D.side=Ni):_.renderBufferDirect(z,F,H,D,T,J),T.onAfterRender(_,F,z,H,D,J)}function Ka(T,F,z){F.isScene!==!0&&(F=gt);const H=Ee.get(T),D=p.state.lights,J=p.state.shadowsArray,le=D.state.version,me=ye.getParameters(T,D.state,J,F,z),Me=ye.getProgramCacheKey(me);let Ie=H.programs;H.environment=T.isMeshStandardMaterial?F.environment:null,H.fog=F.fog,H.envMap=(T.isMeshStandardMaterial?B:E).get(T.envMap||H.environment),H.envMapRotation=H.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Ie===void 0&&(T.addEventListener("dispose",We),Ie=new Map,H.programs=Ie);let Ue=Ie.get(Me);if(Ue!==void 0){if(H.currentProgram===Ue&&H.lightsStateVersion===le)return pd(T,me),Ue}else me.uniforms=ye.getUniforms(T),T.onBeforeCompile(me,_),Ue=ye.acquireProgram(me,Me),Ie.set(Me,Ue),H.uniforms=me.uniforms;const Te=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Te.clippingPlanes=ee.uniform),pd(T,me),H.needsLights=H1(T),H.lightsStateVersion=le,H.needsLights&&(Te.ambientLightColor.value=D.state.ambient,Te.lightProbe.value=D.state.probe,Te.directionalLights.value=D.state.directional,Te.directionalLightShadows.value=D.state.directionalShadow,Te.spotLights.value=D.state.spot,Te.spotLightShadows.value=D.state.spotShadow,Te.rectAreaLights.value=D.state.rectArea,Te.ltc_1.value=D.state.rectAreaLTC1,Te.ltc_2.value=D.state.rectAreaLTC2,Te.pointLights.value=D.state.point,Te.pointLightShadows.value=D.state.pointShadow,Te.hemisphereLights.value=D.state.hemi,Te.directionalShadowMap.value=D.state.directionalShadowMap,Te.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Te.spotShadowMap.value=D.state.spotShadowMap,Te.spotLightMatrix.value=D.state.spotLightMatrix,Te.spotLightMap.value=D.state.spotLightMap,Te.pointShadowMap.value=D.state.pointShadowMap,Te.pointShadowMatrix.value=D.state.pointShadowMatrix),H.currentProgram=Ue,H.uniformsList=null,Ue}function fd(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=zo.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function pd(T,F){const z=Ee.get(T);z.outputColorSpace=F.outputColorSpace,z.batching=F.batching,z.batchingColor=F.batchingColor,z.instancing=F.instancing,z.instancingColor=F.instancingColor,z.instancingMorph=F.instancingMorph,z.skinning=F.skinning,z.morphTargets=F.morphTargets,z.morphNormals=F.morphNormals,z.morphColors=F.morphColors,z.morphTargetsCount=F.morphTargetsCount,z.numClippingPlanes=F.numClippingPlanes,z.numIntersection=F.numClipIntersection,z.vertexAlphas=F.vertexAlphas,z.vertexTangents=F.vertexTangents,z.toneMapping=F.toneMapping}function B1(T,F,z,H,D){F.isScene!==!0&&(F=gt),P.resetTextureUnits();const J=F.fog,le=H.isMeshStandardMaterial?F.environment:null,me=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Hs,Me=(H.isMeshStandardMaterial?B:E).get(H.envMap||le),Ie=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ue=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Te=!!z.morphAttributes.position,Qe=!!z.morphAttributes.normal,ct=!!z.morphAttributes.color;let ht=Lr;H.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ht=_.toneMapping);const Rt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ut=Rt!==void 0?Rt.length:0,Se=Ee.get(H),ln=p.state.lights;if(Q===!0&&(pe===!0||T!==y)){const li=T===y&&H.id===S;ee.setState(H,T,li)}let cn=!1;H.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==ln.state.version||Se.outputColorSpace!==me||D.isBatchedMesh&&Se.batching===!1||!D.isBatchedMesh&&Se.batching===!0||D.isBatchedMesh&&Se.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Se.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Se.instancing===!1||!D.isInstancedMesh&&Se.instancing===!0||D.isSkinnedMesh&&Se.skinning===!1||!D.isSkinnedMesh&&Se.skinning===!0||D.isInstancedMesh&&Se.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Se.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Se.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Se.instancingMorph===!1&&D.morphTexture!==null||Se.envMap!==Me||H.fog===!0&&Se.fog!==J||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==ee.numPlanes||Se.numIntersection!==ee.numIntersection)||Se.vertexAlphas!==Ie||Se.vertexTangents!==Ue||Se.morphTargets!==Te||Se.morphNormals!==Qe||Se.morphColors!==ct||Se.toneMapping!==ht||Se.morphTargetsCount!==ut)&&(cn=!0):(cn=!0,Se.__version=H.version);let Hi=Se.currentProgram;cn===!0&&(Hi=Ka(H,F,D));let Gn=!1,pi=!1,ra=!1;const ot=Hi.getUniforms(),Zi=Se.uniforms;if(Ce.useProgram(Hi.program)&&(Gn=!0,pi=!0,ra=!0),H.id!==S&&(S=H.id,pi=!0),Gn||y!==T){Ce.buffers.depth.getReversed()?(ie.copy(T.projectionMatrix),K_(ie),$_(ie),ot.setValue(O,"projectionMatrix",ie)):ot.setValue(O,"projectionMatrix",T.projectionMatrix),ot.setValue(O,"viewMatrix",T.matrixWorldInverse);const li=ot.map.cameraPosition;li!==void 0&&li.setValue(O,Ae.setFromMatrixPosition(T.matrixWorld)),Ve.logarithmicDepthBuffer&&ot.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ot.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,pi=!0,ra=!0)}if(D.isSkinnedMesh){ot.setOptional(O,D,"bindMatrix"),ot.setOptional(O,D,"bindMatrixInverse");const li=D.skeleton;li&&(li.boneTexture===null&&li.computeBoneTexture(),ot.setValue(O,"boneTexture",li.boneTexture,P))}D.isBatchedMesh&&(ot.setOptional(O,D,"batchingTexture"),ot.setValue(O,"batchingTexture",D._matricesTexture,P),ot.setOptional(O,D,"batchingIdTexture"),ot.setValue(O,"batchingIdTexture",D._indirectTexture,P),ot.setOptional(O,D,"batchingColorTexture"),D._colorsTexture!==null&&ot.setValue(O,"batchingColorTexture",D._colorsTexture,P));const na=z.morphAttributes;if((na.position!==void 0||na.normal!==void 0||na.color!==void 0)&&Le.update(D,z,Hi),(pi||Se.receiveShadow!==D.receiveShadow)&&(Se.receiveShadow=D.receiveShadow,ot.setValue(O,"receiveShadow",D.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Zi.envMap.value=Me,Zi.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&F.environment!==null&&(Zi.envMapIntensity.value=F.environmentIntensity),pi&&(ot.setValue(O,"toneMappingExposure",_.toneMappingExposure),Se.needsLights&&z1(Zi,ra),J&&H.fog===!0&&ae.refreshFogUniforms(Zi,J),ae.refreshMaterialUniforms(Zi,H,G,Z,p.state.transmissionRenderTarget[T.id]),zo.upload(O,fd(Se),Zi,P)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(zo.upload(O,fd(Se),Zi,P),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ot.setValue(O,"center",D.center),ot.setValue(O,"modelViewMatrix",D.modelViewMatrix),ot.setValue(O,"normalMatrix",D.normalMatrix),ot.setValue(O,"modelMatrix",D.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const li=H.uniformsGroups;for(let sa=0,Or=li.length;sa<Or;sa++){const md=li[sa];N.update(md,Hi),N.bind(md,Hi)}}return Hi}function z1(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function H1(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,F,z){Ee.get(T.texture).__webglTexture=F,Ee.get(T.depthTexture).__webglTexture=z;const H=Ee.get(T);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=z===void 0,H.__autoAllocateDepthBuffer||He.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){const z=Ee.get(T);z.__webglFramebuffer=F,z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,z=0){A=T,M=F,w=z;let H=!0,D=null,J=!1,le=!1;if(T){const me=Ee.get(T);if(me.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(O.FRAMEBUFFER,null),H=!1;else if(me.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(me.__hasExternalTextures)P.rebindTextures(T,Ee.get(T.texture).__webglTexture,Ee.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ue=T.depthTexture;if(me.__boundDepthTexture!==Ue){if(Ue!==null&&Ee.has(Ue)&&(T.width!==Ue.image.width||T.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}const Me=T.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(le=!0);const Ie=Ee.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ie[F])?D=Ie[F][z]:D=Ie[F],J=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?D=Ee.get(T).__webglMultisampledFramebuffer:Array.isArray(Ie)?D=Ie[z]:D=Ie,R.copy(T.viewport),L.copy(T.scissor),I=T.scissorTest}else R.copy(Pe).multiplyScalar(G).floor(),L.copy(Fe).multiplyScalar(G).floor(),I=Je;if(Ce.bindFramebuffer(O.FRAMEBUFFER,D)&&H&&Ce.drawBuffers(T,D),Ce.viewport(R),Ce.scissor(L),Ce.setScissorTest(I),J){const me=Ee.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,me.__webglTexture,z)}else if(le){const me=Ee.get(T.texture),Me=F||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,me.__webglTexture,z||0,Me)}S=-1},this.readRenderTargetPixels=function(T,F,z,H,D,J,le){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Ee.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&le!==void 0&&(me=me[le]),me){Ce.bindFramebuffer(O.FRAMEBUFFER,me);try{const Me=T.texture,Ie=Me.format,Ue=Me.type;if(!Ve.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-H&&z>=0&&z<=T.height-D&&O.readPixels(F,z,H,D,Oe.convert(Ie),Oe.convert(Ue),J)}finally{const Me=A!==null?Ee.get(A).__webglFramebuffer:null;Ce.bindFramebuffer(O.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(T,F,z,H,D,J,le){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Ee.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&le!==void 0&&(me=me[le]),me){const Me=T.texture,Ie=Me.format,Ue=Me.type;if(!Ve.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-H&&z>=0&&z<=T.height-D){Ce.bindFramebuffer(O.FRAMEBUFFER,me);const Te=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Te),O.bufferData(O.PIXEL_PACK_BUFFER,J.byteLength,O.STREAM_READ),O.readPixels(F,z,H,D,Oe.convert(Ie),Oe.convert(Ue),0);const Qe=A!==null?Ee.get(A).__webglFramebuffer:null;Ce.bindFramebuffer(O.FRAMEBUFFER,Qe);const ct=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await q_(O,ct,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Te),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,J),O.deleteBuffer(Te),O.deleteSync(ct),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,z=0){T.isTexture!==!0&&(ma("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);const H=Math.pow(2,-z),D=Math.floor(T.image.width*H),J=Math.floor(T.image.height*H),le=F!==null?F.x:0,me=F!==null?F.y:0;P.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,z,0,0,le,me,D,J),Ce.unbindTexture()},this.copyTextureToTexture=function(T,F,z=null,H=null,D=0){T.isTexture!==!0&&(ma("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,T=arguments[1],F=arguments[2],D=arguments[3]||0,z=null);let J,le,me,Me,Ie,Ue,Te,Qe,ct;const ht=T.isCompressedTexture?T.mipmaps[D]:T.image;z!==null?(J=z.max.x-z.min.x,le=z.max.y-z.min.y,me=z.isBox3?z.max.z-z.min.z:1,Me=z.min.x,Ie=z.min.y,Ue=z.isBox3?z.min.z:0):(J=ht.width,le=ht.height,me=ht.depth||1,Me=0,Ie=0,Ue=0),H!==null?(Te=H.x,Qe=H.y,ct=H.z):(Te=0,Qe=0,ct=0);const Rt=Oe.convert(F.format),ut=Oe.convert(F.type);let Se;F.isData3DTexture?(P.setTexture3D(F,0),Se=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(P.setTexture2DArray(F,0),Se=O.TEXTURE_2D_ARRAY):(P.setTexture2D(F,0),Se=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);const ln=O.getParameter(O.UNPACK_ROW_LENGTH),cn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Hi=O.getParameter(O.UNPACK_SKIP_PIXELS),Gn=O.getParameter(O.UNPACK_SKIP_ROWS),pi=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ht.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ht.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Me),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ie),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ue);const ra=T.isDataArrayTexture||T.isData3DTexture,ot=F.isDataArrayTexture||F.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const Zi=Ee.get(T),na=Ee.get(F),li=Ee.get(Zi.__renderTarget),sa=Ee.get(na.__renderTarget);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,li.__webglFramebuffer),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,sa.__webglFramebuffer);for(let Or=0;Or<me;Or++)ra&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ee.get(T).__webglTexture,D,Ue+Or),T.isDepthTexture?(ot&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ee.get(F).__webglTexture,D,ct+Or),O.blitFramebuffer(Me,Ie,J,le,Te,Qe,J,le,O.DEPTH_BUFFER_BIT,O.NEAREST)):ot?O.copyTexSubImage3D(Se,D,Te,Qe,ct+Or,Me,Ie,J,le):O.copyTexSubImage2D(Se,D,Te,Qe,ct+Or,Me,Ie,J,le);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ot?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Se,D,Te,Qe,ct,J,le,me,Rt,ut,ht.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Se,D,Te,Qe,ct,J,le,me,Rt,ht.data):O.texSubImage3D(Se,D,Te,Qe,ct,J,le,me,Rt,ut,ht):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,D,Te,Qe,J,le,Rt,ut,ht.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,D,Te,Qe,ht.width,ht.height,Rt,ht.data):O.texSubImage2D(O.TEXTURE_2D,D,Te,Qe,J,le,Rt,ut,ht);O.pixelStorei(O.UNPACK_ROW_LENGTH,ln),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,cn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Hi),O.pixelStorei(O.UNPACK_SKIP_ROWS,Gn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,pi),D===0&&F.generateMipmaps&&O.generateMipmap(Se),Ce.unbindTexture()},this.copyTextureToTexture3D=function(T,F,z=null,H=null,D=0){return T.isTexture!==!0&&(ma("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,H=arguments[1]||null,T=arguments[2],F=arguments[3],D=arguments[4]||0),ma('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,z,H,D)},this.initRenderTarget=function(T){Ee.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),Ce.unbindTexture()},this.resetState=function(){M=0,w=0,A=null,Ce.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=qe._getDrawingBufferColorSpace(e),i.unpackColorSpace=qe._getUnpackColorSpace()}}class Ho extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ur,this.environmentIntensity=1,this.environmentRotation=new Ur,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class aM extends Xt{constructor(e=null,i=1,r=1,n,s,a,o,l,c=Si,h=Si,u,d){super(null,a,o,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oM extends Oa{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const pf=new yt,yh=new ol,vo=new al,xo=new U;class Mn extends oi{constructor(e=new Nt,i=new oM){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const r=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,a=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),vo.copy(r.boundingSphere),vo.applyMatrix4(n),vo.radius+=s,e.ray.intersectsSphere(vo)===!1)return;pf.copy(n).invert(),yh.copy(e.ray).applyMatrix4(pf);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=r.index,h=r.attributes.position;if(c!==null){const u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let f=u,g=d;f<g;f++){const v=c.getX(f);xo.fromBufferAttribute(h,v),mf(xo,v,l,n,e,i,this)}}else{const u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let f=u,g=d;f<g;f++)xo.fromBufferAttribute(h,f),mf(xo,f,l,n,e,i,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=r.length;n<s;n++){const a=r[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}}function mf(t,e,i,r,n,s,a){const o=yh.distanceSqToPoint(t);if(o<i){const l=new U;yh.closestPointToPoint(t,l),l.applyMatrix4(r);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class lM extends Xt{constructor(e,i,r,n,s,a,o,l,c){super(e,i,r,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yo extends Nt{constructor(e=1,i=32,r=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:r,thetaLength:n},i=Math.max(3,i);const s=[],a=[],o=[],l=[],c=new U,h=new ze;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=i;u++,d+=3){const f=r+u/i*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=i;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(o,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class su extends Nt{constructor(e=1,i=1,r=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=r/2;let p=0;b(),a===!1&&(e>0&&x(!0),i>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(f,2));function b(){const _=new U,C=new U;let M=0;const w=(i-e)/r;for(let A=0;A<=s;A++){const S=[],y=A/s,R=y*(i-e)+e;for(let L=0;L<=n;L++){const I=L/n,k=I*l+o,j=Math.sin(k),W=Math.cos(k);C.x=R*j,C.y=-y*r+m,C.z=R*W,u.push(C.x,C.y,C.z),_.set(j,w,W).normalize(),d.push(_.x,_.y,_.z),f.push(I,1-y),S.push(g++)}v.push(S)}for(let A=0;A<n;A++)for(let S=0;S<s;S++){const y=v[S][A],R=v[S+1][A],L=v[S+1][A+1],I=v[S][A+1];(e>0||S!==0)&&(h.push(y,R,I),M+=3),(i>0||S!==s-1)&&(h.push(R,L,I),M+=3)}c.addGroup(p,M,0),p+=M}function x(_){const C=g,M=new ze,w=new U;let A=0;const S=_===!0?e:i,y=_===!0?1:-1;for(let L=1;L<=n;L++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;const R=g;for(let L=0;L<=n;L++){const I=L/n*l+o,k=Math.cos(I),j=Math.sin(I);w.x=S*j,w.y=m*y,w.z=S*k,u.push(w.x,w.y,w.z),d.push(0,y,0),M.x=k*.5+.5,M.y=j*.5*y+.5,f.push(M.x,M.y),g++}for(let L=0;L<n;L++){const I=C+L,k=R+L;_===!0?h.push(k,k+1,I):h.push(k+1,k,I),A+=3}c.addGroup(p,A,_===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new su(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const gf=new yt;class dg{constructor(e,i,r=0,n=1/0){this.ray=new ol(e,i),this.near=r,this.far=n,this.camera=null,this.layers=new ru,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return gf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gf),this}intersectObject(e,i=!0,r=[]){return Mh(e,this,r,i),r.sort(_f),r}intersectObjects(e,i=!0,r=[]){for(let n=0,s=e.length;n<s;n++)Mh(e[n],this,r,i);return r.sort(_f),r}}function _f(t,e){return t.distance-e.distance}function Mh(t,e,i,r){let n=!0;if(t.layers.test(e.layers)&&t.raycast(e,i)===!1&&(n=!1),n===!0&&r===!0){const s=t.children;for(let a=0,o=s.length;a<o;a++)Mh(s[a],e,i,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kh);const Tn={pinkGold:{id:"pinkGold",name:"粉金星河",swatch:"linear-gradient(135deg, #f9dda0 0%, #f3a6d2 100%)",accent:"#f9dda0",accentSoft:"rgba(249, 221, 160, 0.24)",palette:[[2.35,1.85,.96],[2.15,1.18,1.72],[3.15,2.86,3],[1.65,.78,1.32],[3.65,2.85,1.65]],starBody:[3.55,2.26,.75],starCore:[9.5,8.6,6.8],skyBase:[.006,.004,.006],skyGlow:[.015,.007,.005],floorHaze:[.03,.015,.008],ribbonColor:[2.75,2.18,2.52],textColor:"#f7e4f0",textShadow:"0 1px 2px #000, 0 0 6px #f5c9e9, 0 0 18px #e79abc",sparkColors:[[3.8,2.8,1.4],[3.6,2.1,2.9],[4.2,3.9,3.5]]},auroraIce:{id:"auroraIce",name:"冰蓝极光",swatch:"linear-gradient(135deg, #a8f5ff 0%, #6d9bff 100%)",accent:"#9eeeff",accentSoft:"rgba(158, 238, 255, 0.24)",palette:[[1.35,2.3,2.85],[.95,2.35,2.05],[2.85,3.15,3.45],[.68,1.28,2.15],[2.6,3.55,3.85]],starBody:[1.65,2.85,3.85],starCore:[8.4,9.5,10.2],skyBase:[.003,.006,.011],skyGlow:[.005,.013,.02],floorHaze:[.008,.022,.036],ribbonColor:[1.85,2.85,3.35],textColor:"#e4f6ff",textShadow:"0 1px 2px #000, 0 0 6px #9ae8ff, 0 0 18px #58a6ff",sparkColors:[[1.9,3.4,4.1],[1.6,3.8,3.1],[3.8,4.1,4.4]]},classicEmerald:{id:"classicEmerald",name:"经典绿金",swatch:"linear-gradient(135deg, #f8d47b 0%, #37b874 100%)",accent:"#f8d47b",accentSoft:"rgba(248, 212, 123, 0.24)",palette:[[2.55,2,.88],[.82,2.05,1.18],[3.15,2.95,2.35],[.48,1.38,.76],[3.65,1.72,1.15]],starBody:[3.65,2.35,.72],starCore:[9.8,8.9,6.5],skyBase:[.004,.007,.005],skyGlow:[.007,.015,.008],floorHaze:[.02,.024,.009],ribbonColor:[2.95,2.48,1.48],textColor:"#fdf2d6",textShadow:"0 1px 2px #000, 0 0 6px #f6d37b, 0 0 18px #d78a35",sparkColors:[[3.9,2.9,1.1],[1.6,3.3,1.9],[4,2,1.4]]},violetNebula:{id:"violetNebula",name:"紫罗兰星云",swatch:"linear-gradient(135deg, #c9a0ff 0%, #ff7ec9 100%)",accent:"#dbb6ff",accentSoft:"rgba(219, 182, 255, 0.24)",palette:[[1.92,1.42,2.75],[2.32,1.15,2.38],[3.12,2.76,3.45],[1.18,.72,2.05],[2.65,2.35,3.95]],starBody:[2.85,2.05,3.65],starCore:[9.4,8.8,10.2],skyBase:[.006,.004,.011],skyGlow:[.013,.006,.021],floorHaze:[.022,.01,.032],ribbonColor:[2.58,1.92,3.15],textColor:"#f3e7ff",textShadow:"0 1px 2px #000, 0 0 6px #d6a4ff, 0 0 18px #a15eff",sparkColors:[[3.2,2.1,4.2],[3.8,1.9,3.3],[4.1,3.8,4.5]]}},cM=["classicEmerald","pinkGold","auroraIce","violetNebula"],yo={low:{id:"low",label:"流畅",scaleDesktop:.16,scaleMobile:.12,maxDpr:1,maxDim:1280,sizeBoost:1.24},medium:{id:"medium",label:"标准",scaleDesktop:.3,scaleMobile:.2,maxDpr:1.25,maxDim:1600,sizeBoost:1.14},high:{id:"high",label:"精细",scaleDesktop:.56,scaleMobile:.35,maxDpr:1.5,maxDim:1920,sizeBoost:1.04}},ni=Math.PI*2,La=9.5,An=.88,hM=4.85,au=3.72,us=512,oc=["M -30 -42 C -13 -62 31 -57 28 -31 C 27 -15 12 -7 -7 -5 C 15 -8 37 1 35 24 C 32 53 -9 60 -33 41","M -34 -32 C -26 -58 27 -62 33 -33 C 39 -10 -3 9 -31 48 Q -2 43 34 48","M -21 -25 Q -4 -34 8 -52 Q 3 -3 4 47"],qo=(t,e,i)=>Math.max(e,Math.min(i,t)),_i=t=>{const e=qo(t,0,1);return e*e*(3-2*e)};function uM(){const t=new Float32Array(us*oc.length*4),e=document.createElementNS("http://www.w3.org/2000/svg","path");oc.forEach((r,n)=>{e.setAttribute("d",r);const s=e.getTotalLength();for(let a=0;a<us;a++){const o=e.getPointAtLength(s*a/(us-1)),l=(n*us+a)*4;t[l]=o.x*.01,t[l+1]=-o.y*.01}});const i=new aM(t,us,oc.length,ki,nr);return i.needsUpdate=!0,i}class lc{constructor(e=2026){this.s=e|0||1}rand(){let e=this.s;return e^=e<<13,e^=e>>>17,e^=e<<5,this.s=e,(e>>>0)/4294967296}between(e,i){return e+(i-e)*this.rand()}int(e){return Math.floor(this.rand()*e)}normal(e=0,i=1){const r=Math.max(1e-7,this.rand()),n=this.rand();return e+i*Math.sqrt(-2*Math.log(r))*Math.cos(ni*n)}pick(e,i){if(!i)return e[this.int(e.length)];let r=this.rand();for(let n=0;n<e.length;n++)if(r-=i[n],r<=0)return e[n];return e[e.length-1]}}function Xi(t,e=0){const i=Math.max(0,1-t),r=au*Math.pow(i,.9),n=ni*hM*t+.35+e,s=An+(La-An)*t;return[r,n,s]}function Vo(t){const e=Math.max(0,1-t),i=.32+.095*Math.pow(Math.sin(t*ni*2.4+.6),2);return Math.min(i*Math.sqrt(e),.72*(La-An)/.9*e)}const Sn=1600,ns=(()=>{const t=new Float64Array(Sn+1),[e,i,r]=Xi(0);let n=[e*Math.cos(i),r,e*Math.sin(i)],s=0;for(let a=1;a<=Sn;a++){const[o,l,c]=Xi(a/Sn),h=[o*Math.cos(l),c,o*Math.sin(l)];s+=Math.hypot(h[0]-n[0],h[1]-n[1],h[2]-n[2]),t[a]=s,n=h}return t})();function Mo(t,e=0,i=1){let r=Math.max(0,Math.floor(e*Sn)),n=Math.min(Sn,Math.ceil(i*Sn));const s=t.between(ns[r],ns[n]);for(;r+1<n;){const o=r+n>>1;ns[o]<s?r=o:n=o}const a=Math.max(1e-9,ns[n]-ns[r]);return qo((r+(s-ns[r])/a)/Sn,e,i)}const dM=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_sizeBoost;
uniform float u_scatter;
uniform float u_scatterTwist;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform bool u_treeVisible;
uniform highp sampler2D u_digits;
uniform float u_intro;
uniform vec3 u_palette[5];
uniform vec3 u_skyAtmo;
uniform vec3 u_pulseOrigin;
uniform float u_pulseAge;
uniform float u_pulseStrength;

attribute vec3 aScatterPos;
attribute vec3 aColorSpec; // x: 主色调索引(0..4), y: 亮度增益, z: 辅助色混合权重
attribute float aSize;
attribute float aPhase;
attribute float aKind;
attribute float aSpeed;

out vec3 v_color;
out float v_phase;
out float v_speed;
out float v_rippleBoost;
flat out int v_kind;

vec2 rot2(vec2 v, float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c) * v;
}

vec3 resolveRoleColor(float role, float secondaryBlend, float yPos) {
  int idx = int(clamp(floor(role + 0.5), 0.0, 4.0));
  vec3 c0 = u_palette[0];
  vec3 base = c0;
  if (idx == 1) base = u_palette[1];
  else if (idx == 2) base = u_palette[2];
  else if (idx == 3) base = u_palette[3];
  else if (idx == 4) base = u_palette[4];

  base = mix(base, c0, secondaryBlend * 0.45);
  float crown = smoothstep(7.4, 9.4, yPos);
  return mix(base, c0 * 1.18 + vec3(0.25, 0.16, 0.04), crown * 0.36);
}

void main() {
  int kind = int(aKind + 0.5);
  bool treeBody = kind == 1 || kind == 2 || kind == 3 || kind == 8 || kind == 11
    || (kind == 10 && position.y >= 0.4);
  if (!u_treeVisible && (treeBody || kind == 6)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec3 pTree = position;

  // 1. 树体模式动态（Y-up）
  if (kind == 5 || kind == 12) {
    pTree.y = mod(position.y - u_time * aSpeed + 38.0, 29.0) - 4.0;
    pTree.x += sin(u_time * 0.39 + aPhase) * 0.85;
    pTree.z += cos(u_time * 0.28 + aPhase * 0.81) * 0.48;
  } else if (kind == 1 || kind == 2 || kind == 3 || kind == 7 || kind == 8 || kind == 10 || kind == 11) {
    float spin = u_time * ((pTree.y < 0.40) ? 0.014 : 0.065);
    pTree.xz = rot2(pTree.xz, spin);
    float taper = clamp((9.50 - pTree.y) / 2.5, 0.0, 1.0);
    pTree.xz += 0.012 * taper * vec2(sin(u_time * 1.2 + aPhase), cos(u_time * 1.1 + aPhase));
  } else if (kind == 0 || kind == 13 || kind == 14) {
    pTree.xz = rot2(pTree.xz, u_time * 0.014);
    if (kind == 14) {
      pTree.y += 0.13 * sin(u_time * aSpeed + aPhase);
      pTree.xz += 0.18 * vec2(sin(u_time * 0.19 + aPhase), cos(u_time * 0.17 + aPhase));
    }
  }

  // 2. 开场自底向上螺旋生长动画
  float introFade = 1.0;
  float introLead = 0.0;
  float introScale = 1.0;

  if (u_intro < 0.999) {
    if (kind == 4 || kind == 5 || kind == 12) {
      introFade = smoothstep(0.0, 0.22, u_intro);
    } else if (kind == 0 || kind == 6 || kind == 7 || kind == 13 || kind == 14) {
      float floorP = smoothstep(0.0, 0.38, u_intro);
      if (floorP <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(0.06, 1.0, floorP), (1.0 - floorP) * 2.1);
      introFade = floorP;
      introScale = mix(0.45, 1.0, floorP);
    } else {
      float h = clamp((position.y - 0.5) / 9.2, 0.0, 1.0);
      float front = smoothstep(0.14, 0.78, u_intro);
      float appear = smoothstep(h - 0.07, h + 0.06, front * 1.07);
      if (appear <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(1.42, 1.0, appear), (1.0 - appear) * 1.9);
      pTree.y -= (1.0 - appear) * 0.35;
      introFade = appear;
      introScale = mix(0.35, 1.0, appear);
      introLead = sin(appear * 3.14159265) * 1.35 * (1.0 - smoothstep(0.76, 0.92, u_intro));
    }
  }

  // 仅树身粒子重组。数字随相机朝向排列，保留薄薄一层景深。
  float digitAmount = 0.0;
  float sparkle = 0.0;
  if (u_countdown >= 0.0 && treeBody) {
    float phase = min(u_countdown, 2.999);
    int digit = int(phase);
    float seed = fract(aPhase * 19.431 + aSpeed * 0.391);
    int sampleId = int(seed * ${us}.0);
    sparkle = fract(aPhase * 37.127 + aSpeed * 5.391);
    float delay = 0.12 * sparkle;
    float fly = smoothstep(delay, delay + 0.56, fract(phase));
    vec2 stroke = texelFetch(u_digits, ivec2(sampleId, digit), 0).rg;
    if (digit > 0) {
      vec2 previous = texelFetch(u_digits, ivec2(sampleId, digit - 1), 0).rg;
      stroke = mix(previous, stroke, fly);
    }

    float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
    float scale = mix(5.55, 6.9, smoothstep(0.5, 1.3, aspect));
    float spreadRadius = 0.069 * sqrt(fract(aPhase * 77.75 + aSpeed * 56.33));
    vec2 spread = vec2(cos(aPhase * 12.4), sin(aPhase * 12.4)) * spreadRadius;
    vec3 target = vec3((stroke + spread) * scale, (seed - 0.5) * 0.7);
    target += vec3(cos(aPhase), sin(aPhase * 2.7), sin(aPhase * 1.8)) * sin(fly * 3.14159265) * 0.48;
    vec3 digitPos = vec3(0.0, 5.43, 0.0) + transpose(mat3(modelViewMatrix)) * target;
    digitAmount = (digit == 0 ? fly : 1.0) * (1.0 - u_countdownRestore);
    pTree = mix(pTree, digitPos, digitAmount);
  }

  // 3. 树 <-> 星云 平滑变形（u_scatter <= 0.001 时直接走快速路径跳过星云运算）
  vec3 p = pTree;
  float morph = 0.0;
  if (u_scatter > 0.001) {
    morph = smoothstep(0.0, 1.0, u_scatter);
    if (kind != 4 && kind != 5 && kind != 12) {
      // 星云散开态只保留 75% 粒子，兼顾通透美感与高帧率
      float scatterHash = fract(aPhase * 13.719 + float(kind) * 0.173);
      if (scatterHash > 0.75) {
        float keepFade = 1.0 - smoothstep(0.08, 0.55, morph);
        if (keepFade <= 0.001) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          return;
        }
        introFade *= keepFade;
        introScale *= mix(0.3, 1.0, keepFade);
      }
    }
    vec3 pScatter = aScatterPos;
    if (kind != 4 && kind != 5 && kind != 12) {
      float sSpin = u_time * 0.025 + aSpeed * 0.02;
      pScatter.xz = rot2(pScatter.xz, sSpin);
      pScatter.y += 0.18 * sin(u_time * 0.7 + aPhase);
    } else if (kind == 5 || kind == 12) {
      pScatter.y = pTree.y;
      pScatter.xz = pTree.xz;
    }
    p = mix(pTree, pScatter, morph);
    if (kind != 4 && kind != 5 && kind != 12) {
      float swirl = sin(morph * 3.14159265) * u_scatterTwist;
      float radialAtten = clamp(length(p.xz) * 0.16, 0.15, 1.45);
      p.xz = rot2(p.xz, swirl * radialAtten);
    }
  }

  // 4. 点击 / 捏合触发的 3D 星光脉冲波纹
  v_rippleBoost = introLead;
  if (u_pulseStrength > 0.001 && kind != 4 && kind != 5 && kind != 12) {
    vec3 diff = p - u_pulseOrigin;
    float dist = length(diff);
    float waveRadius = u_pulseAge * 13.0;
    float band = exp(-pow((dist - waveRadius) * 0.72, 2.0));
    float env = exp(-u_pulseAge * 1.45) * u_pulseStrength;
    float wave = band * env;
    vec3 pushDir = dist > 0.001 ? diff / dist : vec3(0.0, 1.0, 0.0);
    p += pushDir * wave * 0.36;
    v_rippleBoost += wave * 1.55;
  }

  // 4b. 丝带粒子同步流光脉冲
  if ((kind == 1 || kind == 2) && u_intro > 0.85 && morph < 0.85) {
    float hNorm = clamp((pTree.y - 0.55) / 9.2, 0.0, 1.0);
    float c1 = fract(u_time * 0.155);
    float c2 = fract(u_time * 0.155 + 0.5);
    float d1 = hNorm - c1;
    if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
    float d2 = hNorm - c2;
    if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
    float w1 = exp(-pow(d1 * (d1 > 0.0 ? 28.0 : 10.5), 2.0));
    float w2 = exp(-pow(d2 * (d2 > 0.0 ? 28.0 : 10.5), 2.0)) * 0.65;
    float cometBoost = (w1 + w2) * smoothstep(0.85, 1.0, u_intro) * (1.0 - smoothstep(0.15, 0.85, morph));
    v_rippleBoost += cometBoost * (kind == 2 ? 0.92 : 0.52);
  }

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  float sz = aSize * u_pixelScale * u_sizeBoost * introScale / max(clip.w, 0.1);
  if (kind == 6) sz *= 1.0 + 0.11 * sin(u_time * 3.4 + aPhase);
  else if (kind == 0) sz *= 1.36;
  else if (kind == 13) sz *= 1.15;
  else if (kind == 1) sz *= 1.12;
  else if (kind == 5) sz *= 1.25;

  if (v_rippleBoost > 0.01) sz *= 1.0 + min(0.55, v_rippleBoost * 0.30);

  float maxSize = (kind == 6) ? 96.0
    : ((kind == 12) ? 52.0
    : ((kind == 5) ? 16.0
    : ((kind == 13) ? 10.0
    : ((kind == 11 || kind == 10) ? 24.0
    : ((kind == 4 || kind == 7) ? 9.0 : 12.0)))));
  gl_PointSize = clamp(sz, 1.5, maxSize);

  vec3 col = resolveRoleColor(aColorSpec.x, aColorSpec.z, p.y) * aColorSpec.y * introFade;

  // 利用 modelViewMatrix 第 2 列 + 第 4 列直接求轴心 clip.w，避免额外矩阵乘法
  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  float facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);

  if (kind == 1 || kind == 2 || kind == 8) {
    col *= mix(0.48 + 0.52 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  } else if (kind == 3 || kind == 11) {
    col *= mix(0.78 + 0.22 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  }

  // 大气透视：远端粒子略暗并向主题夜空色调融合，增强空间纵深感
  if (kind != 4 && kind != 6) {
    float depthNorm = clamp((clip.w - 8.0) / 28.0, 0.0, 1.0);
    float depthAtten = mix(1.12, 0.72, depthNorm);
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 atmoTint = vec3(luma) * 0.82 + u_skyAtmo * 14.0;
    col = mix(col, atmoTint, depthNorm * 0.22) * depthAtten;
  }

  // 保留树脚内六圈光纹，外盘和画面底缘的星尘柔和渐暗。
  if (kind == 0 || kind == 13 || kind == 14 || kind == 7 || (kind == 10 && position.y < 0.4)) {
    float outer = smoothstep(6.8, 13.0, length(position.xz));
    float foreground = smoothstep(0.35, 1.0, -clip.y / max(clip.w, 0.1));
    col *= 1.0 - outer * (0.32 + 0.14 * foreground) * (1.0 - morph);
  }
  float digitLight = digitAmount * (1.0 - morph);
  if (digitLight > 0.0) {
    float glint = pow(sparkle, 8.0);
    vec3 gold = vec3(1.0, 0.81, 0.49);
    col = mix(col, gold * (0.18 + 3.0 * glint), digitLight);
    float digitSize = mix(2.25, 6.7, glint) * clamp(u_pixelScale / 850.0, 0.92, 1.40);
    gl_PointSize = mix(gl_PointSize, digitSize, digitLight);
    v_rippleBoost *= 1.0 - digitLight;
  }
  v_color = col;
  v_phase = aPhase;
  v_speed = aSpeed;
  v_kind = digitLight > 0.5 ? 1 : kind;
}
`,fM=`
uniform float u_time;
uniform float u_densityNormalizer;
uniform vec3 u_starCore;

in vec3 v_color;
in float v_phase;
in float v_speed;
in float v_rippleBoost;
flat in int v_kind;

out vec4 fragColor;

void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float glow = 0.0;
  float gain = 0.46;
  float pulse = 0.84 + 0.16 * sin(u_time * (1.5 + v_speed) + v_phase * 7.2);

  // 高占比圆点粒子的快速合并路径（避免深层分支发散）
  if (v_kind <= 3 || v_kind == 8 || v_kind == 13 || v_kind == 14) {
    float expK = (v_kind == 2) ? 18.0 : ((v_kind == 0) ? 15.0 : 13.0);
    float haloK = (v_kind == 8) ? 0.045 : ((v_kind == 1) ? 0.035 : 0.018);
    glow = 0.92 * exp(-rr * expK) + haloK * exp(-rr * 2.8);
    if (v_kind == 1) gain = 0.34;
    else if (v_kind == 2) gain = 0.38;
    else if (v_kind == 3) gain = 0.42;
    else if (v_kind == 8) gain = 0.33;
    else if (v_kind == 13) gain = 0.72;
    else if (v_kind == 14) gain = 0.76;
  } else if (v_kind == 4) {
    glow = 0.90 * exp(-rr * 12.0) + 0.018 * exp(-rr * 3.0);
    pulse = 0.70 + 0.30 * pow(0.5 + 0.5 * sin(u_time * 2.3 + v_phase * 6.8), 3.0);
    gain = 1.05;
  } else if (v_kind == 5) {
    float a = v_phase * 1.9;
    vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
    float diamond = 1.0 - smoothstep(0.32, 0.63, abs(q.x) + 0.80 * abs(q.y));
    float shape = fract(v_phase * 3.34) > 0.82 ? diamond : exp(-rr * 9.0);
    glow = 0.60 * exp(-rr * 10.0) + 0.18 * shape;
    gain = 0.58;
  } else if (v_kind == 7 || v_kind == 10) {
    float sharp = (v_kind == 10) ? 30.0 : 24.0;
    float crossRay = exp(-abs(p.x) * sharp) * exp(-abs(p.y) * 2.6)
                   + exp(-abs(p.y) * sharp) * exp(-abs(p.x) * 2.6);
    glow = 1.05 * exp(-rr * (v_kind == 10 ? 35.0 : 25.0)) + (v_kind == 10 ? 0.20 : 0.075) * crossRay;
    if (v_kind == 10) {
      pulse = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(u_time * (1.4 + v_speed) + v_phase), 5.0);
      gain = 1.12;
    } else {
      gain = 0.88;
    }
  } else if (v_kind == 11) {
    glow = 0.95 * exp(-rr * 9.0) + 0.07 * exp(-rr * 2.7);
    pulse = 0.80 + 0.20 * sin(u_time * (1.1 + v_speed) + v_phase);
    gain = 0.80;
  } else if (v_kind == 12) {
    glow = 0.25 * (1.0 - smoothstep(0.55, 1.0, sqrt(rr))) + 0.18 * exp(-rr * 3.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.45;
  } else {
    glow = 0.95 * exp(-rr * 7.0) + 0.025 * exp(-rr * 2.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.75;
  }

  vec3 emission = v_color * glow;
  if (v_kind == 11) {
    emission += vec3(1.0, 0.94, 0.95) * 0.50 * exp(-rr * 40.0);
  }
  if (v_rippleBoost > 0.01) {
    emission += (u_starCore * 0.12 + v_color * 0.72) * glow * v_rippleBoost;
  }

  float normalization = (v_kind == 6) ? 1.0 : u_densityNormalizer;
  fragColor = vec4(emission * pulse * gain * normalization, 1.0);
}
`,_a=[[0,1],[.27038122,.37214782],[.95105652,.30901699],[.43748599,-.14214782],[.58778525,-.80901699],[0,-.46],[-.58778525,-.80901699],[-.43748599,-.14214782],[-.95105652,.30901699],[-.27038122,.37214782]],fg=5.1,Ko=2.15,Sh=.83,pg=224,vf=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_scatter;
uniform float u_intro;
uniform float u_countdownVisibility;

out float v_flash;

void main() {
  float morph = smoothstep(0.0, 1.0, u_scatter);
  vec3 p = mix(position, vec3(0.0, ${fg}, 0.0), morph);

  float starP = smoothstep(0.70, 0.92, u_intro) * u_countdownVisibility;
  v_flash = starP;
  if (starP <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  float pop = starP * (1.0 + 0.34 * sin(starP * 3.14159265));
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;
  float sz = 1.62 * ${Ko} * u_pixelScale * pop / max(clip.w, 0.1);
  gl_PointSize = clamp(sz, 2.0, ${pg}.0);
}
`,xf=`
uniform float u_time;
uniform vec3 u_starBody;
uniform vec3 u_starCore;
uniform bool u_depthOnly;

in float v_flash;
out vec4 fragColor;

float star5_sdf(vec2 p) {
  const vec2 v[10] = vec2[10](
    ${_a.map(([t,e])=>`vec2(${t.toFixed(8)}, ${e.toFixed(8)})`).join(`,
    `)}
  );
  p /= ${Sh};
  float d2 = 100.0;
  bool inside = false;
  for (int i = 0; i < 10; ++i) {
    vec2 a = v[i];
    vec2 b = v[(i + 1) % 10];
    vec2 e = b - a;
    vec2 w = p - a;
    vec2 nearest = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
    d2 = min(d2, dot(nearest, nearest));
    if ((a.y > p.y) != (b.y > p.y)) {
      float crossingX = a.x + (p.y - a.y) * (b.x - a.x) / (b.y - a.y);
      if (p.x < crossingX) inside = !inside;
    }
  }
  return ${Sh} * sqrt(d2) * (inside ? -1.0 : 1.0);
}

void main() {
  if (v_flash <= 0.001) discard;
  vec2 pointCoord = gl_PointCoord * 2.0 - 1.0;
  vec2 p = vec2(pointCoord.x, -pointCoord.y) * ${Ko};
  float sd = star5_sdf(p) - 0.006;
  if (u_depthOnly) {
    if (sd > 0.0) discard;
    fragColor = vec4(0.0);
    return;
  }
  float aa = max(fwidth(sd), 0.006);
  float coverage = 1.0 - smoothstep(-aa, aa, sd);
  float center = exp(-dot(p, p) * 6.0);
  vec3 body = mix(u_starBody, u_starCore, center) * coverage;

  float r = length(p);
  float ang = atan(p.y, p.x);
  float raysPrimary = pow(abs(cos((ang - u_time * 0.12) * 2.0)), 18.0) * exp(-r * 1.45);
  float raysSecondary = pow(abs(cos((ang + u_time * 0.08 + 0.785398) * 2.0)), 26.0) * exp(-r * 1.95) * 0.58;
  float flare = exp(-abs(p.y) * 22.0) * exp(-abs(p.x) * 1.35) * (0.28 + 0.06 * sin(u_time * 2.3));
  float edgeFade = (1.0 - smoothstep(1.60, 2.10, r)) * (1.0 - smoothstep(1.70, 2.10, abs(p.x)));

  float halo = exp(-max(sd, 0.0) * 7.0) * (1.0 - coverage) * 0.34;
  vec3 glow = (u_starBody * 0.36 + vec3(0.14)) * halo;
  glow += (u_starCore * 0.11) * exp(-dot(p, p) * 3.0) * (1.0 - coverage);
  glow += (u_starBody * 0.24 + u_starCore * 0.08) * (raysPrimary + raysSecondary);
  glow += (u_starCore * 0.14 + u_starBody * 0.22) * flare;
  glow *= edgeFade;
  float pulse = (0.96 + 0.04 * sin(u_time * 1.7)) * v_flash;
  fragColor = vec4((body + glow) * pulse, 1.0);
}
`,pM=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_intro;

attribute float aSize;
attribute float aPhase;
attribute float aSpeed;
attribute float aSpin;

uniform float u_scatter;
out vec2 v_lightDir;
out float v_warmth;
out float v_defocus;
out float v_rot;
out float v_alpha;
out float v_phase;

void main() {
  vec3 p = position;
  float drift = u_time * 0.24 + sin(u_time * 0.19) * 0.7;
  p.y = mod(position.y - u_time * aSpeed + 30.0, 24.0) - 2.5;
  p.x = mod(position.x + drift * (0.6 + aSpeed * 0.3) + sin(u_time * 0.48 + aPhase) * 1.15 + 14.0, 28.0) - 14.0;
  p.z = position.z + cos(u_time * 0.36 + aPhase * 0.7) * 0.85;

  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;

  // 树冠近似为锥面，用相机空间的方向照亮面向树的一侧。
  float treeY = clamp(p.y, ${An}, ${La});
  float radius = ${au} * (1.0 - (treeY - ${An}) / (${La} - ${An}));
  float gap = length(vec2(max(length(p.xz) - radius, 0.0), p.y - treeY));
  v_warmth = (1.0 - smoothstep(0.5, 7.0, gap)) * (1.0 - u_scatter)
    * smoothstep(0.4, 0.86, u_intro);
  vec3 toTree = mat3(modelViewMatrix) * (vec3(0.0, treeY, 0.0) - p);
  v_lightDir = toTree.xy / max(length(toTree.xy), 0.5);
  v_defocus = 1.0 - smoothstep(8.0, 13.0, clip.w);

  float wrapFade = smoothstep(-2.3, 0.4, p.y)
    * (1.0 - smoothstep(18.5, 21.3, p.y))
    * smoothstep(3.5, 7.5, clip.w);
  float introFade = smoothstep(0.18, 0.55, u_intro);
  v_alpha = wrapFade * introFade * (1.0 - smoothstep(12.5, 14.0, abs(p.x)));
  v_rot = aPhase + u_time * aSpin;
  v_phase = aPhase;

  gl_PointSize = clamp(aSize / max(clip.w, 0.1), 0.016, 0.078) * u_pixelScale;
}
`,mM=`
uniform float u_time;
uniform vec3 u_tint;

in vec2 v_lightDir;
in float v_warmth;
in float v_defocus;
in float v_rot;
in float v_alpha;
in float v_phase;
out vec4 fragColor;

float sdSeg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

float snowflakeCrystal(vec2 q) {
  float r = length(q);
  float a = atan(q.y, q.x);
  const float SECTOR = 1.04719755;
  a = abs(mod(a + 0.5 * SECTOR, SECTOR) - 0.5 * SECTOR);
  vec2 w = r * vec2(cos(a), sin(a));

  // 同一片雪花的六条主轴共享分枝比例，枝梢逐渐收细。
  float growth = 0.5 + 0.5 * cos(v_phase * 3.0);
  vec2 branch = vec2(0.5, 0.8660254);
  vec2 base = vec2(0.34 + 0.06 * growth, 0.0);
  vec2 fork = base + branch * (0.14 + 0.035 * growth);
  float d = sdSeg(w, vec2(0.0), vec2(0.87, 0.0)) - mix(0.045, 0.016, r);
  d = min(d, sdSeg(w, vec2(0.17, 0.0), vec2(0.1275, 0.0736)) - 0.019);
  d = min(d, sdSeg(w, base, base + branch * (0.23 + 0.07 * growth)) - 0.024);
  d = min(d, sdSeg(w, fork, fork + vec2(0.10, 0.0)) - 0.013);
  d = min(d, sdSeg(w, vec2(0.58, 0.0), vec2(0.58, 0.0) + branch * (0.23 - 0.06 * growth)) - 0.021);
  d = min(d, sdSeg(w, vec2(0.73, 0.0), vec2(0.79, 0.104)) - 0.016);
  return d;
}

void main() {
  if (v_alpha <= 0.005) discard;
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float r = length(uv);
  if (r > 1.0) discard;

  float c = cos(v_rot);
  float s = sin(v_rot);
  // 冰晶随风轻轻倾斜，反光沿晶面移动。
  float tilt = sin(v_phase + u_time * (0.58 + 0.15 * cos(v_phase)));
  vec2 q = mat2(c, -s, s, c) * uv;
  q.x /= 1.0 - 0.29 * tilt * tilt;

  float d = snowflakeCrystal(q);
  float aa = 0.65 * length(dFdx(q)) + 0.054 * v_defocus;
  float crystal = 1.0 - smoothstep(-aa, aa, d);
  float glint = 1.0 - smoothstep(0.0, 0.30, abs(dot(uv, vec2(0.8, -0.6)) - tilt));
  float halo = exp(-max(d, 0.0) * 21.0) * 0.12;
  float mask = 1.0 - smoothstep(0.90, 1.0, r);
  vec3 frost = mix(vec3(0.82, 0.93, 1.0), u_tint, 0.12);
  float facing = dot(vec2(uv.x, -uv.y), v_lightDir);
  float warm = v_warmth * smoothstep(-0.48, 0.52, facing);
  vec3 ice = mix(frost, vec3(1.0, 0.78, 0.43), warm);
  vec3 light = ice * (crystal * (0.55 + 0.30 * warm) + halo) + vec3(0.30 * crystal * glint);
  fragColor = vec4(light * mask * v_alpha * (1.0 - 0.24 * v_defocus), 1.0);
}
`;class gM{constructor(e){this.particleCount=0,this.group=new Rr,this.geometry=new Nt,this.uniforms={u_time:{value:0},u_pixelScale:{value:500},u_sizeBoost:{value:1.14},u_densityNormalizer:{value:1.45},u_scatter:{value:0},u_scatterTwist:{value:1.35},u_countdown:{value:-1},u_countdownRestore:{value:0},u_treeVisible:{value:!0},u_digits:{value:null},u_intro:{value:0},u_palette:{value:e.palette.map(u=>new U(u[0],u[1],u[2]))},u_skyAtmo:{value:new U(...e.skyGlow)},u_starCore:{value:new U(...e.starCore)},u_pulseOrigin:{value:new U(0,4.6,0)},u_pulseAge:{value:10},u_pulseStrength:{value:0}},this.material=new Ct({glslVersion:Ar,uniforms:this.uniforms,vertexShader:dM,fragmentShader:fM,transparent:!0,depthWrite:!1,depthTest:!1,blending:Pr}),this.points=new Mn(this.geometry,this.material),this.points.frustumCulled=!1,this.starGeometry=new Nt,this.starGeometry.setAttribute("position",new pt([0,9.93,0],3)),this.starUniforms={u_time:{value:0},u_pixelScale:{value:500},u_scatter:{value:0},u_intro:{value:0},u_countdownVisibility:{value:1},u_starBody:{value:new U(...e.starBody)},u_starCore:{value:new U(...e.starCore)},u_depthOnly:{value:!1}},this.starMaterial=new Ct({glslVersion:Ar,uniforms:this.starUniforms,vertexShader:vf,fragmentShader:xf,transparent:!0,depthWrite:!1,depthTest:!1,blending:Pr}),this.starPoints=new Mn(this.starGeometry,this.starMaterial),this.starPoints.frustumCulled=!1,this._starHitPoint=new U,this.starDepthPoints=new Mn(this.starGeometry,new Ct({glslVersion:Ar,uniforms:{...this.starUniforms,u_depthOnly:{value:!0}},vertexShader:vf,fragmentShader:xf,colorWrite:!1,depthWrite:!0})),this.starDepthPoints.frustumCulled=!1;const i=new lc(992026),r=19,n=new Float32Array(r*3),s=new Float32Array(r),a=new Float32Array(r),o=new Float32Array(r),l=new Float32Array(r);for(let u=0;u<r;u++)n[u*3]=i.between(-13.5,13.5),n[u*3+1]=i.between(-2,21.5),n[u*3+2]=i.between(-7,10.5),s[u]=i.between(.76,1.4),a[u]=i.between(0,ni),o[u]=i.between(.52,.98),l[u]=(i.rand()<.5?-1:1)*i.between(.16,.4);this.bigSnowGeometry=new Nt,this.bigSnowGeometry.setAttribute("position",new lt(n,3)),this.bigSnowGeometry.setAttribute("aSize",new lt(s,1)),this.bigSnowGeometry.setAttribute("aPhase",new lt(a,1)),this.bigSnowGeometry.setAttribute("aSpeed",new lt(o,1)),this.bigSnowGeometry.setAttribute("aSpin",new lt(l,1));const c=e.palette[2],h=Math.max(1,c[0],c[1],c[2]);this.bigSnowUniforms={u_scatter:this.uniforms.u_scatter,u_time:{value:0},u_pixelScale:{value:500},u_intro:{value:0},u_tint:{value:new U(c[0]/h,c[1]/h,c[2]/h)}},this.bigSnowMaterial=new Ct({glslVersion:Ar,uniforms:this.bigSnowUniforms,vertexShader:pM,fragmentShader:mM,transparent:!0,depthWrite:!1,depthTest:!1,blending:Pr}),this.bigSnowPoints=new Mn(this.bigSnowGeometry,this.bigSnowMaterial),this.bigSnowPoints.frustumCulled=!1,this.group.add(this.points),this.group.add(this.starPoints),this.group.add(this.bigSnowPoints)}rebuild(e,i=1.14){const r=new lc(2026),n=new lc(8202026),s=[],a=[],o=[],l=[],c=[],h=[],u=[],d=x=>Math.max(1,Math.round(x*e)),f=(x,_,C,M,w)=>{if(M===4||M===5||M===12)return[x,_,C];const A=Math.atan2(C,x)+w.normal(0,.65)+_*.22,S=M===0||M===13||M===14?w.between(6.5,19.5):w.between(3.2,13.8),y=w.between(-.68,.78),R=4.6+Math.sin(y)*S*.68+w.normal(0,.45),L=Math.cos(y)*S;return[L*Math.cos(A),R,L*Math.sin(A)]},g=(x,_,C,M,w,A,S,y,R=0,L=r)=>{s.push(x,_,C);const[I,k,j]=f(x,_,C,y,L);a.push(I,k,j),o.push(M,w,A),l.push(S),c.push(L.between(0,ni)),h.push(y),u.push(R)},v=[2,2.7,3.5,4.4,5.4,6.5,7.7,9,10.4,11.9,13.5,15.3],m=v.map(x=>Math.pow(x,.8)),p=m.reduce((x,_)=>x+_,0),b=()=>{let x=r.rand()*p;for(let _=0;_<v.length;_++)if(x-=m[_],x<=0)return _;return v.length-1};for(let x=0;x<d(65e3);x++){const _=v[b()],C=r.between(0,ni);let M=_+.075*Math.sin(3*C+_*.8)+.04*Math.sin(7*C-_)+r.normal(0,.1+_*.016);const w=_i((M-10.5)/6.5);M+=.1*Math.pow(Math.max(0,M-10),2);const A=r.pick([0,1,2],[.46,.34,.2]),S=r.between(.45,.95)*(1-w);g(M*Math.cos(C),r.normal(.02,.04),M*Math.sin(C),A,S,.25,r.between(.045,.095),0)}for(let x=0;x<d(48e3);x++){let _=Math.sqrt(r.between(4,275.56000000000006));const C=r.between(0,ni),M=_i((_-10.5)/6.5);_+=.1*Math.pow(Math.max(0,_-10),2);const w=r.pick([0,1,3],[.44,.32,.24]),A=r.between(.25,.72)*(1-M);g(_*Math.cos(C),r.normal(.01,.05),_*Math.sin(C),w,A,.18,r.between(.044,.096),0)}for(let x=0;x<d(24e3);x++){const _=r.int(4);let C=r.between(2.5,16);const M=_*Math.PI/2+C*.33+r.normal(0,.1),w=r.between(.28,.8)*(1-_i((C-10.5)/6.5));C+=.1*Math.pow(Math.max(0,C-10),2);const A=_===1?1:0;g(C*Math.cos(M),r.normal(.04,.035),C*Math.sin(M),A,w,.2,r.between(.05,.102),0)}for(let x=0;x<d(4200);x++){let _=Math.sqrt(r.between(6.25,256));const C=r.between(0,ni),M=1-_i((_-10.5)/6.5);_+=.1*Math.pow(Math.max(0,_-10),2);const w=r.pick([4,0,1],[.45,.29,.26]);g(_*Math.cos(C),r.between(.03,.12),_*Math.sin(C),w,1.15*M,.2,r.between(.094,.21),7)}for(let x=0;x<d(800);x++){const _=Math.abs(r.normal(.2,.11)),C=r.between(0,ni);g(_*Math.cos(C),r.normal(.4,.18),_*Math.sin(C),0,r.between(.9,1.25),.1,r.between(.055,.11),7)}g(0,.35,0,0,.55,0,1.45,6),g(0,.39,0,0,1.05,.2,.52,6);for(let x=0;x<d(5e4);x++){const _=Mo(r),[C,M,w]=Xi(_),A=Vo(_),S=r.between(-1,1)*A,y=-.9*au/(La-An)*Math.pow(Math.max(.001,1-_),-.1),R=C+S*-.38+r.normal(0,.032*Math.sqrt(1-_)+.002),L=M+r.normal(0,.024),I=w+S*(1-y*.04)+r.normal(0,.025*Math.sqrt(1-_)+.002),k=r.pick([1,0,2],[.56,.28,.16]),j=r.between(.48,.96)*(.45+.55*_i(_/.14));g(R*Math.cos(L),I,R*Math.sin(L),k,j,.25,r.between(.045,.095),1)}for(let x=0;x<d(18e3);x++){const _=Mo(r),[C,M,w]=Xi(_),A=Vo(_),S=[-.75,-.28,.33,.78][r.int(4)]+r.normal(0,.11),y=C-S*A*.38+r.normal(0,.022*Math.sqrt(1-_)+.001),R=w+S*A+r.normal(0,.017*Math.sqrt(1-_)+.001),L=r.between(.85,1.15)*(.4+.6*_i(_/.12));g(y*Math.cos(M),R,y*Math.sin(M),2,L,.3,r.between(.048,.092),2)}for(let x=0;x<d(2e4);x++){const _=Mo(r,0,.94),[C,M,w]=Xi(_),A=Math.pow(r.rand(),.6),S=(.28+.42*(1-_))*A,y=C+S*.2+r.normal(0,.12*Math.sqrt(1-_)),R=M+r.normal(0,.023),L=w-S+r.normal(0,.1*Math.sqrt(1-_)),I=r.pick([1,3,0],[.45,.4,.15]);g(y*Math.cos(R),L,y*Math.sin(R),I,r.between(.35,.85),.15,r.between(.042,.095),8)}for(let x=0;x<d(2e3);x++){const _=Mo(r,.81,1),[C,M,w]=Xi(_,Math.PI),A=Vo(_),S=w+r.between(-.5,.5)*A,y=C+r.normal(0,.014*Math.sqrt(1-_)),R=.85*_i((_-.81)/.075);g(y*Math.cos(M),S,y*Math.sin(M),0,R,.25,r.between(.048,.087),2)}for(let x=0;x<d(25e3);x++){const _=Math.pow(r.rand(),1.25)*.96,[C,,M]=Xi(_),w=r.between(0,ni),A=C*Math.sqrt(r.between(.035,1)),S=r.pick([1,3,0],[.46,.38,.16]);g(A*Math.cos(w),M,A*Math.sin(w),S,r.between(.32,.82),.15,r.between(.04,.096),3)}for(let x=0;x<d(650);x++){const _=Math.pow(r.rand(),1.45)*.93,[C,,M]=Xi(_),w=r.between(0,ni),A=C*Math.sqrt(r.between(.04,.96)),S=r.pick([2,4,1,0],[.33,.31,.28,.08]),y=r.rand()<.055?r.between(.34,.44):r.between(.16,.33);g(A*Math.cos(w),M,A*Math.sin(w),S,1.15,.2,y,11,r.between(.15,.8))}for(let x=0;x<d(160);x++){const _=Math.pow(r.rand(),1.25)*.92,[C,,M]=Xi(_),w=C*r.between(.45,1.03),A=r.between(0,ni),S=r.pick([2,4,0]);g(w*Math.cos(A),M,w*Math.sin(A),S,1.35,.25,r.between(.33,.6),10,r.between(.2,1.3))}for(let x=0;x<d(140);x++){const _=r.between(3.5,15),C=r.between(0,ni),M=r.pick([4,0,1],[.45,.3,.25]);g(_*Math.cos(C),r.between(.05,.18),_*Math.sin(C),M,1.2,.2,r.between(.24,.48),10,r.between(.2,1.2))}for(let x=0;x<d(14e3);x++){const _=r.pick([0,2,1],[.43,.32,.25]);g(r.between(-45,45),r.between(-7,33),r.between(-45,45),_,r.between(.45,1.15),.15,r.between(.09,.216),4)}for(let x=0;x<d(3200);x++){const _=r.pick([0,2,1],[.42,.32,.26]);g(r.between(-18,18),r.between(-4,27),r.between(-18,18),_,r.between(.68,1.25),.2,r.between(.1125,.275),5,r.between(.45,1.15))}for(let x=0;x<d(65);x++){const _=r.pick([0,2,1],[.42,.32,.26]);g(r.between(-16,16),r.between(-3,20),r.between(-10,12),_,.26,.15,r.between(.5,1.12),12,r.between(.35,.85))}for(let x=0;x<d(1e4);x++){let _=Math.sqrt(n.between(14.44,272.25));const C=n.between(0,ni),M=n.between(.65,1.15)*(1-_i((_-10.5)/6.5));_+=.1*Math.pow(Math.max(0,_-10),2);const w=n.pick([4,2,1],[.44,.3,.26]);g(_*Math.cos(C),n.between(.025,.1),_*Math.sin(C),w,M,.2,n.between(.105,.22),13,0,n)}for(let x=0;x<d(4800);x++){const _=Math.sqrt(n.between(49,484)),C=n.between(0,ni),M=-Math.log(Math.max(1e-7,n.rand()))+.08,w=(1-_i((_-10)/13))*Math.exp(-M*.13),A=n.pick([0,2,1],[.45,.3,.25]);g(_*Math.cos(C),M,_*Math.sin(C),A,w*n.between(.38,.82),.15,n.between(.085,.205),14,n.between(.2,.65),n)}return this.particleCount=s.length/3+1,this.uniforms.u_densityNormalizer.value=qo(Math.pow(.75/e,.55),.75,2.15),this.uniforms.u_sizeBoost.value=i,this.geometry.setAttribute("position",new pt(s,3)),this.geometry.setAttribute("aScatterPos",new pt(a,3)),this.geometry.setAttribute("aColorSpec",new pt(o,3)),this.geometry.setAttribute("aSize",new pt(l,1)),this.geometry.setAttribute("aPhase",new pt(c,1)),this.geometry.setAttribute("aKind",new pt(h,1)),this.geometry.setAttribute("aSpeed",new pt(u,1)),this.geometry.computeBoundingSphere(),this.particleCount}triggerPulse(e){this.uniforms.u_pulseOrigin.value.copy(e),this.uniforms.u_pulseAge.value=0,this.uniforms.u_pulseStrength.value=1}prepareCountdown(){var i;var e;(i=(e=this.uniforms.u_digits).value)!=null||(e.value=uM())}setTreeVisible(e){this.uniforms.u_treeVisible.value=e,this.starPoints.visible=e,this.starDepthPoints.visible=e}update(e,i,r,n,s=1,a=-1,o=0){this.uniforms.u_time.value=i,this.uniforms.u_pixelScale.value=r,this.uniforms.u_scatter.value=n,this.uniforms.u_intro.value=s,this.uniforms.u_countdown.value=a,this.uniforms.u_countdownRestore.value=o,this.starUniforms.u_time.value=i,this.starUniforms.u_pixelScale.value=r,this.starUniforms.u_scatter.value=n,this.starUniforms.u_intro.value=s,this.starUniforms.u_countdownVisibility.value=1-_i(a/.58)*(1-_i(n))*(1-o),this.bigSnowUniforms.u_time.value=i,this.bigSnowUniforms.u_pixelScale.value=r,this.bigSnowUniforms.u_intro.value=s,this.uniforms.u_pulseStrength.value>.001&&(this.uniforms.u_pulseAge.value+=e,this.uniforms.u_pulseAge.value>3.2&&(this.uniforms.u_pulseStrength.value=0))}setLerpedTheme(e,i,r,n){for(let o=0;o<5;o++)this.uniforms.u_palette.value[o].copy(e[o]);n&&this.uniforms.u_skyAtmo.value.copy(n),this.uniforms.u_starCore.value.copy(r),this.starUniforms.u_starBody.value.copy(i),this.starUniforms.u_starCore.value.copy(r);const s=e[2],a=Math.max(1,s.x,s.y,s.z);this.bigSnowUniforms.u_tint.value.set(s.x/a,s.y/a,s.z/a)}starBodyDepthAtNDC(e,i,r,n,s,a){const o=this.starUniforms,l=_i((o.u_intro.value-.7)/.22)*o.u_countdownVisibility.value;if(l<=.001)return 1/0;const c=this._starHitPoint.fromBufferAttribute(this.starGeometry.getAttribute("position"),0);c.y=En.lerp(c.y,fg,_i(o.u_scatter.value)),e.updateMatrixWorld(),this.starPoints.localToWorld(c).applyMatrix4(e.matrixWorldInverse);const h=-c.z;if(h<e.near||h>e.far)return 1/0;c.applyMatrix4(e.projectionMatrix);const u=l*(1+.34*Math.sin(Math.PI*l)),d=qo(1.62*Ko*o.u_pixelScale.value*u/Math.max(h,.1),2,Math.min(pg,a)),f=Ko/(d*Sh),g=(i-c.x)*n*f,v=(r-c.y)*s*f;if(Math.abs(g)>1||Math.abs(v)>1)return 1/0;let m=!1;for(let p=0;p<_a.length;p++){const[b,x]=_a[p],[_,C]=_a[(p+1)%_a.length];x>v!=C>v&&g<b+(_-b)*(v-x)/(C-x)&&(m=!m)}return m?h:1/0}dispose(){var e;(e=this.uniforms.u_digits.value)==null||e.dispose(),this.geometry.dispose(),this.material.dispose(),this.starGeometry.dispose(),this.starMaterial.dispose(),this.starDepthPoints.material.dispose(),this.bigSnowGeometry.dispose(),this.bigSnowMaterial.dispose()}}const _M=`
uniform float u_time;

attribute float aEdge;
attribute float aProgress;

out float v_edge;
out float v_progress;
out float v_facing;

void main() {
  vec3 p = position;
  float a = u_time * 0.065;
  float c = cos(a);
  float s = sin(a);
  p.xz = mat2(c, -s, s, c) * p.xz;

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  v_facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);
  v_edge = aEdge;
  v_progress = aProgress;
}
`,vM=`
uniform float u_time;
uniform float u_scatter;
uniform float u_intro;
uniform vec3 u_ribbonColor;

in float v_edge;
in float v_progress;
in float v_facing;

out vec4 fragColor;

void main() {
  float fadeScatter = 1.0 - smoothstep(0.0, 0.48, u_scatter);
  if (fadeScatter <= 0.001) discard;

  float ribbonFront = smoothstep(0.14, 0.78, u_intro);
  float reveal = 1.0 - smoothstep(ribbonFront - 0.06, ribbonFront + 0.01, v_progress);
  if (reveal <= 0.001) discard;

  float center = pow(max(0.0, 1.0 - abs(v_edge)), 0.80);
  float shimmer = 0.84 + 0.16 * sin(v_progress * 200.0 - u_time * 1.6);
  float envelope = smoothstep(0.0, 0.018, v_progress) * (1.0 - smoothstep(0.97, 1.0, v_progress));
  float depth = 0.48 + 0.52 * smoothstep(-0.65, 0.65, v_facing);

  float leadGlow = exp(-pow((v_progress - ribbonFront) * 18.0, 2.0)) * (1.0 - smoothstep(0.74, 0.86, u_intro));

  float c1 = fract(u_time * 0.155);
  float c2 = fract(u_time * 0.155 + 0.5);
  float d1 = v_progress - c1;
  if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
  float comet1 = exp(-pow(d1 * (d1 > 0.0 ? 34.0 : 11.5), 2.0));

  float d2 = v_progress - c2;
  if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
  float comet2 = exp(-pow(d2 * (d2 > 0.0 ? 34.0 : 11.5), 2.0)) * 0.72;

  float comet = (comet1 + comet2) * smoothstep(0.85, 1.0, u_intro) * fadeScatter * envelope;

  float intensity = 0.048 * center * shimmer * envelope * fadeScatter * reveal;
  vec3 col = u_ribbonColor * depth * intensity
           + u_ribbonColor * leadGlow * center * 0.18
           + (u_ribbonColor * 0.16 + vec3(0.08, 0.07, 0.05)) * comet * center * depth;

  fragColor = vec4(col, intensity + leadGlow * 0.08 + comet * center * 0.06);
}
`;class xM{constructor(e){this.geometry=this._buildGeometry(),this.uniforms={u_time:{value:0},u_scatter:{value:0},u_intro:{value:0},u_ribbonColor:{value:new U(...e.ribbonColor)}},this.material=new Ct({glslVersion:Ar,uniforms:this.uniforms,vertexShader:_M,fragmentShader:vM,transparent:!0,depthWrite:!1,depthTest:!1,side:Ni,blending:Pr}),this.mesh=new Wt(this.geometry,this.material),this.mesh.frustumCulled=!1}_buildGeometry(){const e=[],i=[],r=[],n=[];for(let a=0;a<2;a++){const o=e.length/3,l=a*Math.PI;for(let c=0;c<900;c++){const h=c/899,[u,d,f]=Xi(h,l),g=Vo(h)*(a===0?1.05:.72),v=Math.cos(d),m=Math.sin(d);for(const p of[-1,1]){const b=u-p*g*.36,x=f+p*g;e.push(b*v,x,b*m),i.push(p),r.push(h)}}for(let c=0;c<899;c++){const h=o+c*2;n.push(h,h+1,h+2,h+1,h+3,h+2)}}const s=new Nt;return s.setAttribute("position",new pt(e,3)),s.setAttribute("aEdge",new pt(i,1)),s.setAttribute("aProgress",new pt(r,1)),s.setIndex(n),s}update(e,i,r,n=1){this.uniforms.u_time.value=e,this.uniforms.u_scatter.value=i,this.uniforms.u_intro.value=n,this.uniforms.u_ribbonColor.value.copy(r)}dispose(){this.geometry.dispose(),this.material.dispose()}}const yr=600,yM=`
uniform float u_pixelScale;

attribute vec3 aColor;
attribute float aSize;
attribute float aLife;

out vec3 v_color;
out float v_life;

void main() {
  v_color = aColor;
  v_life = aLife;
  if (aLife <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;
  float sz = aSize * u_pixelScale / max(clip.w, 0.1);
  gl_PointSize = clamp(sz * (0.4 + 0.8 * sin(aLife * 3.14159)), 0.0, 42.0);
}
`,MM=`
in vec3 v_color;
in float v_life;

out vec4 fragColor;

void main() {
  if (v_life <= 0.001) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float rays = exp(-abs(p.x) * 20.0) * exp(-abs(p.y) * 2.5)
             + exp(-abs(p.y) * 20.0) * exp(-abs(p.x) * 2.5);
  float glow = 1.05 * exp(-rr * 18.0) + 0.24 * rays;
  float fade = pow(v_life, 0.75);

  fragColor = vec4(v_color * glow * fade, 1.0);
}
`;class SM{constructor(){this.positions=new Float32Array(yr*3),this.velocities=new Float32Array(yr*3),this.colors=new Float32Array(yr*3),this.sizes=new Float32Array(yr),this.ages=new Float32Array(yr),this.maxAges=new Float32Array(yr),this.lives=new Float32Array(yr),this.cursor=0,this.geometry=new Nt,this.geometry.setAttribute("position",new lt(this.positions,3)),this.geometry.setAttribute("aColor",new lt(this.colors,3)),this.geometry.setAttribute("aSize",new lt(this.sizes,1)),this.geometry.setAttribute("aLife",new lt(this.lives,1)),this.uniforms={u_pixelScale:{value:500}},this.material=new Ct({glslVersion:Ar,uniforms:this.uniforms,vertexShader:yM,fragmentShader:MM,transparent:!0,depthWrite:!1,depthTest:!1,blending:Pr}),this.points=new Mn(this.geometry,this.material),this.points.frustumCulled=!1}trigger(e,i){for(let r=0;r<90;r++){const n=this.cursor;this.cursor=(this.cursor+1)%yr;const s=n*3;this.positions[s]=e.x+(Math.random()-.5)*.25,this.positions[s+1]=e.y+(Math.random()-.5)*.25,this.positions[s+2]=e.z+(Math.random()-.5)*.25;const a=Math.random()*Math.PI*2,o=Math.acos(2*Math.random()-1),l=1.6+Math.random()*4.2;this.velocities[s]=Math.sin(o)*Math.cos(a)*l,this.velocities[s+1]=Math.cos(o)*l*.85+.85,this.velocities[s+2]=Math.sin(o)*Math.sin(a)*l;const c=i[r%i.length];this.colors[s]=c[0],this.colors[s+1]=c[1],this.colors[s+2]=c[2],this.sizes[n]=.2+Math.random()*.34,this.ages[n]=0,this.maxAges[n]=.75+Math.random()*.85,this.lives[n]=1}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0}update(e,i){this.uniforms.u_pixelScale.value=i;let r=!1;for(let n=0;n<yr;n++){if(this.lives[n]<=0)continue;r=!0,this.ages[n]+=e;const s=this.ages[n]/this.maxAges[n];if(s>=1){this.lives[n]=0;continue}this.lives[n]=1-s;const a=n*3,o=Math.exp(-e*2.1);this.velocities[a]*=o,this.velocities[a+1]=this.velocities[a+1]*o-.75*e,this.velocities[a+2]*=o,this.positions[a]+=this.velocities[a]*e,this.positions[a+1]+=this.velocities[a+1]*e,this.positions[a+2]+=this.velocities[a+2]*e}r&&(this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0)}dispose(){this.geometry.dispose(),this.material.dispose()}}const bM=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,wM=`
uniform vec3 u_color;
uniform float u_opacity;
in vec2 vUv;
out vec4 fragColor;

void main() {
  float side = (vUv.y - 0.5) * 2.0;
  float along = clamp(vUv.x, 0.0, 1.0);
  float headGlow = exp(-pow((along - 0.94) * 18.0, 2.0)) * exp(-side * side * 5.0);
  float tail = pow(along, 2.3) * smoothstep(0.0, 0.12, along);
  float core = exp(-side * side * (10.5 - 5.5 * along));
  vec3 col = u_color * (tail * core * 0.72 + headGlow * 1.1)
           + vec3(1.0, 0.96, 0.90) * (headGlow * 1.45 + tail * core * 0.35 * pow(along, 4.0));
  fragColor = vec4(col * u_opacity, 1.0);
}
`;class EM{constructor(e=3.5){this.positions=new Float32Array(12),this.geometry=new Nt,this.posAttr=new lt(this.positions,3),this.posAttr.setUsage(P_),this.geometry.setAttribute("position",this.posAttr),this.geometry.setAttribute("uv",new lt(new Float32Array([0,0,0,1,1,0,1,1]),2)),this.geometry.setIndex([0,1,2,2,1,3]),this.uniforms={u_color:{value:new U(1,.9,.7)},u_opacity:{value:0}},this.material=new Ct({glslVersion:Ar,uniforms:this.uniforms,vertexShader:bM,fragmentShader:wM,transparent:!0,depthWrite:!1,depthTest:!1,side:Ni,blending:Pr}),this.mesh=new Wt(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.active=!1,this.cooldown=e,this.age=0,this.duration=1.4,this.speed=24,this.trailLength=16,this.halfWidth=.22,this.startPos=new U,this.dir=new U,this._head=new U,this._tail=new U,this._forwardXZ=new U,this._rightXZ=new U,this._viewDir=new U,this._side=new U}_spawn(e){this._forwardXZ.set(-e.position.x,0,-e.position.z),this._forwardXZ.lengthSq()<1e-4?this._forwardXZ.set(0,0,-1):this._forwardXZ.normalize(),this._rightXZ.set(-this._forwardXZ.z,0,this._forwardXZ.x);const i=26+Math.random()*11,r=Math.random()<.5?1:-1,n=r*(7+Math.random()*9),s=11.5+Math.random()*7.5;this.startPos.copy(this._forwardXZ).multiplyScalar(i).addScaledVector(this._rightXZ,n),this.startPos.y=s;const a=-r*(15+Math.random()*11),o=-(5+Math.random()*4.5),l=(Math.random()-.5)*6;this.dir.set(0,o,0).addScaledVector(this._rightXZ,a).addScaledVector(this._forwardXZ,l).normalize(),this.duration=1.2+Math.random()*.45,this.speed=21+Math.random()*9,this.trailLength=13+Math.random()*6,this.halfWidth=.18+Math.random()*.08,this.age=0,this.active=!0,this.mesh.visible=!0}update(e,i,r,n){if(r<.98){this.mesh.visible=!1;return}if(!this.active){if(this.cooldown-=e,this.cooldown>0)return;this._spawn(i)}this.age+=e;const s=this.age/this.duration;if(s>=1){this.active=!1,this.mesh.visible=!1,this.cooldown=6.5+Math.random()*5;return}const a=Math.min(1,s/.15),o=1-Math.max(0,Math.min(1,(s-.65)/.35)),l=a*a*o*o;n&&this.uniforms.u_color.value.copy(n),this.uniforms.u_opacity.value=l*.95;const c=this.speed*this.age;this._head.copy(this.startPos).addScaledVector(this.dir,c);const h=Math.min(this.trailLength,c*.85+.6);this._tail.copy(this._head).addScaledVector(this.dir,-h),this._viewDir.subVectors(i.position,this._head).normalize(),this._side.crossVectors(this.dir,this._viewDir),this._side.lengthSq()<1e-6?this._side.set(0,1,0):this._side.normalize(),this._side.multiplyScalar(this.halfWidth);const u=this.positions;u[0]=this._tail.x-this._side.x,u[1]=this._tail.y-this._side.y,u[2]=this._tail.z-this._side.z,u[3]=this._tail.x+this._side.x,u[4]=this._tail.y+this._side.y,u[5]=this._tail.z+this._side.z,u[6]=this._head.x-this._side.x,u[7]=this._head.y-this._side.y,u[8]=this._head.z-this._side.z,u[9]=this._head.x+this._side.x,u[10]=this._head.y+this._side.y,u[11]=this._head.z+this._side.z,this.posAttr.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}const vn=(t,e,i)=>Math.max(e,Math.min(i,t)),So=(t,e,i)=>{const r=vn((i-t)/(e-t),0,1);return r*r*(3-2*r)},TM=2.399963229728653,ha=Math.PI*2,ss=1.2;class AM{constructor(e){this.renderer=e,this.group=new Rr,this.items=[],this.visible=!0,this.anyOpacityVisible=!1,this.themeAccent=new Ke("#f9dda0"),this._camDir=new U,this._targetPos=new U,this._lookDummy=new oi,this._projVec=new U,this._worldPos=new U,this._camRight=new U,this._camUp=new U,this._raycaster=new dg,this._pointer=new ze,this._localRay=new ol,this._inverse=new yt,this.photoRadius=.46,this.frameSize=1.24,this.sharedPhotoGeom=new Yo(this.photoRadius,64),this.sharedBackGeom=this.sharedPhotoGeom.clone();const i=this.sharedBackGeom.getAttribute("uv");for(let r=0;r<i.count;r++)i.setX(r,1-i.getX(r));this.sharedFrameGeom=new Yo(this.frameSize*.5,64),this.sharedFrameTex=this._createLuminousRingTexture(),this.sharedRimGeom=new su(.505,.505,.038,64,1,!0),this.sharedRimGeom.rotateX(Math.PI/2),this._sortList=[],this._layoutList=[]}hasVisiblePhotos(){return this.visible&&this.items.length>0}shouldRender(){return this.hasVisiblePhotos()&&this.anyOpacityVisible}setVisible(e){this.visible=!!e,this.visible||(this.anyOpacityVisible=!1,this.group.visible=!1)}setThemeAccent(e){this.themeAccent.set(e);const i=new Ke("#ffffff").lerp(this.themeAccent,.15);for(const r of this.items)r.frameMat.color.copy(i)}_createLuminousRingTexture(){var e,i,r;const n=this.photoRadius/this.frameSize*512-2,s=209,a=document.createElement("canvas");a.width=512,a.height=512;const o=a.getContext("2d",{colorSpace:"srgb"})||a.getContext("2d"),l=o.createRadialGradient(256,256,s-1,256,256,246);l.addColorStop(0,"rgba(255, 220, 151, 0.18)"),l.addColorStop(.45,"rgba(255, 210, 125, 0.06)"),l.addColorStop(1,"rgba(255, 190, 80, 0)"),o.fillStyle=l,o.beginPath(),o.arc(256,256,246,0,ha),o.arc(256,256,s-1,0,ha),o.fill("evenodd"),o.save(),o.beginPath(),o.arc(256,256,s,0,Math.PI*2),o.arc(256,256,n,0,Math.PI*2),o.clip("evenodd");const c=o.createLinearGradient(256-s,256-s,256+s,256+s);c.addColorStop(0,"#f8dfaf"),c.addColorStop(.24,"#d9a85b"),c.addColorStop(.5,"#8f642f"),c.addColorStop(.76,"#ebc587"),c.addColorStop(1,"#a27035"),o.fillStyle=c,o.fillRect(0,0,512,512);const h=(n+s)*.5,u=o.createRadialGradient(256,256,n,256,256,s);u.addColorStop(0,"rgba(255, 237, 194, 0.12)"),u.addColorStop(.58,"rgba(255, 242, 215, 0.31)"),u.addColorStop(1,"rgba(255, 232, 188, 0.10)"),o.strokeStyle=u,o.lineWidth=s-n,o.beginPath(),o.arc(256,256,h,0,Math.PI*2),o.stroke(),o.restore(),o.strokeStyle="rgba(255, 235, 190, 0.66)",o.lineWidth=2,o.beginPath(),o.arc(256,256,s-1.5,0,Math.PI*2),o.stroke(),o.strokeStyle="rgba(255, 229, 179, 0.45)",o.lineWidth=1.5,o.beginPath(),o.arc(256,256,n+2.5,0,Math.PI*2),o.stroke(),o.strokeStyle="rgba(255, 242, 213, 0.58)",o.lineWidth=3,o.lineCap="round",o.beginPath(),o.arc(256,256,s-5,-2.38,-1.72),o.stroke();const d=new lM(a);return d.colorSpace=si,d.generateMipmaps=!0,d.minFilter=Tr,d.magFilter=ui,d.anisotropy=Math.min(8,((r=(i=(e=this.renderer)==null?void 0:e.capabilities)==null?void 0:i.getMaxAnisotropy)==null?void 0:r.call(i))||4),d}addPhoto({id:e,dataUrl:i}){var r,n,s;if(this.items.some(x=>x.id===e))return;const a=new Rr;a.scale.setScalar(.001),a.visible=!1;const o=new Xt;o.colorSpace=si,o.generateMipmaps=!0,o.minFilter=Tr,o.magFilter=ui,o.anisotropy=Math.min(8,((s=(n=(r=this.renderer)==null?void 0:r.capabilities)==null?void 0:n.getMaxAnisotropy)==null?void 0:s.call(n))||4);const l=new Image;/^https?:\/\//i.test(i)&&(l.crossOrigin="anonymous"),l.onload=()=>{const x=Math.min(l.width,l.height),_=(l.width-x)*.5,C=(l.height-x)*.5,M=Math.min(768,Math.max(256,x)),w=document.createElement("canvas");w.width=M,w.height=M;const A=w.getContext("2d",{colorSpace:"srgb"})||w.getContext("2d");A?(A.drawImage(l,_,C,x,x,0,0,M,M),o.image=w):o.image=l,o.needsUpdate=!0},l.src=i;const c=new wa({map:o,transparent:!0,opacity:1,toneMapped:!1,depthWrite:!1,depthTest:!0}),h=new Wt(this.sharedPhotoGeom,c);h.position.z=.02;const u=new Rr,d=new wa({color:"#a47944",transparent:!0,toneMapped:!1,depthWrite:!1,depthTest:!0}),f=new Wt(this.sharedRimGeom,d),g=new Wt(this.sharedBackGeom,c);g.rotation.y=Math.PI,g.position.z=-h.position.z;const v=new Ke("#ffffff").lerp(this.themeAccent,.15),m=new wa({map:this.sharedFrameTex,color:v,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1,depthTest:!0,side:Ni}),p=new Wt(this.sharedFrameGeom,m);u.add(f,p,g,h),a.add(u),this.group.add(a);const b=(this.items.length*1.618+.37)%1;this.items.push({id:e,dataUrl:i,cardW:1.1,cardH:1.1,cardGroup:a,coin:u,rim:f,back:g,metal:d,frameMesh:p,photoMesh:h,photoMat:c,frameMat:m,tex:o,treeBase:new U,scatterBase:new U,targetPos:new U,screenPos:new ze,baseScreenPos:new ze,screenRadius:0,depth:0,phase:b*Math.PI*2,isFocused:!1,flipTime:ss,flipStart:0,currentOpacity:0,sortDepth:0}),this._relayout()}removePhoto(e){const i=this.items.findIndex(n=>n.id===e);if(i===-1)return;const[r]=this.items.splice(i,1);this._disposeItem(r),this._relayout()}clear(){for(const e of this.items)this._disposeItem(e);this.items=[]}_disposeItem(e){this.group.remove(e.cardGroup),e.tex.dispose(),e.photoMat.dispose(),e.frameMat.dispose(),e.metal.dispose()}_relayout(){const e=this.items.length;if(e)for(let i=0;i<e;i++){const r=this.items[i],n=e===1?.44:.16+i/(e-1)*.62,[s,,a]=Xi(n),o=s*1.15+.18,l=i*TM+.5;r.treeBase.set(o*Math.cos(l),a,o*Math.sin(l));const c=i/e*Math.PI*2+.4,h=6.8+i%3*1.5,u=2.2+i*.618%1*5;r.scatterBase.set(h*Math.cos(c),u,h*Math.sin(c))}}pickNearestToScreenPoint(e,i=0,r=0,n=null,s=1/0){if(!this.items.length)return null;let a=null,o=1/0;for(const l of this.items){if(this.items.length>1&&l.id===n||Number.isFinite(s)&&!l.cardGroup.visible||(l.cardGroup.getWorldPosition(this._worldPos),this._projVec.copy(this._worldPos).project(e),this._projVec.z<-1||this._projVec.z>1))continue;const c=Math.hypot(this._projVec.x-i,this._projVec.y-r);c<=s&&c<o&&(o=c,a=l.id)}return a||(Number.isFinite(s)?null:this.items[0].id)}focusFlipRemaining(e){const i=this.items.find(r=>r.id===e);return i?i.isFocused?ss-i.flipTime:ss:0}pickAtScreenPoint(e,i,r,n,s=0,a=1/0){if(!this.shouldRender()||Math.abs(i)>1||Math.abs(r)>1)return null;e.updateMatrixWorld(),this._raycaster.setFromCamera(this._pointer.set(i,r),e);const o=e.projectionMatrix.elements[5]*n*.5;let l=null,c=1/0,h=null,u=!1;for(const d of this.items){if(!d.cardGroup.visible||d.currentOpacity<.55)continue;d.photoMesh.updateWorldMatrix(!0,!1);const f=d.photoMesh.matrixWorld,g=-this._worldPos.setFromMatrixPosition(f).applyMatrix4(e.matrixWorldInverse).z;if(g<=e.near||g>=e.far)continue;const v=this._localRay.copy(this._raycaster.ray).applyMatrix4(this._inverse.copy(f).invert());if(Math.abs(v.direction.z)<1e-5)continue;const m=-v.origin.z/v.direction.z;if(m<=0)continue;v.at(m,this._worldPos);const p=Math.hypot(this._worldPos.x,this._worldPos.y);if(Number.isFinite(a)&&-this._worldPos.applyMatrix4(f).applyMatrix4(e.matrixWorldInverse).z>a)continue;const b=d.cardGroup.scale.x,x=m*b;p<=this.photoRadius&&x<c?(l=d.id,c=x):s&&p>this.photoRadius&&p<=this.photoRadius+s*g/(o*b)&&(u||(u=h!==null),h=d.id)}return l||(u?null:h)}_spaceCards(e,i,r,n){const s=this._layoutList;s.length=0;const a=e.aspect,o=a<.9;let l=1,c=o?1.22:1;for(const h of this.items){if(h.depth=-this._projVec.copy(h.targetPos).applyMatrix4(e.matrixWorldInverse).z,h.depth<=e.near)continue;const u=h.depth*n;if(this._projVec.copy(h.targetPos).project(e),h.screenPos.set(this._projVec.x*a,this._projVec.y),h.screenRadius=Math.min(.24,this.frameSize*.44*r/u),o){const d=h.screenRadius+.025;l=Math.min(l,(a-d)/Math.max(.01,Math.abs(h.screenPos.x))),c=Math.min(c,(.84-d)/Math.max(.01,Math.abs(h.screenPos.y)))}else if(Math.abs(h.screenPos.x)>a||Math.abs(h.screenPos.y)>1)continue;h.baseScreenPos.copy(h.screenPos),s.push(h)}for(const h of s)h.screenPos.x*=Math.max(0,l),h.screenPos.y*=c;for(let h=0;h<4;h++)for(let u=0;u<s.length;u++){const d=s[u];for(let f=u+1;f<s.length;f++){const g=s[f],v=g.screenPos.x-d.screenPos.x,m=g.screenPos.y-d.screenPos.y,p=d.screenRadius+g.screenRadius+.026,b=Math.hypot(v,m);if(b>=p)continue;const x=(p-b)*.5,_=b>1e-6?v/b*x:x,C=b>1e-6?m/b*x:0;d.screenPos.x=vn(d.screenPos.x-_,-a+d.screenRadius,a-d.screenRadius),d.screenPos.y=vn(d.screenPos.y-C,-1+d.screenRadius,1-d.screenRadius),g.screenPos.x=vn(g.screenPos.x+_,-a+g.screenRadius,a-g.screenRadius),g.screenPos.y=vn(g.screenPos.y+C,-1+g.screenRadius,1-g.screenRadius)}}this._camRight.setFromMatrixColumn(e.matrixWorld,0),this._camUp.setFromMatrixColumn(e.matrixWorld,1);for(const h of s){const u=h.depth*n*i;h.targetPos.addScaledVector(this._camRight,(h.screenPos.x-h.baseScreenPos.x)*u),h.targetPos.addScaledVector(this._camUp,(h.screenPos.y-h.baseScreenPos.y)*u)}}update(e,i,r,n,s,a,o,l=null){if(!this.hasVisiblePhotos())return;const c=So(.68,.96,o);if(c<=.001){this.group.visible=!1;return}this.group.visible=!0;const h=So(0,1,a),u=So(.18,.72,a),d=i*.065,f=Math.cos(d),g=Math.sin(d),v=i*.025,m=Math.cos(v),p=Math.sin(v);r.updateMatrixWorld(),r.getWorldDirection(this._camDir);const b=r.fov*Math.PI/180,x=Math.tan(b*.5);let _=0;this._sortList.length=0;const C=(.05+1.15*u)*c*Math.min(1,.8+r.aspect*.2)*vn(Math.sqrt(14/this.items.length),.76,1);for(const M of this.items){const w=M.treeBase.x*f-M.treeBase.z*g,A=M.treeBase.x*g+M.treeBase.z*f,S=i*.65+M.phase,y=M.scatterBase.x*m-M.scatterBase.z*p+Math.cos(S*.73)*.18,R=M.scatterBase.x*p+M.scatterBase.z*m,L=M.scatterBase.y+Math.sin(S)*.2;M.targetPos.set(w+(y-w)*h,M.treeBase.y+(L-M.treeBase.y)*h,A+(R-A)*h)}u>.01&&this._spaceCards(r,h,C,x);for(const M of this.items){const w=n==="FOCUS"&&M.id===s,A=n==="SCATTER"&&M.id===l,S=w?1:C,y=w?1:(n==="FOCUS"?.16:1)*u*c,R=this._targetPos.copy(M.targetPos);if(w){const W=M.cardW*.5/(.59*x*Math.max(.55,r.aspect)),Z=M.cardH*.5/(.51*x),G=vn(Math.max(W,Z),1.65,5.8);R.copy(r.position).addScaledVector(this._camDir,G),M.isFocused||(M.flipTime=0,M.flipStart=M.coin.rotation.y%ha)}if(M.isFocused=w,M.flipTime<ss){M.flipTime=Math.min(ss,M.flipTime+e);const W=M.flipTime/ss,Z=(2+Math.ceil(M.flipStart/ha))*ha;M.coin.rotation.y=En.lerp(M.flipStart,Z,So(0,1,W)),M.coin.rotation.z=.12*Math.sin(Math.PI*W)}this._lookDummy.position.copy(R),this._lookDummy.lookAt(r.position),w||this._lookDummy.rotateZ(.037*Math.sin(i*.65+M.phase));const L=1-Math.exp(-e*(w?6.2:5.5));M.cardGroup.position.lerp(R,L),M.cardGroup.quaternion.slerp(this._lookDummy.quaternion,L);const I=M.cardGroup.scale.x,k=I+(S-I)*L;M.cardGroup.scale.setScalar(k),M.currentOpacity+=(y-M.currentOpacity)*(1-Math.exp(-e*8)),y===0&&M.currentOpacity<.004&&(M.currentOpacity=0);const j=M.currentOpacity>.004;M.cardGroup.visible=j,j&&(M.photoMat.opacity=M.currentOpacity,M.metal.opacity=M.currentOpacity,M.frameMat.opacity+=(M.currentOpacity*(A?1:.88)-M.frameMat.opacity)*(1-Math.exp(-e*12)),M.sortDepth=w?-1:-this._projVec.copy(M.cardGroup.position).applyMatrix4(r.matrixWorldInverse).z,this._sortList.push(M),_=Math.max(_,M.currentOpacity))}if(this._sortList.length>0){this._sortList.sort((M,w)=>w.sortDepth-M.sortDepth);for(let M=0;M<this._sortList.length;M++){const w=this._sortList[M],A=M*4;w.rim.renderOrder=A,w.frameMesh.renderOrder=A+1,w.back.renderOrder=A+2,w.photoMesh.renderOrder=A+3}}this.anyOpacityVisible=_>.004,this.group.visible=this.anyOpacityVisible}dispose(){this.clear(),this.sharedPhotoGeom.dispose(),this.sharedBackGeom.dispose(),this.sharedFrameGeom.dispose(),this.sharedFrameTex.dispose(),this.sharedRimGeom.dispose()}}const ou=8,mg=36,CM=2*ou*Math.tan(En.degToRad(mg/2)),bh=4.55,vs=.64,RM=1,gg=1.2,wh=228,bo=6,PM=[.5,.5,.9,.82],LM={2:[[.46,.285,.84,.39],[.54,.715,.84,.39]],3:[[.49,.5,.84,.265],[.46,.2,.84,.265],[.54,.79,.84,.265]]},IM={2:[[.25,.5,.44,.8],[.75,.5,.44,.8]],3:[[.5,.5,.32,.78],[.165,.47,.3,.78],[.835,.53,.3,.78]]},UM=[.5,.5,.92,.9],DM={2:[[.49,.265,.9,.43],[.51,.735,.9,.43]],3:[[.5,.5,.9,.288],[.49,.182,.9,.288],[.51,.818,.9,.288]]},NM={2:[[.25,.5,.453,.89],[.75,.5,.453,.89]],3:[[.5,.5,.32,.89],[.164,.5,.302,.89],[.836,.5,.302,.89]]},kM=[[],[1],[2],[1,2],[1,2,1],[2,1,2]];function FM(t,e,i,r,n=1,s=!1){const a=t/e<gg?s?DM:LM:s?NM:IM,o=s?UM:PM,[l,c,h,u]=n===1?o:a[n][r],d=Math.min(t*h,e*u*i);return{x:t*l,y:e*c,width:d,height:d/i}}function OM(t,e,i){const r=[],n=[],s=[];for(let a=0;a<i;a++)for(let o=0;o<e;o++){const l=(a*e+o)*4,c=t[l+3]/255;if(c<.08)continue;const h=(o+.5)/e-.5,u=.5-(a+.5)/i,d=Math.sin((l+1)*12.9898)*43758.5453;r.push(h,u,d-Math.floor(d)),n.push(t[l]/255,t[l+1]/255,t[l+2]/255),s.push(c)}return{positions:new Float32Array(r),colors:new Float32Array(n),opacity:new Float32Array(s),aspect:e/i,width:e,height:i}}async function BM(t){const e=new Image;/^https?:\/\//i.test(t)&&(e.crossOrigin="anonymous"),e.src=t,await e.decode();const i=e.naturalWidth,r=e.naturalHeight,n=Math.min(310/Math.max(i,r),Math.sqrt(38e3/(i*r))),s=document.createElement("canvas");s.width=Math.max(1,Math.round(i*n)),s.height=Math.max(1,Math.round(r*n));const a=s.getContext("2d",{willReadFrequently:!0});a.drawImage(e,0,0,s.width,s.height);const{data:o}=a.getImageData(0,0,s.width,s.height),l=OM(o,s.width,s.height);return l.aspect=i/r,l.source=e,l}const zM=`
uniform float u_age;
uniform float u_size;
uniform float u_motion;
uniform float u_detail;
uniform vec2 u_extent;
attribute vec3 aColor;
attribute float aOpacity;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float seed = position.z;
  float form = smoothstep(${vs}, 1.72, u_age);
  float release = smoothstep(3.20 + seed * 0.22, ${bh}, u_age);
  float burst = sin(form * 3.14159265);
  vec2 uv = position.xy;
  vec2 direction = normalize(uv + vec2(0.001));
  vec2 tremble = vec2(sin(seed * 73.0 + u_age * 3.0), cos(seed * 47.0 + u_age * 2.4));
  vec2 spread = uv * (mix(0.14, 1.0, form) + (0.28 * burst + 0.11 * release) * u_motion);
  spread += (direction * (seed - 0.35) * 0.12 * burst
    + tremble * (mix(0.003, 0.00045, u_detail) + 0.014 * release)) * u_motion;
  spread.y -= 0.06 * release * u_motion;
  float luma = dot(aColor, vec3(0.2126, 0.7152, 0.0722));
  float relief = (0.17 * luma + 0.045 * (seed - 0.5)) * mix(1.0, 0.10, u_detail)
    + 0.16 * burst * (seed - 0.5);
  vec3 p = vec3(spread * u_extent, relief * min(u_extent.x, u_extent.y));
  float turn = 0.15 * sin(u_age * 1.2) * u_motion * (1.0 - u_detail);
  p.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p.xz;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * view;
  gl_PointSize = clamp(u_size * (${ou}.0 / -view.z) * (0.81 + 0.33 * seed), 1.0, 5.0);
  vec2 edgeUv = abs(uv);
  float edge = max(edgeUv.x, edgeUv.y) + 0.10 * min(edgeUv.x, edgeUv.y);
  v_alpha = aOpacity * smoothstep(${vs}, 1.24, u_age) * (1.0 - release) * mix(1.0, 0.52, u_detail);
  v_alpha *= 1.0 - smoothstep(0.37, 0.51, edge + 0.045 * (seed - 0.5));
  vec3 litColor = clamp(aColor * (1.08 + 0.12 * seed) + vec3(0.035), 0.0, 1.0);
  v_color = mix(litColor, aColor, u_detail);
}
`,HM=`
uniform float u_age;
uniform float u_sparkSize;
uniform float u_motion;
uniform vec2 u_extent;
uniform vec2 u_sparkExtent;
uniform vec3 u_accent;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float i = position.x;
  float tail = position.y;
  float seed = fract(sin(i * 17.483 + 0.5) * 47531.33);
  float cooling = fract(sin(i * 41.231 + 2.17) * 46271.71);
  float angle = i * 2.399963;
  float size = 1.0;
  vec3 p;
  if (u_age < ${vs}) {
    float trail = max(0.0, u_age - i * 0.013);
    float t = clamp(trail / ${vs}, 0.0, 1.0);
    p = vec3((1.0 - t) * 0.11 + sin(t * 5.0) * 0.024 * (1.0 - t),
      mix(-0.57, 0.0, 1.0 - pow(1.0 - t, 1.45)), (seed - 0.5) * 0.1);
    p.xy *= u_extent;
    v_alpha = (1.0 - i / 25.0) * step(i, 24.0) * step(tail, 0.0) * smoothstep(0.0, 0.08, trail);
    size = 2.0 - min(i, 25.0) * 0.032;
  } else {
    // 尾迹沿同一条飞行轨迹错时采样。火星受阻减速，随后略向下坠。
    float t = u_age - ${vs} - seed * 0.075 - tail * (0.22 + 0.15 * cooling);
    float flight = max(0.0, t);
    float radius = (1.0 - exp(-2.9 * flight)) * (0.57 + 0.39 * seed) * mix(0.70, 1.0, u_motion);
    float z = 1.0 - 2.0 * (i + 0.5) / ${wh}.0;
    float planar = sqrt(max(0.0, 1.0 - z * z));
    p = vec3(vec2(cos(angle), sin(angle)) * planar, z * 0.26) * radius;
    p.y -= min(0.13, 0.026 * flight * flight) * u_motion;
    p.xy *= u_sparkExtent;

    float lifetime = 1.60 + 1.80 * cooling;
    float heat = 1.0 - smoothstep(0.23, lifetime, flight);
    vec2 photoDistance = abs(2.0 * p.xy / max(u_extent, vec2(0.001)));
    float outside = smoothstep(0.66, 1.02, max(photoDistance.x, photoDistance.y));
    float clearCenter = mix(1.0, mix(0.025, 1.0, outside), smoothstep(0.92, 1.84, u_age));
    v_alpha = smoothstep(0.0, 0.085, t) * heat * pow(1.0 - tail, 1.65) * clearCenter;
    v_alpha *= 0.86 + 0.14 * sin(i + u_age * 11.0);
    size = (0.65 + 0.74 * seed) * mix(1.0, 0.52, tail) * (0.53 + 0.47 * heat);
  }
  p.z *= min(u_sparkExtent.x, u_sparkExtent.y) * u_motion;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = clamp(size * u_sparkSize, 1.0, 6.0);
  float heatTint = 1.0 - smoothstep(0.85, 2.8, u_age);
  vec3 ember = mix(u_accent, vec3(1.0, 0.52, 0.23), 0.46);
  v_color = mix(ember, vec3(1.0, 0.94, 0.78), heatTint * (0.55 + seed * 0.45));
  v_alpha *= mix(0.4, 1.0, u_motion);
}
`,VM=`
varying vec3 v_color;
varying float v_alpha;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float alpha = v_alpha * (1.0 - smoothstep(0.25, 1.0, dot(p, p)));
  if (alpha < 0.008) discard;
  gl_FragColor = vec4(v_color, alpha);
}
`,yf=`
varying vec2 v_uv;
void main() { v_uv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,GM=`
uniform sampler2D u_image;
uniform float u_detail;
varying vec2 v_uv;

void main() {
  vec4 photo = texture2D(u_image, v_uv);
  vec2 p = abs(v_uv * 2.0 - 1.0);
  float edge = 1.0 - smoothstep(0.68, 0.995, max(p.x, p.y) + 0.08 * min(p.x, p.y));
  float grain = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
  gl_FragColor = vec4(photo.rgb, photo.a * u_detail * edge * (0.90 + 0.08 * grain));
}
`;class WM{constructor(){this.shot=null,this.stage=new Rr,this.stage.visible=!1,this.uniforms={u_age:{value:0},u_extent:{value:new ze},u_size:{value:2},u_sparkSize:{value:3},u_sparkExtent:{value:new ze},u_motion:{value:1},u_detail:{value:0},u_accent:{value:new Ke}};const e=r=>new Ct({uniforms:this.uniforms,vertexShader:r,fragmentShader:VM,transparent:!0,depthTest:!1,depthWrite:!1});this.photo=new Mn(new Nt,e(zM)),this.sparks=new Mn(new Nt,e(HM)),this.sparks.material.blending=Pr;const i=new Float32Array(wh*bo*3);for(let r=0;r<wh;r++)for(let n=0;n<bo;n++){const s=(r*bo+n)*3;i[s]=r,i[s+1]=n/bo}this.sparks.geometry.setAttribute("position",new lt(i,3)),this.backdrop=new Wt(new Dn(1,1),new Ct({uniforms:{u_age:this.uniforms.u_age},vertexShader:yf,fragmentShader:`
        uniform float u_age;
        varying vec2 v_uv;
        void main() {
          vec2 p = abs(v_uv * 2.0 - 1.0);
          float edge = 1.0 - smoothstep(0.56, 1.0, max(p.x, p.y) + 0.16 * min(p.x, p.y));
          float reveal = smoothstep(0.75, 1.5, u_age) * (1.0 - smoothstep(3.24, ${bh}, u_age));
          gl_FragColor = vec4(0.009, 0.013, 0.023, edge * reveal * 0.78);
        }
      `,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail=new Wt(new Dn(1,1),new Ct({uniforms:{u_detail:this.uniforms.u_detail,u_image:{value:null}},vertexShader:yf,fragmentShader:GM,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail.visible=!1,this.photo.frustumCulled=!1,this.sparks.frustumCulled=!1,this.detail.renderOrder=1,this.photo.renderOrder=2,this.sparks.renderOrder=3,this.stage.add(this.backdrop,this.detail,this.photo,this.sparks)}clear(){var e;if(!this.shot)return;this.shot=null,this.stage.visible=!1,this.photo.geometry.dispose(),this.photo.geometry=new Nt;const i=this.detail.material.uniforms.u_image;(e=i.value)==null||e.dispose(),i.value=null,this.detail.visible=!1}start(e,i){if(this.uniforms.u_motion.value=i?0:1,this.photo.geometry.setAttribute("position",new lt(e.positions,3)),this.photo.geometry.setAttribute("aColor",new lt(e.colors,3)),this.photo.geometry.setAttribute("aOpacity",new lt(e.opacity,1)),e.source){const r=new Xt(e.source);r.needsUpdate=!0,this.detail.material.uniforms.u_image.value=r}this.shot={age:0,aspect:e.aspect,cols:e.width,rows:e.height,launched:!1,bursted:!1}}update(e,i,r,n,s,a,o,l){const c=this.shot;if(!c)return!1;if(c.age+=e,c.age>=bh)return this.clear(),!1;const h=FM(i,r,c.aspect,s,a,o),u=i>0?Math.max(-.75,Math.min(.75,(h.x/i-.5)*1.5)):0;c.launched||(c.launched=!0,l==null||l("launch",{pan:u,big:a===1})),c.age>=vs&&!c.bursted&&(c.bursted=!0,l==null||l("burst",{pan:u,big:a===1}));const d=CM/r,f=i/r<gg,g=f?i/2:i/(2*a),v=f&&a>1?r/(2*a):r*.43;return this.stage.position.set((h.x-i*.5)*d,(r*.5-h.y)*d,0),this.uniforms.u_extent.value.set(h.width*d,h.height*d),this.uniforms.u_sparkExtent.value.set(Math.min(h.x,i-h.x,g)*.94*d,Math.min(Math.min(h.y,r-h.y)*.94,v)*d),this.uniforms.u_sparkSize.value=En.clamp(r/240,2.3,4.6),this.uniforms.u_age.value=c.age,this.uniforms.u_size.value=Math.max(1.15,Math.min(h.width/c.cols,h.height/c.rows)*1.58),this.uniforms.u_accent.value.set(n).convertLinearToSRGB(),this.backdrop.scale.set(1.08*h.width*d,1.08*h.height*d,1),this.uniforms.u_detail.value=En.smoothstep(c.age,1.52,2.02)*(1-En.smoothstep(c.age,3.1,3.62)),this.detail.scale.set(h.width*d,h.height*d,1),this.detail.visible=this.uniforms.u_detail.value>.001&&this.detail.material.uniforms.u_image.value!==null,this.stage.visible=!0,!0}dispose(){for(const e of[this.backdrop,this.detail,this.photo,this.sparks])e.geometry.dispose(),e.material.dispose()}}class XM{constructor(e=()=>{},i=BM,r=s=>s(),n=()=>{}){this.onChange=e,this.decode=i,this.playWithoutPhotos=r,this.onSound=n,this.run=null,this.slots=[],this.scene=new Ho,this.scene.visible=!1,this.camera=new Mi(mg,1,.1,30),this.camera.position.z=ou}get playing(){return this.run!==null}get hasPhotos(){var e;return!!((e=this.run)!=null&&e.photos.length)}start(e,i=!1,r=!1){if(this.playing)return!1;const n=r?[]:null;if(n){for(let o=e.length;o>=6;o-=6)n.push(1,2,3);n.push(...kM[e.length%6])}const s=n?Math.max(0,...n):Math.min(3,Math.ceil(e.length/6));for(;this.slots.length<s;){const o=new WM;this.slots.push(o),this.scene.add(o.stage)}const a={photos:[...e],slots:this.slots.slice(0,s),reducedMotion:i,index:0,shown:0,pending:[],groupSizes:n,group:null,loading:!1,launchDelay:0,plainStarted:!1};return this.run=a,this.onChange(!0),s&&this._loadNext(a),!0}stop(e="stopped"){if(!this.run)return;const{slots:i}=this.run,r=e==="completed"?{hadPhotos:this.hasPhotos}:void 0;this.run=null,this.scene.visible=!1;for(const n of i)n.clear();this.onChange(!1,e==="failed",r)}async _loadNext(e){e.loading=!0;const i=e.groupSizes?e.groupSizes.shift():1;for(;this.run===e&&e.pending.length<i&&e.index<e.photos.length;){let r;try{r=await this.decode(e.photos[e.index++])}catch{continue}this.run!==e||!r.positions.length||e.pending.push(r)}e.loading=!1,this.run===e&&!e.pending.length&&!e.group&&!this.scene.visible&&this.stop(e.shown>0?"completed":"failed")}update(e,i,r,n,s="#ffcf87"){var f;var a,o;const l=this.run;if(!l||!i)return;if(!this.hasPhotos){l.plainStarted||(l.plainStarted=!0,this.playWithoutPhotos(()=>{this.run===l&&this.stop("completed")}));return}const c=!!l.groupSizes;c&&!l.group&&!l.loading&&l.pending.length&&(l.group={photos:l.pending,size:l.pending.length},l.pending=[]);const h=(f=(a=l.group)==null?void 0:a.size)!=null?f:l.slots.length,u=c?(o=l.group)==null?void 0:o.photos:l.pending;if(l.launchDelay=Math.max(0,l.launchDelay-e),u!=null&&u.length&&l.launchDelay===0){const g=l.slots.find(v=>!v.shot);g&&(g.start(u.shift(),l.reducedMotion),l.launchDelay=h>1?RM:0,l.shown++)}let d=!1;for(const[g,v]of l.slots.entries())v.update(e,r,n,s,g,h,c,this.onSound)&&(d=!0);!d&&l.group&&!l.group.photos.length&&(l.group=null),this.scene.visible=d,d&&this.camera.aspect!==r/n&&(this.camera.aspect=r/n,this.camera.updateProjectionMatrix()),!l.loading&&!l.pending.length&&(c||h>1||!d)&&(l.index<l.photos.length?this._loadNext(l):!d&&!l.group&&this.stop(l.shown>0?"completed":"failed"))}dispose(){this.stop();for(const e of this.slots)e.dispose()}}const Eh="landscape-rotated";function As(){const t=globalThis.document;return(t==null?void 0:t.fullscreenElement)||(t==null?void 0:t.webkitFullscreenElement)||null}function _g(){const t=globalThis.document,e=t==null?void 0:t.documentElement;return!e||t.fullscreenEnabled===!1&&t.webkitFullscreenEnabled!==!0?!1:typeof e.requestFullscreen=="function"||typeof e.webkitRequestFullscreen=="function"}async function vg(){if(As())return!0;if(!_g())return!1;const t=globalThis.document.documentElement;try{return await(typeof t.requestFullscreen=="function"?t.requestFullscreen():t.webkitRequestFullscreen()),!0}catch{return!1}}async function xg(){if(!As())return!0;const t=globalThis.document;try{const e=t.exitFullscreen||t.webkitExitFullscreen;return typeof e!="function"?!1:(await e.call(t),!0)}catch{return!1}}function jM(t,e,i,r=()=>{}){if(!i)return;const n=window.matchMedia("(orientation: portrait)");let s=!1,a=n.matches?"intro":null,o=!1,l=!1,c=!1,h;const u=document.body.classList,d=()=>{const p=s&&n.matches,b=a==="intro",x=u.contains(Eh)!==p;u.toggle(Eh,p),u.toggle("mobile-playback",o),u.toggle("playback-controls-hidden",l),t.hidden=!o||l&&!b||!s&&(!a||!n.matches),t.classList.toggle("landscape-toggle-intro",b),e.hidden=!s&&!n.matches,t.textContent=e.textContent=s?"退出横屏":"横屏",x&&window.dispatchEvent(new Event("resize"))},f=p=>{o!==p&&(o=p,l=o,o||(window.clearTimeout(h),a=null),d(),r())},g=()=>{o&&(l=!l,d(),l&&r())},v=()=>{var p,b,x;if(window.clearTimeout(h),a=null,s=!s,d(),r(),s)vg().then(_=>{var C,M,w,A,S;if(!(!_||!s)){c=!0;try{(S=(A=(w=(M=(C=globalThis.screen)==null?void 0:C.orientation)==null?void 0:M.lock)==null?void 0:w.call(M,"landscape"))==null?void 0:A.catch)==null||S.call(A,()=>{})}catch{}}});else{try{(x=(b=(p=globalThis.screen)==null?void 0:p.orientation)==null?void 0:b.unlock)==null||x.call(b)}catch{}(c||As())&&(c=!1,xg())}},m=()=>{As()||(c=!1)};return typeof document.addEventListener=="function"&&(document.addEventListener("fullscreenchange",m),document.addEventListener("webkitfullscreenchange",m)),t.addEventListener("click",v),e.addEventListener("click",v),n.addEventListener("change",d),d(),n.matches&&(h=window.setTimeout(()=>{a="corner",d()},4e3)),{setPlaying:f,toggleControls:g}}function Th(){return document.body.classList.contains(Eh)}function Mf(t,e,i){const r=t.getBoundingClientRect();return Th()?[i-r.top,r.right-e]:[e-r.left,i-r.top]}const ei=(t,e,i)=>Math.max(e,Math.min(i,t)),Sf=3.46,cc=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,YM=`
uniform sampler2D u_scene;
uniform float u_threshold;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_scene, vUv).rgb;
  gl_FragColor = vec4(max(c - vec3(u_threshold), vec3(0.0)), 1.0);
}
`,qM=`
uniform sampler2D u_tex;
uniform vec2 u_step;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_tex, vUv).rgb * 0.2270270;
  c += texture2D(u_tex, vUv + u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv - u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv + u_step * 3.2307692).rgb * 0.0702703;
  c += texture2D(u_tex, vUv - u_step * 3.2307692).rgb * 0.0702703;
  gl_FragColor = vec4(c, 1.0);
}
`,KM=`
uniform sampler2D u_scene;
uniform sampler2D u_bloom;
uniform float u_bloomStrength;
uniform float u_exposure;
uniform float u_aspect;
uniform vec3 u_skyBase;
uniform vec3 u_skyGlow;
uniform vec3 u_floorHaze;
uniform float u_time;
varying vec2 vUv;

void main() {
  vec3 hdr = texture2D(u_scene, vUv).rgb
           + texture2D(u_bloom, vUv).rgb * u_bloomStrength;
  vec3 color = vec3(1.0) - exp(-max(hdr, vec3(0.0)) * u_exposure);
  color = pow(color, vec3(1.04));

  vec2 uv = (vUv - 0.5) * vec2(u_aspect, 1.0);
  vec3 sky = u_skyBase + u_skyGlow * exp(-dot(uv, uv) * 1.3);
  vec2 floorCloud = uv - vec2(0.0, -0.34);
  float haze = exp(-((floorCloud.x * floorCloud.x) / 0.21 + (floorCloud.y * floorCloud.y) / 0.045));
  sky += u_floorHaze * haze;

  float vig = 1.0 - 0.24 * smoothstep(0.28, 1.32, length(uv));
  vec3 finalCol = (color + sky) * vig;
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy + fract(u_time * 13.7) * 64.0, vec2(0.06711056, 0.00583715))));
  finalCol += (ign - 0.5) * (1.35 / 255.0);
  gl_FragColor = vec4(max(finalCol, vec3(0.0)), 1.0);
}
`;class $M{constructor(e,i={}){this.canvas=e,this.onStatus=i.onStatus||(()=>{}),this.onError=i.onError||(()=>{}),this.onSpark=i.onSpark||(()=>{}),this.onCanvasTap=i.onCanvasTap||(()=>{}),this.onIntroStart=i.onIntroStart||(()=>{}),this.onFirstFrame=i.onFirstFrame||(()=>{}),this._firstFrameRendered=!1,this.onIntroReveal=i.onIntroReveal||(()=>{}),this.onIntroComplete=i.onIntroComplete||(()=>{}),this.onFocusChange=i.onFocusChange||(()=>{}),this.onReticleUpdate=i.onReticleUpdate||(()=>{}),this.onPhotoFireworksChange=i.onPhotoFireworksChange||(()=>{}),this.playFireworksWithoutPhotos=i.playFireworksWithoutPhotos||(n=>n()),this.onFireworkSound=i.onFireworkSound||(()=>{}),this.mobile=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.quality="medium",this.themeId="classicEmerald",this.targetTheme=Tn[this.themeId],this.lerpState={palette:this.targetTheme.palette.map(n=>new U(...n)),starBody:new U(...this.targetTheme.starBody),starCore:new U(...this.targetTheme.starCore),skyBase:new U(...this.targetTheme.skyBase),skyGlow:new U(...this.targetTheme.skyGlow),floorHaze:new U(...this.targetTheme.floorHaze),ribbonColor:new U(...this.targetTheme.ribbonColor)},this.mode="TREE",this.modeBeforeFocus="TREE",this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.gesturePerformanceMode=!1,this._handAim=new ze,this._reticleVisible=!1,this.scatterFactor=0,this.countdownElapsed=null,this.fireworkCountdown=!1,this.autoRotate=!0,this.introDuration=3.6,this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;const r=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=r*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=r,this.lastPortrait=this._isPortraitPhone(),this.elapsed=0,this.lastTs=0,this.active=!0,this.rafId=0,this.renderW=0,this.renderH=0,this.fpsFrames=0,this.fpsWindowStart=performance.now(),this.currentFps=0,this.dragging=new Map,this.lastPinchDist=0,this.pointerDownMeta=null,this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1,this._tmpVec=new U,this._crownVec=new U(0,9.93,0),this._raycaster=new dg,this._ndc=new ze,this._hitPlane=new Kr,this._hitPoint=new U,this._camDir=new U,this._initRenderer(),this._initScene(),this._initPostprocessing(),this._bindEvents(),this.setQuality(this.quality),this._resize(),this._startLoop()}_isPortraitPhone(){return this.mobile&&this.canvas.clientHeight>this.canvas.clientWidth*1.1}_defaultDistance(){return this._isPortraitPhone()?22:23}_initRenderer(){this.renderer=new sM({canvas:this.canvas,antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.toneMapping=Lr,this.renderer.outputColorSpace=si,this.renderer.autoClear=!1;const e=this.renderer.getContext();this.starPointLimit=e.getParameter(e.ALIASED_POINT_SIZE_RANGE)[1]}_initScene(){this.scene=new Ho,this.photoScene=new Ho,this.camera=new Mi(47,1,.1,180),this.treeParticles=new gM(this.targetTheme),this.ribbonMesh=new xM(this.targetTheme),this.sparkBurst=new SM,this.shootingStars=[1.5,4,6.5].map(e=>new EM(e)),this.photoWall=new AM(this.renderer),this.photoFireworks=new XM((e,i,r)=>{r?(r.hadPhotos&&(this.scatterFactor=1),this.setMode("SCATTER")):!e&&this.fireworkCountdown&&this.cancelCountdown(),this.onPhotoFireworksChange(e,i)},void 0,this.playFireworksWithoutPhotos,this.onFireworkSound),this.scene.add(this.treeParticles.group),this.scene.add(this.ribbonMesh.mesh),this.scene.add(this.sparkBurst.points),this.scene.add(...this.shootingStars.map(e=>e.mesh)),this.photoScene.add(this.treeParticles.starDepthPoints),this.photoScene.add(this.photoWall.group)}_initPostprocessing(){this.postScene=new Ho,this.postCamera=new ag(-1,1,1,-1,0,1),this.extractMat=new Ct({uniforms:{u_scene:{value:null},u_threshold:{value:.56}},vertexShader:cc,fragmentShader:YM,depthTest:!1,depthWrite:!1}),this.blurMat=new Ct({uniforms:{u_tex:{value:null},u_step:{value:new ze(.002,0)}},vertexShader:cc,fragmentShader:qM,depthTest:!1,depthWrite:!1}),this.compositeMat=new Ct({uniforms:{u_scene:{value:null},u_bloom:{value:null},u_bloomStrength:{value:.44},u_exposure:{value:.92},u_aspect:{value:1},u_skyBase:{value:new U(...this.targetTheme.skyBase)},u_skyGlow:{value:new U(...this.targetTheme.skyGlow)},u_floorHaze:{value:new U(...this.targetTheme.floorHaze)},u_time:{value:0}},vertexShader:cc,fragmentShader:KM,depthTest:!1,depthWrite:!1}),this.quadMesh=new Wt(new Dn(2,2),this.compositeMat),this.quadMesh.frustumCulled=!1,this.postScene.add(this.quadMesh),this.mainTarget=null,this.bloomA=null,this.bloomB=null,this.bloomReady=!1}_makeRenderTarget(e,i,r){return new rn(e,i,{type:r?zs:or,minFilter:ui,magFilter:ui,wrapS:Er,wrapT:Er,depthBuffer:!1,stencilBuffer:!1})}_rebuildTargets(e,i){var r,n,s;(r=this.mainTarget)==null||r.dispose(),(n=this.bloomA)==null||n.dispose(),(s=this.bloomB)==null||s.dispose();const a=this.renderer.getContext(),o=this.renderer.capabilities.isWebGL2&&!!(a.getExtension("EXT_color_buffer_float")||a.getExtension("EXT_color_buffer_half_float"));this.mainTarget=this._makeRenderTarget(e,i,o),this.bloomA=this._makeRenderTarget(Math.max(1,e>>2),Math.max(1,i>>2),o),this.bloomB=this._makeRenderTarget(Math.max(1,e>>2),Math.max(1,i>>2),o),this.bloomReady=!0}_emitStatus(e){this.onStatus({count:this.treeParticles.particleCount,ms:e,mode:this.mode,theme:this.targetTheme.name,fps:this.currentFps})}setQuality(e){const i=yo[e]||yo.medium;this.quality=i.id;const r=this.mobile?i.scaleMobile:i.scaleDesktop,n=performance.now(),s=this.treeParticles.rebuild(r,i.sizeBoost),a=Math.round(performance.now()-n);this._resize(),this.onStatus({count:s,ms:a,mode:this.mode,theme:this.targetTheme.name,fps:this.currentFps})}setTheme(e){Tn[e]&&(this.themeId=e,this.targetTheme=Tn[e],this.photoWall.setThemeAccent(this.targetTheme.accent),this._emitStatus())}setMode(e){this.photoFireworks.stop(),this.cancelCountdown(),e!=="FOCUS"?(this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=e==="SCATTER"?"SCATTER":"TREE",this.modeBeforeFocus=this.mode):this.mode="FOCUS",this.mode!=="SCATTER"&&(this._reticleVisible=!1,this.onReticleUpdate({visible:!1})),this.onFocusChange(this.focusedPhotoId),this._emitStatus()}startCountdown(){this.mode==="TREE"&&(this.treeParticles.prepareCountdown(),this.countdownElapsed=0,this.countdownReducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches)}startPhotoFireworks(){const e=this.photoWall.items.map(r=>r.dataUrl).filter(Boolean);this.setMode("TREE");const i=window.matchMedia("(prefers-reduced-motion: reduce)").matches;return this.fireworkCountdown=this.photoFireworks.start(e,i,this.mobile),this.fireworkCountdown}cancelCountdown(){this.countdownElapsed=null,this.fireworkCountdown=!1}_advanceCountdown(e,i){if(!this.fireworkCountdown)return;if(this.countdownElapsed===null){i&&this.startCountdown();return}this.countdownElapsed+=e;const r=this.photoFireworks.hasPhotos?3:Sf;this.countdownElapsed>=r&&this.cancelCountdown()}_updateTree(e,i){var o;const r=(o=this.countdownElapsed)!=null?o:-1,n=this.fireworkCountdown?En.smoothstep(r,3,Sf):0;let s=Math.min(3,r);s>=0&&this.countdownReducedMotion&&(s=Math.min(3,Math.floor(s)+.75));const a=Math.max(this.scatterFactor,ei(s/.65,0,1)*(1-n));this.treeParticles.update(e,this.elapsed,i,this.scatterFactor,this.introProgress,s,n),this.ribbonMesh.update(this.elapsed,a,this.lerpState.ribbonColor,this.introProgress)}resolvePhotoAtNDC(e,i,r=0){const n=this.treeParticles.starBodyDepthAtNDC(this.camera,e,i,this.renderW,this.renderH,this.starPointLimit);return this.photoWall.pickAtScreenPoint(this.camera,e,i,this.canvas.clientHeight,r,n)}resolveHandPhotoAtNDC(e,i){return this.resolvePhotoAtNDC(e,i,10)}focusPhoto(e,i=!1){return!e||!this.photoWall.hasVisiblePhotos()||!this.photoWall.items.some(r=>r.id===e)?!1:(this.photoFireworks.stop(),this.mode!=="FOCUS"&&(this.modeBeforeFocus=this.mode),this.focusedPhotoId=e,this.hoveredPhotoId=null,this._reticleVisible=!1,this.photoFocusFromPinch=i,this.photoReleaseAt=1/0,this.mode="FOCUS",this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance,this.onReticleUpdate({visible:!1}),this.onFocusChange(e),this._emitStatus(),!0)}grabNearestPhoto(e=0,i=0,r=!1){if(!this.photoWall.hasVisiblePhotos())return!1;let n=null;if(r){if(this.mode!=="SCATTER")return!1;const s=this._reticleVisible?this._handAim:null;if(n=s&&this.hoveredPhotoId,!n)return this.triggerSparkAtNDC(s?s.x*2-1:e,s?1-s.y*2:i),!1}else n=this.photoWall.pickNearestToScreenPoint(this.camera,e,i,this.focusedPhotoId);return n?this.focusPhoto(n,r):!1}releasePinchedPhoto(){if(this.mode!=="FOCUS"||!this.photoFocusFromPinch)return;this.photoFocusFromPinch=!1;const e=this.photoWall.focusFlipRemaining(this.focusedPhotoId);e>0?this.photoReleaseAt=this.elapsed+e+.55:this.exitFocus()}exitFocus(e){if(this.mode!=="FOCUS"&&!this.focusedPhotoId)return;const i=e||this.modeBeforeFocus||"TREE";this.focusedPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=i==="SCATTER"?"SCATTER":"TREE",this.onFocusChange(null),this._emitStatus()}setAutoRotate(e){this.autoRotate=!!e}resetView(){this.focusedPhotoId=null,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=this._defaultDistance(),this.setMode("TREE")}replayIntro(){this.focusedPhotoId=null,this.setMode("TREE"),this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;const e=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=e*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=e,this.onIntroStart()}triggerSparkAtClient(e,i){this._setPointerNDC(e,i),this.triggerSparkAtNDC(this._ndc.x,this._ndc.y)}_setPointerNDC(e,i){const[r,n]=Mf(this.canvas,e,i);this._ndc.x=r/Math.max(1,this.canvas.clientWidth)*2-1,this._ndc.y=1-n/Math.max(1,this.canvas.clientHeight)*2}triggerSparkAtNDC(e,i){this._ndc.set(ei(e,-.95,.95),ei(i,-.95,.95)),this._raycaster.setFromCamera(this._ndc,this.camera);const r=this._isPortraitPhone()?5.15:4.35;this._tmpVec.set(0,r,0),this.camera.getWorldDirection(this._camDir),this._hitPlane.setFromNormalAndCoplanarPoint(this._camDir.negate(),this._tmpVec),this._raycaster.ray.intersectPlane(this._hitPlane,this._hitPoint)?(this._hitPoint.x=ei(this._hitPoint.x,-8,8),this._hitPoint.y=ei(this._hitPoint.y,.3,10.6),this._hitPoint.z=ei(this._hitPoint.z,-8,8)):this._hitPoint.copy(this._tmpVec),this.sparkBurst.trigger(this._hitPoint,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._hitPoint),this.onSpark(this._hitPoint)}applyHandInput(e,i){const r=!!(e!=null&&e.detected&&this.mode==="SCATTER"&&this.photoWall.shouldRender());if(r){const n=this._handAim;if(!this._reticleVisible)n.set(e.pointerX,e.pointerY);else if(!e.aimFrozen){const a=e.pointerX-n.x,o=e.pointerY-n.y,l=Math.hypot(a*this.canvas.clientWidth,o*this.canvas.clientHeight);if(l>2.5){const c=14+8*ei((l-8)/48,0,1),h=(1-Math.exp(-i*c))*(1-2.5/l);n.x+=a*h,n.y+=o*h}}const s=this.hoveredPhotoId;this.hoveredPhotoId=this.resolveHandPhotoAtNDC(n.x*2-1,1-n.y*2),this.hoveredPhotoId&&!s&&(this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance),this._reticleVisible=!0,this.onReticleUpdate({visible:!0,x:n.x,y:n.y,locked:!!this.hoveredPhotoId,pinching:!!e.pinching})}else this.hoveredPhotoId=null,this._reticleVisible=!1,this.onReticleUpdate({visible:!1});if(!e||!e.detected){this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1;return}if(this._handDetected=!0,this.mode==="FOCUS"||e.pinching||r&&(e.aimFrozen||this.hoveredPhotoId)){this._handSmoothX=e.x,this._handSmoothY=e.y,this._handMovingX=!1,this._handMovingY=!1;return}if(this._handSmoothX==null||this._handSmoothY==null)this._handSmoothX=e.x,this._handSmoothY=e.y,this._handMovingX=!1,this._handMovingY=!1;else{const n=1-Math.exp(-i*18),s=e.x-this._handSmoothX;if(!this._handMovingX&&Math.abs(s)>.016&&(this._handMovingX=!0),this._handMovingX)if(Math.abs(s)<=.002)this._handSmoothX=e.x,this._handMovingX=!1;else{const o=ei(s*n,-.25,.25);this._handSmoothX+=o,this.targetYaw-=o*2.72}const a=e.y-this._handSmoothY;if(!this._handMovingY&&Math.abs(a)>.016&&(this._handMovingY=!0),this._handMovingY)if(Math.abs(a)<=.002)this._handSmoothY=e.y,this._handMovingY=!1;else{const o=ei(a*n,-.25,.25);this._handSmoothY+=o,this.targetPitch=ei(this.targetPitch+o*.98,-.08,1.12)}}if(e.zoomFactor!==null&&e.zoomFactor!==void 0&&this.mode!=="FOCUS"){const n=33.5-e.zoomFactor*17.5,s=1-Math.exp(-i*4.5);this.targetDistance=ei(this.targetDistance+(n-this.targetDistance)*s,12,36)}}captureTreePosterFrame(){const e=this.yaw,i=this.pitch,r=this.distance,n=this.scatterFactor,s=this.introProgress,a=this.photoWall.visible,o=this.photoWall.anyOpacityVisible,l=this.photoWall.group.visible,c=this.renderH*.5/Math.tan(47*Math.PI/360);try{this.yaw=-Math.PI/2,this.pitch=.22,this.distance=25.5,this.scatterFactor=0,this.introProgress=1,this.photoWall.setVisible(!1),this.treeParticles.update(0,this.elapsed,c,0,1),this.ribbonMesh.update(this.elapsed,0,this.lerpState.ribbonColor,1),this._updateCamera(!1),this._renderFrame(!1);const h=this.renderer.domElement,u=document.createElement("canvas");u.width=h.width,u.height=h.height;const d=u.getContext("2d");if(!d)throw new Error("无法创建海报画布");return d.drawImage(h,0,0),u}finally{this.yaw=e,this.pitch=i,this.distance=r,this.scatterFactor=n,this.introProgress=s,this.photoWall.visible=a,this.photoWall.anyOpacityVisible=o,this.photoWall.group.visible=l,this._updateTree(0,c),this._updateCamera(),this._renderFrame()}}captureScreenshot(e,i){this._updateCamera(),this._renderFrame();const r=this.renderer.domElement,n=document.createElement("canvas");n.width=r.width,n.height=r.height;const s=n.getContext("2d");if(!s)throw new Error("无法创建图片绘图环境");if(s.drawImage(r,0,0),e&&i){const a=n.width/Math.max(1,this.canvas.clientWidth),o=n.height/Math.max(1,this.canvas.clientHeight),l=i.rect,c=Th(),[h,u]=Mf(this.canvas,c?l.right:l.left,l.top),d=c?l.width:l.height,f=Math.max(16,parseFloat(i.fontSize)*a);s.save(),s.font=`italic ${f}px ${i.fontFamily}`,s.fillStyle=i.color,s.shadowColor=i.glowColor,s.shadowBlur=14*a,s.textBaseline="alphabetic";const g=i.centered?n.width/2:h*a;s.textAlign=i.centered?"center":"left",s.fillText(e,g,(u+d*.8)*o),s.restore()}n.toBlob(a=>{if(!a)return;const o=URL.createObjectURL(a),l=document.createElement("a");l.href=o,l.download=`Christmas-Tree-${this.themeId}.png`,document.body.appendChild(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(o),1500)},"image/png")}_lerpTheme(e){const i=1-Math.exp(-e*5.2),r=this.targetTheme,n=this._tmpVec;for(let a=0;a<5;a++)n.set(r.palette[a][0],r.palette[a][1],r.palette[a][2]),this.lerpState.palette[a].lerp(n,i);this.lerpState.starBody.lerp(n.set(...r.starBody),i),this.lerpState.starCore.lerp(n.set(...r.starCore),i),this.lerpState.skyBase.lerp(n.set(...r.skyBase),i),this.lerpState.skyGlow.lerp(n.set(...r.skyGlow),i),this.lerpState.floorHaze.lerp(n.set(...r.floorHaze),i),this.lerpState.ribbonColor.lerp(n.set(...r.ribbonColor),i),this.treeParticles.setLerpedTheme(this.lerpState.palette,this.lerpState.starBody,this.lerpState.starCore,this.lerpState.skyGlow);const s=this.compositeMat.uniforms;s.u_skyBase.value.copy(this.lerpState.skyBase),s.u_skyGlow.value.copy(this.lerpState.skyGlow),s.u_floorHaze.value.copy(this.lerpState.floorHaze)}_updateCamera(e=!0){const i=Math.cos(this.pitch),r=Math.sin(this.pitch),n=Math.cos(this.yaw),s=Math.sin(this.yaw),a=this._isPortraitPhone()?5.15:4.25,o=e&&!this.mobile&&window.innerWidth>820?ei((this.camera.aspect-1.1)/.45,0,1):0,l=this.distance/(1+.12*o*(1-this.scatterFactor));this.camera.position.set(l*i*n,a+l*r,l*i*s),this.camera.lookAt(0,a,0)}setGesturePerformanceMode(e){const i=!!e;this.gesturePerformanceMode!==i&&(this.gesturePerformanceMode=i,this._resize())}_resize(){const e=Math.max(1,this.canvas.clientWidth||window.innerWidth),i=Math.max(1,this.canvas.clientHeight||window.innerHeight),r=yo[this.quality]||yo.medium;let n=Math.min(window.devicePixelRatio||1,this.mobile?Math.min(1.2,r.maxDpr):r.maxDpr),s=this.mobile?960:r.maxDim;this.gesturePerformanceMode&&(n=Math.min(n,this.mobile?.95:1.15),s=Math.min(s,this.mobile?760:1280));let a=Math.max(1,Math.round(e*n)),o=Math.max(1,Math.round(i*n));const l=Math.min(1,s/Math.max(a,o));a=Math.max(1,Math.round(a*l)),o=Math.max(1,Math.round(o*l));const c=this._isPortraitPhone();c!==this.lastPortrait&&(this.lastPortrait=c,this.targetDistance=this._defaultDistance()),!(a===this.renderW&&o===this.renderH)&&(this.renderW=a,this.renderH=o,this.renderer.setPixelRatio(1),this.renderer.setSize(a,o,!1),this._rebuildTargets(a,o),this.camera.aspect=a/o,this.camera.updateProjectionMatrix(),this.compositeMat.uniforms.u_aspect.value=a/o)}_renderFrame(e=!0){const i=e&&this.photoFireworks.hasPhotos&&!this.fireworkCountdown;this.treeParticles.setTreeVisible(!i),this.ribbonMesh.mesh.visible=!i,this.renderer.setRenderTarget(this.mainTarget),this.renderer.setClearColor(0,1),this.renderer.clear(!0,!1,!1),this.renderer.render(this.scene,this.camera),this.bloomReady&&(this.extractMat.uniforms.u_scene.value=this.mainTarget.texture,this.quadMesh.material=this.extractMat,this.renderer.setRenderTarget(this.bloomA),this.renderer.clear(!0,!1,!1),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomA.texture,this.blurMat.uniforms.u_step.value.set(1/this.bloomA.width,0),this.quadMesh.material=this.blurMat,this.renderer.setRenderTarget(this.bloomB),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomB.texture,this.blurMat.uniforms.u_step.value.set(0,1/this.bloomB.height),this.renderer.setRenderTarget(this.bloomA),this.renderer.render(this.postScene,this.postCamera)),this.compositeMat.uniforms.u_scene.value=this.mainTarget.texture,this.compositeMat.uniforms.u_bloom.value=this.bloomReady?this.bloomA.texture:this.mainTarget.texture,this.quadMesh.material=this.compositeMat,this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCamera),!i&&this.photoWall.shouldRender()&&(this.renderer.clearDepth(),this.renderer.render(this.photoScene,this.camera)),e&&this.photoFireworks.scene.visible&&this.renderer.render(this.photoFireworks.scene,this.photoFireworks.camera)}_bindEvents(){this._onResize=()=>this._resize(),window.addEventListener("resize",this._onResize),this._onVisibility=()=>{this.lastTs=0},document.addEventListener("visibilitychange",this._onVisibility),this._onContextLost=e=>{e.preventDefault(),this.active=!1,this.onError("图形上下文丢失，请刷新页面重新加载星河。")},this.canvas.addEventListener("webglcontextlost",this._onContextLost),this._onPointerDown=e=>{try{this.canvas.setPointerCapture(e.pointerId)}catch{}if(this.dragging.set(e.pointerId,[e.clientX,e.clientY]),this.dragging.size===1?this.pointerDownMeta={x:e.clientX,y:e.clientY,t:performance.now(),moved:!1}:this.pointerDownMeta=null,this.dragging.size===2){const i=[...this.dragging.values()];this.lastPinchDist=Math.hypot(i[0][0]-i[1][0],i[0][1]-i[1][1])}},this._onPointerMove=e=>{if(!this.dragging.has(e.pointerId))return;const i=this.dragging.get(e.pointerId),r=e.clientX-i[0],n=e.clientY-i[1];if(this.dragging.set(e.pointerId,[e.clientX,e.clientY]),this.pointerDownMeta&&Math.hypot(e.clientX-this.pointerDownMeta.x,e.clientY-this.pointerDownMeta.y)>7&&(this.pointerDownMeta.moved=!0),this.dragging.size===1){const s=e.pointerType==="touch"||this.mobile?1:-1,a=Th();this.targetYaw+=(a?n:r)*.0065*s,this.targetPitch=ei(this.targetPitch+(a?-r:n)*.0048,-.08,1.12)}else if(this.dragging.size===2){const s=[...this.dragging.values()],a=Math.hypot(s[0][0]-s[1][0],s[0][1]-s[1][1]);this.lastPinchDist&&(this.targetDistance=ei(this.targetDistance+(this.lastPinchDist-a)*.045,12,36)),this.lastPinchDist=a}},this._onPointerUp=e=>{const i=this.pointerDownMeta;if(this.dragging.size===1&&i&&!i.moved&&performance.now()-i.t<320){e.type==="pointerup"&&this.onCanvasTap();let r=!1;if(this.photoWall.shouldRender()&&(this.mode==="SCATTER"||this.mode==="FOCUS")&&this.introProgress>=.72){this._setPointerNDC(e.clientX,e.clientY);const n=this.resolvePhotoAtNDC(this._ndc.x,this._ndc.y,4);this.mode==="FOCUS"?(this.exitFocus(),r=!0):n&&(r=this.focusPhoto(n))}r||this.triggerSparkAtClient(e.clientX,e.clientY)}this.dragging.delete(e.pointerId),this.dragging.size<2&&(this.lastPinchDist=0),this.dragging.size===0&&(this.pointerDownMeta=null)},this._onWheel=e=>{e.preventDefault(),this.targetDistance=ei(this.targetDistance+e.deltaY*.013,12,36)},this.canvas.addEventListener("pointerdown",this._onPointerDown),this.canvas.addEventListener("pointermove",this._onPointerMove),this.canvas.addEventListener("pointerup",this._onPointerUp),this.canvas.addEventListener("pointercancel",this._onPointerUp),this.canvas.addEventListener("lostpointercapture",this._onPointerUp),this.canvas.addEventListener("wheel",this._onWheel,{passive:!1})}_startLoop(){const e=i=>{if(!this.active)return;this.rafId=requestAnimationFrame(e);const r=this.lastTs?Math.min((i-this.lastTs)/1e3,.08):.016;if(this.lastTs=i,this.elapsed+=r,this.elapsed>=this.photoReleaseAt&&this.exitFocus(),this.introProgress<1&&(this.introElapsed+=r,this.introProgress=Math.min(1,this.introElapsed/this.introDuration),!this.introStarBurstDone&&this.introProgress>=.74&&(this.introStarBurstDone=!0,this.sparkBurst.trigger(this._crownVec,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._crownVec)),!this.introUiRevealed&&this.introProgress>=.72&&(this.introUiRevealed=!0,this.onIntroReveal()),this.introProgress>=1&&!this.introCompleted&&(this.introCompleted=!0,this.onIntroComplete())),!this.dragging.size&&!this._handDetected&&this.autoRotate&&this.mode!=="FOCUS"&&!this.hoveredPhotoId){const h=this.mode==="SCATTER"?.045:.08;this.targetYaw+=r*h}const n=1-Math.exp(-r*(this.introProgress<.9?3.2:11));this.yaw+=(this.targetYaw-this.yaw)*n,this.pitch+=(this.targetPitch-this.pitch)*n,this.distance+=(this.targetDistance-this.distance)*n;const s=this.mode==="SCATTER"||this.mode==="FOCUS"&&this.modeBeforeFocus==="SCATTER"?1:0;this.scatterFactor+=(s-this.scatterFactor)*(1-Math.exp(-r*3.4));const a=this.introCompleted&&this.scatterFactor<.03;this._advanceCountdown(r,a);const o=a&&!this.fireworkCountdown;this.photoFireworks.update(r,o,this.renderW,this.renderH,this.targetTheme.accent),this._lerpTheme(r),this._updateCamera();const l=this.renderH*.5/Math.tan(47*Math.PI/360);this.compositeMat.uniforms.u_time.value=this.elapsed,this._updateTree(r,l),this.sparkBurst.update(r,l);for(const h of this.shootingStars)h.update(r,this.camera,this.introProgress,this.lerpState.ribbonColor);this.photoWall.update(r,this.elapsed,this.camera,this.mode,this.focusedPhotoId,this.scatterFactor,this.introProgress,this.hoveredPhotoId),this._renderFrame(),this._firstFrameRendered||(this._firstFrameRendered=!0,this.onFirstFrame()),this.fpsFrames++;const c=i-this.fpsWindowStart;c>=500&&(this.currentFps=Math.round(this.fpsFrames*1e3/c),this.fpsFrames=0,this.fpsWindowStart=i,this._emitStatus())};this.rafId=requestAnimationFrame(e)}dispose(){var e,i,r;this.active=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this._onResize),document.removeEventListener("visibilitychange",this._onVisibility),this.canvas.removeEventListener("webglcontextlost",this._onContextLost),this.canvas.removeEventListener("pointerdown",this._onPointerDown),this.canvas.removeEventListener("pointermove",this._onPointerMove),this.canvas.removeEventListener("pointerup",this._onPointerUp),this.canvas.removeEventListener("pointercancel",this._onPointerUp),this.canvas.removeEventListener("lostpointercapture",this._onPointerUp),this.canvas.removeEventListener("wheel",this._onWheel),(e=this.mainTarget)==null||e.dispose(),(i=this.bloomA)==null||i.dispose(),(r=this.bloomB)==null||r.dispose(),this.extractMat.dispose(),this.blurMat.dispose(),this.compositeMat.dispose(),this.quadMesh.geometry.dispose(),this.treeParticles.dispose(),this.ribbonMesh.dispose(),this.sparkBurst.dispose();for(const n of this.shootingStars)n.dispose();this.photoWall.dispose(),this.photoFireworks.dispose(),this.renderer.dispose()}}var Cs=typeof self<"u"?self:{};function yg(t,e){e:{for(var i=["CLOSURE_FLAGS"],r=Cs,n=0;n<i.length;n++)if((r=r[i[n]])==null){i=null;break e}i=r}return(t=i&&i[t])!=null?t:e}function gn(){throw Error("Invalid UTF8")}function bf(t,e){return e=String.fromCharCode.apply(null,e),t==null?e:t+e}let wo,hc;const ZM=typeof TextDecoder<"u";let wf;const JM=typeof TextEncoder<"u";function Mg(t){if(JM)t=(wf||(wf=new TextEncoder)).encode(t);else{let i=0;const r=new Uint8Array(3*t.length);for(let n=0;n<t.length;n++){var e=t.charCodeAt(n);if(e<128)r[i++]=e;else{if(e<2048)r[i++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&n<t.length){const s=t.charCodeAt(++n);if(s>=56320&&s<=57343){e=1024*(e-55296)+s-56320+65536,r[i++]=e>>18|240,r[i++]=e>>12&63|128,r[i++]=e>>6&63|128,r[i++]=63&e|128;continue}n--}e=65533}r[i++]=e>>12|224,r[i++]=e>>6&63|128}r[i++]=63&e|128}}t=i===r.length?r:r.subarray(0,i)}return t}function Sg(t){Cs.setTimeout((()=>{throw t}),0)}var Ah,QM=yg(610401301,!1),Ef=yg(748402147,!0);function Tf(){var t=Cs.navigator;return t&&(t=t.userAgent)?t:""}const Af=Cs.navigator;function cl(t){return cl[" "](t),t}Ah=Af&&Af.userAgentData||null,cl[" "]=function(){};const bg={};let va=null;function eS(t){const e=t.length;let i=3*e/4;i%3?i=Math.floor(i):"=.".indexOf(t[e-1])!=-1&&(i="=.".indexOf(t[e-2])!=-1?i-2:i-1);const r=new Uint8Array(i);let n=0;return(function(s,a){function o(c){for(;l<s.length;){const h=s.charAt(l++),u=va[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}wg();let l=0;for(;;){const c=o(-1),h=o(0),u=o(64),d=o(64);if(d===64&&c===-1)break;a(c<<2|h>>4),u!=64&&(a(h<<4&240|u>>2),d!=64&&a(u<<6&192|d))}})(t,(function(s){r[n++]=s})),n!==i?r.subarray(0,n):r}function wg(){if(!va){va={};var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let i=0;i<5;i++){const r=t.concat(e[i].split(""));bg[i]=r;for(let n=0;n<r.length;n++){const s=r[n];va[s]===void 0&&(va[s]=n)}}}}var tS=typeof Uint8Array<"u",Eg=!(!(QM&&Ah&&Ah.brands.length>0)&&(Tf().indexOf("Trident")!=-1||Tf().indexOf("MSIE")!=-1))&&typeof btoa=="function";const Cf=/[-_.]/g,iS={"-":"+",_:"/",".":"="};function rS(t){return iS[t]||""}function Tg(t){if(!Eg)return eS(t);t=Cf.test(t)?t.replace(Cf,rS):t,t=atob(t);const e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e}function lu(t){return tS&&t!=null&&t instanceof Uint8Array}var Rs={};function Nn(){return Rf||(Rf=new ar(null,Rs))}function cu(t){Ag(Rs);var e=t.g;return(e=e==null||lu(e)?e:typeof e=="string"?Tg(e):null)==null?e:t.g=e}var ar=class{h(){return new Uint8Array(cu(this)||0)}constructor(t,e){if(Ag(e),this.g=t,t!=null&&t.length===0)throw Error("ByteString should be constructed with non-empty values")}};let Rf,Eo;function Ag(t){if(t!==Rs)throw Error("illegal external caller")}function Cg(t,e){t.__closure__error__context__984382||(t.__closure__error__context__984382={}),t.__closure__error__context__984382.severity=e}function Rg(t){return Cg(t=Error(t),"warning"),t}function Ps(t,e){if(t!=null){var i=Eo!=null?Eo:Eo={},r=i[t]||0;r>=e||(i[t]=r+1,Cg(t=Error(),"incident"),Sg(t))}}function Xs(){return typeof BigInt=="function"}var js=typeof Symbol=="function"&&typeof Symbol()=="symbol";function cr(t,e,i=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?i&&Symbol.for&&t?Symbol.for(t):t!=null?Symbol(t):Symbol():e}var nS=cr("jas",void 0,!0),Pf=cr(void 0,"0di"),ua=cr(void 0,"1oa"),bi=cr(void 0,Symbol()),sS=cr(void 0,"0ub"),aS=cr(void 0,"0ubs"),Ch=cr(void 0,"0ubsb"),oS=cr(void 0,"0actk"),Ls=cr("m_m","Pa",!0),Lf=cr();const Pg={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},Lg=Object.defineProperties,ge=js?nS:"Ga";var On;const If=[];function za(t,e){js||ge in t||Lg(t,Pg),t[ge]|=e}function zt(t,e){js||ge in t||Lg(t,Pg),t[ge]=e}function Ha(t){return za(t,34),t}function Ia(t){return za(t,8192),t}zt(If,7),On=Object.freeze(If);var Is={};function Ei(t,e){return e===void 0?t.h!==kn&&!!(2&(0|t.v[ge])):!!(2&e)&&t.h!==kn}const kn={};function hu(t,e){if(t!=null){if(typeof t=="string")t=t?new ar(t,Rs):Nn();else if(t.constructor!==ar)if(lu(t))t=t.length?new ar(new Uint8Array(t),Rs):Nn();else{if(!e)throw Error();t=void 0}}return t}class Uf{constructor(e,i,r){this.g=e,this.h=i,this.l=r}next(){const e=this.g.next();return e.done||(e.value=this.h.call(this.l,e.value)),e}[Symbol.iterator](){return this}}var lS=Object.freeze({});function Ig(t,e,i){const r=128&e?0:-1,n=t.length;var s;(s=!!n)&&(s=(s=t[n-1])!=null&&typeof s=="object"&&s.constructor===Object);const a=n+(s?-1:0);for(e=128&e?1:0;e<a;e++)i(e-r,t[e]);if(s){t=t[n-1];for(const o in t)!isNaN(o)&&i(+o,t[o])}}var Ug={};function Ys(t){return 128&t?Ug:void 0}function hl(t){return t.Na=!0,t}var cS=hl((t=>typeof t=="number")),Df=hl((t=>typeof t=="string")),hS=hl((t=>typeof t=="boolean")),ul=typeof Cs.BigInt=="function"&&typeof Cs.BigInt(0)=="bigint";function wi(t){var e=t;if(Df(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(cS(e)&&!Number.isSafeInteger(e))throw Error(String(e));return ul?BigInt(t):t=hS(t)?t?"1":"0":Df(t)?t.trim()||"0":String(t)}var Rh=hl((t=>ul?t>=dS&&t<=pS:t[0]==="-"?Nf(t,uS):Nf(t,fS)));const uS=Number.MIN_SAFE_INTEGER.toString(),dS=ul?BigInt(Number.MIN_SAFE_INTEGER):void 0,fS=Number.MAX_SAFE_INTEGER.toString(),pS=ul?BigInt(Number.MAX_SAFE_INTEGER):void 0;function Nf(t,e){if(t.length>e.length)return!1;if(t.length<e.length||t===e)return!0;for(let i=0;i<t.length;i++){const r=t[i],n=e[i];if(r>n)return!1;if(r<n)return!0}}const mS=typeof Uint8Array.prototype.slice=="function";let kf,_t=0,Lt=0;function Ff(t){const e=t>>>0;_t=e,Lt=(t-e)/4294967296>>>0}function Us(t){if(t<0){Ff(-t);const[e,i]=fu(_t,Lt);_t=e>>>0,Lt=i>>>0}else Ff(t)}function uu(t){const e=kf||(kf=new DataView(new ArrayBuffer(8)));e.setFloat32(0,+t,!0),Lt=0,_t=e.getUint32(0,!0)}function Dg(t,e){const i=4294967296*e+(t>>>0);return Number.isSafeInteger(i)?i:Ua(t,e)}function gS(t,e){return wi(Xs()?BigInt.asUintN(64,(BigInt(e>>>0)<<BigInt(32))+BigInt(t>>>0)):Ua(t,e))}function Ng(t,e){return Xs()?wi(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(e))<<BigInt(32))+BigInt.asUintN(32,BigInt(t)))):wi(du(t,e))}function Ua(t,e){if(t>>>=0,(e>>>=0)<=2097151)var i=""+(4294967296*e+t);else Xs()?i=""+(BigInt(e)<<BigInt(32)|BigInt(t)):(t=(16777215&t)+6777216*(i=16777215&(t>>>24|e<<8))+6710656*(e=e>>16&65535),i+=8147497*e,e*=2,t>=1e7&&(i+=t/1e7>>>0,t%=1e7),i>=1e7&&(e+=i/1e7>>>0,i%=1e7),i=e+Of(i)+Of(t));return i}function Of(t){return t=String(t),"0000000".slice(t.length)+t}function du(t,e){if(2147483648&e)if(Xs())t=""+(BigInt(0|e)<<BigInt(32)|BigInt(t>>>0));else{const[i,r]=fu(t,e);t="-"+Ua(i,r)}else t=Ua(t,e);return t}function dl(t){if(t.length<16)Us(Number(t));else if(Xs())t=BigInt(t),_t=Number(t&BigInt(4294967295))>>>0,Lt=Number(t>>BigInt(32)&BigInt(4294967295));else{const e=+(t[0]==="-");Lt=_t=0;const i=t.length;for(let r=e,n=(i-e)%6+e;n<=i;r=n,n+=6){const s=Number(t.slice(r,n));Lt*=1e6,_t=1e6*_t+s,_t>=4294967296&&(Lt+=Math.trunc(_t/4294967296),Lt>>>=0,_t>>>=0)}if(e){const[r,n]=fu(_t,Lt);_t=r,Lt=n}}}function fu(t,e){return e=~e,t?t=1+~t:e+=1,[t,e]}function Yi(t){return Array.prototype.slice.call(t)}const Va=typeof BigInt=="function"?BigInt.asIntN:void 0,_S=typeof BigInt=="function"?BigInt.asUintN:void 0,Fn=Number.isSafeInteger,fl=Number.isFinite,Ds=Math.trunc,vS=wi(0);function xa(t){if(t!=null&&typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);return t}function sr(t){return t==null||typeof t=="number"?t:t==="NaN"||t==="Infinity"||t==="-Infinity"?Number(t):void 0}function Da(t){if(t!=null&&typeof t!="boolean"){var e=typeof t;throw Error(`Expected boolean but got ${e!="object"?e:t?Array.isArray(t)?"array":e:"null"}: ${t}`)}return t}function kg(t){return t==null||typeof t=="boolean"?t:typeof t=="number"?!!t:void 0}const xS=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Ga(t){switch(typeof t){case"bigint":return!0;case"number":return fl(t);case"string":return xS.test(t);default:return!1}}function qs(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return fl(t)?0|t:void 0}function Fg(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return fl(t)?t>>>0:void 0}function Og(t){const e=t.length;return(t[0]==="-"?e<20||e===20&&t<="-9223372036854775808":e<19||e===19&&t<="9223372036854775807")?t:(dl(t),du(_t,Lt))}function pu(t){if(t=Ds(t),!Fn(t)){Us(t);var e=_t,i=Lt;(t=2147483648&i)&&(i=~i>>>0,(e=1+~e>>>0)==0&&(i=i+1>>>0)),t=typeof(e=Dg(e,i))=="number"?t?-e:e:t?"-"+e:e}return t}function Bg(t){var e=Ds(Number(t));return Fn(e)?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),Og(t))}function zg(t){var e=Ds(Number(t));return Fn(e)?wi(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),Xs()?wi(Va(64,BigInt(t))):wi(Og(t)))}function Hg(t){return Fn(t)?t=wi(pu(t)):(t=Ds(t),Fn(t)?t=String(t):(Us(t),t=du(_t,Lt)),t=wi(t)),t}function $o(t){const e=typeof t;return t==null?t:e==="bigint"?wi(Va(64,t)):Ga(t)?e==="string"?zg(t):Hg(t):void 0}function Vg(t){if(typeof t!="string")throw Error();return t}function Wa(t){if(t!=null&&typeof t!="string")throw Error();return t}function jt(t){return t==null||typeof t=="string"?t:void 0}function mu(t,e,i,r){return t!=null&&t[Ls]===Is?t:Array.isArray(t)?((r=(i=0|t[ge])|32&r|2&r)!==i&&zt(t,r),new e(t)):(i?2&r?((t=e[Pf])||(Ha((t=new e).v),t=e[Pf]=t),e=t):e=new e:e=void 0,e)}function yS(t,e,i){if(e)e:{if(!Ga(e=t))throw Rg("int64");switch(typeof e){case"string":e=zg(e);break e;case"bigint":e=wi(Va(64,e));break e;default:e=Hg(e)}}else e=$o(t);return(t=e)==null?i?vS:void 0:t}const MS={};let SS=(function(){try{return cl(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class uc{constructor(){this.g=new Map}get(e){return this.g.get(e)}set(e,i){return this.g.set(e,i),this.size=this.g.size,this}delete(e){return e=this.g.delete(e),this.size=this.g.size,e}clear(){this.g.clear(),this.size=this.g.size}has(e){return this.g.has(e)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(e,i){return this.g.forEach(e,i)}[Symbol.iterator](){return this.entries()}}const bS=SS?(Object.setPrototypeOf(uc.prototype,Map.prototype),Object.defineProperties(uc.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),uc):class extends Map{constructor(){super()}};function Bf(t){return t}function dc(t){if(2&t.J)throw Error("Cannot mutate an immutable Map")}var Dr=class extends bS{constructor(t,e,i=Bf,r=Bf){super(),this.J=0|t[ge],this.K=e,this.S=i,this.fa=this.K?wS:r;for(let n=0;n<t.length;n++){const s=t[n],a=i(s[0],!1,!0);let o=s[1];e?o===void 0&&(o=null):o=r(s[1],!1,!0,void 0,void 0,this.J),super.set(a,o)}}V(t){return Ia(Array.from(super.entries(),t))}clear(){dc(this),super.clear()}delete(t){return dc(this),super.delete(this.S(t,!0,!1))}entries(){if(this.K){var t=super.keys();t=new Uf(t,ES,this)}else t=super.entries();return t}values(){if(this.K){var t=super.keys();t=new Uf(t,Dr.prototype.get,this)}else t=super.values();return t}forEach(t,e){this.K?super.forEach(((i,r,n)=>{t.call(e,n.get(r),r,n)})):super.forEach(t,e)}set(t,e){return dc(this),(t=this.S(t,!0,!1))==null?this:e==null?(super.delete(t),this):super.set(t,this.fa(e,!0,!0,this.K,!1,this.J))}Ma(t){const e=this.S(t[0],!1,!0);t=t[1],t=this.K?t===void 0?null:t:this.fa(t,!1,!0,void 0,!1,this.J),super.set(e,t)}has(t){return super.has(this.S(t,!1,!1))}get(t){t=this.S(t,!1,!1);const e=super.get(t);if(e!==void 0){var i=this.K;return i?((i=this.fa(e,!1,!0,i,this.ra,this.J))!==e&&super.set(t,i),i):e}}[Symbol.iterator](){return this.entries()}};function wS(t,e,i,r,n,s){return t=mu(t,r,i,s),n&&(t=_u(t)),t}function ES(t){return[t,this.get(t)]}let zf;function Hf(){return zf||(zf=new Dr(Ha([]),void 0,void 0,void 0,MS))}function pl(t){return bi?t[bi]:void 0}function Zo(t,e){for(const i in t)!isNaN(i)&&e(t,+i,t[i])}Dr.prototype.toJSON=void 0;var Ph=class{};const TS={Ka:!0};function AS(t,e){e<100||Ps(aS,1)}function ml(t,e,i,r){const n=r!==void 0;r=!!r;var s,a=bi;!n&&js&&a&&(s=t[a])&&Zo(s,AS),a=[];var o=t.length;let l;s=4294967295;let c=!1;const h=!!(64&e),u=h?128&e?0:-1:void 0;1&e||(l=o&&t[o-1],l!=null&&typeof l=="object"&&l.constructor===Object?s=--o:l=void 0,!h||128&e||n||(c=!0,s=s-u+u)),e=void 0;for(var d=0;d<o;d++){let f=t[d];if(f!=null&&(f=i(f,r))!=null)if(h&&d>=s){const g=d-u;(e!=null?e:e={})[g]=f}else a[d]=f}if(l)for(let f in l){if((o=l[f])==null||(o=i(o,r))==null)continue;let g;d=+f,h&&!Number.isNaN(d)&&(g=d+u)<s?a[g]=o:(e!=null?e:e={})[f]=o}return e&&(c?a.push(e):a[s]=e),n&&bi&&(t=pl(t))&&t instanceof Ph&&(a[bi]=(function(f){const g=new Ph;return Zo(f,((v,m,p)=>{g[m]=Yi(p)})),g.da=f.da,g})(t)),a}function CS(t){return t[0]=Na(t[0]),t[1]=Na(t[1]),t}function Na(t){switch(typeof t){case"number":return Number.isFinite(t)?t:""+t;case"bigint":return Rh(t)?Number(t):""+t;case"boolean":return t?1:0;case"object":if(Array.isArray(t)){var e=0|t[ge];return t.length===0&&1&e?void 0:ml(t,e,Na)}if(t!=null&&t[Ls]===Is)return Gg(t);if(t instanceof ar){if((e=t.g)==null)t="";else if(typeof e=="string")t=e;else{if(Eg){for(var i="",r=0,n=e.length-10240;r<n;)i+=String.fromCharCode.apply(null,e.subarray(r,r+=10240));i+=String.fromCharCode.apply(null,r?e.subarray(r):e),e=btoa(i)}else{i===void 0&&(i=0),wg(),i=bg[i],r=Array(Math.floor(e.length/3)),n=i[64]||"";let c=0,h=0;for(;c<e.length-2;c+=3){var s=e[c],a=e[c+1],o=e[c+2],l=i[s>>2];s=i[(3&s)<<4|a>>4],a=i[(15&a)<<2|o>>6],o=i[63&o],r[h++]=l+s+a+o}switch(l=0,o=n,e.length-c){case 2:o=i[(15&(l=e[c+1]))<<2]||n;case 1:e=e[c],r[h]=i[e>>2]+i[(3&e)<<4|l>>4]+o+n}e=r.join("")}t=t.g=e}return t}return t instanceof Dr?t=t.size!==0?t.V(CS):void 0:void 0}return t}let Vf,Gf;function Gg(t){return ml(t=t.v,0|t[ge],Na)}function Cn(t,e){return Wg(t,e[0],e[1])}function Wg(t,e,i,r=0){if(t==null){var n=32;i?(t=[i],n|=128):t=[],e&&(n=-16760833&n|(1023&e)<<14)}else{if(!Array.isArray(t))throw Error("narr");if(n=0|t[ge],Ef&&1&n)throw Error("rfarr");if(2048&n&&!(2&n)&&(function(){if(Ef)throw Error("carr");Ps(oS,5)})(),256&n)throw Error("farr");if(64&n)return(n|r)!==n&&zt(t,n|r),t;if(i&&(n|=128,i!==t[0]))throw Error("mid");e:{n|=64;var s=(i=t).length;if(s){var a=s-1;const l=i[a];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((a-=e=128&n?0:-1)>=1024)throw Error("pvtlmt");for(var o in l)(s=+o)<a&&(i[s+e]=l[o],delete l[o]);n=-16760833&n|(1023&a)<<14;break e}}if(e){if((o=Math.max(e,s-(128&n?0:-1)))>1024)throw Error("spvt");n=-16760833&n|(1023&o)<<14}}}return zt(t,64|n|r),t}function RS(t,e){if(typeof t!="object")return t;if(Array.isArray(t)){var i=0|t[ge];return t.length===0&&1&i?void 0:Wf(t,i,e)}if(t!=null&&t[Ls]===Is)return Xf(t);if(t instanceof Dr){if(2&(e=t.J))return t;if(!t.size)return;if(i=Ha(t.V()),t.K)for(t=0;t<i.length;t++){const r=i[t];let n=r[1];n=n==null||typeof n!="object"?void 0:n!=null&&n[Ls]===Is?Xf(n):Array.isArray(n)?Wf(n,0|n[ge],!!(32&e)):void 0,r[1]=n}return i}return t instanceof ar?t:void 0}function Wf(t,e,i){return 2&e||(!i||4096&e||16&e?t=Ks(t,e,!1,i&&!(16&e)):(za(t,34),4&e&&Object.freeze(t))),t}function gu(t,e,i){return t=new t.constructor(e),i&&(t.h=kn),t.m=kn,t}function Xf(t){const e=t.v,i=0|e[ge];return Ei(t,i)?t:vu(t,e,i)?gu(t,e):Ks(e,i)}function Ks(t,e,i,r){return r!=null||(r=!!(34&e)),t=ml(t,e,RS,r),r=32,i&&(r|=2),zt(t,e=16769217&e|r),t}function _u(t){const e=t.v,i=0|e[ge];return Ei(t,i)?vu(t,e,i)?gu(t,e,!0):new t.constructor(Ks(e,i,!1)):t}function $s(t){if(t.h!==kn)return!1;var e=t.v;return za(e=Ks(e,0|e[ge]),2048),t.v=e,t.h=void 0,t.m=void 0,!0}function Zs(t){if(!$s(t)&&Ei(t,0|t.v[ge]))throw Error()}function Bn(t,e){e===void 0&&(e=0|t[ge]),32&e&&!(4096&e)&&zt(t,4096|e)}function vu(t,e,i){return!!(2&i)||!(!(32&i)||4096&i)&&(zt(e,2|i),t.h=kn,!0)}const Xg=wi(0),Xr={};function vt(t,e,i,r,n){if((e=Nr(t.v,e,i,n))!==null||r&&t.m!==kn)return e}function Nr(t,e,i,r){if(e===-1)return null;const n=e+(i?0:-1),s=t.length-1;let a,o;if(!(s<1+(i?0:-1))){if(n>=s)if(a=t[s],a!=null&&typeof a=="object"&&a.constructor===Object)i=a[e],o=!0;else{if(n!==s)return;i=a}else i=t[n];if(r&&i!=null){if((r=r(i))==null)return r;if(!Object.is(r,i))return o?a[e]=r:t[n]=r,r}return i}}function rt(t,e,i,r){Zs(t),kt(t=t.v,0|t[ge],e,i,r)}function kt(t,e,i,r,n){const s=i+(n?0:-1);var a=t.length-1;if(a>=1+(n?0:-1)&&s>=a){const o=t[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[i]=r,e}return s<=a?(t[s]=r,e):(r!==void 0&&(i>=(a=(e!=null?e:e=0|t[ge])>>14&1023||536870912)?r!=null&&(t[a+(n?0:-1)]={[i]:r}):t[s]=r),e)}function bn(){return lS===void 0?2:4}function wn(t,e,i,r,n){let s=t.v,a=0|s[ge];r=Ei(t,a)?1:r,n=!!n||r===3,r===2&&$s(t)&&(s=t.v,a=0|s[ge]);let o=(t=xu(s,e))===On?7:0|t[ge],l=yu(o,a);var c=!(4&l);if(c){4&l&&(t=Yi(t),o=0,l=Pn(l,a),a=kt(s,a,e,t));let h=0,u=0;for(;h<t.length;h++){const d=i(t[h]);d!=null&&(t[u++]=d)}u<h&&(t.length=u),i=-513&(4|l),l=i&=-1025,l&=-4097}return l!==o&&(zt(t,l),2&l&&Object.freeze(t)),jg(t,l,s,a,e,r,c,n)}function jg(t,e,i,r,n,s,a,o){let l=e;return s===1||s===4&&(2&e||!(16&e)&&32&r)?Rn(e)||((e|=!t.length||a&&!(4096&e)||32&r&&!(4096&e||16&e)?2:256)!==l&&zt(t,e),Object.freeze(t)):(s===2&&Rn(e)&&(t=Yi(t),l=0,e=Pn(e,r),r=kt(i,r,n,t)),Rn(e)||(o||(e|=16),e!==l&&zt(t,e))),2&e||!(4096&e||16&e)||Bn(i,r),t}function xu(t,e,i){return t=Nr(t,e,i),Array.isArray(t)?t:On}function yu(t,e){return 2&e&&(t|=2),1|t}function Rn(t){return!!(2&t)&&!!(4&t)||!!(256&t)}function Yg(t){return hu(t,!0)}function qg(t){t=Yi(t);for(let e=0;e<t.length;e++){const i=t[e]=Yi(t[e]);Array.isArray(i[1])&&(i[1]=Ha(i[1]))}return Ia(t)}function $r(t,e,i,r){Zs(t),kt(t=t.v,0|t[ge],e,(r==="0"?Number(i)===0:i===r)?void 0:i)}function Js(t,e,i){if(2&e)throw Error();const r=Ys(e);let n=xu(t,i,r),s=n===On?7:0|n[ge],a=yu(s,e);return(2&a||Rn(a)||16&a)&&(a===s||Rn(a)||zt(n,a),n=Yi(n),s=0,a=Pn(a,e),kt(t,e,i,n,r)),a&=-13,a!==s&&zt(n,a),n}function fc(t,e){var i=F0;return Su(Mu(t=t.v),t,void 0,i)===e?e:-1}function Mu(t){var i;if(js)return(i=t[ua])!=null?i:t[ua]=new Map;if(ua in t)return t[ua];const e=new Map;return Object.defineProperty(t,ua,{value:e}),e}function Kg(t,e,i,r,n){const s=Mu(t),a=Su(s,t,e,i,n);return a!==r&&(a&&(e=kt(t,e,a,void 0,n)),s.set(i,r)),e}function Su(t,e,i,r,n){let s=t.get(r);if(s!=null)return s;s=0;for(let a=0;a<r.length;a++){const o=r[a];Nr(e,o,n)!=null&&(s!==0&&(i=kt(e,i,s,void 0,n)),s=o)}return t.set(r,s),s}function bu(t,e,i){let r=0|t[ge];const n=Ys(r),s=Nr(t,i,n);let a;if(s!=null&&s[Ls]===Is){if(!Ei(s))return $s(s),s.v;a=s.v}else Array.isArray(s)&&(a=s);if(a){const o=0|a[ge];2&o&&(a=Ks(a,o))}return a=Cn(a,e),a!==s&&kt(t,r,i,a,n),a}function $g(t,e,i,r,n){let s=!1;if((r=Nr(t,r,n,(a=>{const o=mu(a,i,!1,e);return s=o!==a&&o!=null,o})))!=null)return s&&!Ei(r)&&Bn(t,e),r}function Ze(t,e,i,r){let n=t.v,s=0|n[ge];if((e=$g(n,s,e,i,r))==null)return e;if(s=0|n[ge],!Ei(t,s)){const a=_u(e);a!==e&&($s(t)&&(n=t.v,s=0|n[ge]),s=kt(n,s,i,e=a,r),Bn(n,s))}return e}function Zg(t,e,i,r,n,s,a,o){var l=Ei(t,i);s=l?1:s,a=!!a||s===3,l=o&&!l,(s===2||l)&&$s(t)&&(i=0|(e=t.v)[ge]);var c=(t=xu(e,n))===On?7:0|t[ge],h=yu(c,i);if(o=!(4&h)){var u=t,d=i;const f=!!(2&h);f&&(d|=2);let g=!f,v=!0,m=0,p=0;for(;m<u.length;m++){const b=mu(u[m],r,!1,d);if(b instanceof r){if(!f){const x=Ei(b);g&&(g=!x),v&&(v=x)}u[p++]=b}}p<m&&(u.length=p),h|=4,h=v?-4097&h:4096|h,h=g?8|h:-9&h}if(h!==c&&(zt(t,h),2&h&&Object.freeze(t)),l&&!(8&h||!t.length&&(s===1||s===4&&(2&h||!(16&h)&&32&i)))){for(Rn(h)&&(t=Yi(t),h=Pn(h,i),i=kt(e,i,n,t)),r=t,l=h,c=0;c<r.length;c++)(u=r[c])!==(h=_u(u))&&(r[c]=h);l|=8,zt(t,h=l=r.length?4096|l:-4097&l)}return jg(t,h,e,i,n,s,o,a)}function kr(t,e,i){const r=t.v;return Zg(t,r,0|r[ge],e,i,bn(),!1,!0)}function Jg(t){return t==null&&(t=void 0),t}function we(t,e,i,r,n){return rt(t,i,r=Jg(r),n),r&&!Ei(r)&&Bn(t.v),t}function Ea(t,e,i,r){e:{var n=r=Jg(r);Zs(t);const s=t.v;let a=0|s[ge];if(n==null){const o=Mu(s);if(Su(o,s,a,i)!==e)break e;o.set(i,0)}else a=Kg(s,a,i,e);kt(s,a,e,n)}r&&!Ei(r)&&Bn(t.v)}function Pn(t,e){return-273&(2&e?2|t:-3&t)}function wu(t,e,i,r){var n=r;Zs(t),t=Zg(t,r=t.v,0|r[ge],i,e,2,!0),n=n!=null?n:new i,t.push(n),e=i=t===On?7:0|t[ge],(n=Ei(n))?(i&=-9,t.length===1&&(i&=-4097)):i|=4096,i!==e&&zt(t,i),n||Bn(r)}function Fi(t,e,i){return qs(vt(t,e,void 0,i))}function Tt(t,e){var i;return(i=vt(t,e,void 0,void 0,sr))!=null?i:0}function Fr(t,e,i){if(i!=null){if(typeof i!="number"||!fl(i))throw Rg("int32");i|=0}rt(t,e,i)}function be(t,e,i){rt(t,e,xa(i))}function Ti(t,e,i){$r(t,e,Wa(i),"")}function Jo(t,e,i){var a;{Zs(t);const o=t.v;let l=0|o[ge];if(i==null)kt(o,l,e);else{var r=t=i===On?7:0|i[ge],n=Rn(t),s=n||Object.isFrozen(i);for(n||(t=0),s||(i=Yi(i),r=0,t=Pn(t,l),s=!1),t|=5,t|=(a=4&t?512&t?512:1024&t?1024:0:void 0)!=null?a:1024,n=0;n<i.length;n++){const c=i[n],h=Vg(c);Object.is(c,h)||(s&&(i=Yi(i),r=0,t=Pn(t,l),s=!1),i[n]=h)}t!==r&&(s&&(i=Yi(i),t=Pn(t,l)),zt(i,t)),kt(o,l,e,i)}}}function gl(t,e,i){Zs(t),wn(t,e,jt,2,!0).push(Vg(i))}var as=class{constructor(t,e,i){if(this.buffer=t,i&&!e)throw Error();this.g=e}};function Eu(t,e){if(typeof t=="string")return new as(Tg(t),e);if(Array.isArray(t))return new as(new Uint8Array(t),e);if(t.constructor===Uint8Array)return new as(t,!1);if(t.constructor===ArrayBuffer)return t=new Uint8Array(t),new as(t,!1);if(t.constructor===ar)return e=cu(t)||new Uint8Array(0),new as(e,!0,t);if(t instanceof Uint8Array)return t=t.constructor===Uint8Array?t:new Uint8Array(t.buffer,t.byteOffset,t.byteLength),new as(t,!1);throw Error()}function Tu(t,e){let i,r=0,n=0,s=0;const a=t.h;let o=t.g;do i=a[o++],r|=(127&i)<<s,s+=7;while(s<32&&128&i);if(s>32)for(n|=(127&i)>>4,s=3;s<32&&128&i;s+=7)i=a[o++],n|=(127&i)<<s;if(Ln(t,o),!(128&i))return e(r>>>0,n>>>0);throw Error()}function Au(t){let e=0,i=t.g;const r=i+10,n=t.h;for(;i<r;){const s=n[i++];if(e|=s,(128&s)==0)return Ln(t,i),!!(127&e)}throw Error()}function nn(t){const e=t.h;let i=t.g,r=e[i++],n=127&r;if(128&r&&(r=e[i++],n|=(127&r)<<7,128&r&&(r=e[i++],n|=(127&r)<<14,128&r&&(r=e[i++],n|=(127&r)<<21,128&r&&(r=e[i++],n|=r<<28,128&r&&128&e[i++]&&128&e[i++]&&128&e[i++]&&128&e[i++]&&128&e[i++])))))throw Error();return Ln(t,i),n}function lr(t){return nn(t)>>>0}function Qo(t){var e=t.h;const i=t.g;var r=e[i],n=e[i+1];const s=e[i+2];return e=e[i+3],Ln(t,t.g+4),t=2*((n=(r<<0|n<<8|s<<16|e<<24)>>>0)>>31)+1,r=n>>>23&255,n&=8388607,r==255?n?NaN:t*(1/0):r==0?1401298464324817e-60*t*n:t*Math.pow(2,r-150)*(n+8388608)}function PS(t){return nn(t)}function Ln(t,e){if(t.g=e,e>t.l)throw Error()}function Qg(t,e){if(e<0)throw Error();const i=t.g;if((e=i+e)>t.l)throw Error();return t.g=e,i}function e0(t,e){if(e==0)return Nn();var i=Qg(t,e);return t.Y&&t.j?i=t.h.subarray(i,i+e):(t=t.h,i=i===(e=i+e)?new Uint8Array(0):mS?t.slice(i,e):new Uint8Array(t.subarray(i,e))),i.length==0?Nn():new ar(i,Rs)}var jf=[];function t0(t,e,i,r){if(el.length){const n=el.pop();return n.o(r),n.g.init(t,e,i,r),n}return new LS(t,e,i,r)}function i0(t){t.g.clear(),t.l=-1,t.h=-1,el.length<100&&el.push(t)}function r0(t){var e=t.g;if(e.g==e.l)return!1;t.m=t.g.g;var i=lr(t.g);if(e=i>>>3,!((i&=7)>=0&&i<=5)||e<1)throw Error();return t.l=e,t.h=i,!0}function Go(t){switch(t.h){case 0:t.h!=0?Go(t):Au(t.g);break;case 1:Ln(t=t.g,t.g+8);break;case 2:if(t.h!=2)Go(t);else{var e=lr(t.g);Ln(t=t.g,t.g+e)}break;case 5:Ln(t=t.g,t.g+4);break;case 3:for(e=t.l;;){if(!r0(t))throw Error();if(t.h==4){if(t.l!=e)throw Error();break}Go(t)}break;default:throw Error()}}function Xa(t,e,i){const r=t.g.l;var n=lr(t.g);let s=(n=t.g.g+n)-r;if(s<=0&&(t.g.l=n,i(e,t,void 0,void 0,void 0),s=n-t.g.g),s)throw Error();return t.g.g=n,t.g.l=r,e}function Cu(t){var e=lr(t.g),i=Qg(t=t.g,e);if(t=t.h,ZM){var r,n=t;(r=hc)||(r=hc=new TextDecoder("utf-8",{fatal:!0})),e=i+e,n=i===0&&e===n.length?n:n.subarray(i,e);try{var s=r.decode(n)}catch(o){if(wo===void 0){try{r.decode(new Uint8Array([128]))}catch{}try{r.decode(new Uint8Array([97])),wo=!0}catch{wo=!1}}throw!wo&&(hc=void 0),o}}else{e=(s=i)+e,i=[];let o,l=null;for(;s<e;){var a=t[s++];a<128?i.push(a):a<224?s>=e?gn():(o=t[s++],a<194||(192&o)!=128?(s--,gn()):i.push((31&a)<<6|63&o)):a<240?s>=e-1?gn():(o=t[s++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(r=t[s++]))!=128?(s--,gn()):i.push((15&a)<<12|(63&o)<<6|63&r)):a<=244?s>=e-2?gn():(o=t[s++],(192&o)!=128||o-144+(a<<28)>>30!=0||(192&(r=t[s++]))!=128||(192&(n=t[s++]))!=128?(s--,gn()):(a=(7&a)<<18|(63&o)<<12|(63&r)<<6|63&n,a-=65536,i.push(55296+(a>>10&1023),56320+(1023&a)))):gn(),i.length>=8192&&(l=bf(l,i),i.length=0)}s=bf(l,i)}return s}function n0(t){const e=lr(t.g);return e0(t.g,e)}function _l(t,e,i){var r=lr(t.g);for(r=t.g.g+r;t.g.g<r;)i.push(e(t.g))}var LS=class{constructor(t,e,i,r){if(jf.length){const n=jf.pop();n.init(t,e,i,r),t=n}else t=new class{constructor(n,s,a,o){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(n,s,a,o)}init(n,s,a,{Y:o=!1,ea:l=!1}={}){this.Y=o,this.ea=l,n&&(n=Eu(n,this.ea),this.h=n.buffer,this.j=n.g,this.m=s||0,this.l=a!==void 0?this.m+a:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(t,e,i,r);this.g=t,this.m=this.g.g,this.h=this.l=-1,this.o(r)}o({ha:t=!1}={}){this.ha=t}},el=[];function Yf(t){return t?/^\d+$/.test(t)?(dl(t),new Lh(_t,Lt)):null:qf||(qf=new Lh(0,0))}var Lh=class{constructor(t,e){this.h=t>>>0,this.g=e>>>0}};let qf;function Kf(t){return t?/^-?\d+$/.test(t)?(dl(t),new Ih(_t,Lt)):null:$f||($f=new Ih(0,0))}var Ih=class{constructor(t,e){this.h=t>>>0,this.g=e>>>0}};let $f;function xs(t,e,i){for(;i>0||e>127;)t.g.push(127&e|128),e=(e>>>7|i<<25)>>>0,i>>>=7;t.g.push(e)}function Qs(t,e){for(;e>127;)t.g.push(127&e|128),e>>>=7;t.g.push(e)}function vl(t,e){if(e>=0)Qs(t,e);else{for(let i=0;i<9;i++)t.g.push(127&e|128),e>>=7;t.g.push(1)}}function Ru(t){var e=_t;t.g.push(e>>>0&255),t.g.push(e>>>8&255),t.g.push(e>>>16&255),t.g.push(e>>>24&255)}function Ns(t,e){e.length!==0&&(t.l.push(e),t.h+=e.length)}function Oi(t,e,i){Qs(t.g,8*e+i)}function Pu(t,e){return Oi(t,e,2),e=t.g.end(),Ns(t,e),e.push(t.h),e}function Lu(t,e){var i=e.pop();for(i=t.h+t.g.length()-i;i>127;)e.push(127&i|128),i>>>=7,t.h++;e.push(i),t.h++}function xl(t,e,i){Oi(t,e,2),Qs(t.g,i.length),Ns(t,t.g.end()),Ns(t,i)}function tl(t,e,i,r){i!=null&&(e=Pu(t,e),r(i,t),Lu(t,e))}function hr(){const t=class{constructor(){throw Error()}};return Object.setPrototypeOf(t,t.prototype),t}var Iu=hr(),s0=hr(),Uu=hr(),Du=hr(),Nu=hr(),a0=hr(),IS=hr(),yl=hr(),o0=hr(),l0=hr();function ur(t,e,i){var r=t.v;bi&&bi in r&&(r=r[bi])&&delete r[e.g],e.h?e.j(t,e.h,e.g,i,e.l):e.j(t,e.g,i,e.l)}var _e=class{constructor(t,e){this.v=Wg(t,e,void 0,2048)}toJSON(){return Gg(this)}j(){var t,e=fb,i=this.v,r=e.g,n=bi;if(js&&n&&((t=i[n])==null?void 0:t[r])!=null&&Ps(sS,3),i=e.g,Lf&&bi&&Lf===void 0&&(n=(r=this.v)[bi])&&(n=n.da))try{n(r,i,TS)}catch(s){Sg(s)}return e.h?e.m(this,e.h,e.g,e.l):e.m(this,e.g,e.defaultValue,e.l)}clone(){const t=this.v,e=0|t[ge];return vu(this,t,e)?gu(this,t,!0):new this.constructor(Ks(t,e,!1))}};_e.prototype[Ls]=Is,_e.prototype.toString=function(){return this.v.toString()};var ea=class{constructor(t,e,i){this.g=t,this.h=e,t=Iu,this.l=!!t&&i===t||!1}};function Ml(t,e){return new ea(t,e,Iu)}function c0(t,e,i,r,n){tl(t,i,u0(e,r),n)}const US=Ml((function(t,e,i,r,n){return t.h===2&&(Xa(t,bu(e,r,i),n),!0)}),c0),DS=Ml((function(t,e,i,r,n){return t.h===2&&(Xa(t,bu(e,r,i),n),!0)}),c0);var Sl=Symbol(),bl=Symbol(),Uh=Symbol(),Zf=Symbol(),Jf=Symbol();let ya,Ma;function zn(t,e,i,r){var n=r[t];if(n)return n;(n={}).qa=r,n.T=(function(u){switch(typeof u){case"boolean":return Vf||(Vf=[0,void 0,!0]);case"number":return u>0?void 0:u===0?Gf||(Gf=[0,void 0]):[-u,void 0];case"string":return[0,u];case"object":return u}})(r[0]);var s=r[1];let a=1;s&&s.constructor===Object&&(n.ba=s,typeof(s=r[++a])=="function"&&(n.ma=!0,ya!=null||(ya=s),Ma!=null||(Ma=r[a+1]),s=r[a+=2]));const o={};for(;s&&Array.isArray(s)&&s.length&&typeof s[0]=="number"&&s[0]>0;){for(var l=0;l<s.length;l++)o[s[l]]=s;s=r[++a]}for(l=1;s!==void 0;){let u;typeof s=="number"&&(l+=s,s=r[++a]);var c=void 0;if(s instanceof ea?u=s:(u=US,a--),u==null?void 0:u.l){s=r[++a],c=r;var h=a;typeof s=="function"&&(s=s(),c[h]=s),c=s}for(h=l+1,typeof(s=r[++a])=="number"&&s<0&&(h-=s,s=r[++a]);l<h;l++){const d=o[l];c?i(n,l,u,c,d):e(n,l,u,d)}}return r[t]=n}function h0(t){return Array.isArray(t)?t[0]instanceof ea?t:[DS,t]:[t,void 0]}function u0(t,e){return t instanceof _e?t.v:Array.isArray(t)?Cn(t,e):void 0}function ku(t,e,i,r){const n=i.g;t[e]=r?(s,a,o)=>n(s,a,o,r):n}function Fu(t,e,i,r,n){const s=i.g;let a,o;t[e]=(l,c,h)=>s(l,c,h,o||(o=zn(bl,ku,Fu,r).T),a||(a=Ou(r)),n)}function Ou(t){let e=t[Uh];if(e!=null)return e;const i=zn(bl,ku,Fu,t);return e=i.ma?(r,n)=>ya(r,n,i):(r,n)=>{var c,h;for(;r0(n)&&n.h!=4;){var s=n.l,a=i[s];if(a==null){var o=i.ba;o&&(o=o[s])&&(o=kS(o))!=null&&(a=i[s]=o)}if(a==null||!a(n,r,s)){if(a=(o=n).m,Go(o),o.ha)var l=void 0;else l=o.g.g-a,o.g.g=a,l=e0(o.g,l);a=void 0,o=r,l&&((h=(a=(c=o[bi])!=null?c:o[bi]=new Ph)[s])!=null?h:a[s]=[]).push(l)}}return(r=pl(r))&&(r.da=i.qa[Jf]),!0},t[Uh]=e,t[Jf]=NS.bind(t),e}function NS(t,e,i,r){var n=this[bl];const s=this[Uh],a=Cn(void 0,n.T),o=pl(t);if(o){var l=!1,c=n.ba;if(c){if(n=(h,u,d)=>{if(d.length!==0)if(c[u])for(const f of d){h=t0(f);try{l=!0,s(a,h)}finally{i0(h)}}else r==null||r(t,u,d)},e==null)Zo(o,n);else if(o!=null){const h=o[e];h&&n(o,e,h)}if(l){let h=0|t[ge];if(2&h&&2048&h&&!(i!=null&&i.Ka))throw Error();const u=Ys(h),d=(f,g)=>{if(Nr(t,f,u)!=null){if((i==null?void 0:i.Qa)===1)return;throw Error()}g!=null&&(h=kt(t,h,f,g,u)),delete o[f]};e==null?Ig(a,0|a[ge],((f,g)=>{d(f,g)})):d(e,Nr(a,e,u))}}}}function kS(t){const e=(t=h0(t))[0].g;if(t=t[1]){const i=Ou(t),r=zn(bl,ku,Fu,t).T;return(n,s,a)=>e(n,s,a,r,i)}return e}function wl(t,e,i){t[e]=i.h}function El(t,e,i,r){let n,s;const a=i.h;t[e]=(o,l,c)=>a(o,l,c,s||(s=zn(Sl,wl,El,r).T),n||(n=d0(r)))}function d0(t){let e=t[Zf];if(!e){const i=zn(Sl,wl,El,t);e=(r,n)=>f0(r,n,i),t[Zf]=e}return e}function f0(t,e,i){Ig(t,0|t[ge],((r,n)=>{if(n!=null){var s=(function(a,o){var l=a[o];if(l)return l;if((l=a.ba)&&(l=l[o])){var c=(l=h0(l))[0].h;if(l=l[1]){const h=d0(l),u=zn(Sl,wl,El,l).T;l=a.ma?Ma(u,h):(d,f,g)=>c(d,f,g,u,h)}else l=c;return a[o]=l}})(i,r);s?s(e,n,r):r<500||Ps(Ch,3)}})),(t=pl(t))&&Zo(t,((r,n,s)=>{for(Ns(e,e.g.end()),r=0;r<s.length;r++)Ns(e,cu(s[r])||new Uint8Array(0))}))}const FS=wi(0);function ta(t,e){if(Array.isArray(e)){var i=0|e[ge];if(4&i)return e;for(var r=0,n=0;r<e.length;r++){const s=t(e[r]);s!=null&&(e[n++]=s)}return n<r&&(e.length=n),(t=-1537&(5|i))!==i&&zt(e,t),2&t&&Object.freeze(e),e}}function Jt(t,e,i){return new ea(t,e,i)}function ia(t,e,i){return new ea(t,e,i)}function Qt(t,e,i){kt(t,0|t[ge],e,i,Ys(0|t[ge]))}var OS=Ml((function(t,e,i,r,n){if(t.h!==2)return!1;if(t=Yi(t=Xa(t,Cn([void 0,void 0],r),n)),n=Ys(r=0|e[ge]),2&r)throw Error();let s=Nr(e,i,n);if(s instanceof Dr)(2&s.J)!=0?(s=s.V(),s.push(t),kt(e,r,i,s,n)):s.Ma(t);else if(Array.isArray(s)){var a=0|s[ge];8192&a||zt(s,a|=8192),2&a&&(s=qg(s),kt(e,r,i,s,n)),s.push(t)}else kt(e,r,i,Ia([t]),n);return!0}),(function(t,e,i,r,n){if(e instanceof Dr)e.forEach(((s,a)=>{tl(t,i,Cn([a,s],r),n)}));else if(Array.isArray(e)){for(let s=0;s<e.length;s++){const a=e[s];Array.isArray(a)&&tl(t,i,Cn(a,r),n)}Ia(e)}}));function p0(t,e,i){(e=sr(e))!=null&&(Oi(t,i,5),t=t.g,uu(e),Ru(t))}function m0(t,e,i){if(e=(function(r){if(r==null)return r;const n=typeof r;if(n==="bigint")return String(Va(64,r));if(Ga(r)){if(n==="string")return Bg(r);if(n==="number")return pu(r)}})(e),e!=null&&(typeof e=="string"&&Kf(e),e!=null))switch(Oi(t,i,0),typeof e){case"number":t=t.g,Us(e),xs(t,_t,Lt);break;case"bigint":i=BigInt.asUintN(64,e),i=new Ih(Number(i&BigInt(4294967295)),Number(i>>BigInt(32))),xs(t.g,i.h,i.g);break;default:i=Kf(e),xs(t.g,i.h,i.g)}}function g0(t,e,i){(e=qs(e))!=null&&e!=null&&(Oi(t,i,0),vl(t.g,e))}function _0(t,e,i){(e=kg(e))!=null&&(Oi(t,i,0),t.g.g.push(e?1:0))}function v0(t,e,i){(e=jt(e))!=null&&xl(t,i,Mg(e))}function x0(t,e,i,r,n){tl(t,i,u0(e,r),n)}function y0(t,e,i){(e=e==null||typeof e=="string"||e instanceof ar?e:void 0)!=null&&xl(t,i,Eu(e,!0).buffer)}function M0(t,e,i){(e=Fg(e))!=null&&e!=null&&(Oi(t,i,0),Qs(t.g,e))}function S0(t,e,i){return(t.h===5||t.h===2)&&(e=Js(e,0|e[ge],i),t.h==2?_l(t,Qo,e):e.push(Qo(t.g)),!0)}var It=Jt((function(t,e,i){return t.h===5&&(Qt(e,i,Qo(t.g)),!0)}),p0,yl),BS=ia(S0,(function(t,e,i){if((e=ta(sr,e))!=null)for(let a=0;a<e.length;a++){var r=t,n=i,s=e[a];s!=null&&(Oi(r,n,5),r=r.g,uu(s),Ru(r))}}),yl),Bu=ia(S0,(function(t,e,i){if((e=ta(sr,e))!=null&&e.length){Oi(t,i,2),Qs(t.g,4*e.length);for(let r=0;r<e.length;r++)i=t.g,uu(e[r]),Ru(i)}}),yl),zS=Jt((function(t,e,i){return t.h===5&&(Qt(e,i,(t=Qo(t.g))===0?void 0:t),!0)}),p0,yl),sn=Jt((function(t,e,i){return t.h!==0?t=!1:(Qt(e,i,Tu(t.g,Ng)),t=!0),t}),m0,a0),pc=Jt((function(t,e,i){return t.h!==0?e=!1:(Qt(e,i,(t=Tu(t.g,Ng))===FS?void 0:t),e=!0),e}),m0,a0),HS=Jt((function(t,e,i){return t.h!==0?t=!1:(Qt(e,i,Tu(t.g,gS)),t=!0),t}),(function(t,e,i){if(e=(function(r){if(r==null)return r;var n=typeof r;if(n==="bigint")return String(_S(64,r));if(Ga(r)){if(n==="string")return n=Ds(Number(r)),Fn(n)&&n>=0?r=String(n):((n=r.indexOf("."))!==-1&&(r=r.substring(0,n)),(n=r[0]!=="-"&&((n=r.length)<20||n===20&&r<="18446744073709551615"))||(dl(r),r=Ua(_t,Lt))),r;if(n==="number")return(r=Ds(r))>=0&&Fn(r)||(Us(r),r=Dg(_t,Lt)),r}})(e),e!=null&&(typeof e=="string"&&Yf(e),e!=null))switch(Oi(t,i,0),typeof e){case"number":t=t.g,Us(e),xs(t,_t,Lt);break;case"bigint":i=BigInt.asUintN(64,e),i=new Lh(Number(i&BigInt(4294967295)),Number(i>>BigInt(32))),xs(t.g,i.h,i.g);break;default:i=Yf(e),xs(t.g,i.h,i.g)}}),IS),Dt=Jt((function(t,e,i){return t.h===0&&(Qt(e,i,nn(t.g)),!0)}),g0,Du),ja=ia((function(t,e,i){return(t.h===0||t.h===2)&&(e=Js(e,0|e[ge],i),t.h==2?_l(t,nn,e):e.push(nn(t.g)),!0)}),(function(t,e,i){if((e=ta(qs,e))!=null&&e.length){i=Pu(t,i);for(let r=0;r<e.length;r++)vl(t.g,e[r]);Lu(t,i)}}),Du),ps=Jt((function(t,e,i){return t.h===0&&(Qt(e,i,(t=nn(t.g))===0?void 0:t),!0)}),g0,Du),xt=Jt((function(t,e,i){return t.h===0&&(Qt(e,i,Au(t.g)),!0)}),_0,s0),In=Jt((function(t,e,i){return t.h===0&&(Qt(e,i,(t=Au(t.g))===!1?void 0:t),!0)}),_0,s0),$t=ia((function(t,e,i){return t.h===2&&(t=Cu(t),Js(e,0|e[ge],i).push(t),!0)}),(function(t,e,i){if((e=ta(jt,e))!=null)for(let a=0;a<e.length;a++){var r=t,n=i,s=e[a];s!=null&&xl(r,n,Mg(s))}}),Uu),Jr=Jt((function(t,e,i){return t.h===2&&(Qt(e,i,(t=Cu(t))===""?void 0:t),!0)}),v0,Uu),nt=Jt((function(t,e,i){return t.h===2&&(Qt(e,i,Cu(t)),!0)}),v0,Uu),Gt=(function(t,e,i=Iu){return new ea(t,e,i)})((function(t,e,i,r,n){return t.h===2&&(r=Cn(void 0,r),Js(e,0|e[ge],i).push(r),Xa(t,r,n),!0)}),(function(t,e,i,r,n){if(Array.isArray(e)){for(let s=0;s<e.length;s++)x0(t,e[s],i,r,n);1&(t=0|e[ge])||zt(e,1|t)}})),ft=Ml((function(t,e,i,r,n,s){if(t.h!==2)return!1;let a=0|e[ge];return Kg(e,a,s,i,Ys(a)),Xa(t,e=bu(e,r,i),n),!0}),x0),b0=Jt((function(t,e,i){return t.h===2&&(Qt(e,i,n0(t)),!0)}),y0,o0),VS=ia((function(t,e,i){return(t.h===0||t.h===2)&&(e=Js(e,0|e[ge],i),t.h==2?_l(t,lr,e):e.push(lr(t.g)),!0)}),(function(t,e,i){if((e=ta(Fg,e))!=null)for(let a=0;a<e.length;a++){var r=t,n=i,s=e[a];s!=null&&(Oi(r,n,0),Qs(r.g,s))}}),Nu),GS=Jt((function(t,e,i){return t.h===0&&(Qt(e,i,(t=lr(t.g))===0?void 0:t),!0)}),M0,Nu),Zt=Jt((function(t,e,i){return t.h===0&&(Qt(e,i,nn(t.g)),!0)}),(function(t,e,i){(e=qs(e))!=null&&(e=parseInt(e,10),Oi(t,i,0),vl(t.g,e))}),l0);class WS{constructor(e,i){var r=Ci;this.g=e,this.h=i,this.m=Ze,this.j=we,this.defaultValue=void 0,this.l=r.Oa!=null?Ug:void 0}register(){cl(this)}}function dr(t,e){return new WS(t,e)}function an(t,e){return(i,r)=>{{const s={ea:!0};r&&Object.assign(s,r),i=t0(i,void 0,void 0,s);try{const a=new t,o=a.v;Ou(e)(o,i);var n=a}finally{i0(i)}}return n}}function Tl(t){return function(){const e=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const a=this.g;return this.g=[],a}}}};f0(this.v,e,zn(Sl,wl,El,t)),Ns(e,e.g.end());const i=new Uint8Array(e.h),r=e.l,n=r.length;let s=0;for(let a=0;a<n;a++){const o=r[a];i.set(o,s),s+=o.length}return e.l=[i],i}}var Qf=class extends _e{constructor(t){super(t)}},ep=[0,Jr,Jt((function(t,e,i){return t.h===2&&(Qt(e,i,(t=n0(t))===Nn()?void 0:t),!0)}),(function(t,e,i){if(e!=null){if(e instanceof _e){const r=e.Ra;return void(r?(e=r(e),e!=null&&xl(t,i,Eu(e,!0).buffer)):Ps(Ch,3))}if(Array.isArray(e))return void Ps(Ch,3)}y0(t,e,i)}),o0)];let mc,tp=globalThis.trustedTypes;function ip(t){var e;return mc===void 0&&(mc=(function(){let i=null;if(!tp)return i;try{const r=n=>n;i=tp.createPolicy("goog#html",{createHTML:r,createScript:r,createScriptURL:r})}catch{}return i})()),t=(e=mc)?e.createScriptURL(t):t,new class{constructor(i){this.g=i}toString(){return this.g+""}}(t)}function To(t,...e){if(e.length===0)return ip(t[0]);let i=t[0];for(let r=0;r<e.length;r++)i+=encodeURIComponent(e[r])+t[r+1];return ip(i)}var w0=[0,Dt,Zt,xt,-1,ja,Zt,-1,xt],XS=class extends _e{constructor(t){super(t)}},E0=[0,xt,nt,xt,Zt,-1,ia((function(t,e,i){return(t.h===0||t.h===2)&&(e=Js(e,0|e[ge],i),t.h==2?_l(t,PS,e):e.push(nn(t.g)),!0)}),(function(t,e,i){if((e=ta(qs,e))!=null&&e.length){i=Pu(t,i);for(let r=0;r<e.length;r++)vl(t.g,e[r]);Lu(t,i)}}),l0),nt,-1,[0,xt,-1],Zt,xt,-1],T0=[0,3,xt,-1,2,[0,[2],Dt,ft,[0,Jt((function(t,e,i){return t.h===0&&(Qt(e,i,lr(t.g)),!0)}),M0,Nu)]],[0,Zt,xt,Zt,xt,Zt,xt,nt,-1],[0,[3,4],nt,-1,ft,[0,Dt],ft,[0,Zt]],[0]],A0=[0,nt,-2],rp=class extends _e{constructor(t){super(t)}},C0=[0],R0=[0,Dt,xt,1,xt,-4],Ci=class extends _e{constructor(t){super(t,2)}},Ft={};Ft[336783863]=[0,nt,xt,-1,Dt,[0,[1,2,3,4,5,6,7,8,9],ft,C0,ft,E0,ft,A0,ft,R0,ft,w0,ft,[0,nt,-2],ft,[0,nt,Zt],ft,T0,ft,[0,Zt,-1,xt]],[0,nt],xt,[0,[1,3],[2,4],ft,[0,ja],-1,ft,[0,$t],-1,Gt,[0,nt,-1]],nt];var np=[0,pc,-1,In,-3,pc,ja,Jr,ps,pc,-1,In,ps,In,-2,Jr];function mt(t,e){gl(t,3,e)}function Xe(t,e){gl(t,4,e)}var fi=class extends _e{constructor(t){super(t,500)}o(t){return we(this,0,7,t)}},Ta=[-1,{}],sp=[0,nt,1,Ta],ap=[0,nt,$t,Ta];function Bi(t,e){wu(t,1,fi,e)}function Mt(t,e){gl(t,10,e)}function et(t,e){gl(t,15,e)}var Ri=class extends _e{constructor(t){super(t,500)}o(t){return we(this,0,1001,t)}},P0=[-500,Gt,[-500,Jr,-1,$t,-3,[-2,Ft,xt],Gt,ep,ps,-1,sp,ap,Gt,[0,Jr,In],Jr,np,ps,$t,987,$t],4,Gt,[-500,nt,-1,[-1,{}],998,nt],Gt,[-500,nt,$t,-1,[-2,{},xt],997,$t,-1],ps,Gt,[-500,nt,$t,Ta,998,$t],$t,ps,sp,ap,Gt,[0,Jr,-1,Ta],$t,-2,np,Jr,-1,In,[0,In,GS],978,Ta,Gt,ep];Ri.prototype.g=Tl(P0);var jS=an(Ri,P0),YS=class extends _e{constructor(t){super(t)}},L0=class extends _e{constructor(t){super(t)}g(){return kr(this,YS,1)}},I0=[0,Gt,[0,Dt,It,nt,-1]],Al=an(L0,I0),qS=class extends _e{constructor(t){super(t)}},KS=class extends _e{constructor(t){super(t)}},gc=class extends _e{constructor(t){super(t)}l(){return Ze(this,qS,2)}g(){return kr(this,KS,5)}},U0=an(class extends _e{constructor(t){super(t)}},[0,$t,ja,Bu,[0,Zt,[0,Dt,-3],[0,It,-3],[0,Dt,-1,[0,Gt,[0,Dt,-2]]],Gt,[0,It,-1,nt,It]],nt,-1,sn,Gt,[0,Dt,It],$t,sn]),D0=class extends _e{constructor(t){super(t)}},ys=an(class extends _e{constructor(t){super(t)}},[0,Gt,[0,It,-4]]),N0=class extends _e{constructor(t){super(t)}},Ya=an(class extends _e{constructor(t){super(t)}},[0,Gt,[0,It,-4]]),$S=class extends _e{constructor(t){super(t)}},ZS=[0,Dt,-1,Bu,Zt],k0=class extends _e{constructor(t){super(t)}};k0.prototype.g=Tl([0,It,-4,sn]);var JS=class extends _e{constructor(t){super(t)}},QS=an(class extends _e{constructor(t){super(t)}},[0,Gt,[0,1,Dt,nt,I0],sn]),op=class extends _e{constructor(t){super(t)}},eb=class extends _e{constructor(t){super(t)}na(){const t=vt(this,1,void 0,void 0,Yg);return t!=null?t:Nn()}},tb=class extends _e{constructor(t){super(t)}},F0=[1,2],ib=an(class extends _e{constructor(t){super(t)}},[0,Gt,[0,F0,ft,[0,Bu],ft,[0,b0],Dt,nt],sn]),zu=class extends _e{constructor(t){super(t)}},O0=[0,nt,Dt,It,$t,-1],lp=class extends _e{constructor(t){super(t)}},rb=[0,xt,-1],cp=class extends _e{constructor(t){super(t)}},Wo=[1,2,3,4,5,6],il=class extends _e{constructor(t){super(t)}g(){return vt(this,1,void 0,void 0,Yg)!=null}l(){return jt(vt(this,2))!=null}},wt=class extends _e{constructor(t){super(t)}g(){var t;return(t=kg(vt(this,2)))!=null?t:!1}},B0=[0,b0,nt,[0,Dt,sn,-1],[0,HS,sn]],Ut=[0,B0,xt,[0,Wo,ft,R0,ft,E0,ft,w0,ft,C0,ft,A0,ft,T0],Zt],Cl=class extends _e{constructor(t){super(t)}},Hu=[0,Ut,It,-1,Dt],nb=dr(502141897,Cl);Ft[502141897]=Hu;var sb=an(class extends _e{constructor(t){super(t)}},[0,[0,Zt,-1,BS,VS],ZS]),z0=class extends _e{constructor(t){super(t)}},H0=class extends _e{constructor(t){super(t)}},Dh=[0,Ut,It,[0,Ut],xt],ab=dr(508968150,H0);Ft[508968150]=[0,Ut,Hu,Dh,It,[0,[0,B0]]],Ft[508968149]=Dh;var os=class extends _e{constructor(t){super(t)}l(){return Ze(this,zu,2)}g(){rt(this,2)}},V0=[0,Ut,O0];Ft[478825465]=V0;var ob=class extends _e{constructor(t){super(t)}},G0=class extends _e{constructor(t){super(t)}},Vu=class extends _e{constructor(t){super(t)}},Gu=class extends _e{constructor(t){super(t)}},W0=class extends _e{constructor(t){super(t)}},hp=[0,Ut,[0,Ut],V0,-1],X0=[0,Ut,It,Dt],Wu=[0,Ut,It],j0=[0,Ut,X0,Wu,It],lb=dr(479097054,W0);Ft[479097054]=[0,Ut,j0,hp],Ft[463370452]=hp,Ft[464864288]=X0;var cb=dr(462713202,Gu);Ft[462713202]=j0,Ft[474472470]=Wu;var hb=class extends _e{constructor(t){super(t)}},Y0=class extends _e{constructor(t){super(t)}},q0=class extends _e{constructor(t){super(t)}},K0=class extends _e{constructor(t){super(t)}},Xu=[0,Ut,It,-1,Dt],Nh=[0,Ut,It,xt];K0.prototype.g=Tl([0,Ut,Wu,[0,Ut],Hu,Dh,Xu,Nh]);var $0=class extends _e{constructor(t){super(t)}},ub=dr(456383383,$0);Ft[456383383]=[0,Ut,O0];var Z0=class extends _e{constructor(t){super(t)}},db=dr(476348187,Z0);Ft[476348187]=[0,Ut,rb];var J0=class extends _e{constructor(t){super(t)}},up=class extends _e{constructor(t){super(t)}},Q0=[0,Zt,-1],fb=dr(458105876,class extends _e{constructor(t){super(t)}g(){let t;var e=this.v;const i=0|e[ge];return t=Ei(this,i),e=(function(r,n,s,a){var o=up;!a&&$s(r)&&(s=0|(n=r.v)[ge]);var l=Nr(n,2);if(r=!1,l==null){if(a)return Hf();l=[]}else if(l.constructor===Dr){if(!(2&l.J)||a)return l;l=l.V()}else Array.isArray(l)?r=!!(2&(0|l[ge])):l=[];if(a){if(!l.length)return Hf();r||(r=!0,Ha(l))}else r&&(r=!1,Ia(l),l=qg(l));return!r&&32&s&&za(l,32),s=kt(n,s,2,a=new Dr(l,o,yS,void 0)),r||Bn(n,s),a})(this,e,i,t),!t&&up&&(e.ra=!0),e}});Ft[458105876]=[0,Q0,OS,[!0,sn,[0,nt,-1,$t]],[0,ja,xt,Zt]];var ju=class extends _e{constructor(t){super(t)}},e1=dr(458105758,ju);Ft[458105758]=[0,Ut,nt,Q0];var _c=class extends _e{constructor(t){super(t)}},dp=[0,zS,-1,In],pb=class extends _e{constructor(t){super(t)}},t1=class extends _e{constructor(t){super(t)}},kh=[1,2];t1.prototype.g=Tl([0,kh,ft,dp,ft,[0,Gt,dp]]);var i1=class extends _e{constructor(t){super(t)}},mb=dr(443442058,i1);Ft[443442058]=[0,Ut,nt,Dt,It,$t,-1,xt,It],Ft[514774813]=Xu;var r1=class extends _e{constructor(t){super(t)}},gb=dr(516587230,r1);function Fh(t,e){return e=e?e.clone():new zu,t.displayNamesLocale!==void 0?rt(e,1,Wa(t.displayNamesLocale)):t.displayNamesLocale===void 0&&rt(e,1),t.maxResults!==void 0?Fr(e,2,t.maxResults):"maxResults"in t&&rt(e,2),t.scoreThreshold!==void 0?be(e,3,t.scoreThreshold):"scoreThreshold"in t&&rt(e,3),t.categoryAllowlist!==void 0?Jo(e,4,t.categoryAllowlist):"categoryAllowlist"in t&&rt(e,4),t.categoryDenylist!==void 0?Jo(e,5,t.categoryDenylist):"categoryDenylist"in t&&rt(e,5),e}function n1(t){const e=Number(t);return Number.isSafeInteger(e)?e:String(t)}function Yu(t,e=-1,i=""){return{categories:t.map((r=>{var n,s,a,o,l,c,h;return{index:(s=(n=Fi(r,1))!=null?n:0)!=null?s:-1,score:(a=Tt(r,2))!=null?a:0,categoryName:(l=(o=jt(vt(r,3)))!=null?o:"")!=null?l:"",displayName:(h=(c=jt(vt(r,4)))!=null?c:"")!=null?h:""}})),headIndex:e,headName:i}}function _b(t){var i;const e={classifications:kr(t,JS,1).map((r=>{var s,a,o;var n;return Yu((s=(n=Ze(r,L0,4))==null?void 0:n.g())!=null?s:[],(a=Fi(r,2))!=null?a:0,(o=jt(vt(r,3)))!=null?o:"")}))};return(function(r){return r==null?r:typeof r=="bigint"?(Rh(r)?r=Number(r):(r=Va(64,r),r=Rh(r)?Number(r):String(r)),r):Ga(r)?typeof r=="number"?pu(r):Bg(r):void 0})(vt(t,2,void 0,void 0,$o))!=null&&(e.timestampMs=n1((i=vt(t,2,void 0,void 0,$o))!=null?i:Xg)),e}function s1(t){var l,c,h,u,d,f,g,v,m,p,b;var e,i,r=wn(t,3,sr,bn()),n=wn(t,2,qs,bn()),s=wn(t,1,jt,bn()),a=wn(t,9,jt,bn());const o={categories:[],keypoints:[]};for(let x=0;x<r.length;x++)o.categories.push({score:r[x],index:(l=n[x])!=null?l:-1,categoryName:(c=s[x])!=null?c:"",displayName:(h=a[x])!=null?h:""});if((r=(e=Ze(t,gc,4))==null?void 0:e.l())&&(o.boundingBox={originX:(u=Fi(r,1,Xr))!=null?u:0,originY:(d=Fi(r,2,Xr))!=null?d:0,width:(f=Fi(r,3,Xr))!=null?f:0,height:(g=Fi(r,4,Xr))!=null?g:0,angle:0}),(i=Ze(t,gc,4))==null?void 0:i.g().length)for(const x of Ze(t,gc,4).g())o.keypoints.push({x:(v=vt(x,1,void 0,Xr,sr))!=null?v:0,y:(m=vt(x,2,void 0,Xr,sr))!=null?m:0,score:(p=vt(x,4,void 0,Xr,sr))!=null?p:0,label:(b=jt(vt(x,3,void 0,Xr)))!=null?b:""});return o}function Rl(t){var i,r,n,s;const e=[];for(const a of kr(t,N0,1))e.push({x:(i=Tt(a,1))!=null?i:0,y:(r=Tt(a,2))!=null?r:0,z:(n=Tt(a,3))!=null?n:0,visibility:(s=Tt(a,4))!=null?s:0});return e}function Aa(t){var i,r,n,s;const e=[];for(const a of kr(t,D0,1))e.push({x:(i=Tt(a,1))!=null?i:0,y:(r=Tt(a,2))!=null?r:0,z:(n=Tt(a,3))!=null?n:0,visibility:(s=Tt(a,4))!=null?s:0});return e}function fp(t){return Array.from(t,(e=>e>127?e-256:e))}function pp(t,e){if(t.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);let i=0,r=0,n=0;for(let s=0;s<t.length;s++)i+=t[s]*e[s],r+=t[s]*t[s],n+=e[s]*e[s];if(r<=0||n<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return i/Math.sqrt(r*n)}let Ao;Ft[516587230]=[0,Ut,Xu,Nh,It],Ft[518928384]=Nh;const vb=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function a1(t){if(t)return!0;if(Ao===void 0)try{await WebAssembly.instantiate(vb),Ao=!0}catch{Ao=!1}return Ao}async function Co(t,e,i){return{wasmLoaderPath:`${e}/${t}_${i=`wasm${i?"_module":""}${await a1(i)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${e}/${t}_${i}.wasm`}}var ds=class{};function o1(){var t=navigator;return typeof OffscreenCanvas<"u"&&(!(function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")})(t)||!!((t=t.userAgent.match(/Version\/([\d]+).*Safari/))&&t.length>=1&&Number(t[1])>=17))}async function mp(t){if(typeof importScripts!="function"){const e=document.createElement("script");return e.src=t.toString(),e.crossOrigin="anonymous",new Promise(((i,r)=>{e.addEventListener("load",(()=>{i()}),!1),e.addEventListener("error",(n=>{r(n)}),!1),document.body.appendChild(e)}))}try{importScripts(t.toString())}catch(e){if(!(e instanceof TypeError))throw e;{const i=self.import;i?await i(t.toString()):await import(t.toString())}}}function l1(t){return t.videoWidth!==void 0?[t.videoWidth,t.videoHeight]:t.naturalWidth!==void 0?[t.naturalWidth,t.naturalHeight]:t.displayWidth!==void 0?[t.displayWidth,t.displayHeight]:[t.width,t.height]}function xe(t,e,i){t.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),i(e=t.i.stringToNewUTF8(e)),t.i._free(e)}function gp(t,e,i){if(!t.i.canvas)throw Error("No OpenGL canvas configured.");if(i?t.i._bindTextureToStream(i):t.i._bindTextureToCanvas(),!(i=t.i.canvas.getContext("webgl2")||t.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");t.i.gpuOriginForWebTexturesIsBottomLeft&&i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!0),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,e),t.i.gpuOriginForWebTexturesIsBottomLeft&&i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1);const[r,n]=l1(e);return!t.l||r===t.i.canvas.width&&n===t.i.canvas.height||(t.i.canvas.width=r,t.i.canvas.height=n),[r,n]}function _p(t,e,i){t.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const r=new Uint32Array(e.length);for(let n=0;n<e.length;n++)r[n]=t.i.stringToNewUTF8(e[n]);e=t.i._malloc(4*r.length),t.i.HEAPU32.set(r,e>>2),i(e);for(const n of r)t.i._free(n);t.i._free(e)}function Ji(t,e,i){t.i.simpleListeners=t.i.simpleListeners||{},t.i.simpleListeners[e]=i}function jr(t,e,i){let r=[];t.i.simpleListeners=t.i.simpleListeners||{},t.i.simpleListeners[e]=(n,s,a)=>{s?(i(r,a),r=[]):r.push(n)}}ds.forVisionTasks=function(t,e=!1){return Co("vision",t!=null?t:To``,e)},ds.forTextTasks=function(t,e=!1){return Co("text",t!=null?t:To``,e)},ds.forGenAiTasks=function(t,e=!1){return Co("genai",t!=null?t:To``,e)},ds.forAudioTasks=function(t,e=!1){return Co("audio",t!=null?t:To``,e)},ds.isSimdSupported=function(t=!1){return a1(t)};async function xb(t,e,i,r){return t=await(async(n,s,a,o,l)=>{if(s&&await mp(s),!self.ModuleFactory||a&&(await mp(a),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((s=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(s.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new n(l,o)})(t,i.wasmLoaderPath,i.assetLoaderPath,e,{locateFile:n=>n.endsWith(".wasm")?i.wasmBinaryPath.toString():i.assetBinaryPath&&n.endsWith(".data")?i.assetBinaryPath.toString():n}),await t.o(r),t}function vc(t,e){const i=Ze(t.baseOptions,il,1)||new il;typeof e=="string"?(rt(i,2,Wa(e)),rt(i,1)):e instanceof Uint8Array&&(rt(i,1,hu(e,!1)),rt(i,2)),we(t.baseOptions,0,1,i)}function vp(t){try{const e=t.H.length;if(e===1)throw Error(t.H[0].message);if(e>1)throw Error("Encountered multiple errors: "+t.H.map((i=>i.message)).join(", "))}finally{t.H=[]}}function ce(t,e){t.C=Math.max(t.C,e)}function Pl(t,e){t.B=new fi,Ti(t.B,2,"PassThroughCalculator"),mt(t.B,"free_memory"),Xe(t.B,"free_memory_unused_out"),Mt(e,"free_memory"),Bi(e,t.B)}function ks(t,e){mt(t.B,e),Xe(t.B,e+"_unused_out")}function Ll(t){t.g.addBoolToStream(!0,"free_memory",t.C)}var Oh=class{constructor(t){this.g=t,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(t,e=!0){var i,r,n,s,a,o;if(e){const l=t.baseOptions||{};if((i=t.baseOptions)!=null&&i.modelAssetBuffer&&(r=t.baseOptions)!=null&&r.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!((n=Ze(this.baseOptions,il,1))!=null&&n.g()||(s=Ze(this.baseOptions,il,1))!=null&&s.l()||(a=t.baseOptions)!=null&&a.modelAssetBuffer||(o=t.baseOptions)!=null&&o.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(c,h){let u=Ze(c.baseOptions,cp,3);if(!u){var d=u=new cp,f=new rp;Ea(d,4,Wo,f)}"delegate"in h&&(h.delegate==="GPU"?(h=u,d=new XS,Ea(h,2,Wo,d)):(h=u,d=new rp,Ea(h,4,Wo,d))),we(c.baseOptions,0,3,u)})(this,l),l.modelAssetPath)return fetch(l.modelAssetPath.toString()).then((c=>{if(c.ok)return c.arrayBuffer();throw Error(`Failed to fetch model: ${l.modelAssetPath} (${c.status})`)})).then((c=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(c),!0,!1,!1),vc(this,"/model.dat"),this.m(),this.L()}));if(l.modelAssetBuffer instanceof Uint8Array)vc(this,l.modelAssetBuffer);else if(l.modelAssetBuffer)return(async function(c){const h=[];for(var u=0;;){const{done:d,value:f}=await c.read();if(d)break;h.push(f),u+=f.length}if(h.length===0)return new Uint8Array(0);if(h.length===1)return h[0];c=new Uint8Array(u),u=0;for(const d of h)c.set(d,u),u+=d.length;return c})(l.modelAssetBuffer).then((c=>{vc(this,c),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let t;if(this.g.ca((e=>{t=jS(e)})),!t)throw Error("Failed to retrieve CalculatorGraphConfig");return t}setGraph(t,e){this.g.attachErrorListener(((i,r)=>{this.H.push(Error(r))})),this.g.Ja(),this.g.setGraph(t,e),this.B=void 0,vp(this)}finishProcessing(){this.g.finishProcessing(),vp(this)}close(){this.B=void 0,this.g.closeGraph()}};function en(t,e){if(!t)throw Error(`Unable to obtain required WebGL resource: ${e}`);return t}Oh.prototype.close=Oh.prototype.close;class yb{constructor(e,i,r,n){this.g=e,this.h=i,this.m=r,this.l=n}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function xp(t,e,i){const r=t.g;if(i=en(r.createShader(i),"Failed to create WebGL shader"),r.shaderSource(i,e),r.compileShader(i),!r.getShaderParameter(i,r.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${r.getShaderInfoLog(i)}`);return r.attachShader(t.h,i),i}function yp(t,e){const i=t.g,r=en(i.createVertexArray(),"Failed to create vertex array");i.bindVertexArray(r);const n=en(i.createBuffer(),"Failed to create buffer");i.bindBuffer(i.ARRAY_BUFFER,n),i.enableVertexAttribArray(t.O),i.vertexAttribPointer(t.O,2,i.FLOAT,!1,0,0),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),i.STATIC_DRAW);const s=en(i.createBuffer(),"Failed to create buffer");return i.bindBuffer(i.ARRAY_BUFFER,s),i.enableVertexAttribArray(t.L),i.vertexAttribPointer(t.L,2,i.FLOAT,!1,0,0),i.bufferData(i.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),i.STATIC_DRAW),i.bindBuffer(i.ARRAY_BUFFER,null),i.bindVertexArray(null),new yb(i,r,n,s)}function qu(t,e){if(t.g){if(e!==t.g)throw Error("Cannot change GL context once initialized")}else t.g=e}function Mb(t,e,i,r){return qu(t,e),t.h||(t.m(),t.D()),i?(t.u||(t.u=yp(t,!0)),i=t.u):(t.A||(t.A=yp(t,!1)),i=t.A),e.useProgram(t.h),i.bind(),t.l(),t=r(),i.g.bindVertexArray(null),t}function c1(t,e,i){return qu(t,e),t=en(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,i!=null?i:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,i!=null?i:e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),t}function h1(t,e,i){qu(t,e),t.B||(t.B=en(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,t.B),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0)}function Sb(t){var e;(e=t.g)==null||e.bindFramebuffer(t.g.FRAMEBUFFER,null)}var u1=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const t=this.g;if(this.h=en(t.createProgram(),"Failed to create WebGL program"),this.X=xp(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,t.VERTEX_SHADER),this.W=xp(this,this.H(),t.FRAGMENT_SHADER),t.linkProgram(this.h),!t.getProgramParameter(this.h,t.LINK_STATUS))throw Error(`Error during program linking: ${t.getProgramInfoLog(this.h)}`);this.O=t.getAttribLocation(this.h,"aVertex"),this.L=t.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const t=this.g;t.deleteProgram(this.h),t.deleteShader(this.X),t.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}};function wr(t,e){switch(e){case 0:return t.g.find((i=>i instanceof Uint8Array));case 1:return t.g.find((i=>i instanceof Float32Array));case 2:return t.g.find((i=>typeof WebGLTexture<"u"&&i instanceof WebGLTexture));default:throw Error(`Type is not supported: ${e}`)}}function Bh(t){var e=wr(t,1);if(!e){if(e=wr(t,0))e=new Float32Array(e).map((r=>r/255));else{e=new Float32Array(t.width*t.height);const r=Fs(t);var i=Ku(t);if(h1(i,r,d1(t)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){i=new Float32Array(t.width*t.height*4),r.readPixels(0,0,t.width,t.height,r.RGBA,r.FLOAT,i);for(let n=0,s=0;n<e.length;++n,s+=4)e[n]=i[s]}else r.readPixels(0,0,t.width,t.height,r.RED,r.FLOAT,e)}t.g.push(e)}return e}function d1(t){let e=wr(t,2);if(!e){const i=Fs(t);e=p1(t);const r=Bh(t),n=f1(t);i.texImage2D(i.TEXTURE_2D,0,n,t.width,t.height,0,i.RED,i.FLOAT,r),zh(t)}return e}function Fs(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.h||(t.h=en(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.h}function f1(t){if(t=Fs(t),!Ro)if(t.getExtension("EXT_color_buffer_float")&&t.getExtension("OES_texture_float_linear")&&t.getExtension("EXT_float_blend"))Ro=t.R32F;else{if(!t.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Ro=t.R16F}return Ro}function Ku(t){return t.l||(t.l=new u1),t.l}function p1(t){const e=Fs(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);let i=wr(t,2);return i||(i=c1(Ku(t),e,t.m?e.LINEAR:e.NEAREST),t.g.push(i),t.j=!0),e.bindTexture(e.TEXTURE_2D,i),i}function zh(t){t.h.bindTexture(t.h.TEXTURE_2D,null)}var Ro,Vt=class{constructor(t,e,i,r,n,s,a){this.g=t,this.m=e,this.j=i,this.canvas=r,this.l=n,this.width=s,this.height=a,this.j&&--Mp===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!wr(this,0)}ka(){return!!wr(this,1)}R(){return!!wr(this,2)}ja(){return(e=wr(t=this,0))||(e=Bh(t),e=new Uint8Array(e.map((i=>Math.round(255*i)))),t.g.push(e)),e;var t,e}ia(){return Bh(this)}N(){return d1(this)}clone(){const t=[];for(const e of this.g){let i;if(e instanceof Uint8Array)i=new Uint8Array(e);else if(e instanceof Float32Array)i=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{const r=Fs(this),n=Ku(this);r.activeTexture(r.TEXTURE1),i=c1(n,r,this.m?r.LINEAR:r.NEAREST),r.bindTexture(r.TEXTURE_2D,i);const s=f1(this);r.texImage2D(r.TEXTURE_2D,0,s,this.width,this.height,0,r.RED,r.FLOAT,null),r.bindTexture(r.TEXTURE_2D,null),h1(n,r,i),Mb(n,r,!1,(()=>{p1(this),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4),zh(this)})),Sb(n),zh(this)}}t.push(i)}return new Vt(t,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Fs(this).deleteTexture(wr(this,2)),Mp=-1}};Vt.prototype.close=Vt.prototype.close,Vt.prototype.clone=Vt.prototype.clone,Vt.prototype.getAsWebGLTexture=Vt.prototype.N,Vt.prototype.getAsFloat32Array=Vt.prototype.ia,Vt.prototype.getAsUint8Array=Vt.prototype.ja,Vt.prototype.hasWebGLTexture=Vt.prototype.R,Vt.prototype.hasFloat32Array=Vt.prototype.ka,Vt.prototype.hasUint8Array=Vt.prototype.Fa;var Mp=250;function qi(...t){return t.map((([e,i])=>({start:e,end:i})))}const bb=(function(t){return class extends t{Ja(){this.i._registerModelResourcesGraphService()}}})((Sp=class{constructor(t,e){this.l=!0,this.i=t,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",e!==void 0?this.i.canvas=e:o1()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(t){const e=await(await fetch(t)).arrayBuffer();t=!(t.endsWith(".pbtxt")||t.endsWith(".textproto")),this.setGraph(new Uint8Array(e),t)}setGraphFromString(t){this.setGraph(new TextEncoder().encode(t),!1)}setGraph(t,e){const i=t.length,r=this.i._malloc(i);this.i.HEAPU8.set(t,r),e?this.i._changeBinaryGraph(i,r):this.i._changeTextGraph(i,r),this.i._free(r)}configureAudio(t,e,i,r,n){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),xe(this,r||"input_audio",(s=>{xe(this,n=n||"audio_header",(a=>{this.i._configureAudio(s,a,t,e!=null?e:0,i)}))}))}setAutoResizeCanvas(t){this.l=t}setAutoRenderToScreen(t){this.i._setAutoRenderToScreen(t)}setGpuBufferVerticalFlip(t){this.i.gpuOriginForWebTexturesIsBottomLeft=t}ca(t){Ji(this,"__graph_config__",(e=>{t(e)})),xe(this,"__graph_config__",(e=>{this.i._getGraphConfig(e,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(t){this.i.errorListener=t}attachEmptyPacketListener(t,e){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[t]=e}addAudioToStream(t,e,i){this.addAudioToStreamWithShape(t,0,0,e,i)}addAudioToStreamWithShape(t,e,i,r,n){const s=4*t.length;this.h!==s&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(s),this.h=s),this.i.HEAPF32.set(t,this.g/4),xe(this,r,(a=>{this.i._addAudioToInputStream(this.g,e,i,a,n)}))}addGpuBufferToStream(t,e,i){xe(this,e,(r=>{const[n,s]=gp(this,t,r);this.i._addBoundTextureToStream(r,n,s,i)}))}addBoolToStream(t,e,i){xe(this,e,(r=>{this.i._addBoolToInputStream(t,r,i)}))}addDoubleToStream(t,e,i){xe(this,e,(r=>{this.i._addDoubleToInputStream(t,r,i)}))}addFloatToStream(t,e,i){xe(this,e,(r=>{this.i._addFloatToInputStream(t,r,i)}))}addIntToStream(t,e,i){xe(this,e,(r=>{this.i._addIntToInputStream(t,r,i)}))}addUintToStream(t,e,i){xe(this,e,(r=>{this.i._addUintToInputStream(t,r,i)}))}addStringToStream(t,e,i){xe(this,e,(r=>{xe(this,t,(n=>{this.i._addStringToInputStream(n,r,i)}))}))}addStringRecordToStream(t,e,i){xe(this,e,(r=>{_p(this,Object.keys(t),(n=>{_p(this,Object.values(t),(s=>{this.i._addFlatHashMapToInputStream(n,s,Object.keys(t).length,r,i)}))}))}))}addProtoToStream(t,e,i,r){xe(this,i,(n=>{xe(this,e,(s=>{const a=this.i._malloc(t.length);this.i.HEAPU8.set(t,a),this.i._addProtoToInputStream(a,t.length,s,n,r),this.i._free(a)}))}))}addEmptyPacketToStream(t,e){xe(this,t,(i=>{this.i._addEmptyPacketToInputStream(i,e)}))}addBoolVectorToStream(t,e,i){xe(this,e,(r=>{const n=this.i._allocateBoolVector(t.length);if(!n)throw Error("Unable to allocate new bool vector on heap.");for(const s of t)this.i._addBoolVectorEntry(n,s);this.i._addBoolVectorToInputStream(n,r,i)}))}addDoubleVectorToStream(t,e,i){xe(this,e,(r=>{const n=this.i._allocateDoubleVector(t.length);if(!n)throw Error("Unable to allocate new double vector on heap.");for(const s of t)this.i._addDoubleVectorEntry(n,s);this.i._addDoubleVectorToInputStream(n,r,i)}))}addFloatVectorToStream(t,e,i){xe(this,e,(r=>{const n=this.i._allocateFloatVector(t.length);if(!n)throw Error("Unable to allocate new float vector on heap.");for(const s of t)this.i._addFloatVectorEntry(n,s);this.i._addFloatVectorToInputStream(n,r,i)}))}addIntVectorToStream(t,e,i){xe(this,e,(r=>{const n=this.i._allocateIntVector(t.length);if(!n)throw Error("Unable to allocate new int vector on heap.");for(const s of t)this.i._addIntVectorEntry(n,s);this.i._addIntVectorToInputStream(n,r,i)}))}addUintVectorToStream(t,e,i){xe(this,e,(r=>{const n=this.i._allocateUintVector(t.length);if(!n)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of t)this.i._addUintVectorEntry(n,s);this.i._addUintVectorToInputStream(n,r,i)}))}addStringVectorToStream(t,e,i){xe(this,e,(r=>{const n=this.i._allocateStringVector(t.length);if(!n)throw Error("Unable to allocate new string vector on heap.");for(const s of t)xe(this,s,(a=>{this.i._addStringVectorEntry(n,a)}));this.i._addStringVectorToInputStream(n,r,i)}))}addBoolToInputSidePacket(t,e){xe(this,e,(i=>{this.i._addBoolToInputSidePacket(t,i)}))}addDoubleToInputSidePacket(t,e){xe(this,e,(i=>{this.i._addDoubleToInputSidePacket(t,i)}))}addFloatToInputSidePacket(t,e){xe(this,e,(i=>{this.i._addFloatToInputSidePacket(t,i)}))}addIntToInputSidePacket(t,e){xe(this,e,(i=>{this.i._addIntToInputSidePacket(t,i)}))}addUintToInputSidePacket(t,e){xe(this,e,(i=>{this.i._addUintToInputSidePacket(t,i)}))}addStringToInputSidePacket(t,e){xe(this,e,(i=>{xe(this,t,(r=>{this.i._addStringToInputSidePacket(r,i)}))}))}addProtoToInputSidePacket(t,e,i){xe(this,i,(r=>{xe(this,e,(n=>{const s=this.i._malloc(t.length);this.i.HEAPU8.set(t,s),this.i._addProtoToInputSidePacket(s,t.length,n,r),this.i._free(s)}))}))}addBoolVectorToInputSidePacket(t,e){xe(this,e,(i=>{const r=this.i._allocateBoolVector(t.length);if(!r)throw Error("Unable to allocate new bool vector on heap.");for(const n of t)this.i._addBoolVectorEntry(r,n);this.i._addBoolVectorToInputSidePacket(r,i)}))}addDoubleVectorToInputSidePacket(t,e){xe(this,e,(i=>{const r=this.i._allocateDoubleVector(t.length);if(!r)throw Error("Unable to allocate new double vector on heap.");for(const n of t)this.i._addDoubleVectorEntry(r,n);this.i._addDoubleVectorToInputSidePacket(r,i)}))}addFloatVectorToInputSidePacket(t,e){xe(this,e,(i=>{const r=this.i._allocateFloatVector(t.length);if(!r)throw Error("Unable to allocate new float vector on heap.");for(const n of t)this.i._addFloatVectorEntry(r,n);this.i._addFloatVectorToInputSidePacket(r,i)}))}addIntVectorToInputSidePacket(t,e){xe(this,e,(i=>{const r=this.i._allocateIntVector(t.length);if(!r)throw Error("Unable to allocate new int vector on heap.");for(const n of t)this.i._addIntVectorEntry(r,n);this.i._addIntVectorToInputSidePacket(r,i)}))}addUintVectorToInputSidePacket(t,e){xe(this,e,(i=>{const r=this.i._allocateUintVector(t.length);if(!r)throw Error("Unable to allocate new unsigned int vector on heap.");for(const n of t)this.i._addUintVectorEntry(r,n);this.i._addUintVectorToInputSidePacket(r,i)}))}addStringVectorToInputSidePacket(t,e){xe(this,e,(i=>{const r=this.i._allocateStringVector(t.length);if(!r)throw Error("Unable to allocate new string vector on heap.");for(const n of t)xe(this,n,(s=>{this.i._addStringVectorEntry(r,s)}));this.i._addStringVectorToInputSidePacket(r,i)}))}attachBoolListener(t,e){Ji(this,t,e),xe(this,t,(i=>{this.i._attachBoolListener(i)}))}attachBoolVectorListener(t,e){jr(this,t,e),xe(this,t,(i=>{this.i._attachBoolVectorListener(i)}))}attachIntListener(t,e){Ji(this,t,e),xe(this,t,(i=>{this.i._attachIntListener(i)}))}attachIntVectorListener(t,e){jr(this,t,e),xe(this,t,(i=>{this.i._attachIntVectorListener(i)}))}attachUintListener(t,e){Ji(this,t,e),xe(this,t,(i=>{this.i._attachUintListener(i)}))}attachUintVectorListener(t,e){jr(this,t,e),xe(this,t,(i=>{this.i._attachUintVectorListener(i)}))}attachDoubleListener(t,e){Ji(this,t,e),xe(this,t,(i=>{this.i._attachDoubleListener(i)}))}attachDoubleVectorListener(t,e){jr(this,t,e),xe(this,t,(i=>{this.i._attachDoubleVectorListener(i)}))}attachFloatListener(t,e){Ji(this,t,e),xe(this,t,(i=>{this.i._attachFloatListener(i)}))}attachFloatVectorListener(t,e){jr(this,t,e),xe(this,t,(i=>{this.i._attachFloatVectorListener(i)}))}attachStringListener(t,e){Ji(this,t,e),xe(this,t,(i=>{this.i._attachStringListener(i)}))}attachStringVectorListener(t,e){jr(this,t,e),xe(this,t,(i=>{this.i._attachStringVectorListener(i)}))}attachProtoListener(t,e,i){Ji(this,t,e),xe(this,t,(r=>{this.i._attachProtoListener(r,i||!1)}))}attachProtoVectorListener(t,e,i){jr(this,t,e),xe(this,t,(r=>{this.i._attachProtoVectorListener(r,i||!1)}))}attachAudioListener(t,e,i){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Ji(this,t,((r,n)=>{r=new Float32Array(r.buffer,r.byteOffset,r.length/4),e(r,n)})),xe(this,t,(r=>{this.i._attachAudioListener(r,i||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Sp{get ga(){return this.i}pa(t,e,i){xe(this,e,(r=>{const[n,s]=gp(this,t,r);this.ga._addBoundTextureAsImageToStream(r,n,s,i)}))}Z(t,e){Ji(this,t,e),xe(this,t,(i=>{this.ga._attachImageListener(i)}))}aa(t,e){jr(this,t,e),xe(this,t,(i=>{this.ga._attachImageVectorListener(i)}))}}));var Sp,Ki=class extends bb{};async function $e(t,e,i){var r;return(async function(n,s,a,o){return xb(n,s,a,o)})(t,(r=i.canvas)!=null?r:o1()?void 0:document.createElement("canvas"),e,i)}function m1(t,e,i,r){if(t.U){const s=new k0;if(i!=null&&i.regionOfInterest){if(!t.oa)throw Error("This task doesn't support region-of-interest.");var n=i.regionOfInterest;if(n.left>=n.right||n.top>=n.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(n.left<0||n.top<0||n.right>1||n.bottom>1)throw Error("Expected RectF values to be in [0,1].");be(s,1,(n.left+n.right)/2),be(s,2,(n.top+n.bottom)/2),be(s,4,n.right-n.left),be(s,3,n.bottom-n.top)}else be(s,1,.5),be(s,2,.5),be(s,4,1),be(s,3,1);if(i!=null&&i.rotationDegrees){if((i==null?void 0:i.rotationDegrees)%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(be(s,5,-Math.PI*i.rotationDegrees/180),(i==null?void 0:i.rotationDegrees)%180!=0){const[a,o]=l1(e);i=Tt(s,3)*o/a,n=Tt(s,4)*a/o,be(s,4,i),be(s,3,n)}}t.g.addProtoToStream(s.g(),"mediapipe.NormalizedRect",t.U,r)}t.g.pa(e,t.X,r!=null?r:performance.now()),t.finishProcessing()}function $i(t,e,i){var r;if((r=t.baseOptions)!=null&&r.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");m1(t,e,i,t.C+1)}function fr(t,e,i,r){var n;if(!((n=t.baseOptions)!=null&&n.g()))throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");m1(t,e,i,r)}function Os(t,e,i,r){var n=e.data;const s=e.width,a=s*(e=e.height);if((n instanceof Uint8Array||n instanceof Float32Array)&&n.length!==a)throw Error("Unsupported channel count: "+n.length/a);return t=new Vt([n],i,!1,t.g.i.canvas,t.P,s,e),r?t.clone():t}var Ai=class extends Oh{constructor(t,e,i,r){super(t),this.g=t,this.X=e,this.U=i,this.oa=r,this.P=new u1}l(t,e=!0){if("runningMode"in t&&rt(this.baseOptions,2,Da(!!t.runningMode&&t.runningMode!=="IMAGE")),t.canvas!==void 0&&this.g.i.canvas!==t.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(t,e)}close(){this.P.close(),super.close()}};Ai.prototype.close=Ai.prototype.close;var Ii=class extends Ai{constructor(t,e){super(new Ki(t,e),"image_in","norm_rect_in",!1),this.j={detections:[]},we(t=this.h=new Cl,0,1,e=new wt),be(this.h,2,.5),be(this.h,3,.3)}get baseOptions(){return Ze(this.h,wt,1)}set baseOptions(t){we(this.h,0,1,t)}o(t){var e,i;return"minDetectionConfidence"in t&&be(this.h,2,(e=t.minDetectionConfidence)!=null?e:.5),"minSuppressionThreshold"in t&&be(this.h,3,(i=t.minSuppressionThreshold)!=null?i:.3),this.l(t)}F(t,e){return this.j={detections:[]},$i(this,t,e),this.j}G(t,e,i){return this.j={detections:[]},fr(this,t,i,e),this.j}m(){var t=new Ri;Mt(t,"image_in"),Mt(t,"norm_rect_in"),et(t,"detections");const e=new Ci;ur(e,nb,this.h);const i=new fi;Ti(i,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),mt(i,"IMAGE:image_in"),mt(i,"NORM_RECT:norm_rect_in"),Xe(i,"DETECTIONS:detections"),i.o(e),Bi(t,i),this.g.attachProtoVectorListener("detections",((r,n)=>{for(const s of r)r=U0(s),this.j.detections.push(s1(r));ce(this,n)})),this.g.attachEmptyPacketListener("detections",(r=>{ce(this,r)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Ii.prototype.detectForVideo=Ii.prototype.G,Ii.prototype.detect=Ii.prototype.F,Ii.prototype.setOptions=Ii.prototype.o,Ii.createFromModelPath=async function(t,e){return $e(Ii,t,{baseOptions:{modelAssetPath:e}})},Ii.createFromModelBuffer=function(t,e){return $e(Ii,t,{baseOptions:{modelAssetBuffer:e}})},Ii.createFromOptions=function(t,e){return $e(Ii,t,e)};var $u=qi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Zu=qi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Ju=qi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),g1=qi([474,475],[475,476],[476,477],[477,474]),Qu=qi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),ed=qi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),_1=qi([469,470],[470,471],[471,472],[472,469]),td=qi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),v1=[...$u,...Zu,...Ju,...Qu,...ed,...td],x1=qi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function bp(t){t.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var bt=class extends Ai{constructor(t,e){super(new Ki(t,e),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,we(t=this.h=new H0,0,1,e=new wt),this.A=new z0,we(this.h,0,3,this.A),this.u=new Cl,we(this.h,0,2,this.u),Fr(this.u,4,1),be(this.u,2,.5),be(this.A,2,.5),be(this.h,4,.5)}get baseOptions(){return Ze(this.h,wt,1)}set baseOptions(t){we(this.h,0,1,t)}o(t){var e,i,r,n;return"numFaces"in t&&Fr(this.u,4,(e=t.numFaces)!=null?e:1),"minFaceDetectionConfidence"in t&&be(this.u,2,(i=t.minFaceDetectionConfidence)!=null?i:.5),"minTrackingConfidence"in t&&be(this.h,4,(r=t.minTrackingConfidence)!=null?r:.5),"minFacePresenceConfidence"in t&&be(this.A,2,(n=t.minFacePresenceConfidence)!=null?n:.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in t&&(this.outputFacialTransformationMatrixes=!!t.outputFacialTransformationMatrixes),this.l(t)}F(t,e){return bp(this),$i(this,t,e),this.j}G(t,e,i){return bp(this),fr(this,t,i,e),this.j}m(){var t=new Ri;Mt(t,"image_in"),Mt(t,"norm_rect"),et(t,"face_landmarks");const e=new Ci;ur(e,ab,this.h);const i=new fi;Ti(i,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),mt(i,"IMAGE:image_in"),mt(i,"NORM_RECT:norm_rect"),Xe(i,"NORM_LANDMARKS:face_landmarks"),i.o(e),Bi(t,i),this.g.attachProtoVectorListener("face_landmarks",((r,n)=>{for(const s of r)r=Ya(s),this.j.faceLandmarks.push(Rl(r));ce(this,n)})),this.g.attachEmptyPacketListener("face_landmarks",(r=>{ce(this,r)})),this.outputFaceBlendshapes&&(et(t,"blendshapes"),Xe(i,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((r,n)=>{var s;if(this.outputFaceBlendshapes)for(const a of r)r=Al(a),this.j.faceBlendshapes.push(Yu((s=r.g())!=null?s:[]));ce(this,n)})),this.g.attachEmptyPacketListener("blendshapes",(r=>{ce(this,r)}))),this.outputFacialTransformationMatrixes&&(et(t,"face_geometry"),Xe(i,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((r,n)=>{var s,a,o,l,c;if(this.outputFacialTransformationMatrixes)for(const h of r)(r=Ze(r=sb(h),$S,2))&&this.j.facialTransformationMatrixes.push({rows:(a=(s=Fi(r,1))!=null?s:0)!=null?a:0,columns:(l=(o=Fi(r,2))!=null?o:0)!=null?l:0,data:(c=wn(r,3,sr,bn()).slice())!=null?c:[]});ce(this,n)})),this.g.attachEmptyPacketListener("face_geometry",(r=>{ce(this,r)}))),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};bt.prototype.detectForVideo=bt.prototype.G,bt.prototype.detect=bt.prototype.F,bt.prototype.setOptions=bt.prototype.o,bt.createFromModelPath=function(t,e){return $e(bt,t,{baseOptions:{modelAssetPath:e}})},bt.createFromModelBuffer=function(t,e){return $e(bt,t,{baseOptions:{modelAssetBuffer:e}})},bt.createFromOptions=function(t,e){return $e(bt,t,e)},bt.FACE_LANDMARKS_LIPS=$u,bt.FACE_LANDMARKS_LEFT_EYE=Zu,bt.FACE_LANDMARKS_LEFT_EYEBROW=Ju,bt.FACE_LANDMARKS_LEFT_IRIS=g1,bt.FACE_LANDMARKS_RIGHT_EYE=Qu,bt.FACE_LANDMARKS_RIGHT_EYEBROW=ed,bt.FACE_LANDMARKS_RIGHT_IRIS=_1,bt.FACE_LANDMARKS_FACE_OVAL=td,bt.FACE_LANDMARKS_CONTOURS=v1,bt.FACE_LANDMARKS_TESSELATION=x1;var id=qi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function wp(t){t.gestures=[],t.landmarks=[],t.worldLandmarks=[],t.handedness=[]}function Ep(t){return t.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:t.gestures,landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handedness:t.handedness,handednesses:t.handedness}}function Tp(t,e=!0){var n,s,a,o,l,c;const i=[];for(const h of t){var r=Al(h);t=[];for(const u of r.g())r=e&&Fi(u,1)!=null?(n=Fi(u,1))!=null?n:0:-1,t.push({score:(s=Tt(u,2))!=null?s:0,index:r,categoryName:(o=(a=jt(vt(u,3)))!=null?a:"")!=null?o:"",displayName:(c=(l=jt(vt(u,4)))!=null?l:"")!=null?c:""});i.push(t)}return i}var vi=class extends Ai{constructor(t,e){super(new Ki(t,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],we(t=this.j=new W0,0,1,e=new wt),this.u=new Gu,we(this.j,0,2,this.u),this.D=new Vu,we(this.u,0,3,this.D),this.A=new G0,we(this.u,0,2,this.A),this.h=new ob,we(this.j,0,3,this.h),be(this.A,2,.5),be(this.u,4,.5),be(this.D,2,.5)}get baseOptions(){return Ze(this.j,wt,1)}set baseOptions(t){we(this.j,0,1,t)}o(t){var l,c,h,u;var e,i,r,n;if(Fr(this.A,3,(l=t.numHands)!=null?l:1),"minHandDetectionConfidence"in t&&be(this.A,2,(c=t.minHandDetectionConfidence)!=null?c:.5),"minTrackingConfidence"in t&&be(this.u,4,(h=t.minTrackingConfidence)!=null?h:.5),"minHandPresenceConfidence"in t&&be(this.D,2,(u=t.minHandPresenceConfidence)!=null?u:.5),t.cannedGesturesClassifierOptions){var s=new os,a=s,o=Fh(t.cannedGesturesClassifierOptions,(e=Ze(this.h,os,3))==null?void 0:e.l());we(a,0,2,o),we(this.h,0,3,s)}else t.cannedGesturesClassifierOptions===void 0&&((i=Ze(this.h,os,3))==null||i.g());return t.customGesturesClassifierOptions?(we(a=s=new os,0,2,o=Fh(t.customGesturesClassifierOptions,(r=Ze(this.h,os,4))==null?void 0:r.l())),we(this.h,0,4,s)):t.customGesturesClassifierOptions===void 0&&((n=Ze(this.h,os,4))==null||n.g()),this.l(t)}Ha(t,e){return wp(this),$i(this,t,e),Ep(this)}Ia(t,e,i){return wp(this),fr(this,t,i,e),Ep(this)}m(){var t=new Ri;Mt(t,"image_in"),Mt(t,"norm_rect"),et(t,"hand_gestures"),et(t,"hand_landmarks"),et(t,"world_hand_landmarks"),et(t,"handedness");const e=new Ci;ur(e,lb,this.j);const i=new fi;Ti(i,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),mt(i,"IMAGE:image_in"),mt(i,"NORM_RECT:norm_rect"),Xe(i,"HAND_GESTURES:hand_gestures"),Xe(i,"LANDMARKS:hand_landmarks"),Xe(i,"WORLD_LANDMARKS:world_hand_landmarks"),Xe(i,"HANDEDNESS:handedness"),i.o(e),Bi(t,i),this.g.attachProtoVectorListener("hand_landmarks",((r,n)=>{var s,a,o,l;for(const c of r){r=Ya(c);const h=[];for(const u of kr(r,N0,1))h.push({x:(s=Tt(u,1))!=null?s:0,y:(a=Tt(u,2))!=null?a:0,z:(o=Tt(u,3))!=null?o:0,visibility:(l=Tt(u,4))!=null?l:0});this.landmarks.push(h)}ce(this,n)})),this.g.attachEmptyPacketListener("hand_landmarks",(r=>{ce(this,r)})),this.g.attachProtoVectorListener("world_hand_landmarks",((r,n)=>{var s,a,o,l;for(const c of r){r=ys(c);const h=[];for(const u of kr(r,D0,1))h.push({x:(s=Tt(u,1))!=null?s:0,y:(a=Tt(u,2))!=null?a:0,z:(o=Tt(u,3))!=null?o:0,visibility:(l=Tt(u,4))!=null?l:0});this.worldLandmarks.push(h)}ce(this,n)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(r=>{ce(this,r)})),this.g.attachProtoVectorListener("hand_gestures",((r,n)=>{this.gestures.push(...Tp(r,!1)),ce(this,n)})),this.g.attachEmptyPacketListener("hand_gestures",(r=>{ce(this,r)})),this.g.attachProtoVectorListener("handedness",((r,n)=>{this.handedness.push(...Tp(r)),ce(this,n)})),this.g.attachEmptyPacketListener("handedness",(r=>{ce(this,r)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};function Ap(t){return{landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handednesses:t.handedness,handedness:t.handedness}}vi.prototype.recognizeForVideo=vi.prototype.Ia,vi.prototype.recognize=vi.prototype.Ha,vi.prototype.setOptions=vi.prototype.o,vi.createFromModelPath=function(t,e){return $e(vi,t,{baseOptions:{modelAssetPath:e}})},vi.createFromModelBuffer=function(t,e){return $e(vi,t,{baseOptions:{modelAssetBuffer:e}})},vi.createFromOptions=function(t,e){return $e(vi,t,e)},vi.HAND_CONNECTIONS=id;var ri=class extends Ai{constructor(t,e){super(new Ki(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],we(t=this.h=new Gu,0,1,e=new wt),this.u=new Vu,we(this.h,0,3,this.u),this.j=new G0,we(this.h,0,2,this.j),Fr(this.j,3,1),be(this.j,2,.5),be(this.u,2,.5),be(this.h,4,.5)}get baseOptions(){return Ze(this.h,wt,1)}set baseOptions(t){we(this.h,0,1,t)}o(t){var e,i,r,n;return"numHands"in t&&Fr(this.j,3,(e=t.numHands)!=null?e:1),"minHandDetectionConfidence"in t&&be(this.j,2,(i=t.minHandDetectionConfidence)!=null?i:.5),"minTrackingConfidence"in t&&be(this.h,4,(r=t.minTrackingConfidence)!=null?r:.5),"minHandPresenceConfidence"in t&&be(this.u,2,(n=t.minHandPresenceConfidence)!=null?n:.5),this.l(t)}F(t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],$i(this,t,e),Ap(this)}G(t,e,i){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],fr(this,t,i,e),Ap(this)}m(){var t=new Ri;Mt(t,"image_in"),Mt(t,"norm_rect"),et(t,"hand_landmarks"),et(t,"world_hand_landmarks"),et(t,"handedness");const e=new Ci;ur(e,cb,this.h);const i=new fi;Ti(i,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),mt(i,"IMAGE:image_in"),mt(i,"NORM_RECT:norm_rect"),Xe(i,"LANDMARKS:hand_landmarks"),Xe(i,"WORLD_LANDMARKS:world_hand_landmarks"),Xe(i,"HANDEDNESS:handedness"),i.o(e),Bi(t,i),this.g.attachProtoVectorListener("hand_landmarks",((r,n)=>{for(const s of r)r=Ya(s),this.landmarks.push(Rl(r));ce(this,n)})),this.g.attachEmptyPacketListener("hand_landmarks",(r=>{ce(this,r)})),this.g.attachProtoVectorListener("world_hand_landmarks",((r,n)=>{for(const s of r)r=ys(s),this.worldLandmarks.push(Aa(r));ce(this,n)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(r=>{ce(this,r)})),this.g.attachProtoVectorListener("handedness",((r,n)=>{var l,c,h,u,d,f,g;var s=this.handedness,a=s.push;const o=[];for(const v of r){r=Al(v);const m=[];for(const p of r.g())m.push({score:(l=Tt(p,2))!=null?l:0,index:(h=(c=Fi(p,1))!=null?c:0)!=null?h:-1,categoryName:(d=(u=jt(vt(p,3)))!=null?u:"")!=null?d:"",displayName:(g=(f=jt(vt(p,4)))!=null?f:"")!=null?g:""});o.push(m)}a.call(s,...o),ce(this,n)})),this.g.attachEmptyPacketListener("handedness",(r=>{ce(this,r)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};ri.prototype.detectForVideo=ri.prototype.G,ri.prototype.detect=ri.prototype.F,ri.prototype.setOptions=ri.prototype.o,ri.createFromModelPath=function(t,e){return $e(ri,t,{baseOptions:{modelAssetPath:e}})},ri.createFromModelBuffer=function(t,e){return $e(ri,t,{baseOptions:{modelAssetBuffer:e}})},ri.createFromOptions=function(t,e){return $e(ri,t,e)},ri.HAND_CONNECTIONS=id;var y1=qi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function Cp(t){t.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Rp(t){try{if(!t.D)return t.h;t.D(t.h)}finally{Ll(t)}}function Po(t,e){t=Ya(t),e.push(Rl(t))}var dt=class extends Ai{constructor(t,e){super(new Ki(t,e),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,we(t=this.j=new K0,0,1,e=new wt),this.I=new Vu,we(this.j,0,2,this.I),this.W=new hb,we(this.j,0,3,this.W),this.u=new Cl,we(this.j,0,4,this.u),this.O=new z0,we(this.j,0,5,this.O),this.A=new Y0,we(this.j,0,6,this.A),this.M=new q0,we(this.j,0,7,this.M),be(this.u,2,.5),be(this.u,3,.3),be(this.O,2,.5),be(this.A,2,.5),be(this.A,3,.3),be(this.M,2,.5),be(this.I,2,.5)}get baseOptions(){return Ze(this.j,wt,1)}set baseOptions(t){we(this.j,0,1,t)}o(t){var e,i,r,n,s,a,o;return"minFaceDetectionConfidence"in t&&be(this.u,2,(e=t.minFaceDetectionConfidence)!=null?e:.5),"minFaceSuppressionThreshold"in t&&be(this.u,3,(i=t.minFaceSuppressionThreshold)!=null?i:.3),"minFacePresenceConfidence"in t&&be(this.O,2,(r=t.minFacePresenceConfidence)!=null?r:.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"minPoseDetectionConfidence"in t&&be(this.A,2,(n=t.minPoseDetectionConfidence)!=null?n:.5),"minPoseSuppressionThreshold"in t&&be(this.A,3,(s=t.minPoseSuppressionThreshold)!=null?s:.3),"minPosePresenceConfidence"in t&&be(this.M,2,(a=t.minPosePresenceConfidence)!=null?a:.5),"outputPoseSegmentationMasks"in t&&(this.outputPoseSegmentationMasks=!!t.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in t&&be(this.I,2,(o=t.minHandLandmarksConfidence)!=null?o:.5),this.l(t)}F(t,e,i){const r=typeof e!="function"?e:{};return this.D=typeof e=="function"?e:i,Cp(this),$i(this,t,r),Rp(this)}G(t,e,i,r){const n=typeof i!="function"?i:{};return this.D=typeof i=="function"?i:r,Cp(this),fr(this,t,n,e),Rp(this)}m(){var t=new Ri;Mt(t,"input_frames_image"),et(t,"pose_landmarks"),et(t,"pose_world_landmarks"),et(t,"face_landmarks"),et(t,"left_hand_landmarks"),et(t,"left_hand_world_landmarks"),et(t,"right_hand_landmarks"),et(t,"right_hand_world_landmarks");const e=new Ci,i=new Qf;Ti(i,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(n,s){if(s!=null)if(Array.isArray(s))rt(n,2,ml(s,0,Na));else{if(!(typeof s=="string"||s instanceof ar||lu(s)))throw Error("invalid value in Any.value field: "+s+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");$r(n,2,hu(s,!1),Nn())}})(i,this.j.g());const r=new fi;Ti(r,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),wu(r,8,Qf,i),mt(r,"IMAGE:input_frames_image"),Xe(r,"POSE_LANDMARKS:pose_landmarks"),Xe(r,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),Xe(r,"FACE_LANDMARKS:face_landmarks"),Xe(r,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),Xe(r,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),Xe(r,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),Xe(r,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),r.o(e),Bi(t,r),Pl(this,t),this.g.attachProtoListener("pose_landmarks",((n,s)=>{Po(n,this.h.poseLandmarks),ce(this,s)})),this.g.attachEmptyPacketListener("pose_landmarks",(n=>{ce(this,n)})),this.g.attachProtoListener("pose_world_landmarks",((n,s)=>{var a=this.h.poseWorldLandmarks;n=ys(n),a.push(Aa(n)),ce(this,s)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(n=>{ce(this,n)})),this.outputPoseSegmentationMasks&&(Xe(r,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),ks(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((n,s)=>{this.h.poseSegmentationMasks=[Os(this,n,!0,!this.D)],ce(this,s)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(n=>{this.h.poseSegmentationMasks=[],ce(this,n)}))),this.g.attachProtoListener("face_landmarks",((n,s)=>{Po(n,this.h.faceLandmarks),ce(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(n=>{ce(this,n)})),this.outputFaceBlendshapes&&(et(t,"extra_blendshapes"),Xe(r,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((n,s)=>{var o;var a=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(n=Al(n),a.push(Yu((o=n.g())!=null?o:[]))),ce(this,s)})),this.g.attachEmptyPacketListener("extra_blendshapes",(n=>{ce(this,n)}))),this.g.attachProtoListener("left_hand_landmarks",((n,s)=>{Po(n,this.h.leftHandLandmarks),ce(this,s)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(n=>{ce(this,n)})),this.g.attachProtoListener("left_hand_world_landmarks",((n,s)=>{var a=this.h.leftHandWorldLandmarks;n=ys(n),a.push(Aa(n)),ce(this,s)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(n=>{ce(this,n)})),this.g.attachProtoListener("right_hand_landmarks",((n,s)=>{Po(n,this.h.rightHandLandmarks),ce(this,s)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(n=>{ce(this,n)})),this.g.attachProtoListener("right_hand_world_landmarks",((n,s)=>{var a=this.h.rightHandWorldLandmarks;n=ys(n),a.push(Aa(n)),ce(this,s)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(n=>{ce(this,n)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};dt.prototype.detectForVideo=dt.prototype.G,dt.prototype.detect=dt.prototype.F,dt.prototype.setOptions=dt.prototype.o,dt.createFromModelPath=function(t,e){return $e(dt,t,{baseOptions:{modelAssetPath:e}})},dt.createFromModelBuffer=function(t,e){return $e(dt,t,{baseOptions:{modelAssetBuffer:e}})},dt.createFromOptions=function(t,e){return $e(dt,t,e)},dt.HAND_CONNECTIONS=id,dt.POSE_CONNECTIONS=y1,dt.FACE_LANDMARKS_LIPS=$u,dt.FACE_LANDMARKS_LEFT_EYE=Zu,dt.FACE_LANDMARKS_LEFT_EYEBROW=Ju,dt.FACE_LANDMARKS_LEFT_IRIS=g1,dt.FACE_LANDMARKS_RIGHT_EYE=Qu,dt.FACE_LANDMARKS_RIGHT_EYEBROW=ed,dt.FACE_LANDMARKS_RIGHT_IRIS=_1,dt.FACE_LANDMARKS_FACE_OVAL=td,dt.FACE_LANDMARKS_CONTOURS=v1,dt.FACE_LANDMARKS_TESSELATION=x1;var Ui=class extends Ai{constructor(t,e){super(new Ki(t,e),"input_image","norm_rect",!0),this.j={classifications:[]},we(t=this.h=new $0,0,1,e=new wt)}get baseOptions(){return Ze(this.h,wt,1)}set baseOptions(t){we(this.h,0,1,t)}o(t){return we(this.h,0,2,Fh(t,Ze(this.h,zu,2))),this.l(t)}sa(t,e){return this.j={classifications:[]},$i(this,t,e),this.j}ta(t,e,i){return this.j={classifications:[]},fr(this,t,i,e),this.j}m(){var t=new Ri;Mt(t,"input_image"),Mt(t,"norm_rect"),et(t,"classifications");const e=new Ci;ur(e,ub,this.h);const i=new fi;Ti(i,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),mt(i,"IMAGE:input_image"),mt(i,"NORM_RECT:norm_rect"),Xe(i,"CLASSIFICATIONS:classifications"),i.o(e),Bi(t,i),this.g.attachProtoListener("classifications",((r,n)=>{this.j=_b(QS(r)),ce(this,n)})),this.g.attachEmptyPacketListener("classifications",(r=>{ce(this,r)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Ui.prototype.classifyForVideo=Ui.prototype.ta,Ui.prototype.classify=Ui.prototype.sa,Ui.prototype.setOptions=Ui.prototype.o,Ui.createFromModelPath=function(t,e){return $e(Ui,t,{baseOptions:{modelAssetPath:e}})},Ui.createFromModelBuffer=function(t,e){return $e(Ui,t,{baseOptions:{modelAssetBuffer:e}})},Ui.createFromOptions=function(t,e){return $e(Ui,t,e)};var xi=class extends Ai{constructor(t,e){super(new Ki(t,e),"image_in","norm_rect",!0),this.h=new Z0,this.embeddings={embeddings:[]},we(t=this.h,0,1,e=new wt)}get baseOptions(){return Ze(this.h,wt,1)}set baseOptions(t){we(this.h,0,1,t)}o(t){var e=this.h,i=Ze(this.h,lp,2);return i=i?i.clone():new lp,t.l2Normalize!==void 0?rt(i,1,Da(t.l2Normalize)):"l2Normalize"in t&&rt(i,1),t.quantize!==void 0?rt(i,2,Da(t.quantize)):"quantize"in t&&rt(i,2),we(e,0,2,i),this.l(t)}za(t,e){return $i(this,t,e),this.embeddings}Aa(t,e,i){return fr(this,t,i,e),this.embeddings}m(){var t=new Ri;Mt(t,"image_in"),Mt(t,"norm_rect"),et(t,"embeddings_out");const e=new Ci;ur(e,db,this.h);const i=new fi;Ti(i,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),mt(i,"IMAGE:image_in"),mt(i,"NORM_RECT:norm_rect"),Xe(i,"EMBEDDINGS:embeddings_out"),i.o(e),Bi(t,i),this.g.attachProtoListener("embeddings_out",((r,n)=>{r=ib(r),this.embeddings=(function(s){var a;return{embeddings:kr(s,tb,1).map((o=>{var d,f,g,v,m;var l,c;const h={headIndex:(f=(d=Fi(o,3))!=null?d:0)!=null?f:-1,headName:(v=(g=jt(vt(o,4)))!=null?g:"")!=null?v:""};var u=o.v;return $g(u,0|u[ge],op,fc(o,1))!==void 0?(o=wn(o=Ze(o,op,fc(o,1),void 0),1,sr,bn()),h.floatEmbedding=o.slice()):(u=new Uint8Array(0),h.quantizedEmbedding=(m=(c=(l=Ze(o,eb,fc(o,2),void 0))==null?void 0:l.na())==null?void 0:c.h())!=null?m:u),h})),timestampMs:n1((a=vt(s,2,void 0,void 0,$o))!=null?a:Xg)}})(r),ce(this,n)})),this.g.attachEmptyPacketListener("embeddings_out",(r=>{ce(this,r)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};xi.cosineSimilarity=function(t,e){if(t.floatEmbedding&&e.floatEmbedding)t=pp(t.floatEmbedding,e.floatEmbedding);else{if(!t.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");t=pp(fp(t.quantizedEmbedding),fp(e.quantizedEmbedding))}return t},xi.prototype.embedForVideo=xi.prototype.Aa,xi.prototype.embed=xi.prototype.za,xi.prototype.setOptions=xi.prototype.o,xi.createFromModelPath=function(t,e){return $e(xi,t,{baseOptions:{modelAssetPath:e}})},xi.createFromModelBuffer=function(t,e){return $e(xi,t,{baseOptions:{modelAssetBuffer:e}})},xi.createFromOptions=function(t,e){return $e(xi,t,e)};var Hh=class{constructor(t,e,i){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=i}close(){var t,e;(t=this.confidenceMasks)==null||t.forEach((i=>{i.close()})),(e=this.categoryMask)==null||e.close()}};function wb(t){var n;var e,i;const r=(function(s){return kr(s,fi,1)})(t.ca()).filter((s=>{var a;return((a=jt(vt(s,1)))!=null?a:"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")}));if(t.u=[],r.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");r.length===1&&((n=(i=(e=Ze(r[0],Ci,7))==null?void 0:e.j())==null?void 0:i.g())!=null?n:new Map).forEach(((s,a)=>{var o;t.u[Number(a)]=(o=jt(vt(s,1)))!=null?o:""}))}function Pp(t){t.categoryMask=void 0,t.confidenceMasks=void 0,t.qualityScores=void 0}function Lp(t){try{const e=new Hh(t.confidenceMasks,t.categoryMask,t.qualityScores);if(!t.j)return e;t.j(e)}finally{Ll(t)}}Hh.prototype.close=Hh.prototype.close;var ci=class extends Ai{constructor(t,e){super(new Ki(t,e),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new ju,this.A=new J0,we(this.h,0,3,this.A),we(t=this.h,0,1,e=new wt)}get baseOptions(){return Ze(this.h,wt,1)}set baseOptions(t){we(this.h,0,1,t)}o(t){var e,i;return t.displayNamesLocale!==void 0?rt(this.h,2,Wa(t.displayNamesLocale)):"displayNamesLocale"in t&&rt(this.h,2),"outputCategoryMask"in t&&(this.outputCategoryMask=(e=t.outputCategoryMask)!=null?e:!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=(i=t.outputConfidenceMasks)!=null?i:!0),super.l(t)}L(){wb(this)}segment(t,e,i){const r=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:i,Pp(this),$i(this,t,r),Lp(this)}La(t,e,i,r){const n=typeof i!="function"?i:{};return this.j=typeof i=="function"?i:r,Pp(this),fr(this,t,n,e),Lp(this)}Da(){return this.u}m(){var t=new Ri;Mt(t,"image_in"),Mt(t,"norm_rect");const e=new Ci;ur(e,e1,this.h);const i=new fi;Ti(i,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),mt(i,"IMAGE:image_in"),mt(i,"NORM_RECT:norm_rect"),i.o(e),Bi(t,i),Pl(this,t),this.outputConfidenceMasks&&(et(t,"confidence_masks"),Xe(i,"CONFIDENCE_MASKS:confidence_masks"),ks(this,"confidence_masks"),this.g.aa("confidence_masks",((r,n)=>{this.confidenceMasks=r.map((s=>Os(this,s,!0,!this.j))),ce(this,n)})),this.g.attachEmptyPacketListener("confidence_masks",(r=>{this.confidenceMasks=[],ce(this,r)}))),this.outputCategoryMask&&(et(t,"category_mask"),Xe(i,"CATEGORY_MASK:category_mask"),ks(this,"category_mask"),this.g.Z("category_mask",((r,n)=>{this.categoryMask=Os(this,r,!1,!this.j),ce(this,n)})),this.g.attachEmptyPacketListener("category_mask",(r=>{this.categoryMask=void 0,ce(this,r)}))),et(t,"quality_scores"),Xe(i,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((r,n)=>{this.qualityScores=r,ce(this,n)})),this.g.attachEmptyPacketListener("quality_scores",(r=>{this.categoryMask=void 0,ce(this,r)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};ci.prototype.getLabels=ci.prototype.Da,ci.prototype.segmentForVideo=ci.prototype.La,ci.prototype.segment=ci.prototype.segment,ci.prototype.setOptions=ci.prototype.o,ci.createFromModelPath=function(t,e){return $e(ci,t,{baseOptions:{modelAssetPath:e}})},ci.createFromModelBuffer=function(t,e){return $e(ci,t,{baseOptions:{modelAssetBuffer:e}})},ci.createFromOptions=function(t,e){return $e(ci,t,e)};var Vh=class{constructor(t,e,i){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=i}close(){var t,e;(t=this.confidenceMasks)==null||t.forEach((i=>{i.close()})),(e=this.categoryMask)==null||e.close()}};Vh.prototype.close=Vh.prototype.close;var Qi=class extends Ai{constructor(t,e){super(new Ki(t,e),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new ju,this.u=new J0,we(this.h,0,3,this.u),we(t=this.h,0,1,e=new wt)}get baseOptions(){return Ze(this.h,wt,1)}set baseOptions(t){we(this.h,0,1,t)}o(t){var e,i;return"outputCategoryMask"in t&&(this.outputCategoryMask=(e=t.outputCategoryMask)!=null?e:!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=(i=t.outputConfidenceMasks)!=null?i:!0),super.l(t)}segment(t,e,i,r){const n=typeof i!="function"?i:{};if(this.j=typeof i=="function"?i:r,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,i=this.C+1,r=new t1,e.keypoint&&e.scribble)throw Error("Cannot provide both keypoint and scribble.");if(e.keypoint){var s=new _c;$r(s,3,Da(!0),!1),$r(s,1,xa(e.keypoint.x),0),$r(s,2,xa(e.keypoint.y),0),Ea(r,1,kh,s)}else{if(!e.scribble)throw Error("Must provide either a keypoint or a scribble.");{const o=new pb;for(s of e.scribble)$r(e=new _c,3,Da(!0),!1),$r(e,1,xa(s.x),0),$r(e,2,xa(s.y),0),wu(o,1,_c,e);Ea(r,2,kh,o)}}this.g.addProtoToStream(r.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",i),$i(this,t,n);e:{try{const o=new Vh(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var a=o;break e}this.j(o)}finally{Ll(this)}a=void 0}return a}m(){var t=new Ri;Mt(t,"image_in"),Mt(t,"roi_in"),Mt(t,"norm_rect_in");const e=new Ci;ur(e,e1,this.h);const i=new fi;Ti(i,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),mt(i,"IMAGE:image_in"),mt(i,"ROI:roi_in"),mt(i,"NORM_RECT:norm_rect_in"),i.o(e),Bi(t,i),Pl(this,t),this.outputConfidenceMasks&&(et(t,"confidence_masks"),Xe(i,"CONFIDENCE_MASKS:confidence_masks"),ks(this,"confidence_masks"),this.g.aa("confidence_masks",((r,n)=>{this.confidenceMasks=r.map((s=>Os(this,s,!0,!this.j))),ce(this,n)})),this.g.attachEmptyPacketListener("confidence_masks",(r=>{this.confidenceMasks=[],ce(this,r)}))),this.outputCategoryMask&&(et(t,"category_mask"),Xe(i,"CATEGORY_MASK:category_mask"),ks(this,"category_mask"),this.g.Z("category_mask",((r,n)=>{this.categoryMask=Os(this,r,!1,!this.j),ce(this,n)})),this.g.attachEmptyPacketListener("category_mask",(r=>{this.categoryMask=void 0,ce(this,r)}))),et(t,"quality_scores"),Xe(i,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((r,n)=>{this.qualityScores=r,ce(this,n)})),this.g.attachEmptyPacketListener("quality_scores",(r=>{this.categoryMask=void 0,ce(this,r)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Qi.prototype.segment=Qi.prototype.segment,Qi.prototype.setOptions=Qi.prototype.o,Qi.createFromModelPath=function(t,e){return $e(Qi,t,{baseOptions:{modelAssetPath:e}})},Qi.createFromModelBuffer=function(t,e){return $e(Qi,t,{baseOptions:{modelAssetBuffer:e}})},Qi.createFromOptions=function(t,e){return $e(Qi,t,e)};var Di=class extends Ai{constructor(t,e){super(new Ki(t,e),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},we(t=this.h=new i1,0,1,e=new wt)}get baseOptions(){return Ze(this.h,wt,1)}set baseOptions(t){we(this.h,0,1,t)}o(t){return t.displayNamesLocale!==void 0?rt(this.h,2,Wa(t.displayNamesLocale)):"displayNamesLocale"in t&&rt(this.h,2),t.maxResults!==void 0?Fr(this.h,3,t.maxResults):"maxResults"in t&&rt(this.h,3),t.scoreThreshold!==void 0?be(this.h,4,t.scoreThreshold):"scoreThreshold"in t&&rt(this.h,4),t.categoryAllowlist!==void 0?Jo(this.h,5,t.categoryAllowlist):"categoryAllowlist"in t&&rt(this.h,5),t.categoryDenylist!==void 0?Jo(this.h,6,t.categoryDenylist):"categoryDenylist"in t&&rt(this.h,6),this.l(t)}F(t,e){return this.j={detections:[]},$i(this,t,e),this.j}G(t,e,i){return this.j={detections:[]},fr(this,t,i,e),this.j}m(){var t=new Ri;Mt(t,"input_frame_gpu"),Mt(t,"norm_rect"),et(t,"detections");const e=new Ci;ur(e,mb,this.h);const i=new fi;Ti(i,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),mt(i,"IMAGE:input_frame_gpu"),mt(i,"NORM_RECT:norm_rect"),Xe(i,"DETECTIONS:detections"),i.o(e),Bi(t,i),this.g.attachProtoVectorListener("detections",((r,n)=>{for(const s of r)r=U0(s),this.j.detections.push(s1(r));ce(this,n)})),this.g.attachEmptyPacketListener("detections",(r=>{ce(this,r)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Di.prototype.detectForVideo=Di.prototype.G,Di.prototype.detect=Di.prototype.F,Di.prototype.setOptions=Di.prototype.o,Di.createFromModelPath=async function(t,e){return $e(Di,t,{baseOptions:{modelAssetPath:e}})},Di.createFromModelBuffer=function(t,e){return $e(Di,t,{baseOptions:{modelAssetBuffer:e}})},Di.createFromOptions=function(t,e){return $e(Di,t,e)};var Gh=class{constructor(t,e,i){this.landmarks=t,this.worldLandmarks=e,this.segmentationMasks=i}close(){var t;(t=this.segmentationMasks)==null||t.forEach((e=>{e.close()}))}};function Ip(t){t.landmarks=[],t.worldLandmarks=[],t.segmentationMasks=void 0}function Up(t){try{const e=new Gh(t.landmarks,t.worldLandmarks,t.segmentationMasks);if(!t.u)return e;t.u(e)}finally{Ll(t)}}Gh.prototype.close=Gh.prototype.close;var yi=class extends Ai{constructor(t,e){super(new Ki(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,we(t=this.h=new r1,0,1,e=new wt),this.A=new q0,we(this.h,0,3,this.A),this.j=new Y0,we(this.h,0,2,this.j),Fr(this.j,4,1),be(this.j,2,.5),be(this.A,2,.5),be(this.h,4,.5)}get baseOptions(){return Ze(this.h,wt,1)}set baseOptions(t){we(this.h,0,1,t)}o(t){var e,i,r,n,s;return"numPoses"in t&&Fr(this.j,4,(e=t.numPoses)!=null?e:1),"minPoseDetectionConfidence"in t&&be(this.j,2,(i=t.minPoseDetectionConfidence)!=null?i:.5),"minTrackingConfidence"in t&&be(this.h,4,(r=t.minTrackingConfidence)!=null?r:.5),"minPosePresenceConfidence"in t&&be(this.A,2,(n=t.minPosePresenceConfidence)!=null?n:.5),"outputSegmentationMasks"in t&&(this.outputSegmentationMasks=(s=t.outputSegmentationMasks)!=null?s:!1),this.l(t)}F(t,e,i){const r=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:i,Ip(this),$i(this,t,r),Up(this)}G(t,e,i,r){const n=typeof i!="function"?i:{};return this.u=typeof i=="function"?i:r,Ip(this),fr(this,t,n,e),Up(this)}m(){var t=new Ri;Mt(t,"image_in"),Mt(t,"norm_rect"),et(t,"normalized_landmarks"),et(t,"world_landmarks"),et(t,"segmentation_masks");const e=new Ci;ur(e,gb,this.h);const i=new fi;Ti(i,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),mt(i,"IMAGE:image_in"),mt(i,"NORM_RECT:norm_rect"),Xe(i,"NORM_LANDMARKS:normalized_landmarks"),Xe(i,"WORLD_LANDMARKS:world_landmarks"),i.o(e),Bi(t,i),Pl(this,t),this.g.attachProtoVectorListener("normalized_landmarks",((r,n)=>{this.landmarks=[];for(const s of r)r=Ya(s),this.landmarks.push(Rl(r));ce(this,n)})),this.g.attachEmptyPacketListener("normalized_landmarks",(r=>{this.landmarks=[],ce(this,r)})),this.g.attachProtoVectorListener("world_landmarks",((r,n)=>{this.worldLandmarks=[];for(const s of r)r=ys(s),this.worldLandmarks.push(Aa(r));ce(this,n)})),this.g.attachEmptyPacketListener("world_landmarks",(r=>{this.worldLandmarks=[],ce(this,r)})),this.outputSegmentationMasks&&(Xe(i,"SEGMENTATION_MASK:segmentation_masks"),ks(this,"segmentation_masks"),this.g.aa("segmentation_masks",((r,n)=>{this.segmentationMasks=r.map((s=>Os(this,s,!0,!this.u))),ce(this,n)})),this.g.attachEmptyPacketListener("segmentation_masks",(r=>{this.segmentationMasks=[],ce(this,r)}))),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};yi.prototype.detectForVideo=yi.prototype.G,yi.prototype.detect=yi.prototype.F,yi.prototype.setOptions=yi.prototype.o,yi.createFromModelPath=function(t,e){return $e(yi,t,{baseOptions:{modelAssetPath:e}})},yi.createFromModelBuffer=function(t,e){return $e(yi,t,{baseOptions:{modelAssetBuffer:e}})},yi.createFromOptions=function(t,e){return $e(yi,t,e)},yi.POSE_CONNECTIONS=y1;const Eb="galaxy-tree-mediapipe-",M1="galaxy-tree-mediapipe-v0.10.35",Lo="./mediapipe/wasm",Dp="./mediapipe/hand_landmarker.task",Np=["https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm","https://unpkg.com/@mediapipe/tasks-vision@0.10.35/wasm"],Tb=["https://cdn.jsdelivr.net/gh/zwxll/galaxy-christmas-tree@main/public/mediapipe/hand_landmarker.task","https://fastly.jsdelivr.net/gh/zwxll/galaxy-christmas-tree@main/public/mediapipe/hand_landmarker.task"],xc={"vision_wasm_internal.js":322044,"vision_wasm_internal.wasm":11153617,"vision_wasm_nosimd_internal.js":321847,"vision_wasm_nosimd_internal.wasm":10481398,"hand_landmarker.task":7819105},yc={loader:5e4,wasm:1e6,model:1e6};async function Ab(t){if(!(!(t!=null&&t.keys)||!(t!=null&&t.delete)))try{const e=await t.keys();await Promise.all(e.filter(i=>i.startsWith(Eb)&&i!==M1).map(i=>t.delete(i)))}catch{}}async function Cb(t,e){if(!(t!=null&&t.open))return null;e.cleaned||(e.cleaned=!0,await Ab(t));try{return await t.open(M1)}catch{return null}}async function Rb(t,{expectedBytes:e=0,onChunk:i,onActivity:r}={}){var n,s,a;const o=Number((s=(n=t==null?void 0:t.headers)==null?void 0:n.get)==null?void 0:s.call(n,"content-length"))||0,l=Math.max(o,e||0);if(!((a=t==null?void 0:t.body)!=null&&a.getReader)){const g=new Uint8Array(await t.arrayBuffer());r==null||r();const v=Math.max(l,g.byteLength);return i==null||i(g.byteLength,v),g}const c=t.body.getReader(),h=[];let u=0;for(;;){const{done:g,value:v}=await c.read();if(g)break;if(v!=null&&v.byteLength){r==null||r(),h.push(v),u+=v.byteLength;const m=Math.max(l,u);i==null||i(Math.min(u,m),m)}}const d=new Uint8Array(u);let f=0;for(const g of h)d.set(g,f),f+=g.byteLength;return d}async function Pb(t,{fetchFn:e,timeoutMs:i=2e4,maxTimeoutMs:r,expectedBytes:n=0,minBytes:s=1,onChunk:a}){var o,l,c,h,u,d;if(typeof e!="function")throw new Error("当前环境不支持网络请求");const f=new AbortController,g=r!=null?r:i>=1e3?Math.max(i*6,12e4):Math.max(i*4,200);let v=0;const m=()=>f.abort(new Error("Request timeout")),p=()=>{clearTimeout(v),v=setTimeout(m,i)};p();const b=setTimeout(m,g);try{const x=await e(t,{signal:f.signal});p();const _=(((l=(o=x==null?void 0:x.headers)==null?void 0:o.get)==null?void 0:l.call(o,"content-type"))||"").toLowerCase();if(!(x!=null&&x.ok)||_.includes("text/html"))throw(d=(h=(c=x==null?void 0:x.body)==null?void 0:c.cancel)==null?void 0:(u=h.call(c)).catch)==null||d.call(u,()=>{}),new Error(`无效资源响应 (${(x==null?void 0:x.status)||0}): ${t}`);const C=await Rb(x,{expectedBytes:n,onChunk:a,onActivity:p});if(C.byteLength<s)throw new Error(`模型文件大小异常 (${C.byteLength})`);return C}catch(x){throw f.signal.aborted?f.signal.reason instanceof Error?f.signal.reason:new Error("Request timeout"):x}finally{clearTimeout(v),clearTimeout(b)}}function Lb({fetchFn:t=(n=>(n=globalThis.fetch)==null?void 0:n.bind(globalThis))(),cacheStorage:e=globalThis.caches,timeoutMs:i=2e4,maxTimeoutMs:r}={}){const n=new Map,s=new Map,a={cleaned:!1};async function o({cacheKey:c,url:h,urls:u,expectedBytes:d=0,minBytes:f=1,contentType:g="application/octet-stream",onProgress:v}){if(n.has(c)){const b=n.get(c);return v==null||v(b.byteLength,b.byteLength),b}if(s.has(c)){const b=s.get(c);return v&&(b.listeners.add(v),b.loaded>0&&v(b.loaded,b.total)),b.promise}const m={loaded:0,total:d||f,listeners:new Set(v?[v]:[]),promise:null},p=(b,x)=>{m.loaded=b,m.total=x;for(const _ of m.listeners)_(b,x)};m.promise=(async()=>{const b=`./mediapipe-cache/${c}`,x=await Cb(e,a);if(x)try{const w=await x.match(b);if(w){const A=new Uint8Array(await w.arrayBuffer());if(A.byteLength>=f)return n.set(c,A),p(A.byteLength,A.byteLength),A}}catch{}const _=Array.isArray(u)&&u.length?u:[h];let C=null,M=null;for(const w of _)try{C=await Pb(w,{fetchFn:t,timeoutMs:i,maxTimeoutMs:r,expectedBytes:d,minBytes:f,onChunk:p});break}catch(A){M=A}if(!C)throw M;if(n.set(c,C),x&&typeof Response<"u")try{await x.put(b,new Response(C,{headers:{"Content-Type":g,"Content-Length":String(C.byteLength)}}))}catch{}return p(C.byteLength,C.byteLength),C})(),s.set(c,m);try{return await m.promise}finally{s.delete(c),m.listeners.clear()}}async function l({loaderFile:c="vision_wasm_internal.js",wasmFile:h="vision_wasm_internal.wasm",onProgress:u}={}){const d=[{loaded:0,total:xc[c]||322044},{loaded:0,total:xc[h]||11153617},{loaded:0,total:xc["hand_landmarker.task"]}];let f=0,g=-1;const v=()=>{if(!u)return;const C=d.reduce((A,S)=>A+S.loaded,0),M=Math.max(1,d.reduce((A,S)=>A+S.total,0));let w=Math.floor(C/M*100);w=f<d.length?Math.min(99,Math.max(0,w)):100,w>g&&(g=w,u(w))},m=(C,M)=>M.then(w=>(d[C].loaded=w.byteLength,d[C].total=w.byteLength,f++,v(),w)),p=C=>(M,w)=>{d[C].loaded=M,d[C].total=Math.max(d[C].total,w),v()},[b,x,_]=await Promise.all([m(0,o({cacheKey:c,url:`${Lo}/${c}`,urls:[`${Lo}/${c}`,...Np.map(C=>`${C}/${c}`)],expectedBytes:d[0].total,minBytes:yc.loader,contentType:"application/javascript",onProgress:p(0)})),m(1,o({cacheKey:h,url:`${Lo}/${h}`,urls:[`${Lo}/${h}`,...Np.map(C=>`${C}/${h}`)],expectedBytes:d[1].total,minBytes:yc.wasm,contentType:"application/wasm",onProgress:p(1)})),m(2,o({cacheKey:"hand_landmarker.task",url:Dp,urls:[Dp,...Tb],expectedBytes:d[2].total,minBytes:yc.model,contentType:"application/octet-stream",onProgress:p(2)}))]);return{loaderBytes:b,wasmBytes:x,modelBytes:_}}return{loadAsset:o,loadBundle:l}}const kp=Lb(),Io=[3,2,1],Ib=140,Ub=2200,Db=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];class Nb{constructor(e={}){var i;this.video=e.video,this.previewCanvas=e.previewCanvas,this.previewCtx=((i=this.previewCanvas)==null?void 0:i.getContext("2d"))||null,this.onStateChange=e.onStateChange||(()=>{}),this.onGestureLabel=e.onGestureLabel||(()=>{}),this.onModeCommand=e.onModeCommand||(()=>{}),this.onFireworksGesture=e.onFireworksGesture||(()=>{}),this.onPinchSpark=e.onPinchSpark||(()=>{}),this.onPinchGrab=e.onPinchGrab||(()=>{}),this.onPinchRelease=e.onPinchRelease||(()=>{}),this.hasPhotos=e.hasPhotos||(()=>!1),this.onFrame=e.onFrame||(()=>{}),this.handLandmarker=null,this.stream=null,this.enabled=!1,this.loading=!1,this.preloadScheduled=!1,this.resolvedWasmFiles=null,this.rafId=0,this.lastVideoTime=-1,this.lastDetectTs=0,this.lastFrameTs=0,this.pendingMode=null,this.pendingSince=0,this.fireworksGesture=null,this.lastPinchBurstTs=0,this.isPinching=!1,this.pinchReleaseSince=0,this.smoothedPalmSpan=null,this.hadSkeleton=!1,this.lastLabelText="",this.lastLabelDetected=null,this.previewVisible=!0,this.handState={detected:!1,x:0,y:0,pointerX:.5,pointerY:.5,ndcX:0,ndcY:0,pinching:!1,aimFrozen:!1,zoomFactor:null},this.mobile=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.adaptiveInterval=this.mobile?70:40}setPreviewVisible(e){this.previewVisible=!!e,!this.previewVisible&&this.hadSkeleton&&this.previewCanvas&&this.previewCtx&&(this.previewCtx.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height),this.hadSkeleton=!1)}async toggle(){return this.loading?this.enabled:this.enabled?(this.stop(),!1):(await this.start(),this.enabled)}async start(){var e;if(!(this.enabled||this.loading)){this.loading=!0,this.onStateChange({active:!1,loading:!0,message:"请求摄像头权限…"});try{if(!((e=navigator.mediaDevices)!=null&&e.getUserMedia))throw new Error("当前浏览器或非 HTTPS/Localhost 环境不支持摄像头调用");this.stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:160,max:200},height:{ideal:120,max:160},frameRate:{ideal:12,max:15},facingMode:"user"},audio:!1}),this.video.srcObject=this.stream,await this.video.play(),this.handLandmarker||(this.onStateChange({active:!1,loading:!0,progress:2,message:"加载模型 0%…"}),this.handLandmarker=await this._createLandmarker(i=>{this.onStateChange({active:!1,loading:!0,progress:i,message:i>=100?"初始化手势引擎…":`加载模型 ${i}%…`})})),this.enabled=!0,this.loading=!1,this.lastVideoTime=-1,this.lastFrameTs=performance.now(),this.onStateChange({active:!0,loading:!1,progress:null,message:"摄像头已开启"}),this._emitLabel("等待手势…",!1),this._loop()}catch(i){this.stop(),this.loading=!1;const r=this._friendlyError(i);this.onStateChange({active:!1,loading:!1,progress:null,error:r})}}}async _resolveWasmFilenames(){if(this.resolvedWasmFiles)return this.resolvedWasmFiles;try{const e=await ds.forVisionTasks(""),i=((e==null?void 0:e.wasmLoaderPath)||"").replace(/^\/+/,"")||"vision_wasm_internal.js",r=((e==null?void 0:e.wasmBinaryPath)||"").replace(/^\/+/,"")||"vision_wasm_internal.wasm";this.resolvedWasmFiles={loaderFile:i,wasmFile:r}}catch{this.resolvedWasmFiles={loaderFile:"vision_wasm_internal.js",wasmFile:"vision_wasm_internal.wasm"}}return this.resolvedWasmFiles}schedulePreload(){var e;if(this.preloadScheduled||this.handLandmarker||(e=navigator.connection)!=null&&e.saveData)return;this.preloadScheduled=!0;const i=async()=>{if(!this.handLandmarker)try{const{loaderFile:r,wasmFile:n}=await this._resolveWasmFilenames();await kp.loadBundle({loaderFile:r,wasmFile:n})}catch{}};typeof requestIdleCallback=="function"?requestIdleCallback(()=>{i()},{timeout:2500}):setTimeout(i,1200)}async _createLandmarker(e){const{loaderFile:i,wasmFile:r}=await this._resolveWasmFilenames(),{loaderBytes:n,wasmBytes:s,modelBytes:a}=await kp.loadBundle({loaderFile:i,wasmFile:r,onProgress:e}),o=URL.createObjectURL(new Blob([n],{type:"text/javascript"})),l=URL.createObjectURL(new Blob([s],{type:"application/wasm"})),c={wasmLoaderPath:o,wasmBinaryPath:l},h=u=>({baseOptions:{modelAssetBuffer:a.slice(),delegate:u},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55});try{try{return await ri.createFromOptions(c,h("GPU"))}catch{return await ri.createFromOptions(c,h("CPU"))}}finally{URL.revokeObjectURL(o),URL.revokeObjectURL(l)}}_friendlyError(e){const i=(e==null?void 0:e.name)||"";return i==="NotAllowedError"||i==="PermissionDeniedError"?"未获得摄像头权限，请在浏览器地址栏允许访问后重试。":i==="NotFoundError"||i==="DevicesNotFoundError"?"未检测到可用摄像头设备，仍可直接使用鼠标/触控交互。":i==="NotReadableError"?"摄像头正被其他程序占用，请关闭占用后重试。":i==="AbortError"||/timeout/i.test((e==null?void 0:e.message)||"")?"手势模型下载超时，当前网络较慢，请稍后重试。":i==="TypeError"||/failed to fetch|networkerror/i.test((e==null?void 0:e.message)||"")?"手势模型下载失败，请检查网络连接后重试。":(e==null?void 0:e.message)||"无法启动手势识别，请检查网络或浏览器权限。"}_emitLabel(e,i){e===this.lastLabelText&&i===this.lastLabelDetected||(this.lastLabelText=e,this.lastLabelDetected=i,this.onGestureLabel(e,i))}_loop(){var e;if(!this.enabled)return;this.rafId=requestAnimationFrame(()=>this._loop());const i=performance.now(),r=this.handState.detected,n=this.lastFrameTs?Math.min((i-this.lastFrameTs)/1e3,.08):.016;if(this.lastFrameTs=i,this.video.readyState>=2&&this.handLandmarker&&this.video.currentTime!==this.lastVideoTime&&i-this.lastDetectTs>=this.adaptiveInterval){this.lastDetectTs=i,this.lastVideoTime=this.video.currentTime;try{const s=performance.now(),a=this.handLandmarker.detectForVideo(this.video,i),o=performance.now()-s,l=this.mobile?70:40;this.adaptiveInterval=Math.min(180,Math.max(l,o*2.2));const c=((e=a==null?void 0:a.landmarks)==null?void 0:e[0])||null;this._processLandmarks(c,i),this.previewVisible&&this._drawSkeleton(c)}catch(s){console.warn("Hand detection error:",s)}}(this.handState.detected||r)&&this.onFrame(this.handState,n)}_processLandmarks(e,i){var r,n;if(!e){this.handState.detected=!1,this.handState.pinching=!1,this.handState.aimFrozen=!1,this.handState.zoomFactor=null,this.smoothedPalmSpan=null,this.pendingMode=null,this.fireworksGesture=null,this.isPinching=!1,this.pinchReleaseSince=0,this._emitLabel("未检测到手掌",!1);return}const s=(.5-e[9].x)*2,a=(e[9].y-.5)*2,o=this.handState.detected;o?(this.handState.x+=(s-this.handState.x)*.82,this.handState.y+=(a-this.handState.y)*.82):(this.handState.x=s,this.handState.y=a),this.handState.detected=!0;const l=e[0],c=Math.max(.05,Math.hypot(e[9].x-l.x,e[9].y-l.y)),h=[8,12,16,20];let u=0,d=0;for(const[y,R]of h.entries()){const L=Math.hypot(e[R].x-l.x,e[R].y-l.y);u+=L;const I=e[R-2],k=Math.hypot(I.x-l.x,I.y-l.y);L-k>c*.2&&(d|=1<<y)}const f=u/(4*c),g=Math.hypot(e[4].x-e[8].x,e[4].y-e[8].y)/c,v=d===7?3:d===3?2:d===1?1:0,m=this._trackFireworksGesture(g>=.36&&!this.isPinching?v:0,i),p=(e[4].x+e[8].x)*.5,b=(e[4].y+e[8].y)*.5,x=Math.max(0,Math.min(1,(1-p-.1)/.8)),_=Math.max(0,Math.min(1,(b-.1)/.8));(!o||g>=.44)&&(this.handState.pointerX=x,this.handState.pointerY=_),this.handState.ndcX=this.handState.pointerX*2-1,this.handState.ndcY=1-this.handState.pointerY*2;const C=(r=this.video)!=null&&r.videoWidth&&(n=this.video)!=null&&n.videoHeight?this.video.videoWidth/this.video.videoHeight:4/3,M=Math.hypot((e[9].x-l.x)*C,e[9].y-l.y),w=Math.hypot((e[5].x-e[17].x)*C,e[5].y-e[17].y),A=Math.max(M,w*1.15);this.smoothedPalmSpan===null?this.smoothedPalmSpan=A:Math.abs(A-this.smoothedPalmSpan)>.008&&(this.smoothedPalmSpan+=(A-this.smoothedPalmSpan)*.22),this.handState.zoomFactor=Math.max(0,Math.min(1,(this.smoothedPalmSpan-.12)/(.4-.12)));let S="移手旋转 · 远近缩放";if(g<.36){this.pinchReleaseSince=0;const y=!this.isPinching;this.isPinching=!0;const R=this.handState.ndcX,L=this.handState.ndcY;this.hasPhotos()?(S="捏合 · 聚焦照片",y&&this.onPinchGrab(R,L)):(S="捏合 · 撒落星光",i-this.lastPinchBurstTs>650&&(this.lastPinchBurstTs=i,this.onPinchSpark(R,L))),this.pendingMode=null}else this.isPinching&&(g>.56?this.pinchReleaseSince?i-this.pinchReleaseSince>=180&&(this.isPinching=!1,this.pinchReleaseSince=0,this.onPinchRelease()):this.pinchReleaseSince=i:this.pinchReleaseSince=0),this.isPinching?this.pendingMode=null:m||v===3?(S=m||"稳住三指 · 准备烟花",this.pendingMode=null):f>1.72?(S="张掌 · 星云散开",this._debounceMode("SCATTER",i)):f<1.18?(S="握拳 · 聚合成树",this._debounceMode("TREE",i)):this.pendingMode=null;this.handState.pinching=this.isPinching,this.handState.aimFrozen=g<.44||this.isPinching,this._emitLabel(S,!0)}_trackFireworksGesture(e,i){var n;const r=(n=this.fireworksGesture)!=null?n:this.fireworksGesture={candidate:0,since:0,pose:0,step:0,deadline:0};if(i>r.deadline&&(r.step=0),e!==r.candidate)r.candidate=e,r.since=i;else if(e!==r.pose&&i-r.since>=Ib&&(r.pose=e,e===Io[r.step]?r.step++:r.step=e===Io[0]?1:0,r.deadline=i+Ub,r.step===Io.length))return r.step=0,this.onFireworksGesture(),"3 · 2 · 1 · 烟花秀";return r.step?`烟花手势 · 请比 ${Io[r.step]}`:""}_debounceMode(e,i){if(this.pendingMode!==e){this.pendingMode=e,this.pendingSince=i;return}i-this.pendingSince>=220&&(this.onModeCommand(e),this.pendingSince=i+900)}_drawSkeleton(e){const i=this.previewCanvas,r=this.previewCtx;if(!(!i||!r)){if(!e){this.hadSkeleton&&(r.clearRect(0,0,i.width,i.height),this.hadSkeleton=!1);return}r.clearRect(0,0,i.width,i.height),r.strokeStyle="rgba(249, 221, 160, 0.88)",r.lineWidth=1.6,r.beginPath();for(const[n,s]of Db){const a=(1-e[n].x)*i.width,o=e[n].y*i.height,l=(1-e[s].x)*i.width,c=e[s].y*i.height;r.moveTo(a,o),r.lineTo(l,c)}r.stroke();for(let n=0;n<e.length;n++){const s=(1-e[n].x)*i.width,a=e[n].y*i.height;r.fillStyle=n===4||n===8?"#ff9ee2":"#fff6dc",r.beginPath(),r.arc(s,a,n===4||n===8?3:2,0,Math.PI*2),r.fill()}this.hadSkeleton=!0}}stop(){if(this.enabled=!1,this.fireworksGesture=null,cancelAnimationFrame(this.rafId),this.handState.detected=!1,this.handState.pinching=!1,this.handState.aimFrozen=!1,this.handState.zoomFactor=null,this.smoothedPalmSpan=null,this.isPinching=!1,this.pinchReleaseSince=0,this.hadSkeleton=!1,this.lastLabelText="",this.lastLabelDetected=null,this.adaptiveInterval=this.mobile?70:40,this.stream){for(const e of this.stream.getTracks())e.stop();this.stream=null}this.video&&(this.video.srcObject=null),this.previewCanvas&&this.previewCtx&&this.previewCtx.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height),this.onFrame(this.handState,0),this.onStateChange({active:!1,loading:!1,message:"摄像头已关闭"})}dispose(){var e,i;this.stop(),(i=(e=this.handLandmarker)==null?void 0:e.close)==null||i.call(e),this.handLandmarker=null}}const kb="GalaxyTreePhotosDB",er="photos",Fb=1;function S1(t,{maxSide:e=1024,quality:i=.88,maxBytes:r=1/0}={}){return new Promise((n,s)=>{const a=new FileReader;a.onerror=()=>s(new Error("读取图片文件失败")),a.onload=()=>{const o=new Image;o.onerror=()=>s(new Error("图片解码失败")),o.onload=()=>{const l=Math.min(1,e/Math.max(o.width,o.height,1));let c=Math.max(1,Math.round(o.width*l)),h=Math.max(1,Math.round(o.height*l));const u=document.createElement("canvas"),d=u.getContext("2d",{colorSpace:"srgb"})||u.getContext("2d");if(!d){s(new Error("无法创建图片画布"));return}for(;;){u.width=c,u.height=h,d.fillStyle="#09070c",d.fillRect(0,0,c,h),d.drawImage(o,0,0,c,h);const f=u.toDataURL("image/jpeg",i),g=f.endsWith("==")?2:f.endsWith("=")?1:0,v=(f.length-23)*3/4-g;if(f.startsWith("data:image/jpeg;base64,")&&v<=r){n({dataUrl:f,width:c,height:h});return}if(Math.max(c,h)<=64){s(new Error("无法将照片压缩到分享大小"));return}c=Math.max(1,Math.floor(c*.8)),h=Math.max(1,Math.floor(h*.8))}},o.src=a.result},a.readAsDataURL(t)})}class Ob{constructor(){this.db=null,this.memory=[]}async init(){if("indexedDB"in window)try{this.db=await new Promise((e,i)=>{const r=indexedDB.open(kb,Fb);r.onupgradeneeded=n=>{const s=n.target.result;s.objectStoreNames.contains(er)||s.createObjectStore(er,{keyPath:"id"})},r.onsuccess=()=>e(r.result),r.onerror=()=>i(r.error)})}catch(e){console.warn("IndexedDB unavailable, using in-memory store:",e),this.db=null}}async getAll(){return this.db?new Promise(e=>{try{const i=this.db.transaction(er,"readonly").objectStore(er).getAll();i.onsuccess=()=>e(i.result||[]),i.onerror=()=>e([...this.memory])}catch{e([...this.memory])}}):[...this.memory]}async add(e){if(this.memory.push(e),!!this.db)return new Promise(i=>{try{const r=this.db.transaction(er,"readwrite");r.objectStore(er).put(e),r.oncomplete=()=>i(),r.onerror=()=>i()}catch{i()}})}async remove(e){if(this.memory=this.memory.filter(i=>i.id!==e),!!this.db)return new Promise(i=>{try{const r=this.db.transaction(er,"readwrite");r.objectStore(er).delete(e),r.oncomplete=()=>i(),r.onerror=()=>i()}catch{i()}})}async clear(){if(this.memory=[],!!this.db)return new Promise(e=>{try{const i=this.db.transaction(er,"readwrite");i.objectStore(er).clear(),i.oncomplete=()=>e(),i.onerror=()=>e()}catch{e()}})}}const Bb="https://zpqbbawremufcxxszgde.supabase.co",zb="sb_publishable_TrHJT1OLWQ-mmoypikTASw_u9oHFaYi",hi=25,b1="galaxy_tree_share_identity",rd=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,w1=/^[a-f0-9]{64}$/,nd=t=>Array.from(t,e=>e.toString(16).padStart(2,"0")).join(""),Hb=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],tr=(t,e)=>e>>>t|e<<32-t;function E1(t){var e;const i=new Uint8Array(t);if(typeof((e=globalThis.crypto)==null?void 0:e.getRandomValues)=="function")return globalThis.crypto.getRandomValues(i);for(let r=0;r<t;r++)i[r]=Math.floor(Math.random()*256);return i}const Fp=()=>nd(E1(32));function Op(){var t;if(typeof((t=globalThis.crypto)==null?void 0:t.randomUUID)=="function")return globalThis.crypto.randomUUID();const e=E1(16);e[6]=e[6]&15|64,e[8]=e[8]&63|128;const i=nd(e);return`${i.slice(0,8)}-${i.slice(8,12)}-${i.slice(12,16)}-${i.slice(16,20)}-${i.slice(20)}`}function Vb(t){const e=t.length,i=Math.ceil((e+9)/64)*64,r=new Uint8Array(i);r.set(t),r[e]=128;const n=new DataView(r.buffer),s=e*8;n.setUint32(i-8,Math.floor(s/4294967296),!1),n.setUint32(i-4,s>>>0,!1);let a=1779033703,o=3144134277,l=1013904242,c=2773480762,h=1359893119,u=2600822924,d=528734635,f=1541459225;const g=new Uint32Array(64);for(let v=0;v<i;v+=64){for(let A=0;A<16;A++)g[A]=n.getUint32(v+A*4,!1);for(let A=16;A<64;A++){const S=tr(7,g[A-15])^tr(18,g[A-15])^g[A-15]>>>3,y=tr(17,g[A-2])^tr(19,g[A-2])^g[A-2]>>>10;g[A]=g[A-16]+S+g[A-7]+y>>>0}let m=a,p=o,b=l,x=c,_=h,C=u,M=d,w=f;for(let A=0;A<64;A++){const S=tr(6,_)^tr(11,_)^tr(25,_),y=_&C^~_&M,R=w+S+y+Hb[A]+g[A]>>>0,L=tr(2,m)^tr(13,m)^tr(22,m),I=m&p^m&b^p&b,k=L+I>>>0;w=M,M=C,C=_,_=x+R>>>0,x=b,b=p,p=m,m=R+k>>>0}a=a+m>>>0,o=o+p>>>0,l=l+b>>>0,c=c+x>>>0,h=h+_>>>0,u=u+C>>>0,d=d+M>>>0,f=f+w>>>0}return[a,o,l,c,h,u,d,f].map(v=>v.toString(16).padStart(8,"0")).join("")}const Bp=async t=>{var e,i;return typeof((i=(e=globalThis.crypto)==null?void 0:e.subtle)==null?void 0:i.digest)=="function"?nd(new Uint8Array(await globalThis.crypto.subtle.digest("SHA-256",t))):Vb(t)};function T1(t,e){try{return JSON.parse(t.getItem(e))}catch{return null}}function zp(t,e,i){try{t.setItem(e,JSON.stringify(i))}catch{throw new Error("浏览器无法保存分享凭证，请允许使用本地存储后重试")}}function A1(t=localStorage){const e=T1(t,b1);return rd.test(e==null?void 0:e.browserId)&&w1.test(e==null?void 0:e.browserKey)?e:null}async function rl(t){const e=new AbortController,i=setTimeout(()=>e.abort(),45e3);try{const r=await fetch(Bb+"/functions/v1/tree-share",{method:"POST",headers:{"Content-Type":"application/json",apikey:zb},body:JSON.stringify({protocolVersion:1,...t}),signal:e.signal}),n=await r.json().catch(()=>({}));if(!r.ok)throw new Error(n.error||"分享服务暂时不可用，请稍后重试");return n}catch(r){throw e.signal.aborted?new Error("分享请求超时，请重试"):r instanceof TypeError?new Error("无法连接分享服务，请检查网络后重试"):r}finally{clearTimeout(i)}}function sd(t,e=location.href){const i=new URL(e);return i.search="",i.hash="",t&&i.searchParams.set("s",t),i.href}async function Gb(t,{request:e=rl}={}){if(!rd.test(t))throw new Error("分享链接无效，请扫描完整的二维码");const{snapshot:i}=await e({action:"read",shareId:t});if(!Array.isArray(i==null?void 0:i.photos)||i.photos.some(r=>!r.url))throw new Error("这份分享的照片暂时无法读取");return i}async function Wb(t){const e=await(await fetch(t)).blob(),{dataUrl:i}=await S1(e,{maxSide:900,quality:.7,maxBytes:300*1024});return i}async function Xb({greeting:t,blessing:e,themeId:i,photos:r=[]},{storage:n=localStorage,compress:s=Wb,request:a=rl,onProgress:o=()=>{}}={}){if(!Array.isArray(r)||r.length>hi)throw new Error(`最多选择 ${hi} 张照片`);const l={greeting:t,blessing:e,themeId:i,photos:[],files:[]},c=new Map;for(const[v,m]of r.entries()){o("正在整理照片 "+(v+1)+" / "+r.length+"…");const p=await s(m),b=Uint8Array.from(atob(p.split(",")[1]),C=>C.charCodeAt(0)),x=await Bp(b);let _=c.get(x);if(!_){const C={fileId:"photo-"+(c.size+1),bytes:b.length,sha256:x};_={file:C,dataUrl:p},c.set(x,_),l.files.push(C)}l.photos.push({fileId:_.file.fileId})}let h=A1(n);h||(h={browserId:Op(),browserKey:Fp()},zp(n,b1,h));const u=await Bp(new TextEncoder().encode(JSON.stringify(l))),d="galaxy_tree_share_pending:"+h.browserId+":"+u;let f=T1(n,d);(!rd.test(f==null?void 0:f.shareId)||!w1.test(f==null?void 0:f.managementKey))&&(f={shareId:Op(),managementKey:Fp()},zp(n,d,f));const g={...h,...f};try{o("正在检查云端空间…");const{uploadedIds:v}=await a({action:"begin",...g,manifest:l}),m=new Set(v);for(const{file:b,dataUrl:x}of c.values())m.has(b.fileId)||(o("正在上传照片 "+(m.size+1)+" / "+c.size+"…"),await a({action:"upload",...g,fileId:b.fileId,dataUrl:x}),m.add(b.fileId));o("正在发布圣诞树…");const{shareId:p}=await a({action:"finish",...g});return n.removeItem(d),p}catch(v){throw["上传会话已关闭","此分享链接已失效，请重新分享"].includes(v.message)&&n.removeItem(d),v}}function jb(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var ls={},Hp,Vp;function Yb(){return Vp||(Vp=1,Hp=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),Hp}var Mc={},Yr={},Gp;function Hn(){if(Gp)return Yr;Gp=1;let t;const e=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return Yr.getSymbolSize=function(i){if(!i)throw new Error('"version" cannot be null or undefined');if(i<1||i>40)throw new Error('"version" should be in range from 1 to 40');return i*4+17},Yr.getSymbolTotalCodewords=function(i){return e[i]},Yr.getBCHDigit=function(i){let r=0;for(;i!==0;)r++,i>>>=1;return r},Yr.setToSJISFunction=function(i){if(typeof i!="function")throw new Error('"toSJISFunc" is not a valid function.');t=i},Yr.isKanjiModeEnabled=function(){return typeof t<"u"},Yr.toSJIS=function(i){return t(i)},Yr}var Wp={},Xp;function ad(){return Xp||(Xp=1,(function(t){t.L={bit:1},t.M={bit:0},t.Q={bit:3},t.H={bit:2};function e(i){if(typeof i!="string")throw new Error("Param is not a string");switch(i.toLowerCase()){case"l":case"low":return t.L;case"m":case"medium":return t.M;case"q":case"quartile":return t.Q;case"h":case"high":return t.H;default:throw new Error("Unknown EC Level: "+i)}}t.isValid=function(i){return i&&typeof i.bit<"u"&&i.bit>=0&&i.bit<4},t.from=function(i,r){if(t.isValid(i))return i;try{return e(i)}catch{return r}}})(Wp)),Wp}var Sc,jp;function qb(){if(jp)return Sc;jp=1;function t(){this.buffer=[],this.length=0}return t.prototype={get:function(e){const i=Math.floor(e/8);return(this.buffer[i]>>>7-e%8&1)===1},put:function(e,i){for(let r=0;r<i;r++)this.putBit((e>>>i-r-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(e){const i=Math.floor(this.length/8);this.buffer.length<=i&&this.buffer.push(0),e&&(this.buffer[i]|=128>>>this.length%8),this.length++}},Sc=t,Sc}var bc,Yp;function Kb(){if(Yp)return bc;Yp=1;function t(e){if(!e||e<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=e,this.data=new Uint8Array(e*e),this.reservedBit=new Uint8Array(e*e)}return t.prototype.set=function(e,i,r,n){const s=e*this.size+i;this.data[s]=r,n&&(this.reservedBit[s]=!0)},t.prototype.get=function(e,i){return this.data[e*this.size+i]},t.prototype.xor=function(e,i,r){this.data[e*this.size+i]^=r},t.prototype.isReserved=function(e,i){return this.reservedBit[e*this.size+i]},bc=t,bc}var qp={},Kp;function $b(){return Kp||(Kp=1,(function(t){const e=Hn().getSymbolSize;t.getRowColCoords=function(i){if(i===1)return[];const r=Math.floor(i/7)+2,n=e(i),s=n===145?26:Math.ceil((n-13)/(2*r-2))*2,a=[n-7];for(let o=1;o<r-1;o++)a[o]=a[o-1]-s;return a.push(6),a.reverse()},t.getPositions=function(i){const r=[],n=t.getRowColCoords(i),s=n.length;for(let a=0;a<s;a++)for(let o=0;o<s;o++)a===0&&o===0||a===0&&o===s-1||a===s-1&&o===0||r.push([n[a],n[o]]);return r}})(qp)),qp}var wc={},$p;function Zb(){if($p)return wc;$p=1;const t=Hn().getSymbolSize,e=7;return wc.getPositions=function(i){const r=t(i);return[[0,0],[r-e,0],[0,r-e]]},wc}var Zp={},Jp;function Jb(){return Jp||(Jp=1,(function(t){t.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const e={N1:3,N2:3,N3:40,N4:10};t.isValid=function(r){return r!=null&&r!==""&&!isNaN(r)&&r>=0&&r<=7},t.from=function(r){return t.isValid(r)?parseInt(r,10):void 0},t.getPenaltyN1=function(r){const n=r.size;let s=0,a=0,o=0,l=null,c=null;for(let h=0;h<n;h++){a=o=0,l=c=null;for(let u=0;u<n;u++){let d=r.get(h,u);d===l?a++:(a>=5&&(s+=e.N1+(a-5)),l=d,a=1),d=r.get(u,h),d===c?o++:(o>=5&&(s+=e.N1+(o-5)),c=d,o=1)}a>=5&&(s+=e.N1+(a-5)),o>=5&&(s+=e.N1+(o-5))}return s},t.getPenaltyN2=function(r){const n=r.size;let s=0;for(let a=0;a<n-1;a++)for(let o=0;o<n-1;o++){const l=r.get(a,o)+r.get(a,o+1)+r.get(a+1,o)+r.get(a+1,o+1);(l===4||l===0)&&s++}return s*e.N2},t.getPenaltyN3=function(r){const n=r.size;let s=0,a=0,o=0;for(let l=0;l<n;l++){a=o=0;for(let c=0;c<n;c++)a=a<<1&2047|r.get(l,c),c>=10&&(a===1488||a===93)&&s++,o=o<<1&2047|r.get(c,l),c>=10&&(o===1488||o===93)&&s++}return s*e.N3},t.getPenaltyN4=function(r){let n=0;const s=r.data.length;for(let a=0;a<s;a++)n+=r.data[a];return Math.abs(Math.ceil(n*100/s/5)-10)*e.N4};function i(r,n,s){switch(r){case t.Patterns.PATTERN000:return(n+s)%2===0;case t.Patterns.PATTERN001:return n%2===0;case t.Patterns.PATTERN010:return s%3===0;case t.Patterns.PATTERN011:return(n+s)%3===0;case t.Patterns.PATTERN100:return(Math.floor(n/2)+Math.floor(s/3))%2===0;case t.Patterns.PATTERN101:return n*s%2+n*s%3===0;case t.Patterns.PATTERN110:return(n*s%2+n*s%3)%2===0;case t.Patterns.PATTERN111:return(n*s%3+(n+s)%2)%2===0;default:throw new Error("bad maskPattern:"+r)}}t.applyMask=function(r,n){const s=n.size;for(let a=0;a<s;a++)for(let o=0;o<s;o++)n.isReserved(o,a)||n.xor(o,a,i(r,o,a))},t.getBestMask=function(r,n){const s=Object.keys(t.Patterns).length;let a=0,o=1/0;for(let l=0;l<s;l++){n(l),t.applyMask(l,r);const c=t.getPenaltyN1(r)+t.getPenaltyN2(r)+t.getPenaltyN3(r)+t.getPenaltyN4(r);t.applyMask(l,r),c<o&&(o=c,a=l)}return a}})(Zp)),Zp}var Uo={},Qp;function C1(){if(Qp)return Uo;Qp=1;const t=ad(),e=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],i=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return Uo.getBlocksCount=function(r,n){switch(n){case t.L:return e[(r-1)*4+0];case t.M:return e[(r-1)*4+1];case t.Q:return e[(r-1)*4+2];case t.H:return e[(r-1)*4+3];default:return}},Uo.getTotalCodewordsCount=function(r,n){switch(n){case t.L:return i[(r-1)*4+0];case t.M:return i[(r-1)*4+1];case t.Q:return i[(r-1)*4+2];case t.H:return i[(r-1)*4+3];default:return}},Uo}var em={},da={},tm;function Qb(){if(tm)return da;tm=1;const t=new Uint8Array(512),e=new Uint8Array(256);return(function(){let i=1;for(let r=0;r<255;r++)t[r]=i,e[i]=r,i<<=1,i&256&&(i^=285);for(let r=255;r<512;r++)t[r]=t[r-255]})(),da.log=function(i){if(i<1)throw new Error("log("+i+")");return e[i]},da.exp=function(i){return t[i]},da.mul=function(i,r){return i===0||r===0?0:t[e[i]+e[r]]},da}var im;function ew(){return im||(im=1,(function(t){const e=Qb();t.mul=function(i,r){const n=new Uint8Array(i.length+r.length-1);for(let s=0;s<i.length;s++)for(let a=0;a<r.length;a++)n[s+a]^=e.mul(i[s],r[a]);return n},t.mod=function(i,r){let n=new Uint8Array(i);for(;n.length-r.length>=0;){const s=n[0];for(let o=0;o<r.length;o++)n[o]^=e.mul(r[o],s);let a=0;for(;a<n.length&&n[a]===0;)a++;n=n.slice(a)}return n},t.generateECPolynomial=function(i){let r=new Uint8Array([1]);for(let n=0;n<i;n++)r=t.mul(r,new Uint8Array([1,e.exp(n)]));return r}})(em)),em}var Ec,rm;function tw(){if(rm)return Ec;rm=1;const t=ew();function e(i){this.genPoly=void 0,this.degree=i,this.degree&&this.initialize(this.degree)}return e.prototype.initialize=function(i){this.degree=i,this.genPoly=t.generateECPolynomial(this.degree)},e.prototype.encode=function(i){if(!this.genPoly)throw new Error("Encoder not initialized");const r=new Uint8Array(i.length+this.degree);r.set(i);const n=t.mod(r,this.genPoly),s=this.degree-n.length;if(s>0){const a=new Uint8Array(this.degree);return a.set(n,s),a}return n},Ec=e,Ec}var nm={},sm={},am={},om;function R1(){return om||(om=1,am.isValid=function(t){return!isNaN(t)&&t>=1&&t<=40}),am}var ir={},lm;function P1(){if(lm)return ir;lm=1;const t="[0-9]+",e="[A-Z $%*+\\-./:]+";let i="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";i=i.replace(/u/g,"\\u");const r="(?:(?![A-Z0-9 $%*+\\-./:]|"+i+`)(?:.|[\r
]))+`;ir.KANJI=new RegExp(i,"g"),ir.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),ir.BYTE=new RegExp(r,"g"),ir.NUMERIC=new RegExp(t,"g"),ir.ALPHANUMERIC=new RegExp(e,"g");const n=new RegExp("^"+i+"$"),s=new RegExp("^"+t+"$"),a=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return ir.testKanji=function(o){return n.test(o)},ir.testNumeric=function(o){return s.test(o)},ir.testAlphanumeric=function(o){return a.test(o)},ir}var cm;function Vn(){return cm||(cm=1,(function(t){const e=R1(),i=P1();t.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},t.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},t.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},t.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},t.MIXED={bit:-1},t.getCharCountIndicator=function(n,s){if(!n.ccBits)throw new Error("Invalid mode: "+n);if(!e.isValid(s))throw new Error("Invalid version: "+s);return s>=1&&s<10?n.ccBits[0]:s<27?n.ccBits[1]:n.ccBits[2]},t.getBestModeForData=function(n){return i.testNumeric(n)?t.NUMERIC:i.testAlphanumeric(n)?t.ALPHANUMERIC:i.testKanji(n)?t.KANJI:t.BYTE},t.toString=function(n){if(n&&n.id)return n.id;throw new Error("Invalid mode")},t.isValid=function(n){return n&&n.bit&&n.ccBits};function r(n){if(typeof n!="string")throw new Error("Param is not a string");switch(n.toLowerCase()){case"numeric":return t.NUMERIC;case"alphanumeric":return t.ALPHANUMERIC;case"kanji":return t.KANJI;case"byte":return t.BYTE;default:throw new Error("Unknown mode: "+n)}}t.from=function(n,s){if(t.isValid(n))return n;try{return r(n)}catch{return s}}})(sm)),sm}var hm;function iw(){return hm||(hm=1,(function(t){const e=Hn(),i=C1(),r=ad(),n=Vn(),s=R1(),a=7973,o=e.getBCHDigit(a);function l(d,f,g){for(let v=1;v<=40;v++)if(f<=t.getCapacity(v,g,d))return v}function c(d,f){return n.getCharCountIndicator(d,f)+4}function h(d,f){let g=0;return d.forEach(function(v){const m=c(v.mode,f);g+=m+v.getBitsLength()}),g}function u(d,f){for(let g=1;g<=40;g++)if(h(d,g)<=t.getCapacity(g,f,n.MIXED))return g}t.from=function(d,f){return s.isValid(d)?parseInt(d,10):f},t.getCapacity=function(d,f,g){if(!s.isValid(d))throw new Error("Invalid QR Code version");typeof g>"u"&&(g=n.BYTE);const v=e.getSymbolTotalCodewords(d),m=i.getTotalCodewordsCount(d,f),p=(v-m)*8;if(g===n.MIXED)return p;const b=p-c(g,d);switch(g){case n.NUMERIC:return Math.floor(b/10*3);case n.ALPHANUMERIC:return Math.floor(b/11*2);case n.KANJI:return Math.floor(b/13);case n.BYTE:default:return Math.floor(b/8)}},t.getBestVersionForData=function(d,f){let g;const v=r.from(f,r.M);if(Array.isArray(d)){if(d.length>1)return u(d,v);if(d.length===0)return 1;g=d[0]}else g=d;return l(g.mode,g.getLength(),v)},t.getEncodedBits=function(d){if(!s.isValid(d)||d<7)throw new Error("Invalid QR Code version");let f=d<<12;for(;e.getBCHDigit(f)-o>=0;)f^=a<<e.getBCHDigit(f)-o;return d<<12|f}})(nm)),nm}var Tc={},um;function rw(){if(um)return Tc;um=1;const t=Hn(),e=1335,i=21522,r=t.getBCHDigit(e);return Tc.getEncodedBits=function(n,s){const a=n.bit<<3|s;let o=a<<10;for(;t.getBCHDigit(o)-r>=0;)o^=e<<t.getBCHDigit(o)-r;return(a<<10|o)^i},Tc}var dm={},Ac,fm;function nw(){if(fm)return Ac;fm=1;const t=Vn();function e(i){this.mode=t.NUMERIC,this.data=i.toString()}return e.getBitsLength=function(i){return 10*Math.floor(i/3)+(i%3?i%3*3+1:0)},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(i){let r,n,s;for(r=0;r+3<=this.data.length;r+=3)n=this.data.substr(r,3),s=parseInt(n,10),i.put(s,10);const a=this.data.length-r;a>0&&(n=this.data.substr(r),s=parseInt(n,10),i.put(s,a*3+1))},Ac=e,Ac}var Cc,pm;function sw(){if(pm)return Cc;pm=1;const t=Vn(),e=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function i(r){this.mode=t.ALPHANUMERIC,this.data=r}return i.getBitsLength=function(r){return 11*Math.floor(r/2)+6*(r%2)},i.prototype.getLength=function(){return this.data.length},i.prototype.getBitsLength=function(){return i.getBitsLength(this.data.length)},i.prototype.write=function(r){let n;for(n=0;n+2<=this.data.length;n+=2){let s=e.indexOf(this.data[n])*45;s+=e.indexOf(this.data[n+1]),r.put(s,11)}this.data.length%2&&r.put(e.indexOf(this.data[n]),6)},Cc=i,Cc}var Rc,mm;function aw(){if(mm)return Rc;mm=1;const t=Vn();function e(i){this.mode=t.BYTE,typeof i=="string"?this.data=new TextEncoder().encode(i):this.data=new Uint8Array(i)}return e.getBitsLength=function(i){return i*8},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(i){for(let r=0,n=this.data.length;r<n;r++)i.put(this.data[r],8)},Rc=e,Rc}var Pc,gm;function ow(){if(gm)return Pc;gm=1;const t=Vn(),e=Hn();function i(r){this.mode=t.KANJI,this.data=r}return i.getBitsLength=function(r){return r*13},i.prototype.getLength=function(){return this.data.length},i.prototype.getBitsLength=function(){return i.getBitsLength(this.data.length)},i.prototype.write=function(r){let n;for(n=0;n<this.data.length;n++){let s=e.toSJIS(this.data[n]);if(s>=33088&&s<=40956)s-=33088;else if(s>=57408&&s<=60351)s-=49472;else throw new Error("Invalid SJIS character: "+this.data[n]+`
Make sure your charset is UTF-8`);s=(s>>>8&255)*192+(s&255),r.put(s,13)}},Pc=i,Pc}var _m={exports:{}},vm;function lw(){return vm||(vm=1,(function(t){var e={single_source_shortest_paths:function(i,r,n){var s={},a={};a[r]=0;var o=e.PriorityQueue.make();o.push(r,0);for(var l,c,h,u,d,f,g,v,m;!o.empty();){l=o.pop(),c=l.value,u=l.cost,d=i[c]||{};for(h in d)d.hasOwnProperty(h)&&(f=d[h],g=u+f,v=a[h],m=typeof a[h]>"u",(m||v>g)&&(a[h]=g,o.push(h,g),s[h]=c))}if(typeof n<"u"&&typeof a[n]>"u"){var p=["Could not find a path from ",r," to ",n,"."].join("");throw new Error(p)}return s},extract_shortest_path_from_predecessor_list:function(i,r){for(var n=[],s=r;s;)n.push(s),i[s],s=i[s];return n.reverse(),n},find_path:function(i,r,n){var s=e.single_source_shortest_paths(i,r,n);return e.extract_shortest_path_from_predecessor_list(s,n)},PriorityQueue:{make:function(i){var r=e.PriorityQueue,n={},s;i=i||{};for(s in r)r.hasOwnProperty(s)&&(n[s]=r[s]);return n.queue=[],n.sorter=i.sorter||r.default_sorter,n},default_sorter:function(i,r){return i.cost-r.cost},push:function(i,r){var n={value:i,cost:r};this.queue.push(n),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};t.exports=e})(_m)),_m.exports}var xm;function cw(){return xm||(xm=1,(function(t){const e=Vn(),i=nw(),r=sw(),n=aw(),s=ow(),a=P1(),o=Hn(),l=lw();function c(p){return unescape(encodeURIComponent(p)).length}function h(p,b,x){const _=[];let C;for(;(C=p.exec(x))!==null;)_.push({data:C[0],index:C.index,mode:b,length:C[0].length});return _}function u(p){const b=h(a.NUMERIC,e.NUMERIC,p),x=h(a.ALPHANUMERIC,e.ALPHANUMERIC,p);let _,C;return o.isKanjiModeEnabled()?(_=h(a.BYTE,e.BYTE,p),C=h(a.KANJI,e.KANJI,p)):(_=h(a.BYTE_KANJI,e.BYTE,p),C=[]),b.concat(x,_,C).sort(function(M,w){return M.index-w.index}).map(function(M){return{data:M.data,mode:M.mode,length:M.length}})}function d(p,b){switch(b){case e.NUMERIC:return i.getBitsLength(p);case e.ALPHANUMERIC:return r.getBitsLength(p);case e.KANJI:return s.getBitsLength(p);case e.BYTE:return n.getBitsLength(p)}}function f(p){return p.reduce(function(b,x){const _=b.length-1>=0?b[b.length-1]:null;return _&&_.mode===x.mode?(b[b.length-1].data+=x.data,b):(b.push(x),b)},[])}function g(p){const b=[];for(let x=0;x<p.length;x++){const _=p[x];switch(_.mode){case e.NUMERIC:b.push([_,{data:_.data,mode:e.ALPHANUMERIC,length:_.length},{data:_.data,mode:e.BYTE,length:_.length}]);break;case e.ALPHANUMERIC:b.push([_,{data:_.data,mode:e.BYTE,length:_.length}]);break;case e.KANJI:b.push([_,{data:_.data,mode:e.BYTE,length:c(_.data)}]);break;case e.BYTE:b.push([{data:_.data,mode:e.BYTE,length:c(_.data)}])}}return b}function v(p,b){const x={},_={start:{}};let C=["start"];for(let M=0;M<p.length;M++){const w=p[M],A=[];for(let S=0;S<w.length;S++){const y=w[S],R=""+M+S;A.push(R),x[R]={node:y,lastCount:0},_[R]={};for(let L=0;L<C.length;L++){const I=C[L];x[I]&&x[I].node.mode===y.mode?(_[I][R]=d(x[I].lastCount+y.length,y.mode)-d(x[I].lastCount,y.mode),x[I].lastCount+=y.length):(x[I]&&(x[I].lastCount=y.length),_[I][R]=d(y.length,y.mode)+4+e.getCharCountIndicator(y.mode,b))}}C=A}for(let M=0;M<C.length;M++)_[C[M]].end=0;return{map:_,table:x}}function m(p,b){let x;const _=e.getBestModeForData(p);if(x=e.from(b,_),x!==e.BYTE&&x.bit<_.bit)throw new Error('"'+p+'" cannot be encoded with mode '+e.toString(x)+`.
 Suggested mode is: `+e.toString(_));switch(x===e.KANJI&&!o.isKanjiModeEnabled()&&(x=e.BYTE),x){case e.NUMERIC:return new i(p);case e.ALPHANUMERIC:return new r(p);case e.KANJI:return new s(p);case e.BYTE:return new n(p)}}t.fromArray=function(p){return p.reduce(function(b,x){return typeof x=="string"?b.push(m(x,null)):x.data&&b.push(m(x.data,x.mode)),b},[])},t.fromString=function(p,b){const x=u(p,o.isKanjiModeEnabled()),_=g(x),C=v(_,b),M=l.find_path(C.map,"start","end"),w=[];for(let A=1;A<M.length-1;A++)w.push(C.table[M[A]].node);return t.fromArray(f(w))},t.rawSplit=function(p){return t.fromArray(u(p,o.isKanjiModeEnabled()))}})(dm)),dm}var ym;function hw(){if(ym)return Mc;ym=1;const t=Hn(),e=ad(),i=qb(),r=Kb(),n=$b(),s=Zb(),a=Jb(),o=C1(),l=tw(),c=iw(),h=rw(),u=Vn(),d=cw();function f(M,w){const A=M.size,S=s.getPositions(w);for(let y=0;y<S.length;y++){const R=S[y][0],L=S[y][1];for(let I=-1;I<=7;I++)if(!(R+I<=-1||A<=R+I))for(let k=-1;k<=7;k++)L+k<=-1||A<=L+k||(I>=0&&I<=6&&(k===0||k===6)||k>=0&&k<=6&&(I===0||I===6)||I>=2&&I<=4&&k>=2&&k<=4?M.set(R+I,L+k,!0,!0):M.set(R+I,L+k,!1,!0))}}function g(M){const w=M.size;for(let A=8;A<w-8;A++){const S=A%2===0;M.set(A,6,S,!0),M.set(6,A,S,!0)}}function v(M,w){const A=n.getPositions(w);for(let S=0;S<A.length;S++){const y=A[S][0],R=A[S][1];for(let L=-2;L<=2;L++)for(let I=-2;I<=2;I++)L===-2||L===2||I===-2||I===2||L===0&&I===0?M.set(y+L,R+I,!0,!0):M.set(y+L,R+I,!1,!0)}}function m(M,w){const A=M.size,S=c.getEncodedBits(w);let y,R,L;for(let I=0;I<18;I++)y=Math.floor(I/3),R=I%3+A-8-3,L=(S>>I&1)===1,M.set(y,R,L,!0),M.set(R,y,L,!0)}function p(M,w,A){const S=M.size,y=h.getEncodedBits(w,A);let R,L;for(R=0;R<15;R++)L=(y>>R&1)===1,R<6?M.set(R,8,L,!0):R<8?M.set(R+1,8,L,!0):M.set(S-15+R,8,L,!0),R<8?M.set(8,S-R-1,L,!0):R<9?M.set(8,15-R-1+1,L,!0):M.set(8,15-R-1,L,!0);M.set(S-8,8,1,!0)}function b(M,w){const A=M.size;let S=-1,y=A-1,R=7,L=0;for(let I=A-1;I>0;I-=2)for(I===6&&I--;;){for(let k=0;k<2;k++)if(!M.isReserved(y,I-k)){let j=!1;L<w.length&&(j=(w[L]>>>R&1)===1),M.set(y,I-k,j),R--,R===-1&&(L++,R=7)}if(y+=S,y<0||A<=y){y-=S,S=-S;break}}}function x(M,w,A){const S=new i;A.forEach(function(k){S.put(k.mode.bit,4),S.put(k.getLength(),u.getCharCountIndicator(k.mode,M)),k.write(S)});const y=t.getSymbolTotalCodewords(M),R=o.getTotalCodewordsCount(M,w),L=(y-R)*8;for(S.getLengthInBits()+4<=L&&S.put(0,4);S.getLengthInBits()%8!==0;)S.putBit(0);const I=(L-S.getLengthInBits())/8;for(let k=0;k<I;k++)S.put(k%2?17:236,8);return _(S,M,w)}function _(M,w,A){const S=t.getSymbolTotalCodewords(w),y=o.getTotalCodewordsCount(w,A),R=S-y,L=o.getBlocksCount(w,A),I=S%L,k=L-I,j=Math.floor(S/L),W=Math.floor(R/L),Z=W+1,G=j-W,te=new l(G);let he=0;const Pe=new Array(L),Fe=new Array(L);let Je=0;const X=new Uint8Array(M.buffer);for(let Ae=0;Ae<L;Ae++){const De=Ae<k?W:Z;Pe[Ae]=X.slice(he,he+De),Fe[Ae]=te.encode(Pe[Ae]),he+=De,Je=Math.max(Je,De)}const Q=new Uint8Array(S);let pe=0,ie,ve;for(ie=0;ie<Je;ie++)for(ve=0;ve<L;ve++)ie<Pe[ve].length&&(Q[pe++]=Pe[ve][ie]);for(ie=0;ie<G;ie++)for(ve=0;ve<L;ve++)Q[pe++]=Fe[ve][ie];return Q}function C(M,w,A,S){let y;if(Array.isArray(M))y=d.fromArray(M);else if(typeof M=="string"){let j=w;if(!j){const W=d.rawSplit(M);j=c.getBestVersionForData(W,A)}y=d.fromString(M,j||40)}else throw new Error("Invalid data");const R=c.getBestVersionForData(y,A);if(!R)throw new Error("The amount of data is too big to be stored in a QR Code");if(!w)w=R;else if(w<R)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+R+`.
`);const L=x(w,A,y),I=t.getSymbolSize(w),k=new r(I);return f(k,w),g(k),v(k,w),p(k,A,0),w>=7&&m(k,w),b(k,L),isNaN(S)&&(S=a.getBestMask(k,p.bind(null,k,A))),a.applyMask(S,k),p(k,A,S),{modules:k,version:w,errorCorrectionLevel:A,maskPattern:S,segments:y}}return Mc.create=function(M,w){if(typeof M>"u"||M==="")throw new Error("No input text");let A=e.M,S,y;return typeof w<"u"&&(A=e.from(w.errorCorrectionLevel,e.M),S=c.from(w.version),y=a.from(w.maskPattern),w.toSJISFunc&&t.setToSJISFunction(w.toSJISFunc)),C(M,S,A,y)},Mc}var Mm={},Sm={},bm;function L1(){return bm||(bm=1,(function(t){function e(i){if(typeof i=="number"&&(i=i.toString()),typeof i!="string")throw new Error("Color should be defined as hex string");let r=i.slice().replace("#","").split("");if(r.length<3||r.length===5||r.length>8)throw new Error("Invalid hex color: "+i);(r.length===3||r.length===4)&&(r=Array.prototype.concat.apply([],r.map(function(s){return[s,s]}))),r.length===6&&r.push("F","F");const n=parseInt(r.join(""),16);return{r:n>>24&255,g:n>>16&255,b:n>>8&255,a:n&255,hex:"#"+r.slice(0,6).join("")}}t.getOptions=function(i){i||(i={}),i.color||(i.color={});const r=typeof i.margin>"u"||i.margin===null||i.margin<0?4:i.margin,n=i.width&&i.width>=21?i.width:void 0,s=i.scale||4;return{width:n,scale:n?4:s,margin:r,color:{dark:e(i.color.dark||"#000000ff"),light:e(i.color.light||"#ffffffff")},type:i.type,rendererOpts:i.rendererOpts||{}}},t.getScale=function(i,r){return r.width&&r.width>=i+r.margin*2?r.width/(i+r.margin*2):r.scale},t.getImageWidth=function(i,r){const n=t.getScale(i,r);return Math.floor((i+r.margin*2)*n)},t.qrToImageData=function(i,r,n){const s=r.modules.size,a=r.modules.data,o=t.getScale(s,n),l=Math.floor((s+n.margin*2)*o),c=n.margin*o,h=[n.color.light,n.color.dark];for(let u=0;u<l;u++)for(let d=0;d<l;d++){let f=(u*l+d)*4,g=n.color.light;if(u>=c&&d>=c&&u<l-c&&d<l-c){const v=Math.floor((u-c)/o),m=Math.floor((d-c)/o);g=h[a[v*s+m]?1:0]}i[f++]=g.r,i[f++]=g.g,i[f++]=g.b,i[f]=g.a}}})(Sm)),Sm}var wm;function uw(){return wm||(wm=1,(function(t){const e=L1();function i(n,s,a){n.clearRect(0,0,s.width,s.height),s.style||(s.style={}),s.height=a,s.width=a,s.style.height=a+"px",s.style.width=a+"px"}function r(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}t.render=function(n,s,a){let o=a,l=s;typeof o>"u"&&(!s||!s.getContext)&&(o=s,s=void 0),s||(l=r()),o=e.getOptions(o);const c=e.getImageWidth(n.modules.size,o),h=l.getContext("2d"),u=h.createImageData(c,c);return e.qrToImageData(u.data,n,o),i(h,l,c),h.putImageData(u,0,0),l},t.renderToDataURL=function(n,s,a){let o=a;typeof o>"u"&&(!s||!s.getContext)&&(o=s,s=void 0),o||(o={});const l=t.render(n,s,o),c=o.type||"image/png",h=o.rendererOpts||{};return l.toDataURL(c,h.quality)}})(Mm)),Mm}var Lc={},Em;function dw(){if(Em)return Lc;Em=1;const t=L1();function e(n,s){const a=n.a/255,o=s+'="'+n.hex+'"';return a<1?o+" "+s+'-opacity="'+a.toFixed(2).slice(1)+'"':o}function i(n,s,a){let o=n+s;return typeof a<"u"&&(o+=" "+a),o}function r(n,s,a){let o="",l=0,c=!1,h=0;for(let u=0;u<n.length;u++){const d=Math.floor(u%s),f=Math.floor(u/s);!d&&!c&&(c=!0),n[u]?(h++,u>0&&d>0&&n[u-1]||(o+=c?i("M",d+a,.5+f+a):i("m",l,0),l=0,c=!1),d+1<s&&n[u+1]||(o+=i("h",h),h=0)):l++}return o}return Lc.render=function(n,s,a){const o=t.getOptions(s),l=n.modules.size,c=n.modules.data,h=l+o.margin*2,u=o.color.light.a?"<path "+e(o.color.light,"fill")+' d="M0 0h'+h+"v"+h+'H0z"/>':"",d="<path "+e(o.color.dark,"stroke")+' d="'+r(c,l,o.margin)+'"/>',f='viewBox="0 0 '+h+" "+h+'"',g='<svg xmlns="http://www.w3.org/2000/svg" '+(o.width?'width="'+o.width+'" height="'+o.width+'" ':"")+f+' shape-rendering="crispEdges">'+u+d+`</svg>
`;return typeof a=="function"&&a(null,g),g},Lc}var Tm;function fw(){if(Tm)return ls;Tm=1;const t=Yb(),e=hw(),i=uw(),r=dw();function n(s,a,o,l,c){const h=[].slice.call(arguments,1),u=h.length,d=typeof h[u-1]=="function";if(!d&&!t())throw new Error("Callback required as last argument");if(d){if(u<2)throw new Error("Too few arguments provided");u===2?(c=o,o=a,a=l=void 0):u===3&&(a.getContext&&typeof c>"u"?(c=l,l=void 0):(c=l,l=o,o=a,a=void 0))}else{if(u<1)throw new Error("Too few arguments provided");return u===1?(o=a,a=l=void 0):u===2&&!a.getContext&&(l=o,o=a,a=void 0),new Promise(function(f,g){try{const v=e.create(o,l);f(s(v,a,l))}catch(v){g(v)}})}try{const f=e.create(o,l);c(null,s(f,a,l))}catch(f){c(f)}}return ls.create=e.create,ls.toCanvas=n.bind(null,i.render),ls.toDataURL=n.bind(null,i.renderToDataURL),ls.toString=n.bind(null,function(s,a,o){return r.render(s,o)}),ls}var pw=fw();const mw=jb(pw);function fa(t,e,i,r,n,s){const a=Math.min(s,r/2,n/2);t.beginPath(),t.moveTo(e+a,i),t.arcTo(e+r,i,e+r,i+n,a),t.arcTo(e+r,i+n,e,i+n,a),t.arcTo(e,i+n,e,i,a),t.arcTo(e,i,e+r,i,a),t.closePath()}function gw(t,e=1,i=1){var a,o,l;const r=Math.min(255,Math.round(((a=t==null?void 0:t[0])!=null?a:.03)*255*e)),n=Math.min(255,Math.round(((o=t==null?void 0:t[1])!=null?o:.02)*255*e)),s=Math.min(255,Math.round(((l=t==null?void 0:t[2])!=null?l:.04)*255*e));return`rgba(${r}, ${n}, ${s}, ${i})`}async function _w({treeCanvas:t,greeting:e="Merry Christmas",blessing:i={to:"",lines:[]},sharerName:r="",themeId:n="classicEmerald",photoCount:s=0,shareUrl:a}){var o;if(!a)throw new Error("缺少分享链接，无法生成海报二维码");(o=document.fonts)!=null&&o.ready&&await Promise.race([document.fonts.ready,new Promise(y=>setTimeout(y,2e3))]).catch(()=>{});const l=Tn[n]||Tn.classicEmerald,c=l.accent||"#f9dda0",h=l.textColor||"#f7e4f0",u=String(r||"").trim(),d=String(e||"").trim()||"Merry Christmas",f=1080,g=1440,v=document.createElement("canvas");v.width=f,v.height=g;const m=v.getContext("2d",{colorSpace:"srgb"})||v.getContext("2d");if(!m)throw new Error("无法创建海报画布");const p=m.createLinearGradient(0,0,0,g);p.addColorStop(0,"#080510"),p.addColorStop(.5,gw(l.skyGlow,2.2,1)),p.addColorStop(1,"#05030a"),m.fillStyle=p,m.fillRect(0,0,f,g);const b=m.createRadialGradient(f*.5,520,40,f*.5,520,560);b.addColorStop(0,l.accentSoft||"rgba(249, 221, 160, 0.22)"),b.addColorStop(1,"rgba(8, 5, 14, 0)"),m.fillStyle=b,m.fillRect(0,0,f,g);for(let y=0;y<64;y++){const R=(Math.sin((y+1)*91.37)*43758.5453%1+1)%1,L=(Math.sin((y+1)*37.19)*29183.123%1+1)%1;m.fillStyle=y%3===0?c:"#fff6ee",m.globalAlpha=.16+y%5*.09,m.beginPath(),m.arc(R*f,L*g,1+y%3*.8,0,Math.PI*2),m.fill()}m.globalAlpha=1,m.strokeStyle=c,m.globalAlpha=.42,m.lineWidth=2,fa(m,28,28,f-56,g-56,28),m.stroke(),m.globalAlpha=.18,m.lineWidth=1,fa(m,38,38,f-76,g-76,22),m.stroke(),m.globalAlpha=1;const x=68,_=68,C=f-136,M=960;if(m.save(),fa(m,x,_,C,M,28),m.clip(),m.fillStyle="#07050c",m.fillRect(x,_,C,M),t&&t.width&&t.height){const y=Math.max(C/t.width,M/t.height),R=t.width*y,L=t.height*y;m.drawImage(t,x+(C-R)/2,_+(M-L)/2,R,L)}const w=m.createLinearGradient(0,_,0,_+250);w.addColorStop(0,"rgba(6, 4, 12, 0.78)"),w.addColorStop(1,"rgba(6, 4, 12, 0)"),m.fillStyle=w,m.fillRect(x,_,C,250),m.restore(),m.strokeStyle="rgba(255, 232, 204, 0.28)",m.lineWidth=2,fa(m,x,_,C,M,28),m.stroke(),m.textAlign="center",m.fillStyle=c,m.font='600 21px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',m.fillText("✦  GALAXY CHRISTMAS TREE  ✦",f/2,_+44),m.save(),m.shadowColor=c,m.shadowBlur=22,m.fillStyle=h,m.font='italic 64px Georgia, "Times New Roman", "PingFang SC", serif',m.fillText(d,f/2,_+112,C-96),m.restore();const A=String((i==null?void 0:i.to)||"").trim();A&&(m.save(),m.shadowColor=c,m.shadowBlur=12,m.fillStyle="rgba(255, 246, 238, 0.94)",m.font='italic 40px Georgia, "STKaiti", "KaiTi", serif',m.fillText(A,f/2,_+172,C-120),m.restore());const S=document.createElement("canvas");return await mw.toCanvas(S,a,{width:244,margin:0,errorCorrectionLevel:"M",color:{dark:"#100c18",light:"#ffffff"}}),m.fillStyle="#ffffff",fa(m,68,1072,284,284,20),m.fill(),m.drawImage(S,88,1092,244,244),m.textAlign="left",m.fillStyle=c,m.font='bold 42px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',m.fillText("微信扫码",396,1152),m.fillStyle="#fff6ee",m.font='600 32px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',m.fillText(u?`查收「${u}」的圣诞树`:"点亮专属星河圣诞树",396,1218,f-456),m.fillStyle="rgba(246, 232, 218, 0.78)",m.font='24px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',m.fillText(s>0?"旋转赏树 · 星云看照片 · 读冬日祝福":"旋转赏树 · 赏星河粒子 · 读冬日祝福",396,1276,f-456),m.fillStyle="rgba(246, 232, 218, 0.56)",m.font='21px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',m.fillText(s>0?`${l.name} · 共 ${s} 张星河照片`:`${l.name} · 专属星河祝福`,396,1324,f-456),v}const Wh="galaxy_tree_sharer_name",I1="./images/support-alipay.jpg",vw=6e3,xw=6e3;function Ne(t,e,i){const r=document.createElement(t);return e&&(r.textContent=e),i&&(r.className=i),r}function U1(){const t=Ne("section","","tree-share-notice"),e=Ne("p");e.append("该网站使用者已超 ",Ne("strong","3000 人以上","tree-share-notice-accent"),"。如果这份作品给您带来了温暖，制作不易，你的支持是我最大的动力！");const i=Ne("p","如果这个作品给你或重要的人带去了冬日里的浪漫与快乐，欢迎稍微支持一下我的作品，感谢使用！"),r=Ne("p");r.append("您可截图用支付宝扫下面的码支付 ",Ne("strong","1 元、2 元、5 元","tree-share-notice-accent"),"。感谢您的支持。");const n=Ne("img","","tree-share-support-qr");return n.src=I1,n.alt="支付宝赞赏二维码",n.loading="eager",n.decoding="sync",t.append(Ne("strong","作者：资源告急","tree-share-notice-title"),e,i,r,n),t}function yw(){const t=Ne("div","","tree-share-uploading-card"),e=Ne("div","","tree-share-uploading-head"),i=Ne("span","","tree-share-spinner");i.setAttribute("aria-hidden","true");const r=Ne("span","正在准备上传…","tree-share-uploading-progress");e.append(i,r);const n=U1(),s=Ne("section","","tree-share-notice hidden");s.append(Ne("strong","开源说明与版权声明","tree-share-notice-title"),Ne("p","欢迎大家体验和使用本开源项目！如果喜欢这个项目，欢迎点一个 Star ⭐ 支持一下！"));const a=Ne("p");a.append("想查看项目演示效果和详细使用教程，欢迎关注我的抖音号：",Ne("strong","Vvxxx1223","tree-share-notice-accent"),"，抖音里有详细使用教程。");const o=Ne("p");o.append(Ne("strong","原创声明：","tree-share-notice-accent"),"本项目代码与视觉/交互设计均为个人倾心打造。如需基于本项目进行二次创作、转载、视频展示或用于其他场景，请务必明确标注原创来源与作者信息（本 GitHub 仓库及抖音号 Vvxxx1223）；未经授权严禁抹除署名、倒卖或违规商用，侵权必究。"),s.append(a,o),t.append(e,n,s);let l=0,c=!1,h=!1,u;const d=new Promise(g=>{u=g}),f=()=>{h||(h=!0,u())};return l=setTimeout(()=>{c||(n.classList.add("hidden"),s.classList.remove("hidden"),l=setTimeout(()=>{c||f()},xw))},vw),{card:t,progress:r,minShowcaseDone:d,dispose:()=>{c=!0,clearTimeout(l),f()}}}function cs(t,e,i="tool-btn"){const r=Ne("button",t,i);return r.type="button",r.addEventListener("click",e),r}function Am(){try{return localStorage.getItem(Wh)||""}catch{return""}}function Mw(t){try{t?localStorage.setItem(Wh,t):localStorage.removeItem(Wh)}catch{}}function D1(t=globalThis.window,e=globalThis.navigator){var i,r;const n=(e==null?void 0:e.userAgent)||"";return/Android|iPhone|iPad|iPod|Mobile|MicroMessenger/i.test(n)?!0:!!((r=(i=t==null?void 0:t.matchMedia)==null?void 0:i.call(t,"(pointer: coarse)"))!=null&&r.matches)}function Sw(t,e,i){return t!=null&&t.toBlob?new Promise(r=>{t.toBlob(n=>r(n||null),e,i)}):Promise.resolve(null)}function N1(t,e=globalThis.navigator){if(!t||typeof(e==null?void 0:e.share)!="function")return!1;if(typeof e.canShare!="function")return!0;try{return!!e.canShare({files:[t]})}catch{return!1}}function bw({blob:t,file:e,filename:i,mobile:r=D1(),nav:n=globalThis.navigator,doc:s=globalThis.document,urlApi:a=globalThis.URL}){if(r){if(N1(e,n)){const c=n.share({files:[e]});return Promise.resolve(c).then(()=>({outcome:"shared",message:"已调起系统保存，请在相册中查看海报照片。"}),h=>(h==null?void 0:h.name)==="AbortError"?{outcome:"cancelled",message:"已取消系统保存，也可直接长按上方海报选择「存储到照片」。"}:{outcome:"long-press",message:"当前浏览器不支持一键存相册，请直接长按上方海报选择「存储到照片 / 保存图片」。"})}return Promise.resolve({outcome:"long-press",message:"请直接长按上方海报照片，选择「保存到相册 / 存储到照片」。"})}if(!t)return Promise.resolve({outcome:"error",message:"海报导出失败，请右键海报保存"});const o=a.createObjectURL(t),l=s.createElement("a");return l.href=o,l.download=i,s.body.append(l),l.click(),l.remove(),setTimeout(()=>a.revokeObjectURL(o),15e3),Promise.resolve({outcome:"downloaded",message:"海报已开始下载。"})}class ww{constructor(e){var i;this.getTree=e,this.dialog=document.getElementById("tree-share-dialog"),this.title=document.getElementById("tree-share-title"),this.content=document.getElementById("tree-share-content"),this.status=document.getElementById("tree-share-status"),this.closeButton=document.getElementById("tree-share-close"),this.dialog.addEventListener("cancel",r=>{this.closeButton.disabled&&r.preventDefault()}),document.getElementById("btn-tree-share").addEventListener("click",()=>this.selectPhotos()),document.getElementById("btn-tree-share-manage").addEventListener("click",()=>{this.open("管理分享"),this.manage()}),(i=document.getElementById("btn-support-qr"))==null||i.addEventListener("click",()=>{this.showSupportQr()})}open(e){this.title.textContent=e,this.content.replaceChildren(),this.status.textContent="",this.dialog.open||this.dialog.showModal()}showSupportQr(){this.open("赞赏二维码"),this.content.append(U1())}selectPhotos(){if(this.open("分享圣诞树"),typeof Image=="function"){const u=new Image;u.src=I1}const e=this.getTree(),i=Ne("p","当前主题、祝福语和选中的照片（可选）将一起生成分享海报。拿到链接或二维码的人都能查看。","photo-modal-tip"),r=Ne("label","","blessing-field");r.append(Ne("span","分享者署名（选填，将印在海报上）"));const n=Ne("input","","blessing-input");n.type="text",n.maxLength=24,n.placeholder="例如：你的名字 / 小星",n.value=Am(),r.append(n);const s=Ne("div","","photo-grid tree-share-selection"),a=e.photos.map((u,d)=>{const f=Ne("label","","photo-thumb-card"),g=Ne("input");g.type="checkbox",g.setAttribute("aria-label","选择第 "+(d+1)+" 张照片"),g.checked=d<hi;const v=Ne("img");return v.src=u,v.alt="",v.loading="lazy",f.append(v,g),s.append(f),g}),o=Ne("div","","tree-share-form"),l=Ne("div","","photo-modal-actions"),c=cs("上传并生成分享海报",async()=>{var u;const d=e.photos.filter((b,x)=>a[x].checked),f=n.value.trim();Mw(f),c.disabled=this.closeButton.disabled=n.disabled=!0,a.forEach(b=>{b.disabled=!0});const{card:g,progress:v,minShowcaseDone:m,dispose:p}=yw();o.classList.add("hidden"),this.content.append(g),this.status.textContent="";try{const b=(u=e.captureTree)==null?void 0:u.call(e),x=await Xb({...e,photos:d},{onProgress:_=>{v.textContent=_}});v.textContent="分享已就绪，即将展示海报…",await m,await this.showLink(x,{greeting:e.greeting,blessing:e.blessing,sharerName:f,themeId:e.themeId,photoCount:d.length,treeCanvas:b})}catch(b){g.remove(),o.classList.remove("hidden"),this.status.textContent=b.message}finally{p(),this.closeButton.disabled=n.disabled=!1,a.forEach(b=>{b.disabled=!1}),c.disabled=!1}},"tool-btn active"),h=()=>{const u=a.filter(d=>d.checked).length;e.photos.length?u?this.status.textContent="已选 "+u+" 张 · 每份最多 "+hi+" 张":this.status.textContent="已选 0 张照片 · 将仅分享圣诞树与冬日祝福":this.status.textContent="当前未上传照片 · 可直接分享圣诞树与冬日祝福",c.textContent=u>0?"上传并生成分享海报":"生成分享海报",c.disabled=u>hi};s.addEventListener("change",h),l.append(c),e.photos.length?o.append(i,r,s,l):o.append(i,r,l),this.content.append(o),h()}async showLink(e,i={}){var c,h,u,d,f,g;var r;this.open("圣诞树分享海报");const n=sd(e),s=Ne("p","保存海报后发送到微信，好友扫码即可观赏圣诞树与照片。","photo-modal-tip"),a=Ne("input","","blessing-input tree-share-link");a.readOnly=!0,a.value=n,a.setAttribute("aria-label","分享链接"),a.addEventListener("focus",()=>a.select());const o=Ne("div","","photo-modal-actions"),l=Ne("a","打开分享","tool-btn");l.href=n,l.target="_blank",l.rel="noopener",o.append(cs("复制链接",async()=>{try{await navigator.clipboard.writeText(n),this.status.textContent="链接已复制"}catch{a.focus(),this.status.textContent="请手动复制选中的链接"}}),l),this.content.append(s,a,o),this.status.textContent="正在合成分享海报…";try{const v=this.getTree(),m=await _w({treeCanvas:(c=i.treeCanvas)!=null?c:(r=v.captureTree)==null?void 0:r.call(v),greeting:(h=i.greeting)!=null?h:v.greeting,blessing:(u=i.blessing)!=null?u:v.blessing,sharerName:(d=i.sharerName)!=null?d:Am(),themeId:(f=i.themeId)!=null?f:v.themeId,photoCount:(g=i.photoCount)!=null?g:v.photos.length,shareUrl:n}),p=D1(),b=p?"image/jpeg":"image/png",x=p?.95:void 0,_=p?"星河圣诞树分享海报.jpg":"星河圣诞树分享海报.png",C=Ne("img","","tree-share-poster");C.src=m.toDataURL(b,x),C.alt="星河圣诞树分享海报";const M=await Sw(m,b,x),w=M&&typeof File<"u"?new File([M],_,{type:b}):null,A=p&&N1(w),S=cs(p?A?"保存到相册":"长按海报存相册":"保存海报",async()=>{var y;const R=await bw({blob:M,file:w,filename:_,mobile:p});this.status.textContent=R.message,R.outcome==="long-press"&&((y=C.scrollIntoView)==null||y.call(C,{behavior:"smooth",block:"center"}))},"tool-btn active");s.after(C),o.prepend(S),p?(s.textContent=A?"点击「保存到相册」后在系统弹窗中选择「存储图像」，或长按海报保存为照片。":"请直接长按上方海报照片，选择「保存到相册 / 存储到照片」。",this.status.textContent=A?"海报照片已生成，点击「保存到相册」或长按图片即可存入相册。":"海报照片已生成，请长按上方图片保存到相册。"):this.status.textContent="分享海报已生成，保存后发给好友扫码即可观赏。"}catch{this.status.textContent="海报生成失败，仍可复制下方链接分享。"}}async manage(){const e=A1();if(!e){this.status.textContent="此浏览器还没有可管理的分享。";return}this.status.textContent="正在读取分享记录…",this.closeButton.disabled=!0;try{const i=await rl({action:"list",...e}),r=Ne("div","","tree-share-history"),n=Ne("div","","photo-modal-actions"),s=async(a,o)=>{if(!(a==="revoke"&&!window.confirm("撤销这份分享或草稿？原二维码将失效。"))){[...r.querySelectorAll("button"),...n.querySelectorAll("button")].forEach(l=>{l.disabled=!0}),this.closeButton.disabled=!0;try{await rl({action:a,...e,shareId:o}),await this.manage()}catch(l){this.status.textContent=l.message,[...r.querySelectorAll("button"),...n.querySelectorAll("button")].forEach(c=>{c.disabled=!1})}finally{this.closeButton.disabled=!1}}};for(const a of i.shares){const o=Ne("section","","tree-share-history-row"),l=Ne("div","","photo-modal-actions"),c=a.kind==="published";o.append(Ne("strong",a.greeting),Ne("p",(c?"已发布":"上传草稿")+" · "+a.photoCount+" 张 · "+new Date(a.updatedAt).toLocaleString(),"photo-modal-tip")),c&&l.append(cs("查看海报",()=>this.showLink(a.shareId,{greeting:a.greeting,themeId:a.themeId,photoCount:a.photoCount}))),l.append(cs(c?"撤销分享":"删除草稿",()=>s("revoke",a.shareId))),o.append(l),r.append(o)}i.cleanupPending&&n.append(cs("重试清理",()=>s("retry-cleanup"))),this.content.replaceChildren(r,n),this.status.textContent=i.shares.length?"":"此浏览器没有可管理的分享。"}catch(i){this.status.textContent=i.message}finally{this.closeButton.disabled=!1}}}const od=1.7,Xh=4,Ew=2.36,Cm="#ffd082",Tw="#fff7e2",Bs=t=>Math.max(0,Math.min(1,t)),Aw=t=>1-(1-Bs(t))**3,Rm=(t,e)=>Array.from((t||"").trim().replace(/\s+/g," ")).slice(0,e).join("");function pa(t){const e=document.createElement("canvas");e.width=e.height=48;const i=e.getContext("2d"),r=i.createRadialGradient(24,24,0,24,24,24);return r.addColorStop(0,"#fff"),r.addColorStop(.1,Tw),r.addColorStop(.23,t),r.addColorStop(.43,t+"38"),r.addColorStop(1,t+"00"),i.fillStyle=r,i.fillRect(0,0,48,48),e}function Ca(t,e,i,r,n){t.drawImage(e,i-n,r-n,n*2,n*2)}const jh=t=>"400 "+t+'px "Long Cang", "STKaiti", "Kaiti SC", "KaiTi", "Songti SC", "Noto Serif SC", Georgia, serif';function Cw(t,e,i,r){if(r(t)<=e*1.18)return[t];const n=Array.from(t);let s=[t],a=1/0;for(let o=1;o<n.length;o++){const l=n.slice(0,o).join("").trim(),c=n.slice(o).join("").trim();if(!l||!c)continue;const h=/^[，、。！？；：,.!?;:]/.test(c)||/[a-z0-9]$/i.test(n[o-1])&&/^[a-z0-9]/i.test(n[o]),u=Math.max(r(l),r(c))+(h?i*1.35:0);u<a&&(a=u,s=[l,c])}return s}function Rw(t,e,i,r,n){const s=r*1.18,a=s*i.length;t.width=Math.ceil(n+16),t.height=Math.ceil(a+r*.36+16),e.font=jh(r),e.textAlign="center",e.textBaseline="middle",e.lineWidth=Math.max(.65,r*.009),e.lineJoin="round",i.forEach((h,u)=>{const d=t.height/2+(u-(i.length-1)/2)*s;e.fillText(h,t.width/2,d),e.strokeText(h,t.width/2,d)});const o=e.getImageData(0,0,t.width,t.height).data,l=[],c=Math.max(1,Math.sqrt(t.width*t.height/36e3));for(let h=0;h<t.height;h+=c)for(let u=0;u<t.width;u+=c)o[(Math.floor(h)*t.width+Math.floor(u))*4+3]>120&&l.push([u-t.width/2+(Math.random()-.5)*c,h-t.height/2+(Math.random()-.5)*c,Math.random()]);return{points:l,height:a}}function Pw(t,e,i,r){const n=document.createElement("canvas"),s=n.getContext("2d",{willReadFrequently:!0}),a=b=>s.measureText(b).width,o=Math.min(i*(i>=820?.076:.125),r*.132,118),l=i*.86;s.font=jh(o);const c=[t,e].filter(Boolean).map(b=>Cw(b,l,o,a)),h=Math.max(...c.flat().map(a)),u=c.reduce((b,x)=>b+x.length,0),d=Math.min(o,o*l/h,r*.65/(1.18*u+.3));s.font=jh(d);const f=c.map(b=>Math.max(...b.map(a))),g=c.map((b,x)=>Rw(n,s,b,d,f[x])),v=g.length>1?d*.3:0,m=u*d*1.18+v;let p=r*.49-m/2;for(const b of g)b.y=p+b.height/2,p+=b.height+v;return g}function qr(t,e,i,r,n,s,a=104){const o=Math.round(a*.52),l=Array.from({length:a+o},(c,h)=>{const u=h>=a,d=u?o:a,f=(h%a+Math.random())*(2*Math.PI/d),g=Math.random(),v=u?.27+g*.44:.75+g*.35;return{vx:Math.cos(f)*v,vy:Math.sin(f)*v,life:.8+Math.random()*(od-.8),size:u?2.5+g*2.5:4+g*3.5,seed:g,core:u}});return{x:t,y:e,start:i,color:r,sprite:n,scale:s,sparks:l}}function Lw(t,e){const i=["left","left","right","left","right","right","right","left","right","left"];return i.slice(0,e?8:i.length).map((r,n)=>{const s=n*29%53/53,a=n*19%47/47,o=e?.24+.1*s:.18+.16*s,l=r==="left"?o:1-o,c=.19+.37*a,h=.48+.5*n,[u,d]=t[(n*3+Math.floor(n/4))%t.length],f=(e?.72:.86)+.31*a;return qr(l,c,h,u,d,f,e?42:62)})}const Iw=(t,e,i)=>Math.min(e*.46,i*.34,325)*t.scale,Pm=(t,e)=>(1-Math.exp(-Math.max(0,e)*3.1))*t;function Uw(t,e,i,r,n,s,a){const o=Aw(1+e/.56),l=Math.min(n*.38,285),c=r+(1-o)*l;t.strokeStyle=s,t.lineWidth=1.35,t.globalAlpha=.8*o,t.beginPath(),t.moveTo(i-11*(1-o),c),t.lineTo(i-14*(1-o),c+20*o),t.stroke();for(let h=4;h>=0;h--)t.globalAlpha=(1-h*.18)*o,Ca(t,a,i-11*(1-o),c+h*5,7-h*.8)}function Lm(t,e,i,r,n,s=Iw(e,r,n)){const a=i-e.start;if(a<-.56||a>=od)return;const o=e.x*r,l=e.y*n;if(t.strokeStyle=e.color,t.lineWidth=1.35,a<0){Uw(t,a,o,l,n,e.color,e.sprite);return}const c=Pm(s,a),h=Pm(s,a-.11),u=a*a*44,d=1-Bs(a/.21);d>0&&(t.globalAlpha=d*.9,Ca(t,e.sprite,o,l,20+42*(1-d)));for(const f of e.sparks){if(a>=f.life)continue;const g=o+f.vx*c,v=l+f.vy*c+u,m=Bs((f.life-a)/.53)*(.74+.26*Math.cos(f.seed*32+a*24));t.globalAlpha=m*.53,t.beginPath(),t.moveTo(o+f.vx*h,l+f.vy*h+u-a*9),t.lineTo(g,v),t.stroke(),t.globalAlpha=m,Ca(t,e.sprite,g,v,f.size),f.core&&f.seed>.65&&a>.27&&(t.globalAlpha=m*.7,Ca(t,e.sprite,g+f.vx*8,v+9+a*10,2.8))}}function Dw(t,e,i,r,n,s,a,o){const l=s?0:Bs((r-Xh+1.05)/1.05),c=s?0:Math.exp(-r*5),h=1-.16*c,u=(e[0].y-e[0].height/2+e.at(-1).y+e.at(-1).height/2)/2;t.fillStyle=a.textColor;for(const d of e)for(const[f,g,v]of d.points){const m=v*Math.PI*2,p=i/2+f*h+Math.cos(m)*l*38,b=u+(d.y+g-u)*h+(16+Math.sin(m)*31)*l,x=.9+v*.8,_=s?.94:.72+.27*Math.cos(r*5+v*31);t.globalAlpha=Math.min(1,n*_*(1+.26*c)),t.fillRect(p-x*.5,b-x*.5,x,x),v>.93&&Ca(t,o,p,b,3.8+c*2)}}function Im(t,e,i,r){const n=e-t.start;if(n<-.56||n>=od)return;const s=Math.max(-.75,Math.min(.75,(t.x-.5)*1.5));t.launched||(t.launched=!0,r("launch",{pan:s,big:i})),n>=0&&!t.bursted&&(t.bursted=!0,r("burst",{pan:s,big:i}))}class Nw{constructor(e,i,r=()=>{}){this.canvas=e,this.getTheme=i,this.onSound=r,this.frame=0}cancel(){cancelAnimationFrame(this.frame),this.frame=0,this.canvas.hidden=!0}play(e,i,{standalone:r=!1}={}){this.cancel();const n=this.canvas.getContext("2d");if(!n){i();return}const s=Rm(e.sender,16),a=Rm(e.fireworkText,24)||"圣诞快乐";this.canvas.setAttribute("aria-label",[s,a].filter(Boolean).join(" · ")),this.canvas.hidden=!1;const o=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=pa("#ffb54b"),c=pa("#ff826f"),h=pa("#a2bbff"),u=pa("#e9a9ff"),d=o?[]:r?Lw([["#ffc877",l],["#ffad92",c],["#b9caff",h],["#f2bdff",u]],(this.canvas.clientWidth||window.innerWidth)<=820):[qr(.17,.25,.54,"#ffc877",l,1.03),qr(.8,.21,.72,"#b9caff",h,.94),qr(.31,.4,.94,"#ffad92",c,.85),qr(.71,.43,1.14,Cm,l,1.06),qr(.105,.51,1.47,"#b9caff",h,.69),qr(.89,.55,1.67,"#f2bdff",u,.81)],f=o?null:qr(.5,.49,r?d.at(-1).start+.95:Ew,Cm,l,1,304),g=f?f.start+.3:0;let v=0,m=0,p,b,x,_,C=0,M=!1;const w=A=>{if(b!==void 0&&(C+=Math.min(.12,(A-b)/1e3)),b=A,C>=g+Xh){this.cancel(),i();return}const S=this.canvas.clientWidth||window.innerWidth,y=this.canvas.clientHeight||window.innerHeight;if(S!==v||y!==m){v=S,m=y;const I=Math.min(window.devicePixelRatio||1,1.5);this.canvas.width=Math.round(S*I),this.canvas.height=Math.round(y*I),n.setTransform(I,0,0,I,0,0),p=Pw(s,a,S,y)}const R=this.getTheme();R!==x&&(x=R,_=pa(x.accent),f&&(f.color=x.accent,f.sprite=_)),n.globalAlpha=1,n.clearRect(0,0,v,m);const L=C-g;if(n.globalCompositeOperation=o?"source-over":"lighter",f){for(const k of d)Im(k,C,!1,this.onSound),Lm(n,k,C,v,m);const I=Math.min(v*.47,m*.59,460);Im(f,C,!0,this.onSound),Lm(n,f,C,v,m,I)}if(L>=0){M||(M=!0,this.onSound("chime"));const I=(o?1:.48+.52*Bs(L/.22))*Bs((Xh-L)/1.05);Dw(n,p,v,L,I,o,x,_)}this.frame=requestAnimationFrame(w)};this.frame=requestAnimationFrame(w)}}const Um="galaxy_tree_greeting",Dm="galaxy_tree_blessing",Do="Merry Christmas",Mr={to:"TO: 亲爱的你",lines:["圣诞快乐！","但愿这个冬天，爱与好运同在，","在无法预料的未来里，","我们平安就好。","祝眉目舒展，顺问冬安。"]};class kw{constructor({experience:e,handController:i,photoStore:r,sharedTree:n,sound:s=null,onOpeningPlaybackChange:a}){var o,l;if(this.experience=e,this.handController=i,this.photoStore=r,this.sound=s,this.shared=!!n,this.openingPlaying=!1,this.onOpeningPlaybackChange=a,this.greetingEl=document.getElementById("greeting"),this.btnRotate=document.getElementById("btn-rotate"),this.btnReplay=document.getElementById("btn-replay"),this.btnMode=document.getElementById("btn-mode"),this.btnPhotoFireworks=document.getElementById("btn-photo-fireworks"),this.modeLabel=document.getElementById("mode-label"),this.themeGroup=document.getElementById("theme-group"),this.selectQuality=document.getElementById("select-quality"),this.btnCam=document.getElementById("btn-cam"),this.btnPhotos=document.getElementById("btn-photos"),this.photoBadge=document.getElementById("photo-badge"),this.btnBlessing=document.getElementById("btn-blessing"),this.btnReset=document.getElementById("btn-reset"),this.btnFull=document.getElementById("btn-full"),this.btnToolbarHide=document.getElementById("btn-toolbar-hide"),this.btnToolbarShow=document.getElementById("btn-toolbar-show"),this.btnSound=document.getElementById("btn-sound"),this.btnMusicNext=document.getElementById("btn-music-next"),this.toolbarHidden=!1,this.photoInput=document.getElementById("photo-input"),this.photoModal=document.getElementById("photo-modal"),this.photoModalTitle=document.getElementById("photo-modal-title"),this.photoModalStatus=document.getElementById("photo-modal-status"),this.btnPhotoClose=document.getElementById("btn-photo-close"),this.btnPhotoUpload=document.getElementById("btn-photo-upload"),this.btnPhotoClear=document.getElementById("btn-photo-clear"),this.photoGrid=document.getElementById("photo-grid"),this.camHud=document.getElementById("cam-hud"),this.handReticle=document.getElementById("hand-reticle"),this.btnCamCollapse=document.getElementById("btn-cam-collapse"),this.btnCamClose=document.getElementById("btn-cam-close"),this.camCollapsed=!1,this._lastReticle={visible:!1,px:-1,py:-1,locked:!1,pinching:!1},this.gestureBadge=document.getElementById("gesture-badge"),this.camProgress=document.getElementById("cam-progress"),this.camProgressBar=document.getElementById("cam-progress-bar"),this.camError=document.getElementById("cam-error"),this.statusEl=document.getElementById("status"),this.hintEl=document.getElementById("hint"),this.introPoetry=document.getElementById("intro-poetry"),this.poetryLetter=document.getElementById("poetry-letter"),this.poetryToEl=document.getElementById("poetry-to"),this.poetryLinesEl=document.getElementById("poetry-lines"),this.poetryTimers=[],this.poetryRunId=0,this.finale=new Nw(document.getElementById("blessing-finale"),()=>this.experience.targetTheme,(c,h)=>{var u;return(u=this.sound)==null?void 0:u.playFireworkEvent(c,h)}),this.plainFireworksActive=!1,this._fontPreloadKey="",this._fontPreloadPromise=null,this.blessingModal=document.getElementById("blessing-modal"),this.btnBlessingClose=document.getElementById("btn-blessing-close"),this.inputBlessingTo=document.getElementById("input-blessing-to"),this.inputBlessingBody=document.getElementById("input-blessing-body"),this.inputBlessingSender=document.getElementById("input-blessing-sender"),this.inputBlessingFirework=document.getElementById("input-blessing-firework"),this.btnBlessingSave=document.getElementById("btn-blessing-save"),this.btnBlessingReset=document.getElementById("btn-blessing-reset"),this.btnBlessingCancel=document.getElementById("btn-blessing-cancel"),this.blessing=n?n.blessing:this._loadBlessing(),this._preloadBlessingFonts(this.blessing),this.themeButtons=new Map,this.editingGreeting=!1,this.savedGreeting=(n?n.greeting:localStorage.getItem(Um))||Do,this._initGreeting(),this._initThemeDots(),this._initHintText(),this._bindEvents(),this.applyThemeUI(this.experience.themeId),this.syncRotateUI(),this.syncModeUI(),this.syncFullscreenUI(),this.syncSoundUI(),(l=(o=this.sound)==null?void 0:o.setOnChange)==null||l.call(o,()=>this.syncSoundUI()),n){document.body.classList.add("shared-mode"),this.experience.setTheme(n.themeId),this.applyThemeUI(this.experience.themeId),this.btnBlessing.classList.add("hidden"),this.greetingEl.removeAttribute("title"),this.greetingEl.removeAttribute("aria-label"),this.poetryLetter.removeAttribute("title"),document.getElementById("photo-edit-actions").classList.add("hidden");const c=document.getElementById("make-own-tree");c.href=sd(),c.classList.remove("hidden");for(const h of n.photos)this.experience.photoWall.addPhoto({id:h.id,dataUrl:h.url});this.refreshPhotoUI()}else this.storedPhotosReady=this._loadStoredPhotos(),new ww(()=>({greeting:this.savedGreeting,blessing:this.blessing,themeId:this.experience.themeId,photos:this.experience.photoWall.items.map(c=>c.dataUrl),captureTree:()=>this.experience.captureTreePosterFrame()}));this.setToolbarHidden(!0)}_loadBlessing(){try{const e=localStorage.getItem(Dm);if(e){const i=JSON.parse(e),r=typeof(i==null?void 0:i.to)=="string"?i.to:Mr.to,n=Array.isArray(i==null?void 0:i.lines)?i.lines.filter(s=>typeof s=="string"):Mr.lines;if(r||n.length)return{to:r,lines:n,sender:typeof i.sender=="string"?i.sender:"",fireworkText:typeof i.fireworkText=="string"?i.fireworkText:""}}}catch{}return{to:Mr.to,lines:[...Mr.lines]}}_hasCustomBlessing(){var e;const i=(e=this.savedGreeting)==null?void 0:e.trim(),{to:r,lines:n,sender:s,fireworkText:a}=this.blessing,o=r.trim(),l=n.map(c=>c.trim()).filter(Boolean).join(`
`);return!!(s!=null&&s.trim()||a!=null&&a.trim()||i&&i!==Do||o&&o!==Mr.to||l&&l!==Mr.lines.join(`
`))}openBlessingModal(){this.shared||(this.cancelIntroPoetry(),this.inputBlessingTo.value=this.blessing.to,this.inputBlessingBody.value=this.blessing.lines.join(`
`),this.inputBlessingSender.value=this.blessing.sender||"",this.inputBlessingFirework.value=this.blessing.fireworkText||"",this.blessingModal.classList.remove("hidden"),this.inputBlessingBody.focus())}closeBlessingModal(){this.blessingModal.classList.add("hidden")}_getBlessingChars(e=this.blessing){const i=[e==null?void 0:e.to,...(e==null?void 0:e.lines)||[],e==null?void 0:e.sender,(e==null?void 0:e.fireworkText)||"圣诞快乐"].join("").replace(/\s+/g,"");return Array.from(new Set(i))}_preloadBlessingFonts(e=this.blessing){var i;const r=this._getBlessingChars(e),n=r.join("");if(!n||!((i=document.fonts)!=null&&i.load))return Promise.resolve(!1);if(this._fontPreloadKey===n&&this._fontPreloadPromise)return this._fontPreloadPromise;const s=Promise.all(r.map(a=>document.fonts.load('400 24px "Long Cang"',a))).then(a=>{const o=new Set;for(const c of a)for(const h of c||[])o.add(h);const l=o.size>0&&Array.from(o).every(c=>c.status==="loaded");return!l&&this._fontPreloadPromise===s&&(this._fontPreloadKey="",this._fontPreloadPromise=null),l}).catch(()=>(this._fontPreloadPromise===s&&(this._fontPreloadKey="",this._fontPreloadPromise=null),!1));return this._fontPreloadKey=n,this._fontPreloadPromise=s,s}_waitForBlessingFonts(e,i=2200){const r=this._preloadBlessingFonts(e);return new Promise(n=>{let s=!1;const a=setTimeout(()=>{s||(s=!0,n(!1))},i);r.then(o=>{s||(s=!0,clearTimeout(a),n(o))})})}cancelIntroPoetry(){this.plainFireworksActive||this.finale.cancel(),this.experience.fireworkCountdown||this.experience.cancelCountdown(),this._clearIntroPoetry(),this._setOpeningPlaying(!1)}_clearIntroPoetry(){this.poetryRunId+=1;for(const e of this.poetryTimers)clearTimeout(e);this.poetryTimers=[],this.introPoetry&&(this.introPoetry.classList.add("hidden"),this.introPoetry.classList.remove("is-visible","is-fading"),this.poetryToEl.textContent="",this.poetryLinesEl.innerHTML="")}_setOpeningPlaying(e){var i;!!this.openingPlaying!==e&&(this.openingPlaying=e,(i=this.onOpeningPlaybackChange)==null||i.call(this))}async playIntroPoetry(){if(!this.introPoetry||this.experience.mode!=="TREE"||this.experience.photoFireworks.playing||!this.blessingModal.classList.contains("hidden"))return;this.cancelIntroPoetry(),this._setOpeningPlaying(!0);const e=this.poetryRunId,i=this._preloadBlessingFonts(this.blessing),r=await this._waitForBlessingFonts(this.blessing,2200);if(e!==this.poetryRunId||!this.introPoetry)return;this.introPoetry.classList.toggle("poetry-font-ready",r),r||i.then(c=>{c&&e===this.poetryRunId&&this.introPoetry&&!this.introPoetry.classList.contains("hidden")&&!this.introPoetry.classList.contains("is-fading")&&this.introPoetry.classList.add("poetry-font-ready")});const n=(c,h)=>{const u=setTimeout(c,h);return this.poetryTimers.push(u),u};this.introPoetry.classList.remove("hidden","is-fading"),requestAnimationFrame(()=>{e===this.poetryRunId&&this.introPoetry.classList.add("is-visible")});const s=document.createElement("span");s.className="typing-cursor";let a=80,o=a;const l=Array.from(this.blessing.to||"");l.length&&(l.forEach((c,h)=>{n(()=>{this.poetryToEl.textContent=l.slice(0,h+1).join(""),this.poetryToEl.appendChild(s)},a),a+=36}),o=a-36,a+=160),(this.blessing.lines||[]).forEach(c=>{const h=document.createElement("div");h.className="poetry-line",this.poetryLinesEl.appendChild(h);const u=Array.from(c);if(!u.length){a+=90;return}u.forEach((d,f)=>{n(()=>{h.textContent=u.slice(0,f+1).join(""),h.appendChild(s)},a),a+=38}),o=a-38,a+=120}),n(()=>{s.remove(),this.introPoetry.classList.add("is-fading"),this.introPoetry.classList.remove("is-visible"),n(async()=>{if(this._clearIntroPoetry(),!this._hasCustomBlessing()){const c=this.poetryRunId;if(await this.storedPhotosReady,c!==this.poetryRunId)return;if(this.experience.mode!=="TREE"||!this.experience.photoWall.items.some(h=>h.dataUrl)){this._setOpeningPlaying(!1);return}}this.finale.play(this.blessing,()=>{this.experience.mode==="TREE"&&this.experience.startPhotoFireworks(),this._setOpeningPlaying(!1)})},3e3)},o)}_initGreeting(){this.greetingEl.textContent=this.savedGreeting}_initThemeDots(){this.themeGroup.innerHTML="";for(const e of cM){const i=Tn[e],r=document.createElement("button");r.type="button",r.className="theme-dot",r.style.background=i.swatch,r.title=i.name,r.setAttribute("aria-label",`切换${i.name}主题`),r.dataset.themeId=e,r.addEventListener("click",()=>{var n;this.experience.setTheme(e),this.applyThemeUI(e),(n=this.sound)==null||n.playSfx("theme")}),this.themeGroup.appendChild(r),this.themeButtons.set(e,r)}}_initHintText(){this._hintTipTimer=0,this._autoplayHintActive=!1,this._updateHintText=()=>{this.viewportW=this.experience.canvas.clientWidth||window.innerWidth,this.viewportH=this.experience.canvas.clientHeight||window.innerHeight,!(!this.hintEl||this.hintEl.classList.contains("is-toast"))&&(this.experience.mobile||this.viewportW<=820?this.hintEl.textContent=this.shared?"单指旋转 · 双指缩放 · 点击撒星光/照片":"单指旋转 · 双指缩放 · 点击撒星光 · 点击文字改祝福":this.hintEl.textContent="拖拽旋转 · 滚轮缩放 · 点击撒星光/照片 · G 抓照片 · Space 暂停 · X 星云")},this._updateHintText(),window.addEventListener("resize",this._updateHintText)}_showToast(e,i=2600){!this.hintEl||!e||(clearTimeout(this._hintTipTimer),this._autoplayHintActive=!1,this.hintEl.textContent=e,this.hintEl.classList.add("is-toast"),this._hintTipTimer=setTimeout(()=>{var r;this._autoplayHintActive=!1,this.hintEl.classList.remove("is-toast"),(r=this._updateHintText)==null||r.call(this)},i))}showAutoplayHint(){var e;(e=this.sound)!=null&&e.isPendingUnlock&&(this._showToast("音乐已默认开启 · 点击任意处开始播放",4200),this._autoplayHintActive=!0)}_showFullscreenFallbackTip(){const e=(navigator==null?void 0:navigator.userAgent)||"",i=/MicroMessenger/i.test(e)?"微信内不支持网页全屏，请点右上角「···」用浏览器打开":/iPhone|iPod/i.test(e)?"iPhone 浏览器不支持按钮全屏，可「添加到主屏幕」或隐藏工具栏":"当前浏览器不支持网页全屏";this._showToast(i,4500)}applyThemeUI(e){const i=Tn[e];if(!i)return;const r=document.documentElement.style;r.setProperty("--accent",i.accent),r.setProperty("--accent-soft",i.accentSoft),r.setProperty("--greeting-color",i.textColor),r.setProperty("--greeting-shadow",i.textShadow);for(const[n,s]of this.themeButtons)s.classList.toggle("active",n===e)}syncRotateUI(){const e=this.experience.autoRotate;this.btnRotate.textContent=e?"❚❚":"▶",this.btnRotate.setAttribute("aria-label",e?"暂停自动旋转":"继续自动旋转")}syncModeUI(){const e=this.experience.mode==="SCATTER",i=this.experience.mode==="FOCUS",r=e||i;this._syncGreetingVisibility(),r&&this.openingPlaying&&this.cancelIntroPoetry(),this.modeLabel.textContent=e?"聚合成树":"星云散开",this.btnMode.classList.toggle("active",r)}_syncGreetingVisibility(){const e=this.experience.mode!=="TREE"||this.experience.photoFireworks.hasPhotos;e&&this.editingGreeting&&this._finishEditGreeting(!0),this.greetingEl.inert=e,this.greetingEl.classList.toggle("greeting-hidden",e)}updateStatus({count:e,ms:i,mode:r,theme:n,fps:s}){const a=r==="SCATTER"?"星云态":r==="FOCUS"?"照片聚焦":"圣诞树",o=s?` · ${s} FPS`:"",l=i!==void 0?` · ${i} ms`:"";this.statusEl.textContent=`${e.toLocaleString()} 粒子 · ${n} · ${a}${o}${l}`}syncPhotoFireworksUI(e,i){this.btnPhotoFireworks.classList.toggle("active",e),this.btnPhotoFireworks.setAttribute("aria-pressed",String(e)),this.btnPhotoFireworks.textContent=e?"停止烟花":"烟花秀",this._syncGreetingVisibility(),!e&&this.plainFireworksActive&&(this.plainFireworksActive=!1,this.finale.cancel()),i&&(this.openPhotoModal(),this._setPhotoModalStatus("这些照片暂时无法读取，烟花秀没有播放。"))}playFireworksWithoutPhotos(e){this.plainFireworksActive=!0,this.finale.play(this.blessing,e,{standalone:!0})}async _loadStoredPhotos(){if(!this.photoStore)return;await this.photoStore.init();const e=await this.photoStore.getAll();for(const i of e)this.experience.photoWall.addPhoto(i);this.refreshPhotoUI()}_setPhotoModalStatus(e){this.photoModalStatus&&(this.photoModalStatus.textContent=e||"",this.photoModalStatus.classList.toggle("hidden",!e))}refreshPhotoUI(){var e,i,r;const n=this.experience.photoWall.items,s=n.length;if(this.photoBadge.textContent=String(s),this.photoBadge.classList.toggle("hidden",s===0),this.photoModalTitle&&(this.photoModalTitle.textContent=this.shared?"星河照片挂件":`星河照片挂件（${s} / ${hi}）`),this.shared||(this.btnPhotoUpload&&(this.btnPhotoUpload.disabled=s>=hi),s>=hi&&!((e=this.photoModalStatus)!=null&&e.textContent)?this._setPhotoModalStatus(`每位用户最多上传 ${hi} 张照片，如需更换请先删除已有照片。`):s<hi&&(r=(i=this.photoModalStatus)==null?void 0:i.textContent)!=null&&r.includes("如需更换请先删除")&&this._setPhotoModalStatus("")),this.photoGrid.innerHTML="",!s){const a=document.createElement("div");a.className="photo-empty",a.textContent="暂无挂件照片，点击「上传照片」即可添加到圣诞树。",this.photoGrid.appendChild(a);return}for(const a of n){const o=document.createElement("div");o.className="photo-thumb-card",o.title="点击在 3D 场景中聚焦观赏";const l=document.createElement("img");l.src=a.dataUrl,l.alt="照片挂件";const c=document.createElement("button");c.type="button",c.className="photo-thumb-del",c.textContent="×",c.title="删除照片",c.addEventListener("click",async h=>{var u;h.stopPropagation(),await((u=this.photoStore)==null?void 0:u.remove(a.id)),this.experience.photoWall.removePhoto(a.id),this.experience.focusedPhotoId===a.id&&this.experience.exitFocus(),this.refreshPhotoUI()}),o.addEventListener("click",()=>{this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this.closePhotoModal(),this.experience.focusPhoto(a.id),this.syncModeUI()}),o.appendChild(l),this.shared||o.appendChild(c),this.photoGrid.appendChild(o)}}openPhotoModal(){this._setPhotoModalStatus(""),this.refreshPhotoUI(),this.photoModal.classList.remove("hidden")}closePhotoModal(){this.photoModal.classList.add("hidden")}setCamCollapsed(e){var i,r;this.camCollapsed=!!e,(i=this.camHud)==null||i.classList.toggle("is-collapsed",this.camCollapsed),(r=this.handController)==null||r.setPreviewVisible(!this.camCollapsed),this.btnCamCollapse&&(this.btnCamCollapse.textContent=this.camCollapsed?"展开":"收起",this.btnCamCollapse.setAttribute("aria-label",this.camCollapsed?"展开摄像头画面":"收起摄像头画面"))}handleCamState({active:e,loading:i,message:r,error:n,progress:s}){var a;const o=!!e;this.btnCam.classList.toggle("active",o),document.body.classList.toggle("gesture-active",o),this.experience.setGesturePerformanceMode(o),o?(a=this.handController)==null||a.setPreviewVisible(!this.camCollapsed):this.updateReticle({visible:!1}),e||i||n?this.camHud.classList.remove("hidden"):this.camHud.classList.add("hidden"),this.camProgress&&this.camProgressBar&&(i&&typeof s=="number"?(this.camProgress.classList.remove("hidden"),this.camProgressBar.style.width=`${Math.max(4,Math.min(100,s))}%`):(this.camProgress.classList.add("hidden"),this.camProgressBar.style.width="0%")),n?(this.setCamCollapsed(!1),this.camError.textContent=n,this.camError.classList.remove("hidden"),this.gestureBadge.textContent="手势不可用",this.gestureBadge.classList.remove("active")):(this.camError.classList.add("hidden"),r&&(this.gestureBadge.textContent=r))}handleGestureLabel(e,i){this.gestureBadge.textContent=e,this.gestureBadge.classList.toggle("active",!!i),i||this.updateReticle({visible:!1})}updateReticle({visible:e,x:i=.5,y:r=.5,locked:n=!1,pinching:s=!1}){if(!this.handReticle)return;const a=this._lastReticle;if(!e){if(!a.visible)return;a.visible=!1,a.locked=!1,a.pinching=!1,this.handReticle.classList.add("hidden"),this.handReticle.classList.remove("is-locked","is-pinching");return}a.visible||this.handReticle.classList.remove("hidden");const o=!!n;o!==a.locked&&(this.handReticle.classList.toggle("is-locked",o),a.locked=o);const l=!!s;l!==a.pinching&&(this.handReticle.classList.toggle("is-pinching",l),a.pinching=l);const c=(i*this.viewportW).toFixed(1),h=(r*this.viewportH).toFixed(1);(!a.visible||c!==a.px||h!==a.py)&&(this.handReticle.style.translate=`calc(${c}px - 50%) calc(${h}px - 50%)`,a.px=c,a.py=h),a.visible=!0}_beginEditGreeting(){if(this.shared||this.editingGreeting)return;this.editingGreeting=!0,this.savedGreeting=this.greetingEl.textContent.trim()||Do,this.greetingEl.contentEditable="true",this.greetingEl.focus();const e=window.getSelection(),i=document.createRange();i.selectNodeContents(this.greetingEl),e.removeAllRanges(),e.addRange(i)}_finishEditGreeting(e){if(this.editingGreeting)if(this.editingGreeting=!1,this.greetingEl.contentEditable="false",e){const i=this.greetingEl.textContent.replace(/\s+/g," ").trim();this.savedGreeting=i||Do,this.greetingEl.textContent=this.savedGreeting,localStorage.setItem(Um,this.savedGreeting)}else this.greetingEl.textContent=this.savedGreeting}syncFullscreenUI(){if(!this.btnFull)return;const e=!!As();this.btnFull.classList.toggle("active",e),this.btnFull.textContent=e?"退出全屏":"全屏",this.btnFull.setAttribute("aria-label",e?"退出全屏":"切换全屏")}syncSoundUI(){var e,i,r,n,s,a;const o=!!((e=this.sound)!=null&&e.isPlaying),l=!!((i=this.sound)!=null&&i.isPendingUnlock),c=o||l,h=((n=(r=this.sound)==null?void 0:r.currentTrack)==null?void 0:n.name)||"";this.btnSound&&(this.btnSound.classList.toggle("active",o),this.btnSound.classList.toggle("pending",l),this.btnSound.setAttribute("aria-pressed",String(c)),this.btnSound.setAttribute("aria-label",o?"关闭音乐与音效":l?"音乐已默认开启，点击开始播放":"开启音乐与音效"),this.btnSound.title=l?`音乐已默认开启，点击开始播放${h?` · ${h}`:""} (M)`:`${o?"关闭":"开启"}音乐与音效${h?` · ${h}`:""} (M)`),o&&this._autoplayHintActive&&(s=this.hintEl)!=null&&s.classList.contains("is-toast")&&(this._autoplayHintActive=!1,clearTimeout(this._hintTipTimer),this.hintEl.classList.remove("is-toast"),(a=this._updateHintText)==null||a.call(this)),this.btnMusicNext&&(this.btnMusicNext.title=`切换内置曲目${h?`：${h}`:""} (N)`)}async _switchTrack(){var e;const i=await((e=this.sound)==null?void 0:e.nextTrack());i!=null&&i.name&&this._showToast(`正在播放：${i.name}`)}_toggleFullscreen(){if(As()){xg();return}if(!_g()){this._showFullscreenFallbackTip();return}vg().then(e=>{e||this._showFullscreenFallbackTip()})}setToolbarHidden(e){const i=this.btnToolbarHide.closest(".toolbar"),r=e?i.contains(document.activeElement):document.activeElement===this.btnToolbarShow;this.toolbarHidden=!!e,i.inert=this.toolbarHidden,document.body.classList.toggle("toolbar-hidden",this.toolbarHidden),this.btnToolbarShow.classList.toggle("hidden",!this.toolbarHidden),r&&(e?this.btnToolbarShow:this.btnRotate).focus({preventScroll:!0})}startFireworks(){this.experience.photoFireworks.playing||!this.experience.startPhotoFireworks()||(this.cancelIntroPoetry(),(this.experience.mobile||this.viewportW<=820)&&this.setToolbarHidden(!0))}_bindEvents(){var e,i,r,n,s,a,o,l,c,h,u,d,f,g,v,m,p,b,x;this.btnRotate.addEventListener("click",()=>{this.experience.setAutoRotate(!this.experience.autoRotate),this.syncRotateUI()}),(e=this.btnReplay)==null||e.addEventListener("click",()=>{this.experience.replayIntro(),this.syncModeUI()}),this.btnMode.addEventListener("click",()=>{var _;const C=this.experience.mode==="TREE"?"SCATTER":"TREE";this.experience.setMode(C),this.syncModeUI(),(_=this.sound)==null||_.playSfx(C==="SCATTER"?"explode":"gather")}),this.btnPhotoFireworks.addEventListener("click",()=>{if(this.experience.photoFireworks.playing){this.experience.photoFireworks.stop();return}this.startFireworks()}),this.selectQuality.addEventListener("change",_=>{this.experience.setQuality(_.target.value)}),this.btnCam.addEventListener("click",()=>{this.handController.toggle()}),(i=this.btnCamCollapse)==null||i.addEventListener("click",()=>{this.setCamCollapsed(!this.camCollapsed)}),this.btnCamClose.addEventListener("click",()=>{this.handController.stop()}),(r=this.btnPhotos)==null||r.addEventListener("click",()=>this.openPhotoModal()),(n=this.btnBlessing)==null||n.addEventListener("click",()=>this.openBlessingModal()),(s=this.poetryLetter)==null||s.addEventListener("click",()=>this.openBlessingModal()),(a=this.btnBlessingClose)==null||a.addEventListener("click",()=>this.closeBlessingModal()),(o=this.btnBlessingCancel)==null||o.addEventListener("click",()=>this.closeBlessingModal()),(l=this.blessingModal)==null||l.addEventListener("click",_=>{_.target===this.blessingModal&&this.closeBlessingModal()}),(c=this.btnBlessingReset)==null||c.addEventListener("click",()=>{this.inputBlessingTo.value=Mr.to,this.inputBlessingBody.value=Mr.lines.join(`
`),this.inputBlessingSender.value="",this.inputBlessingFirework.value=""}),(h=this.btnBlessingSave)==null||h.addEventListener("click",()=>{const _=this.inputBlessingTo.value.trim(),C=this.inputBlessingBody.value.split(/\r?\n/).map(M=>M.trim()).filter(Boolean);this.blessing={..._||C.length?{to:_,lines:C}:Mr,sender:this.inputBlessingSender.value.trim(),fireworkText:this.inputBlessingFirework.value.trim()},localStorage.setItem(Dm,JSON.stringify(this.blessing)),this.closeBlessingModal(),this.experience.mode!=="TREE"&&this.experience.setMode("TREE"),this.experience.introCompleted&&this.playIntroPoetry()}),(u=this.btnPhotoClose)==null||u.addEventListener("click",()=>this.closePhotoModal()),(d=this.photoModal)==null||d.addEventListener("click",_=>{_.target===this.photoModal&&this.closePhotoModal()}),(f=this.btnPhotoUpload)==null||f.addEventListener("click",()=>this.photoInput.click()),(g=this.photoInput)==null||g.addEventListener("change",async _=>{var C;const M=Array.from(_.target.files||[]);if(_.target.value="",!M.length)return;const w=Math.max(0,hi-this.experience.photoWall.items.length);if(w<=0){this._setPhotoModalStatus(`每位用户最多上传 ${hi} 张照片，请先删除部分照片后再上传。`),this.refreshPhotoUI();return}const A=M.slice(0,w),S=M.length-A.length;let y=0;for(const R of A){if(this.experience.photoWall.items.length>=hi)break;try{const L=await S1(R),I={id:`photo-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,...L};await((C=this.photoStore)==null?void 0:C.add(I)),this.experience.photoWall.addPhoto(I),y++}catch(L){console.warn("Upload photo skipped:",L)}}S>0?this._setPhotoModalStatus(`每位用户最多上传 ${hi} 张照片，已添加前 ${y} 张（超出 ${S} 张未导入）。`):this._setPhotoModalStatus(""),this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this.refreshPhotoUI()}),(v=this.btnPhotoClear)==null||v.addEventListener("click",async()=>{var _;await((_=this.photoStore)==null?void 0:_.clear()),this.experience.photoWall.clear(),this.experience.mode==="FOCUS"&&this.experience.exitFocus(),this._setPhotoModalStatus(""),this.refreshPhotoUI()}),this.btnReset.addEventListener("click",()=>{var _;const C=this.experience.mode;this.experience.resetView(),this.syncModeUI(),C!=="TREE"&&((_=this.sound)==null||_.playSfx("gather"))}),this.btnFull.addEventListener("click",()=>this._toggleFullscreen()),document.addEventListener("fullscreenchange",()=>this.syncFullscreenUI()),document.addEventListener("webkitfullscreenchange",()=>this.syncFullscreenUI()),(m=this.btnToolbarHide)==null||m.addEventListener("click",()=>this.setToolbarHidden(!0)),(p=this.btnToolbarShow)==null||p.addEventListener("click",()=>this.setToolbarHidden(!1)),(b=this.btnSound)==null||b.addEventListener("click",()=>{var _;return(_=this.sound)==null?void 0:_.toggle()}),(x=this.btnMusicNext)==null||x.addEventListener("click",()=>this._switchTrack()),this.greetingEl.addEventListener("click",()=>this._beginEditGreeting()),this.greetingEl.addEventListener("blur",()=>this._finishEditGreeting(!0)),this.greetingEl.addEventListener("keydown",_=>{_.key==="Enter"?(_.preventDefault(),this._finishEditGreeting(!0)):_.key==="Escape"&&(_.preventDefault(),this._finishEditGreeting(!1))}),document.addEventListener("keydown",_=>{var C,M,w,A,S;if(this.editingGreeting||document.getElementById("tree-share-dialog").open)return;if(_.key==="Escape"){if(this.blessingModal&&!this.blessingModal.classList.contains("hidden")){this.closeBlessingModal();return}if(!this.photoModal.classList.contains("hidden")){this.closePhotoModal();return}if(this.experience.photoFireworks.playing){this.experience.photoFireworks.stop();return}this.experience.mode==="FOCUS"&&(this.experience.exitFocus(),this.syncModeUI());return}const y=(C=document.activeElement)==null?void 0:C.tagName;if(["INPUT","TEXTAREA","SELECT"].includes(y))return;const R=_.key.toLowerCase();if(_.code==="Space"){if(y==="BUTTON"&&document.activeElement.matches(":focus-visible"))return;_.preventDefault(),this.experience.setAutoRotate(!this.experience.autoRotate),this.syncRotateUI()}else if(R==="x"||R==="2"){const L=this.experience.mode==="TREE"?"SCATTER":"TREE";this.experience.setMode(L),this.syncModeUI(),(M=this.sound)==null||M.playSfx(L==="SCATTER"?"explode":"gather")}else if(R==="t"||R==="1"){const L=this.experience.mode;this.experience.setMode("TREE"),this.syncModeUI(),L!=="TREE"&&((w=this.sound)==null||w.playSfx("gather"))}else if(R==="r"){const L=this.experience.mode;this.experience.resetView(),this.syncModeUI(),L!=="TREE"&&((A=this.sound)==null||A.playSfx("gather"))}else R==="i"?(this.experience.replayIntro(),this.syncModeUI()):R==="g"?this.experience.photoWall.hasVisiblePhotos()?(this.experience.grabNearestPhoto(0,0),this.syncModeUI()):this.openPhotoModal():R==="f"?this._toggleFullscreen():R==="h"?this.setToolbarHidden(!this.toolbarHidden):R==="m"?(S=this.sound)==null||S.toggle():R==="n"&&this._switchTrack()})}}const Ic=[{id:"jingleBells",name:"🔔 Jingle Bells Pop",tempoMs:250,sleighBell:!0,melody:[659.25,0,659.25,0,659.25,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,783.99,0,523.25,0,587.33,0,659.25,0,0,0,0,0,0,0,698.46,0,698.46,0,698.46,0,698.46,0,698.46,0,659.25,0,659.25,0,659.25,659.25,659.25,0,587.33,0,587.33,0,659.25,0,587.33,0,0,0,783.99,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,783.99,0,523.25,0,587.33,0,659.25,0,0,0,0,0,0,0,698.46,0,698.46,0,698.46,0,698.46,0,698.46,0,659.25,0,659.25,0,659.25,659.25,783.99,0,783.99,0,698.46,0,587.33,0,523.25,0,0,0,0,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[196,246.94,293.66],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392]],bass:[130.81,130.81,130.81,130.81,174.61,130.81,196,196,130.81,130.81,130.81,130.81,174.61,130.81,196,130.81]},{id:"silentNight",name:"✨ Silent Night Starlight",tempoMs:360,sleighBell:!1,melody:[392,0,0,440,392,0,0,0,329.63,0,0,0,0,0,0,0,392,0,0,440,392,0,0,0,329.63,0,0,0,0,0,0,0,587.33,0,0,0,587.33,0,493.88,0,523.25,0,0,0,523.25,0,392,0,440,0,0,0,440,0,523.25,0,493.88,0,440,0,392,0,329.63,0,587.33,0,0,0,587.33,0,698.46,0,587.33,0,493.88,0,523.25,0,659.25,0,523.25,0,392,0,329.63,0,392,0,349.23,0,293.66,0,261.63,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[196,246.94,349.23],[261.63,329.63,392],[261.63,329.63,392]],bass:[130.81,130.81,130.81,130.81,196,130.81,174.61,130.81,196,196,130.81,130.81]},{id:"weWishYou",name:"🎄 We Wish You Swing",tempoMs:265,sleighBell:!0,melody:[392,0,523.25,0,523.25,587.33,523.25,493.88,440,0,440,0,440,0,587.33,0,587.33,659.25,587.33,523.25,493.88,0,392,0,392,0,659.25,0,659.25,698.46,659.25,587.33,523.25,0,440,0,392,392,440,0,587.33,0,493.88,0,523.25,0,0,0,392,0,523.25,0,523.25,0,523.25,0,493.88,0,0,0,493.88,0,523.25,0,493.88,0,440,0,392,0,0,587.33,659.25,0,587.33,0,523.25,0,783.99,0,392,0,392,392,440,0,587.33,0,493.88,0,523.25,0,0,0,0,0],chords:[[261.63,329.63,392],[349.23,440,523.25],[196,246.94,293.66],[220,261.63,329.63],[349.23,440,523.25],[196,246.94,293.66],[261.63,329.63,392],[196,246.94,293.66],[220,261.63,329.63],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392]],bass:[130.81,174.61,196,110,174.61,196,130.81,196,110,130.81,174.61,130.81]}],Fw="./audio/fireworks/",Ow={lift:["lift1.mp3","lift2.mp3","lift3.mp3"],burst:["burst1.mp3","burst2.mp3"],burstSmall:["burst-sm-1.mp3","burst-sm-2.mp3"],crackle:["crackle1.mp3"],crackleSmall:["crackle-sm-1.mp3"]},Uc=(t,e,i)=>Math.max(e,Math.min(i,t)),Bw="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAAA";function zw(t,e){return new Promise((i,r)=>{const n=t.decodeAudioData(e,i,r);n&&typeof n.then=="function"&&n.then(i,r)})}class Hw{constructor(e={}){this.onChange=e.onChange||(()=>{}),this.enabled=!0,this.readyToPlay=!e.deferStart,this.currentTrackIdx=0,this.noteStep=0,this.musicTimer=0,this.suspendedByPage=!1,this.ctx=null,this.masterGain=null,this.musicGain=null,this.sfxGain=null,this.noiseBuffer=null,this.samples={lift:[],burst:[],burstSmall:[],crackle:[],crackleSmall:[]},this._samplesPromise=null,this._preloadTimer=0,this._duckRestoreTimer=0,this._lastLiftMs=0,this.lastSparkMs=0,this.sparkIndex=0,this._iosHtmlAudio=null}get isPlaying(){return!!(this.enabled&&this.ctx&&this.ctx.state==="running"&&!this.suspendedByPage&&this.musicTimer)}get isPendingUnlock(){return!!(this.enabled&&!this.suspendedByPage&&!this.isPlaying)}get currentTrack(){return Ic[this.currentTrackIdx]||Ic[0]}setOnChange(e){this.onChange=e||(()=>{})}_emitChange(){this.onChange(this.isPlaying)}_getAudioContextCtor(){return globalThis.AudioContext||globalThis.webkitAudioContext||null}_isIOS(){const e=globalThis.navigator;if(!e)return!1;const i=e.userAgent||"";return/iPhone|iPad|iPod/i.test(i)||e.platform==="MacIntel"&&(e.maxTouchPoints||0)>1}_configureAudioSession(){var e;try{const i=(e=globalThis.navigator)==null?void 0:e.audioSession;i&&i.type!=="playback"&&(i.type="playback")}catch{}}_primeIOSAudio(e){var i,r,n,s,a;if(!((i=globalThis.navigator)!=null&&i.audioSession)&&typeof globalThis.Audio=="function")try{if(!this._iosHtmlAudio){const l=new globalThis.Audio(Bw);l.playsInline=!0,(r=l.setAttribute)==null||r.call(l,"playsinline",""),(n=l.setAttribute)==null||n.call(l,"webkit-playsinline",""),this._iosHtmlAudio=l}const o=(a=(s=this._iosHtmlAudio).play)==null?void 0:a.call(s);o&&typeof o.catch=="function"&&o.catch(()=>{})}catch{}if(e&&typeof e.createBuffer=="function"&&typeof e.createBufferSource=="function")try{const o=e.createBuffer(1,1,22050),l=e.createBufferSource();l.buffer=o,l.connect(e.destination),l.start(0)}catch{}}ensureAudio(){var e;if(!this.ctx){const i=this._getAudioContextCtor();if(!i)return null;this._configureAudioSession();const r=new i;this.ctx=r,(e=r.addEventListener)==null||e.call(r,"statechange",()=>{this.enabled&&this.readyToPlay&&r.state==="running"&&!this.suspendedByPage&&!this.musicTimer?this.startMusicPlayback():this._emitChange()}),this.masterGain=r.createGain(),this.masterGain.gain.value=.85,this.masterGain.connect(r.destination),this.musicGain=r.createGain(),this.musicGain.gain.value=.9,this.musicGain.connect(this.masterGain);const n=typeof r.createDynamicsCompressor=="function"?(()=>{const c=r.createDynamicsCompressor();return c.threshold.value=-10,c.knee.value=16,c.ratio.value=4,c.attack.value=.003,c.release.value=.18,c.connect(this.masterGain),c})():this.masterGain;this.sfxGain=r.createGain(),this.sfxGain.gain.value=.95,this.sfxGain.connect(n);const s=r.sampleRate||44100,a=Math.max(1,Math.floor(s*.2)),o=r.createBuffer(1,a,s),l=o.getChannelData(0);for(let c=0;c<a;c++)l[c]=Math.random()*2-1;this.noiseBuffer=o}return this.ctx}_scheduleFireworkPreload(){this._samplesPromise||this._preloadTimer||(this._preloadTimer=globalThis.setTimeout(()=>{this._preloadTimer=0,this.preloadFireworkSamples()},600))}preloadFireworkSamples(){if(this._samplesPromise)return this._samplesPromise;const e=this.ctx;if(!e||typeof e.decodeAudioData!="function"||typeof globalThis.fetch!="function")return Promise.resolve(this.samples);const i=[];for(const[r,n]of Object.entries(Ow))for(const s of n)i.push(globalThis.fetch(Fw+s).then(a=>a.ok?a.arrayBuffer():null).then(a=>a&&this.ctx?zw(this.ctx,a):null).then(a=>{a&&this.samples[r].push(a)}).catch(()=>{}));return this._samplesPromise=Promise.all(i).then(()=>this.samples),this._samplesPromise}_playSample(e,{pan:i=0,volume:r=.75,rateMin:n=.92,rateMax:s=1.1,delay:a=0}={}){const o=this.ctx,l=this.samples[e];if(!o||!this.sfxGain||!(l!=null&&l.length))return!1;const c=l[Math.floor(Math.random()*l.length)],h=o.createBufferSource();h.buffer=c,h.playbackRate&&(h.playbackRate.value=n+Math.random()*(s-n));const u=o.createGain();if(u.gain.value=r,h.connect(u),i&&typeof o.createStereoPanner=="function"){const d=o.createStereoPanner();d.pan.value=Uc(i,-.85,.85),u.connect(d),d.connect(this.sfxGain)}else u.connect(this.sfxGain);return h.start(o.currentTime+a),!0}_duckMusic(e=2.4){if(this.ctx&&this.musicGain){const i=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(i),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,i),this.musicGain.gain.linearRampToValueAtTime(.48,i+.14)}globalThis.clearTimeout(this._duckRestoreTimer),this._duckRestoreTimer=globalThis.setTimeout(()=>{if(!this.ctx||!this.musicGain)return;const i=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(i),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,i),this.musicGain.gain.linearRampToValueAtTime(.9,i+.8)},e*1e3)}playBellNote(e,i=.45,r=.14,n=0,s=this.musicGain,a=0){const o=this.ctx;if(!o||!e||!s)return[];const l=o.currentTime+n,c=o.createGain();if(c.gain.setValueAtTime(1e-4,l),c.gain.linearRampToValueAtTime(r,l+.008),c.gain.exponentialRampToValueAtTime(1e-4,l+i),a&&typeof o.createStereoPanner=="function"){const f=o.createStereoPanner();f.pan.value=Uc(a,-.85,.85),c.connect(f),f.connect(s)}else c.connect(s);const h=o.createOscillator();h.type="sine",h.frequency.setValueAtTime(e,l),h.connect(c),h.start(l),h.stop(l+i+.02);const u=o.createOscillator();u.type="triangle",u.frequency.setValueAtTime(e*2,l);const d=o.createGain();return d.gain.value=.24,u.connect(d),d.connect(c),u.start(l),u.stop(l+i+.02),[h,u]}playWarmPad(e,i=1.9,r=.045){const n=this.ctx;if(!n||!this.musicGain||!(e!=null&&e.length))return;const s=n.currentTime,a=n.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(950,s);const o=n.createGain();o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(r,s+Math.min(.28,i*.2)),o.gain.exponentialRampToValueAtTime(1e-4,s+i),a.connect(o),o.connect(this.musicGain);for(const l of e){const c=n.createOscillator();c.type="triangle",c.frequency.setValueAtTime(l,s),c.connect(a),c.start(s),c.stop(s+i+.03)}}playSleighShaker(e=.065,i=.045){const r=this.ctx;if(!r||!this.musicGain||!this.noiseBuffer)return;const n=r.currentTime,s=r.createBufferSource();s.buffer=this.noiseBuffer;const a=r.createBiquadFilter();a.type="highpass",a.frequency.setValueAtTime(5800,n);const o=r.createGain();o.gain.setValueAtTime(i,n),o.gain.exponentialRampToValueAtTime(1e-4,n+e),s.connect(a),a.connect(o),o.connect(this.musicGain),s.start(n),s.stop(n+e+.01)}startMusicPlayback(){if(this.stopMusicPlayback(),!this.enabled||!this.readyToPlay||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const e=this.currentTrack,i=()=>{if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const r=e.melody[this.noteStep%e.melody.length];if(r>0&&this.playBellNote(r,e.tempoMs/1e3*1.9,.14),this.noteStep%8===0){const n=Math.floor(this.noteStep%e.melody.length/8);this.playWarmPad(e.chords[n%e.chords.length],e.tempoMs*8/1e3,.045),this.playBellNote(e.bass[n%e.bass.length],e.tempoMs*6/1e3,.075)}e.sleighBell&&this.noteStep%2===0&&this.playSleighShaker(),this.noteStep++};i(),this.musicTimer=globalThis.setInterval(i,e.tempoMs),this._scheduleFireworkPreload(),this._emitChange()}stopMusicPlayback(){this.musicTimer&&(globalThis.clearInterval(this.musicTimer),this.musicTimer=0)}playFireworkLaunch({pan:e=0,big:i=!1}={}){var o;var r,n;if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();const s=(o=(n=(r=globalThis.performance)==null?void 0:r.now)==null?void 0:n.call(r))!=null?o:Date.now();if(s-this._lastLiftMs<45)return!1;this._lastLiftMs=s;const a=this._playSample("lift",{pan:e,volume:i?.56:.42,rateMin:.9,rateMax:1.12});return a&&this._duckMusic(2.2),a}playFireworkBurst({pan:e=0,big:i=!1}={}){if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();const r=i?"burst":"burstSmall",n=i?"burstSmall":"burst";if(this._playSample(r,{pan:e,volume:i?.95:.72,rateMin:.88,rateMax:1.1})||this._playSample(n,{pan:e,volume:i?.95:.72,rateMin:.88,rateMax:1.1})){if(this._duckMusic(2.6),i||Math.random()<.65){const s=i?"crackle":"crackleSmall",a=i?"crackleSmall":"crackle",o={pan:Uc(e+(Math.random()-.5)*.35,-.85,.85),volume:i?.52:.34,rateMin:.92,rateMax:1.08,delay:.14+Math.random()*.12};this._playSample(s,o)||this._playSample(a,o)}return!0}return this.playSfx("firework"),!1}playSfx(e){if(!this.enabled||this.suspendedByPage)return;const i=this.ctx;if(!(!i||i.state!=="running"||!this.sfxGain)){if(e==="flip")this.playBellNote(1046.5,.24,.12,0,this.sfxGain),this.playBellNote(1318.5,.3,.12,.07,this.sfxGain);else if(e==="explode")[659.3,783.99,1046.5,1318.5,2093].forEach((r,n)=>{this.playBellNote(r,.42,.12,n*.055,this.sfxGain)});else if(e==="gather")[1568,1318.5,1046.5,659.3].forEach((r,n)=>{this.playBellNote(r,.38,.12,n*.06,this.sfxGain)});else if(e==="theme")[784,1046.5,1318.5,1568].forEach((r,n)=>{this.playBellNote(r,.35,.11,n*.055,this.sfxGain)});else if(e==="firework"){const r=i.currentTime,n=i.createOscillator();n.type="sine",n.frequency.setValueAtTime(210,r),n.frequency.exponentialRampToValueAtTime(48,r+.22);const s=i.createGain();s.gain.setValueAtTime(.24,r),s.gain.exponentialRampToValueAtTime(1e-4,r+.24),n.connect(s),s.connect(this.sfxGain),n.start(r),n.stop(r+.25),[1568,1975.5,2349.3].forEach((a,o)=>{this.playBellNote(a,.42,.12,.04+o*.055,this.sfxGain)})}}}playFireworkEvent(e,i={}){e==="launch"?this.playFireworkLaunch(i):e==="burst"?this.playFireworkBurst(i):e==="chime"&&this.playSfx("theme")}playSpark(){var s;var e,i;if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const r=(s=(i=(e=globalThis.performance)==null?void 0:e.now)==null?void 0:i.call(e))!=null?s:Date.now();if(r-this.lastSparkMs<75)return;this.lastSparkMs=r;const n=[1046.5,1174.66,1318.51,1567.98,1760];this.playBellNote(n[this.sparkIndex++%n.length],.28,.08,0,this.sfxGain)}markSceneReady(){var e;if(!this.readyToPlay&&(this.readyToPlay=!0,!(!this.enabled||this.suspendedByPage))){if(((e=this.ctx)==null?void 0:e.state)==="running"){this.musicTimer||this.startMusicPlayback();return}this.unlock({fromGesture:!1})}}async unlock({fromGesture:e=!0}={}){if(!this.enabled||this.suspendedByPage)return!1;if(this.isPlaying)return!0;const i=this._isIOS();if(i&&!e&&!this.ctx)return!1;this._configureAudioSession();const r=this.ensureAudio();if(i&&e&&r&&r.state!=="running"&&this._primeIOSAudio(r),r&&r.state!=="running"&&r.state!=="closed"&&typeof r.resume=="function")try{await r.resume()}catch{}return!this.enabled||this.suspendedByPage?!1:(this.readyToPlay&&(r==null?void 0:r.state)==="running"&&!this.musicTimer&&this.startMusicPlayback(),this._emitChange(),this.isPlaying)}async nextTrack(){var e;return this.currentTrackIdx=(this.currentTrackIdx+1)%Ic.length,this.noteStep=0,this.enabled=!0,this.readyToPlay=!0,this.stopMusicPlayback(),await this.unlock({fromGesture:!0}),this.enabled&&((e=this.ctx)==null?void 0:e.state)==="running"&&!this.musicTimer&&this.startMusicPlayback(),this._emitChange(),this.currentTrack}async toggle(){return this.isPlaying?(this.enabled=!1,this.stopMusicPlayback(),this._emitChange(),!1):(this.enabled=!0,this.readyToPlay=!0,await this.unlock({fromGesture:!0}),this.isPlaying)}async setPageHidden(e){var i,r;if(this.suspendedByPage=!!e,this.suspendedByPage){if(this.stopMusicPlayback(),((i=this.ctx)==null?void 0:i.state)==="running"&&typeof this.ctx.suspend=="function")try{await this.ctx.suspend()}catch{}this._emitChange();return}if(this.enabled){if(this._configureAudioSession(),this.ctx&&this.ctx.state!=="running"&&this.ctx.state!=="closed"&&typeof this.ctx.resume=="function")try{await this.ctx.resume()}catch{}this.readyToPlay&&((r=this.ctx)==null?void 0:r.state)==="running"&&this.startMusicPlayback()}this._emitChange()}dispose(){if(this.stopMusicPlayback(),this._iosHtmlAudio=null,globalThis.clearTimeout(this._preloadTimer),this._preloadTimer=0,globalThis.clearTimeout(this._duckRestoreTimer),this.ctx&&typeof this.ctx.close=="function")try{this.ctx.close()}catch{}this.ctx=null}}const Vw=document.getElementById("scene"),Yh=document.getElementById("webgl-error"),k1=document.getElementById("webgl-error-title"),F1=document.getElementById("webgl-error-text"),qh=new URL(location.href).searchParams.get("s");let br;function O1(t){var e,i;if(F1.textContent=t,Yh.classList.remove("hidden"),qh===null)return;const r=document.getElementById("share-fallback");r.classList.remove("hidden");const n=document.createElement("a");if(n.href=sd(),n.className="tool-btn",n.textContent="制作我的圣诞树",k1.textContent=(br==null?void 0:br.greeting)||"无法打开圣诞树分享",r.replaceChildren(),br){const s=document.createElement("p");s.textContent=[(e=br.blessing)==null?void 0:e.to,...((i=br.blessing)==null?void 0:i.lines)||[]].filter(Boolean).join(`
`);const a=document.createElement("div");a.className="photo-grid";for(const o of br.photos){const l=document.createElement("a");l.className="photo-thumb-card",l.href=o.url;const c=document.createElement("img");c.src=o.url,c.alt="查看分享照片",c.loading="lazy",l.append(c),a.append(l)}r.append(s,a)}r.append(n)}async function Gw(){var t;const e=new Hw({deferStart:!0}),i=h=>{var u,d;(d=(u=h.target)==null?void 0:u.closest)!=null&&d.call(u,"#btn-sound, #btn-music-next")||e.unlock({fromGesture:!0})};for(const h of["pointerdown","mousedown","touchstart","touchend","click","keydown"])window.addEventListener(h,i,{capture:!0,passive:!0});const r=()=>e.unlock({fromGesture:!0});typeof((t=window.WeixinJSBridge)==null?void 0:t.invoke)=="function"?window.WeixinJSBridge.invoke("getNetworkType",{},r):document.addEventListener("WeixinJSBridgeReady",r,{once:!0}),document.addEventListener("visibilitychange",()=>e.setPageHidden(document.hidden)),qh!==null&&(k1.textContent="正在打开圣诞树分享",F1.textContent="正在读取照片和祝福…",Yh.classList.remove("hidden"),br=await Gb(qh),Yh.classList.add("hidden"));let n=null,s;const a=()=>s==null?void 0:s.setPlaying(!l.introCompleted||!!(n!=null&&n.openingPlaying)||l.photoFireworks.playing),o=br?null:new Ob,l=new $M(Vw,{onStatus:h=>n==null?void 0:n.updateStatus(h),onError:h=>O1(h),onSpark:()=>{var h;return e.playSpark((((h=l._ndc)==null?void 0:h.x)||0)*.65)},onFireworkSound:(h,u)=>e.playFireworkEvent(h,u),onFirstFrame:()=>{e.markSceneReady(),setTimeout(()=>{e.isPendingUnlock&&(n==null||n.showAutoplayHint())},180)},onIntroStart:()=>{document.body.classList.add("intro-pending"),n==null||n.cancelIntroPoetry(),a()},onIntroReveal:()=>document.body.classList.remove("intro-pending"),onIntroComplete:()=>{n==null||n.playIntroPoetry(),a(),c.schedulePreload()},onFocusChange:h=>{n==null||n.syncModeUI(),h&&e.playSfx("flip")},onReticleUpdate:h=>n==null?void 0:n.updateReticle(h),onCanvasTap:()=>s==null?void 0:s.toggleControls(),onPhotoFireworksChange:(h,u)=>{n==null||n.syncPhotoFireworksUI(h,u),a()},playFireworksWithoutPhotos:h=>n.playFireworksWithoutPhotos(h)}),c=new Nb({video:document.getElementById("webcam-video"),previewCanvas:document.getElementById("webcam-canvas"),onStateChange:h=>n==null?void 0:n.handleCamState(h),onGestureLabel:(h,u)=>n==null?void 0:n.handleGestureLabel(h,u),onFireworksGesture:()=>n==null?void 0:n.startFireworks(),onModeCommand:h=>{l.photoFireworks.playing||h==="SCATTER"&&l.mode==="FOCUS"||l.mode!==h&&(l.setMode(h),n==null||n.syncModeUI(),e.playSfx(h==="SCATTER"?"explode":"gather"))},hasPhotos:()=>l.photoWall.hasVisiblePhotos()&&(l.mode==="SCATTER"||l.mode==="FOCUS"),onPinchGrab:(h,u)=>{l.grabNearestPhoto(h,u,!0)},onPinchRelease:()=>l.releasePinchedPhoto(),onPinchSpark:(h,u)=>{l.triggerSparkAtNDC(h,u)},onFrame:(h,u)=>{l.applyHandInput(h,u)}});n=new kw({experience:l,handController:c,photoStore:o,sharedTree:br,sound:e,onOpeningPlaybackChange:a}),s=jM(document.getElementById("btn-landscape"),document.getElementById("btn-toolbar-landscape"),l.mobile,()=>n.setToolbarHidden(!0)),a(),n.updateStatus({count:l.treeParticles.particleCount,mode:l.mode,theme:l.targetTheme.name})}Gw().catch(t=>{console.error(t),O1((t==null?void 0:t.message)||"初始化 WebGL 渲染环境失败，请检查浏览器硬件加速设置。")});
